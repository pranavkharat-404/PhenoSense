// ============================================================
// Pipeline step 2: band stacking + training samples at field points
//
// Builds the 90-band Kharif 2025 stack (same recipe as 03/04 export scripts):
//   6 months (JUN..NOV) x 15 bands: B2 B3 B4 B5 B6 B7 B8 B8A B11 B12 EVI2 NDRe2 VV VH Diff
//   Sentinel-2 SR + Cloud Score+ (cs_cdf >= 0.6), monthly median, temporal gap fill;
//   Sentinel-1 GRD IW descending, monthly median (dB); masked to cropland.
// Inputs : PhenoSense_Nagpur_CroplandMask_2023, nagpur_kharif_ground_truth (307 GPS points)
// Output : PhenoSense_Kharif2025_all.csv (download link in the Console)
//          columns: sample_id, crop, lon, lat + 90 band values
//          -> split in Python, grouped by location, into
//             data/train_final.csv and data/val_final.csv
// Also prints a gap-fill QA report at the field points.
// ============================================================

// ============================================================
// PHENOSENSE — KHARIF 2025 — S1 + S2 TEMPORAL FEATURE STACK
// PIXEL-LEVEL TEMPORAL INTERPOLATION — LIGHTWEIGHT VERSION (v4)
// ============================================================
// 6 periods x 15 features = 90 bands (design unchanged)
// GT is used ONLY for reporting and for sampling the finished stack,
// never to build or repair it.
// ============================================================


// ============================================================
// 0. PARAMETERS
// ============================================================
var CS_THRESHOLD = 0.60;      // Cloud Score+ cs_cdf >= this means clear pixel
var DAY_MS       = 86400000;

var S2_BANDS  = ['B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B8A', 'B11', 'B12'];
var S2_NAMES  = S2_BANDS.concat(['EVI2', 'NDRe2']);   // 12 S2 features
var OBS_BANDS = S2_NAMES.concat(['day', 'nday']);     // + time bands

var periods = [
  {name: 'JUN', start: '2025-06-01', end: '2025-07-01'},
  {name: 'JUL', start: '2025-07-01', end: '2025-08-01'},
  {name: 'AUG', start: '2025-08-01', end: '2025-09-01'},
  {name: 'SEP', start: '2025-09-01', end: '2025-10-01'},
  {name: 'OCT', start: '2025-10-01', end: '2025-11-01'},
  {name: 'NOV', start: '2025-11-01', end: '2025-11-16'}
];

// Fixed band names (client side): guarantees exactly 90 bands in the same order
var ALL_NAMES = [];
var S2_ALL_NAMES = [];
periods.forEach(function(p) {
  S2_NAMES.forEach(function(n) {
    S2_ALL_NAMES.push(n + '_' + p.name);
    ALL_NAMES.push(n + '_' + p.name);
  });
  ['VV', 'VH', 'Diff'].forEach(function(n) {
    ALL_NAMES.push(n + '_' + p.name);
  });
});


// ============================================================
// 1. NAGPUR AOI
// ============================================================
var aoi = ee.FeatureCollection('FAO/GAUL/2015/level2')
  .filter(ee.Filter.eq('ADM0_NAME', 'India'))
  .filter(ee.Filter.eq('ADM1_NAME', 'Maharashtra'))
  .filter(ee.Filter.eq('ADM2_NAME', 'Nagpur'));

Map.centerObject(aoi, 9);


// ============================================================
// 2. DATE WINDOW
// ============================================================
var startDate = '2025-06-01';
var endDate   = '2025-11-16';


// ============================================================
// 3. SENTINEL-2 + CLOUD SCORE+ (all scenes, pixel-level mask)
// ============================================================
var csPlus = ee.ImageCollection('GOOGLE/CLOUD_SCORE_PLUS/V1/S2_HARMONIZED');

var s2Raw = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(aoi)
  .filterDate(startDate, endDate)
  .linkCollection(csPlus, ['cs_cdf']);


