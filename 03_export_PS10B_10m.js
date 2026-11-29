// ============================================================
// PHENOSENSE - KHARIF 2025 - 90-BAND STACK, 30 km TILE, INT16, 10 m
//
// Pipeline step 3 + 4: band stacking and tile export (10 m)
// Output : 20 tiles PS10B_R*_C*.tif -> Drive folder PhenoSense_tiles10_big
// Used by: Model1_v2, Model1_filter, July_Artifact_resolution, 10m_tile
//          (final 10 m crop type map of Nagpur, Kharif 2025)
// Input  : cropland mask asset PhenoSense_Nagpur_CroplandMask_2023
//
// Bands per month (JUN..NOV): B2 B3 B4 B5 B6 B7 B8 B8A B11 B12 EVI2 NDRe2 VV VH Diff
// = 6 x 15 = 90 bands. Stored as int16:
//   reflectance / EVI2 / NDRe2 x 10000, VV / VH / Diff (dB) x 100, nodata = -32768
// ============================================================
var CS_THRESHOLD = 0.60;
var DAY_MS       = 86400000;

var S2_BANDS  = ['B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B8A', 'B11', 'B12'];
var S2_NAMES  = S2_BANDS.concat(['EVI2', 'NDRe2']);
var OBS_BANDS = S2_NAMES.concat(['day', 'nday']);

var periods = [
  {name: 'JUN', start: '2025-06-01', end: '2025-07-01'},
  {name: 'JUL', start: '2025-07-01', end: '2025-08-01'},
  {name: 'AUG', start: '2025-08-01', end: '2025-09-01'},
  {name: 'SEP', start: '2025-09-01', end: '2025-10-01'},
  {name: 'OCT', start: '2025-10-01', end: '2025-11-01'},
  {name: 'NOV', start: '2025-11-01', end: '2025-11-16'}
];

var ALL_NAMES = [];
periods.forEach(function(p) {
  S2_NAMES.forEach(function(n) { ALL_NAMES.push(n + '_' + p.name); });
  ['VV', 'VH', 'Diff'].forEach(function(n) { ALL_NAMES.push(n + '_' + p.name); });
});

var aoi = ee.FeatureCollection('FAO/GAUL/2015/level2')
  .filter(ee.Filter.eq('ADM0_NAME', 'India'))
  .filter(ee.Filter.eq('ADM1_NAME', 'Maharashtra'))
  .filter(ee.Filter.eq('ADM2_NAME', 'Nagpur'));
Map.centerObject(aoi, 9);

var startDate = '2025-06-01';
var endDate   = '2025-11-16';

var csPlus = ee.ImageCollection('GOOGLE/CLOUD_SCORE_PLUS/V1/S2_HARMONIZED');
var s2Raw = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(aoi)
  .filterDate(startDate, endDate)
  .linkCollection(csPlus, ['cs_cdf']);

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
  var valid = data.mask().reduce(ee.Reducer.min());
  data = data.updateMask(valid);

  var day = ee.Number(img.get('system:time_start')).divide(DAY_MS);
  var dayBand  = ee.Image.constant(day).toFloat().rename('day').updateMask(valid);
  var ndayBand = dayBand.multiply(-1).rename('nday');

  return data
    .addBands(dayBand)
    .addBands(ndayBand)
    .select(OBS_BANDS)
    .toFloat()
    .copyProperties(img, ['system:time_start']);
}
var obs = s2Raw.map(prepareS2);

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

var blankObs = ee.Image.constant(ee.List.repeat(0, OBS_BANDS.length))
  .rename(OBS_BANDS)
  .toFloat()
  .updateMask(ee.Image(0));

var compList = [];
var lastList = [];
var firstList = [];
periods.forEach(function(p) {
  var pobs = obs.filterDate(p.start, p.end).merge(ee.ImageCollection([blankObs]));
  compList.push(ee.Image(pobs.select(S2_NAMES).median()).toFloat());
  lastList.push(ee.Image(pobs.qualityMosaic('day')).toFloat());
  firstList.push(ee.Image(pobs.qualityMosaic('nday')).toFloat());
});

function fillPeriod(i) {
  var p = periods[i];
  var mid = ee.Date(p.start).millis().add(ee.Date(p.end).millis())
    .divide(2).divide(DAY_MS);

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

  return {s2: filled};
}
var fills = periods.map(function(p, i) { return fillPeriod(i); });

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
).select(ALL_NAMES).clip(aoi);

var croplandMask = ee.Image(
  'projects/nagar-vani-490005/assets/PhenoSense_Nagpur_CroplandMask_2023'
).rename('cropland');

var kharifCropStack = kharifStack.updateMask(croplandMask).clip(aoi);

// ============================================================
// 30 km TILE GRID + 10 m EXPORT
// ============================================================
var TILE_M = 30000;
var CRS = 'EPSG:32644';
var FOLDER = 'PhenoSense_tiles10_big';
var START_EXPORT = true;
var KEEP = [
  "R0_C0", "R0_C1", "R0_C2", "R0_C3", "R0_C4",
  "R1_C0", "R1_C1", "R1_C2", "R1_C3", "R1_C4",
  "R2_C0", "R2_C1", "R2_C2", "R2_C3", "R2_C4",
  "R3_C1", "R3_C2", "R3_C3", "R3_C4",
  "R4_C3"
];     // all 20 district tiles (tiles outside Nagpur are skipped)

var xmin = 214400, ymin = 2276610, xmax = 360140, ymax = 2403320;
var nCols = Math.ceil((xmax - xmin) / TILE_M);
var nRows = Math.ceil((ymax - ymin) / TILE_M);
var tileInfo = {};
for (var r = 0; r < nRows; r++) {
  for (var c = 0; c < nCols; c++) {
    var x0 = xmin + c * TILE_M;
    var x1 = x0 + TILE_M;
    var y1 = ymax - r * TILE_M;
    tileInfo['R' + r + '_C' + c] = [x0, y1 - TILE_M, x1, y1];
  }
}

// Int16 scaled image: S2/EVI2/NDRe2 x10000, VV/VH/Diff x100, nodata -32768
var SCALES = ALL_NAMES.map(function(n) {
  return /^(VV|VH|Diff)_/.test(n) ? 100 : 10000;
});
var exportImg = kharifCropStack.select(ALL_NAMES)
  .multiply(ee.Image.constant(SCALES).rename(ALL_NAMES))
  .round()
  .clamp(-32000, 32000)
  .unmask(-32768)
  .toInt16();

if (START_EXPORT) {
  KEEP.forEach(function(name) {
    var b = tileInfo[name];
    Export.image.toDrive({
      image: exportImg,
      description: 'PS10B_' + name,
      folder: FOLDER,
      fileNamePrefix: 'PS10B_' + name,
      region: ee.Geometry.Rectangle(b, CRS, false),
      crs: CRS,
      crsTransform: [10, 0, b[0], 0, -10, b[3]],
      maxPixels: 1e10,
      fileFormat: 'GeoTIFF'
    });
  });
  print('Export tasks created:', KEEP.length);
}