// ============================================================
// PHENOSENSE - NAGPUR DISTRICT
// Step 05: UNSUPERVISED CROP-TYPE CLUSTERING (k-means, 2023)
//
// Output : CropClusters_2023_Nagpur.tif -> Drive folder GEE_exports
//          (5 unlabelled crop clusters on cropland pixels, 20 m)
//          + per-cluster NDVI / NDMI / VH signatures, area, NDVI chart (console)
// Cropland mask: rebuilt inside this script (Part A) with a Random Forest
//          on LULC_training_points_v2 (not the exported mask asset).
// Note   : exploratory approach made before field data was available.
//          The final crop type map uses supervised classification on
//          GPS field points (see notebooks/); this output is not an input to it.
// ============================================================

// ============================================================
// NAGPUR DISTRICT - CROP-TYPE CLUSTERING (UNSUPERVISED, PHENOLOGY-BASED)
// Step 2 of the crop-type labeling workflow (no ground truth available):
//   1. Mask to Cropland-only pixels (from existing RF LULC classifier)
//   2. Build a MONTHLY (sub-seasonal) feature vector per pixel across
//      the Kharif window, using S2 indices + S1 backscatter
//   3. Run unsupervised k-means clustering on that per-pixel time series
//   4. Print per-cluster mean temporal signatures, for manual labeling
//      against known crop calendars (Rice/Cotton/Soybean/Maize/Sugarcane)
//
// This does NOT assign crop names automatically. It groups pixels with
// similar temporal behaviour. YOU label each cluster afterwards by
// comparing its printed signature to documented crop calendars.
// ============================================================

// --- 1. Study area (unchanged) ---
var aoi = ee.FeatureCollection('FAO/GAUL/2015/level2')
  .filter(ee.Filter.eq('ADM1_NAME', 'Maharashtra'))
  .filter(ee.Filter.eq('ADM2_NAME', 'Nagpur'));

Map.centerObject(aoi, 9);
Map.addLayer(aoi.style({color: 'red', fillColor: '00000000', width: 2}), {}, 'District Boundary');

// --- 2. Year to analyze (single-year clustering; change as needed) ---
var YEAR = 2023;

// --- 3. Cloud Score+ threshold (same as existing scripts) ---
var CS_THRESHOLD = 0.60;
var csPlus = ee.ImageCollection('GOOGLE/CLOUD_SCORE_PLUS/V1/S2_HARMONIZED');

// --- 4. Monthly sub-periods within the Kharif window ---
// 5 periods roughly matching sowing -> vegetative -> peak -> maturity -> harvest
// ============================================================
// ============================================================
// 4. DENSE TEMPORAL PERIODS
// 10 overlapping 30-day windows
// ============================================================

var PERIODS = [

  {
    label: 'T01_Jun01_Jun30',
    start: YEAR + '-06-01',
    end: YEAR + '-07-01'
  },

  {
    label: 'T02_Jun15_Jul15',
    start: YEAR + '-06-15',
    end: YEAR + '-07-15'
  },

  {
    label: 'T03_Jul01_Jul31',
    start: YEAR + '-07-01',
    end: YEAR + '-08-01'
  },

  {
    label: 'T04_Jul15_Aug15',
    start: YEAR + '-07-15',
    end: YEAR + '-08-15'
  },

  {
    label: 'T05_Aug01_Aug31',
    start: YEAR + '-08-01',
    end: YEAR + '-09-01'
  },

  {
    label: 'T06_Aug15_Sep15',
    start: YEAR + '-08-15',
    end: YEAR + '-09-15'
  },

  {
    label: 'T07_Sep01_Sep30',
    start: YEAR + '-09-01',
    end: YEAR + '-10-01'
  },

  {
    label: 'T08_Sep15_Oct15',
    start: YEAR + '-09-15',
    end: YEAR + '-10-15'
  },

  {
    label: 'T09_Oct01_Oct31',
    start: YEAR + '-10-01',
    end: YEAR + '-11-01'
  },

  {
    label: 'T10_Oct15_Nov14',
    start: YEAR + '-10-15',
    end: YEAR + '-11-14'
  }
];

print('Number of temporal periods:', PERIODS.length);
print('Temporal periods:', PERIODS);
// ============================================================
// PART A: CROPLAND MASK
// Reuses the existing training-point asset + Random Forest LULC
// classifier from the LULC 2023 script. Class 2 = Cropland.
// If you don't have this asset/classifier available in this script,
// see the fallback NDVI-threshold mask below (commented out).
// ============================================================
var training = ee.FeatureCollection(
  'projects/nagar-vani-490005/assets/LULC_training_points_v2');