// ============================================================
// 4. S2 PREPROCESSING (per individual observation)
// ============================================================
function prepareS2(img) {

  var clear = img.select('cs_cdf').gte(CS_THRESHOLD);

  var refl = img.select(S2_BANDS).multiply(0.0001);

  var evi2 = refl.expression(
    '2.5 * ((NIR - RED) / (NIR + 2.4 * RED + 1))',
    {NIR: refl.select('B8'), RED: refl.select('B4')}
  ).rename('EVI2');

  var ndre2 = refl.expression(
    '(B7 - B5) / (B7 + B5)',
    {B7: refl.select('B7'), B5: refl.select('B5')}
  ).rename('NDRe2');

  var data = refl.addBands(evi2).addBands(ndre2).updateMask(clear);

  // One common validity mask for all 12 features
  var valid = data.mask().reduce(ee.Reducer.min());
  data = data.updateMask(valid);

  // Acquisition time (days since epoch), masked where the pixel is invalid
  var day = ee.Number(img.get('system:time_start')).divide(DAY_MS);
  var dayBand  = ee.Image.constant(day).toFloat().rename('day').updateMask(valid);
  var ndayBand = dayBand.multiply(-1).rename('nday');   // ranks the EARLIEST observation highest

  // Cast every band to plain Float so all images have an identical band type
  return data
    .addBands(dayBand)
    .addBands(ndayBand)
    .select(OBS_BANDS)
    .toFloat()
    .copyProperties(img, ['system:time_start']);
}

var obs = s2Raw.map(prepareS2);   // every individual S2 observation, cloud-masked


// ============================================================
// 5. SENTINEL-1 (unchanged)
// ============================================================
var s1 = ee.ImageCollection('COPERNICUS/S1_GRD')
  .filterBounds(aoi)
  .filterDate(startDate, endDate)
  .filter(ee.Filter.eq('instrumentMode', 'IW'))
  .filter(ee.Filter.eq('orbitProperties_pass', 'DESCENDING'))
  .filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VV'))
  .filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VH'))
  .select(['VV', 'VH']);

function prepareS1(image) {
  var diff = image.select('VV').subtract(image.select('VH')).rename('Diff');
  return image.addBands(diff).copyProperties(image, ['system:time_start']);
}

var s1Prepared = s1.map(prepareS1);


// ============================================================
// 6. PER-PERIOD BUILDING BLOCKS (computed once per period)
// ============================================================
// comp  = median of real clear observations inside the period
// last  = latest clear observation inside the period (per pixel)
// first = earliest clear observation inside the period (per pixel)
// ============================================================
var blankObs = ee.Image.constant(ee.List.repeat(0, OBS_BANDS.length))
  .rename(OBS_BANDS)
  .toFloat()
  .updateMask(ee.Image(0));   // fully masked dummy: guarantees bands exist

var compList = [];
var lastList = [];
var firstList = [];

periods.forEach(function(p) {
  var pobs = obs.filterDate(p.start, p.end).merge(ee.ImageCollection([blankObs]));
  compList.push(ee.Image(pobs.select(S2_NAMES).median()).toFloat());
  lastList.push(ee.Image(pobs.qualityMosaic('day')).toFloat());
  firstList.push(ee.Image(pobs.qualityMosaic('nday')).toFloat());
});


// ============================================================
// 7. TEMPORAL GAP FILL (per period)
// ============================================================
//  (a) pixel has real clear observation(s) in the period -> their median
//  (b) else both neighbours exist -> linear interpolation in time between them:
//          v(T) = vB + (vA - vB) * (T - tB) / (tA - tB)
//  (c) else one neighbour exists -> carry that nearest real observation
//  (d) else the pixel stays MASKED (nothing is invented)
// ============================================================
function fillPeriod(i) {

  var p = periods[i];
  var mid = ee.Date(p.start).millis().add(ee.Date(p.end).millis())
    .divide(2).divide(DAY_MS);                       // period mid-date in days

  var comp = compList[i];

  var before = (i > 0)
    ? ee.ImageCollection(lastList.slice(0, i)).mosaic()
    : blankObs;
  var after = (i < periods.length - 1)
    ? ee.ImageCollection(firstList.slice(i + 1).reverse()).mosaic()
    : blankObs;

  var vB = before.select(S2_NAMES);
  var tB = before.select('day');
  var vA = after.select(S2_NAMES);
  var tA = after.select('day');

  var midImg = ee.Image.constant(mid);
  var w = midImg.subtract(tB).divide(tA.subtract(tB));
  var interp = vB.add(vA.subtract(vB).multiply(w));

  var filled = comp
    .unmask(interp, false)
    .unmask(vB, false)
    .unmask(vA, false);

  // QA: 0 observed, 1 interpolated, 2 carried from one side, 3 still missing
  var mC = comp.select('B2').mask().unmask(0);
  var mI = interp.select('B2').mask().unmask(0);
  var mB = vB.select('B2').mask().unmask(0);
  var mA = vA.select('B2').mask().unmask(0);

  var src = ee.Image(3)
    .where(mB.or(mA), 2)
    .where(mI, 1)
    .where(mC, 0)
    .rename('SRC_' + p.name);

  // QA: days to the nearest real anchor (0 = observed in period, 9999 = none)
  var dB = midImg.subtract(tB);
  var dA = tA.subtract(midImg);
  var dist = dB.addBands(dA).reduce(ee.Reducer.min())
    .unmask(9999)
    .where(mC, 0)
    .rename('DIST_' + p.name);

  return {s2: filled, src: src, dist: dist};
}

var fills = periods.map(function(p, i) { return fillPeriod(i); });


// ============================================================
// 8. 15-FEATURE PERIOD + FINAL 90-BAND STACK
// ============================================================
function makePeriod(s2Image, s1Start, s1End, suffix) {

  var s2 = ee.Image(s2Image).select(S2_NAMES);

  var s1Median = ee.Image(s1Prepared.filterDate(s1Start, s1End).median())
    .select(['VV', 'VH', 'Diff']);

  var names = S2_NAMES.concat(['VV', 'VH', 'Diff']).map(function(n) {
    return n + '_' + suffix;
  });

  return s2.addBands(s1Median).rename(names);
}

var kharifStack = ee.Image.cat(
  periods.map(function(p, i) {
    return makePeriod(fills[i].s2, p.start, p.end, p.name);
  })
).select(ALL_NAMES).clip(aoi);        // errors if any of the 90 names is missing

var qaSrc  = ee.Image.cat(fills.map(function(f) { return f.src;  })).clip(aoi);
var qaDist = ee.Image.cat(fills.map(function(f) { return f.dist; })).clip(aoi);

print('Stack bands (by construction):', ALL_NAMES.length);


// ============================================================
// 9. SCENE COUNTS (one print each)
// ============================================================
print('S2 scenes per period JUN..NOV:', ee.List(periods.map(function(p) {
  return s2Raw.filterDate(p.start, p.end).size();
})));
print('S1 scenes per period JUN..NOV:', ee.List(periods.map(function(p) {
  return s1Prepared.filterDate(p.start, p.end).size();
})));


// ============================================================
// 10. CROPLAND MASK
// ============================================================
var croplandMask = ee.Image(
  'projects/nagar-vani-490005/assets/PhenoSense_Nagpur_CroplandMask_2023'
).rename('cropland');

var kharifCropStack = kharifStack.updateMask(croplandMask).clip(aoi);


// ============================================================
// 11. GT POINTS (reporting only)
// ============================================================
var groundTruth = ee.FeatureCollection(
  'projects/nagar-vani-490005/assets/nagpur_kharif_ground_truth'
);

var gtMaskCheck = croplandMask.unmask(0).sampleRegions({
  collection: groundTruth,
  properties: ['sample_id', 'crop'],
  scale: 30,
  geometries: true,
  tileScale: 2
});

var insideGT  = gtMaskCheck.filter(ee.Filter.eq('cropland', 1));
var outsideGT = gtMaskCheck.filter(ee.Filter.eq('cropland', 0));


// ============================================================
// 12. MAP (heavy layers are OFF; toggle only when needed)
// ============================================================
Map.addLayer(croplandMask, {palette: ['00FF00']}, 'Final Cropland Mask 2023', true);
Map.addLayer(insideGT,  {color: 'yellow'}, 'GT Inside Cropland', false);
Map.addLayer(outsideGT, {color: 'red'},    'GT Outside Cropland', false);


// ============================================================
// 13. FINAL TEST — ONE COMPUTATION, ONE REPORT
// ============================================================
var validAll = kharifCropStack.mask().reduce(ee.Reducer.sum())
  .unmask(0).rename('validAll');                               // expect 90
var validS2 = kharifCropStack.select(S2_ALL_NAMES).mask().reduce(ee.Reducer.sum())
  .unmask(0).rename('validS2');                                // expect 72
var nRaw   = s2Raw.select('B2').count().unmask(0).rename('n_raw');
var nClear = obs.select('B2').count().unmask(0).rename('n_clear');