// --- Rebuild the same feature stack + RF classifier as the LULC script ---
var s2_lulc = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(aoi)
  .filterDate(YEAR + '-06-15', YEAR + '-10-31')
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 60))
  .map(function(img) {
    var mask = img.select('MSK_CLDPRB').lt(30);
    return img.updateMask(mask).divide(10000)
              .copyProperties(img, ['system:time_start']);
  });

var composite_lulc = s2_lulc.median().clip(aoi);
var ndvi_lulc = composite_lulc.normalizedDifference(['B8', 'B4']).rename('NDVI');

var s1_lulc = ee.ImageCollection('COPERNICUS/S1_GRD')
  .filterBounds(aoi)
  .filterDate(YEAR + '-06-15', YEAR + '-10-31')
  .filter(ee.Filter.eq('instrumentMode', 'IW'))
  .filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VV'))
  .filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VH'))
  .filter(ee.Filter.eq('orbitProperties_pass', 'DESCENDING'))
  .select(['VV', 'VH']);

function speckleFilter(image) {
  return image.focal_median(30, 'circle', 'meters')
    .copyProperties(image, image.propertyNames());
}
var s1_filtered_lulc = s1_lulc.map(speckleFilter);
var s1_composite_lulc = s1_filtered_lulc.median().clip(aoi);
var vh_vv_ratio_lulc = s1_composite_lulc.select('VH')
  .divide(s1_composite_lulc.select('VV')).rename('VH_VV_ratio');
var s1_final_lulc = s1_composite_lulc.addBands(vh_vv_ratio_lulc);

var stack_lulc = composite_lulc.select(['B2', 'B3', 'B4', 'B8', 'B11'])
  .addBands(ndvi_lulc)
  .addBands(s1_final_lulc);

var samples_lulc = stack_lulc.sampleRegions({
  collection: training, properties: ['class'], scale: 10, tileScale: 2
});

var rf_lulc = ee.Classifier.smileRandomForest(100).train({
  features: samples_lulc, classProperty: 'class', inputProperties: stack_lulc.bandNames()
});

var classified_lulc = stack_lulc.classify(rf_lulc);

// Class 2 = Cropland (matches classNames in the LULC script:
// ['Water', 'Vegetation', 'Cropland', 'Bare Land', 'Built-up'])
var croplandMask = classified_lulc.eq(2);

Map.addLayer(croplandMask.selfMask(), {palette: ['#def033']}, 'Cropland mask ' + YEAR, false);
print('Cropland pixel area (sq km):',
  croplandMask.selfMask().multiply(ee.Image.pixelArea()).divide(1e6).reduceRegion({
    reducer: ee.Reducer.sum(), geometry: aoi.geometry(),
    scale: 100, maxPixels: 1e10, bestEffort: true, tileScale: 8
  }));

// --- FALLBACK (use only if the training asset above is unavailable):
// var croplandMask = ndvi_lulc.gte(0.35);

// ============================================================
// PART B: PER-PERIOD S2 INDICES + S1 BANDS (sub-seasonal, not yearly median)
// ============================================================
function periodS2(period) {
  var col = ee.ImageCollection('COPERNICUS/S2_HARMONIZED')
    .filterBounds(aoi)
    .filterDate(period.start, period.end)
    .linkCollection(csPlus, ['cs_cdf'])
    .map(function(img) {
      return img.updateMask(img.select('cs_cdf').gte(CS_THRESHOLD)).divide(10000);
    });

  var composite = col.median().clip(aoi);
  var nir  = composite.select('B8');
  var red  = composite.select('B4');
  var blue = composite.select('B2');
  var swir = composite.select('B11');

  var ndvi = composite.normalizedDifference(['B8', 'B4']).rename('NDVI_' + period.label);
  var ndwi = composite.normalizedDifference(['B3', 'B8']).rename('NDWI_' + period.label);
  var evi  = nir.subtract(red).multiply(2.5)
    .divide(nir.add(red.multiply(6)).subtract(blue.multiply(7.5)).add(1))
    .rename('EVI_' + period.label);
  var L = 0.5;
  var savi = nir.subtract(red).divide(nir.add(red).add(L)).multiply(1 + L)
    .rename('SAVI_' + period.label);
  var ndmi = composite.normalizedDifference(['B8', 'B11']).rename('NDMI_' + period.label);
  var msi  = swir.divide(nir).rename('MSI_' + period.label);

  return ndvi.addBands(ndwi).addBands(evi).addBands(savi).addBands(ndmi).addBands(msi);
}