var diagImg = ee.Image.cat([validAll, validS2, nRaw, nClear, qaSrc, qaDist]);

var diagPts = diagImg.reduceRegions({
  collection: insideGT,
  reducer: ee.Reducer.first(),
  scale: 10,
  tileScale: 16
});

function getVal(pr, key, dflt) {
  var x = pr[key];
  return (x === undefined || x === null) ? dflt : x;
}

print('Running final test (one computation, please wait)...');

diagPts.evaluate(function(fc, err) {

  if (err) {
    print('Diagnostic error:', err);
    return;
  }

  var feats = fc.features;
  var incompleteS2 = [];
  var incompleteAll = [];
  var zeroClear = [];
  var histClear = {};

  feats.forEach(function(f) {
    var pr = f.properties;
    var info = {
      sample_id: pr.sample_id,
      crop: pr.crop,
      validS2: getVal(pr, 'validS2', 0),
      validAll: getVal(pr, 'validAll', 0),
      n_raw: getVal(pr, 'n_raw', 0),
      n_clear: getVal(pr, 'n_clear', 0)
    };
    histClear[info.n_clear] = (histClear[info.n_clear] || 0) + 1;
    if (info.validS2 < S2_ALL_NAMES.length) incompleteS2.push(info);
    if (info.validAll < ALL_NAMES.length) incompleteAll.push(info);
    if (info.n_clear === 0) zeroClear.push(info);
  });

  print('==========================================');
  print('FINAL TEST AT GT POINTS INSIDE CROPLAND');
  print('==========================================');
  print('GT points checked:', feats.length);
  print('GT points with ANY missing S2 value, of 72 (target 0):', incompleteS2.length);
  print('GT points with ANY missing band, of 90 (target 0):', incompleteAll.length);
  print('Incomplete points:', incompleteS2);
  print('GT points with ZERO clear S2 observations (cannot be filled):', zeroClear.length);
  print('  details (n_raw = 0 means no scene covers the point):', zeroClear);
  print('Histogram of clear observations per GT point:', histClear);

  periods.forEach(function(p) {
    var codes = {};
    var maxDist = 0;
    feats.forEach(function(f) {
      var c = getVal(f.properties, 'SRC_' + p.name, 3);
      codes[c] = (codes[c] || 0) + 1;
      var d = getVal(f.properties, 'DIST_' + p.name, 9999);
      if (d > maxDist) maxDist = d;
    });
    print(p.name + ' source (0 observed, 1 interpolated, 2 carried, 3 missing):', codes,
      'max days to nearest real anchor:', maxDist);
  });
});


// ============================================================
// 14. FINAL SAMPLING TABLE AT ORIGINAL GT COORDINATES (no pixel snapping)
// ============================================================
// The old split used insideGT, whose geometries were snapped to 30 m pixel
// centres, so nearby GT points collapsed onto the same pixel and produced
// identical feature vectors (train/validation leakage).
// Here the ORIGINAL GT geometries are kept. The train/val split is done
// afterwards in Python, grouped by location.
// ============================================================
var gtInside = croplandMask.unmask(0).reduceRegions({
  collection: groundTruth,
  reducer: ee.Reducer.first().setOutputs(['cropland']),
  scale: 30
}).filter(ee.Filter.eq('cropland', 1));

var allSamples = kharifCropStack.select(ALL_NAMES).reduceRegions({
  collection: gtInside,
  reducer: ee.Reducer.first(),
  scale: 10,
  tileScale: 16
}).map(function(f) {
  var c = f.geometry().coordinates();
  return f.set({lon: c.get(0), lat: c.get(1)});
});

print('==========================================');
print('SAMPLING TABLE CHECK');
print('==========================================');
print('GT inside cropland (expect 307):', gtInside.size());
print('Samples with all 90 bands (expect same number):',
  allSamples.filter(ee.Filter.notNull(ALL_NAMES)).size());

// Direct download link (no Drive export, no Tasks queue)
var csvColumns = ['sample_id', 'crop', 'lon', 'lat'].concat(ALL_NAMES);

allSamples.getDownloadURL(
  'CSV',
  csvColumns,
  'PhenoSense_Kharif2025_all',
  function(url, err) {
    if (err) {
      print('Download link error:', err);
    } else {
      print('Click to download the CSV:', ui.Label('PhenoSense_Kharif2025_all.csv', {}, url));
    }
  }
);

// ============================================================
// END
// ============================================================