function periodS1(period) {
  var s1 = ee.ImageCollection('COPERNICUS/S1_GRD')
    .filterBounds(aoi)
    .filterDate(period.start, period.end)
    .filter(ee.Filter.eq('instrumentMode', 'IW'))
    .filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VV'))
    .filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VH'))
    .filter(ee.Filter.eq('orbitProperties_pass', 'DESCENDING'))
    .select(['VV', 'VH'])
    .map(speckleFilter);

  var composite = s1.median().clip(aoi);
  var ratio = composite.select('VH').divide(composite.select('VV'));

  return composite.select('VV').rename('VV_' + period.label)
    .addBands(composite.select('VH').rename('VH_' + period.label))
    .addBands(ratio.rename('VHVV_' + period.label));
}

// --- 5. Build the full per-pixel temporal feature stack ---
var featureStack = ee.Image.cat(
  PERIODS.map(function(p) { return periodS2(p); })
).addBands(
  ee.Image.cat(PERIODS.map(function(p) { return periodS1(p); }))
).updateMask(croplandMask);

print('Feature stack bands (temporal, cropland-masked):', featureStack.bandNames());
print('Total feature bands:', featureStack.bandNames().length());

// ============================================================
// TEMPORAL DATA AVAILABILITY CHECK
// ============================================================

print('================ TEMPORAL DATA CHECK ================');

PERIODS.forEach(function(p) {

  var s2Count = ee.ImageCollection('COPERNICUS/S2_HARMONIZED')
    .filterBounds(aoi)
    .filterDate(p.start, p.end)
    .size();

  var s1Count = ee.ImageCollection('COPERNICUS/S1_GRD')
    .filterBounds(aoi)
    .filterDate(p.start, p.end)
    .filter(ee.Filter.eq('instrumentMode', 'IW'))
    .filter(ee.Filter.listContains(
      'transmitterReceiverPolarisation', 'VV'
    ))
    .filter(ee.Filter.listContains(
      'transmitterReceiverPolarisation', 'VH'
    ))
    .filter(ee.Filter.eq(
      'orbitProperties_pass', 'DESCENDING'
    ))
    .size();

  // IMPORTANT:
  // Keep EE objects separate from normal JavaScript strings.
  print(p.label, 'S2 image count:', s2Count);
  print(p.label, 'S1 image count:', s1Count);
});

// ============================================================
// PART C: UNSUPERVISED K-MEANS CLUSTERING
// ============================================================
var N_CLUSTERS = 5; // matches your 5 target crops: Soybean, Cotton, Sugarcane, Maize, Rice

var trainingSample = featureStack.sample({
  region: aoi.geometry(),
  scale: 20,
  numPixels: 10000,
  seed: 42,
  tileScale: 8,
  geometries: false
});

print('K-means training sample:', trainingSample);
print('Training sample size:', trainingSample.size());

var clusterer = ee.Clusterer.wekaKMeans(N_CLUSTERS).train(trainingSample);
var clustered = featureStack.cluster(clusterer).rename('cluster');

var clusterPal = ['#e41a1c', '#377eb8', '#4daf4a', '#ff7f00', '#984ea3',
                   '#a65628', '#f781bf', '#999999'];
Map.addLayer(clustered, {min: 0, max: N_CLUSTERS - 1, palette: clusterPal.slice(0, N_CLUSTERS)},
  'Crop clusters ' + YEAR + ' (unlabeled)');

// ============================================================
// PART D: PER-CLUSTER MEAN TEMPORAL SIGNATURES
// FIX: "Too many concurrent aggregations" happened because the old
// version called reduceRegion() once per cluster (and once per
// cluster per period for the chart) - 35+ simultaneous server calls.
// This version uses a GROUPED reducer (same pattern as the existing
// LULC script's per-class area calculation) to get ALL clusters'
// statistics in a SINGLE reduceRegion call.
// ============================================================
var clusterWithBands = featureStack.addBands(clustered);

var ndviBands = PERIODS.map(function(p) { return 'NDVI_' + p.label; });
var ndmiBands = PERIODS.map(function(p) { return 'NDMI_' + p.label; });
var vhBands   = PERIODS.map(function(p) { return 'VH_' + p.label; });
var statBands = ndviBands.concat(ndmiBands).concat(vhBands); // 15 bands, known length

// FIX for "Duplicate output name: mean":
// ee.Reducer.mean() has exactly ONE input/output. Pairing it directly with
// .group() on a 16-band image (15 stat bands + cluster) does NOT
// automatically repeat it across all 15 stat bands with unique names.
// ee.Reducer.repeat(n) is the correct tool: it creates n copies of the
// reducer, each with an AUTO-GENERATED UNIQUE output name
// ('mean', 'mean_1', 'mean_2', ...), consuming the first n bands of the
// input in order. .group() is then attached on top, using the band
// AFTER those n as the group key - still a single reduceRegion call.
var statsImage = clusterWithBands.select(statBands.concat(['cluster']));

var perClusterStats = statsImage.reduceRegion({
  reducer: ee.Reducer.mean().repeat(statBands.length).group({
    groupField: statBands.length, // index of the 'cluster' band (right after the 15 stat bands)
    groupName: 'cluster'
  }),
  geometry: aoi.geometry(),
  scale: 50,
  maxPixels: 1e10,
  bestEffort: true,
  tileScale: 8
});
print('--- Per-cluster mean signatures (NDVI, NDMI, VH x 5 periods) ---', perClusterStats);
print('Band order for the values above (in each group dictionary):', statBands);

// --- SINGLE call: per-cluster area (sq km), same grouped pattern as the
// existing LULC script (ee.Reducer.sum().group({groupField, groupName})) ---
var areaWithCluster = ee.Image.pixelArea().divide(1e6).rename('area').addBands(clustered);

var perClusterArea = areaWithCluster.reduceRegion({
  reducer: ee.Reducer.sum().group({groupField: 1, groupName: 'cluster'}),
  geometry: aoi.geometry(),
  scale: 50,
  maxPixels: 1e10,
  bestEffort: true,
  tileScale: 8
});
print('--- Per-cluster area (sq km) ---', perClusterArea);

// ============================================================
// PART H: CLUSTER SIGNATURE TABLE
// ============================================================

var signatureFeatures = [];

for (var c4 = 0; c4 < N_CLUSTERS; c4++) {

  var clusterMask4 = clustered.eq(c4);

  var signature = clusterWithBands
    .updateMask(clusterMask4)
    .select(
      ndviBands
      .concat(ndmiBands)
      .concat(vhBands)
    )
    .reduceRegion({
      reducer: ee.Reducer.mean(),
      geometry: aoi.geometry(),
      scale: 50,
      maxPixels: 1e10,
      bestEffort: true,
      tileScale: 8
    });

  signatureFeatures.push(
    ee.Feature(null, signature)
      .set('Cluster', c4)
  );
}

var signatureTable =
  ee.FeatureCollection(signatureFeatures);

print(
  '===== CLUSTER SIGNATURE TABLE =====',
  signatureTable
);

// ============================================================
// PART E: Charts - per-cluster NDVI trajectory across the season
// ============================================================

var chartFeatures = [];

for (var c3 = 0; c3 < N_CLUSTERS; c3++) {

  var clusterMask3 = clustered.eq(c3);
  var props = {
    cluster: 'Cluster ' + c3
  };

  ndviBands.forEach(function(b, i) {

    var result = clusterWithBands
      .updateMask(clusterMask3)
      .select(b)
      .reduceRegion({
        reducer: ee.Reducer.mean(),
        geometry: aoi.geometry(),
        scale: 50,
        maxPixels: 1e10,
        bestEffort: true,
        tileScale: 8
      });

    // If the cluster has no valid pixels for this period,
    // use null instead of throwing a Dictionary.get error.
    props[PERIODS[i].label] = ee.Dictionary(result).get(b, null);
  });

  chartFeatures.push(
    ee.Feature(null, props)
  );
}

var chartFC = ee.FeatureCollection(chartFeatures);

print(
  ui.Chart.feature.byFeature({
    features: chartFC,
    xProperty: 'cluster',
    yProperties: PERIODS.map(function(p) {
      return p.label;
    })
  })
  .setChartType('ColumnChart')
  .setOptions({
    title: 'Per-cluster mean NDVI by period, ' + YEAR +
           ' (use to label clusters by crop calendar)',
    hAxis: {
      title: 'Cluster'
    },
    vAxis: {
      title: 'Mean NDVI'
    },
    isStacked: false
  })
);


      
// ============================================================
// PART F: Export the cluster map for further inspection / manual labeling
// ============================================================
Export.image.toDrive({
  image: clustered,
  description: 'CropClusters_' + YEAR + '_Nagpur',
  folder: 'GEE_exports',
  region: aoi.geometry(),
  scale: 20,
  maxPixels: 1e10
});

// --- 7. Legend ---
var legend = ui.Panel({style: {position: 'bottom-left', padding: '8px'}});
legend.add(ui.Label('Crop Clusters (UNLABELED) - ' + YEAR, {fontWeight: 'bold', fontSize: '13px'}));
legend.add(ui.Label('Compare printed per-cluster NDVI/NDMI/VH signatures',
  {fontSize: '10px', color: '666666', margin: '2px 0'}));
legend.add(ui.Label('against documented crop calendars to assign crop names.',
  {fontSize: '10px', color: '666666', margin: '2px 0 8px 0'}));
Map.add(legend);