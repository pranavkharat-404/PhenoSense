// ============================================================
// PHENOSENSE - NAGPUR DISTRICT
// LULC CLASSIFICATION 2023
// SENTINEL-2 + SENTINEL-1
// RANDOM FOREST CLASSIFICATION
//
// Pipeline step 1 + 2: LULC classification and cropland masking
// Input  : training points asset LULC_points_v3_new
//          (5 classes: 0 Water, 1 Vegetation, 2 Cropland, 3 Bare land, 4 Built-up)
// Output : asset PhenoSense_Nagpur_CroplandMask_2023 (class 2 only, 30 m)
// Used by: 02_band_stack_training_samples.js, 03_export_PS10B_10m.js,
//          04_export_PS30_30m.js and Model 2
//          exports in 5_Model2.ipynb (all pixels outside cropland are masked)
// No Code Editor imports are needed; all inputs are loaded from assets.
//
// FINAL LULC VERSION
//
// IMPORTANT:
// - 15% S2 cloud probability
// - Descending Sentinel-1 orbit
// - 80/20 reference-feature split
// - Validation pixels extracted separately
// - 100-tree Random Forest
// - Full-resolution classified map is NOT rendered directly
//   to avoid Earth Engine restricted-mode memory errors.
// ============================================================


// ============================================================
// PART A — STUDY AREA
// ============================================================

var aoi = ee.FeatureCollection(
  'FAO/GAUL/2015/level2'
)
.filter(
  ee.Filter.eq(
    'ADM1_NAME',
    'Maharashtra'
  )
)
.filter(
  ee.Filter.eq(
    'ADM2_NAME',
    'Nagpur'
  )
);

Map.centerObject(aoi, 9);


// District boundary
// Kept OFF initially to reduce map-tile requests.

Map.addLayer(
  aoi.style({
    color: 'red',
    fillColor: '00000000',
    width: 2
  }),
  {},
  'Nagpur District Boundary',
  false
);


// ============================================================
// PART B — SENTINEL-2
// ============================================================

// Cloud probability threshold = 15%

function maskCloud(img) {

  var mask =
    img.select('MSK_CLDPRB')
      .lt(15);

  return img
    .updateMask(mask)
    .divide(10000)
    .copyProperties(
      img,
      ['system:time_start']
    );
}


var s2 =
  ee.ImageCollection(
    'COPERNICUS/S2_SR_HARMONIZED'
  )
  .filterBounds(aoi)
  .filterDate(
    '2023-06-15',
    '2023-10-31'
  )
  .filter(
    ee.Filter.lt(
      'CLOUDY_PIXEL_PERCENTAGE',
      60
    )
  )
  .map(maskCloud);


print(
  'Number of Sentinel-2 images used:',
  s2.size()
);


// ============================================================
// SENTINEL-2 MEDIAN COMPOSITE
// ============================================================

var composite =
  s2
  .median()
  .clip(aoi);


print(
  'Sentinel-2 Composite:',
  composite
);


// ============================================================
// PART C — SENTINEL-2 INDICES
// ============================================================


// -------------------------
// NDVI
// -------------------------

var ndvi =
  composite
  .normalizedDifference([
    'B8',
    'B4'
  ])
  .rename('NDVI');


// -------------------------
// NDWI
// -------------------------

var ndwi =
  composite
  .normalizedDifference([
    'B3',
    'B8'
  ])
  .rename('NDWI');


// -------------------------
// NDBI
// -------------------------

var ndbi =
  composite
  .normalizedDifference([
    'B11',
    'B8'
  ])
  .rename('NDBI');


// ============================================================
// PART D — SENTINEL-1
// ============================================================

var s1 =
  ee.ImageCollection(
    'COPERNICUS/S1_GRD'
  )
  .filterBounds(aoi)
  .filterDate(
    '2023-06-15',
    '2023-10-31'
  )
  .filter(
    ee.Filter.eq(
      'instrumentMode',
      'IW'
    )
  )
  .filter(
    ee.Filter.listContains(
      'transmitterReceiverPolarisation',
      'VV'
    )
  )
  .filter(
    ee.Filter.listContains(
      'transmitterReceiverPolarisation',
      'VH'
    )
  );


// ============================================================
// SENTINEL-1 ORBIT CHECK
// ============================================================

var s1_asc =
  s1.filter(
    ee.Filter.eq(
      'orbitProperties_pass',
      'ASCENDING'
    )
  );


var s1_desc =
  s1.filter(
    ee.Filter.eq(
      'orbitProperties_pass',
      'DESCENDING'
    )
  );


print(
  'Sentinel-1 Ascending image count:',
  s1_asc.size()
);


print(
  'Sentinel-1 Descending image count:',
  s1_desc.size()
);


// ============================================================
// SELECT DESCENDING ORBIT
// ============================================================

var s1_selected =
  s1_desc.select([
    'VV',
    'VH'
  ]);


// ============================================================
// SPECKLE FILTER
// ============================================================

function speckleFilter(image) {

  return image
    .focal_median(
      30,
      'circle',
      'meters'
    )
    .copyProperties(
      image,
      image.propertyNames()
    );
}


var s1_filtered =
  s1_selected.map(
    speckleFilter
  );


// ============================================================
// SENTINEL-1 MEDIAN COMPOSITE
// ============================================================

var s1_composite =
  s1_filtered
  .median()
  .clip(aoi);


// ============================================================
// SENTINEL-1 VH/VV RATIO
// ============================================================

var vh_vv_ratio =
  s1_composite
  .select('VH')
  .divide(
    s1_composite.select('VV')
  )
  .rename(
    'VH_VV_ratio'
  );


// ============================================================
// FINAL SENTINEL-1 STACK
// ============================================================

var s1_final =
  s1_composite
  .addBands(
    vh_vv_ratio
  );


print(
  'Sentinel-1 bands:',
  s1_final.bandNames()
);


// ============================================================
// PART E — FINAL LULC FEATURE STACK
// ============================================================

var stack =
  composite
  .select([
    'B2',
    'B3',
    'B4',
    'B8',
    'B11'
  ])
  .addBands(ndvi)
  .addBands(ndwi)
  .addBands(ndbi)
  .addBands(s1_final);


print(
  'Final LULC Feature Stack:',
  stack.bandNames()
);


// ============================================================
// PART F — OPTIONAL VISUALIZATION
// ============================================================

// These are OFF initially.
// Turn them on manually only if needed.


Map.addLayer(
  composite,
  {
    bands: [
      'B4',
      'B3',
      'B2'
    ],
    min: 0,
    max: 0.3
  },
  'True Colour 2023',
  false
);


// NDVI

var ndviPalette = [
  '#a50026',
  '#d73027',
  '#fee08b',
  '#d9ef8b',
  '#66bd63',
  '#006837'
];


Map.addLayer(
  ndvi,
  {
    min: 0,
    max: 0.8,
    palette: ndviPalette
  },
  'NDVI 2023',
  false
);


// NDWI

Map.addLayer(
  ndwi,
  {
    min: -0.5,
    max: 0.7,
    palette: [
      'brown',
      'yellow',
      'white',
      'cyan',
      'blue'
    ]
  },
  'NDWI 2023',
  false
);


// NDBI

Map.addLayer(
  ndbi,
  {
    min: -0.5,
    max: 0.5,
    palette: [
      'blue',
      'white',
      'red'
    ]
  },
  'NDBI 2023',
  false
);


// Sentinel-1 VV

Map.addLayer(
  s1_final.select('VV'),
  {
    min: -25,
    max: 0
  },
  'Sentinel-1 VV',
  false
);


// Sentinel-1 VH

Map.addLayer(
  s1_final.select('VH'),
  {
    min: -25,
    max: 0
  },
  'Sentinel-1 VH',
  false
);


// ============================================================
// PART G — LULC TRAINING DATA
// ============================================================

var TRAINING_ASSET =
  'projects/nagar-vani-490005/assets/LULC_points_v3_new';


var training =
  ee.FeatureCollection(
    TRAINING_ASSET
  );


print(
  '=========================================='
);

print(
  'TRAINING DATA VERIFICATION'
);

print(
  '=========================================='
);


print(
  'Training asset being used:',
  TRAINING_ASSET
);


print(
  'Total reference features:',
  training.size()
);


print(
  'Reference features per class:',
  training.aggregate_histogram(
    'class'
  )
);


// ============================================================
// PART H — PROPER 80/20 REFERENCE SPLIT
// ============================================================
//
// IMPORTANT:
// Split reference features BEFORE extracting pixels.
//
// 80% = training reference features
// 20% = independent validation reference features
// ============================================================

var trainingWithRandom =
  training.randomColumn(
    'random',
    42
  );


var trainingFeatures =
  trainingWithRandom.filter(
    ee.Filter.lt(
      'random',
      0.80
    )
  );


var validationFeatures =
  trainingWithRandom.filter(
    ee.Filter.gte(
      'random',
      0.80
    )
  );


print(
  'Training reference features:',
  trainingFeatures.size()
);


print(
  'Validation reference features:',
  validationFeatures.size()
);


print(
  'Training reference class distribution:',
  trainingFeatures.aggregate_histogram(
    'class'
  )
);


print(
  'Validation reference class distribution:',
  validationFeatures.aggregate_histogram(
    'class'
  )
);


// ============================================================
// PART I — EXTRACT TRAINING PIXELS
// ============================================================

var trainSet =
  stack.sampleRegions({

    collection:
      trainingFeatures,

    properties: [
      'class'
    ],

    scale: 10,

    tileScale: 4

  });


print(
  'Training pixel samples:',
  trainSet.size()
);


// ============================================================
// EXTRACT VALIDATION PIXELS
// ============================================================

var testSet =
  stack.sampleRegions({

    collection:
      validationFeatures,

    properties: [
      'class'
    ],

    scale: 10,

    tileScale: 4

  });


print(
  'Validation pixel samples:',
  testSet.size()
);


// ============================================================
// PART J — RANDOM FOREST CLASSIFIER
// ============================================================

var rf =
  ee.Classifier.smileRandomForest({

    numberOfTrees: 100,

    seed: 42

  })
  .train({

    features:
      trainSet,

    classProperty:
      'class',

    inputProperties:
      stack.bandNames()

  });


print(
  'Random Forest classifier:',
  rf
);


// ============================================================
// PART K — CLASSIFY NAGPUR
// ============================================================

var classified =
  stack.classify(
    rf
  );


// ============================================================
// PART L — LULC CLASSES
// ============================================================

var classNames = [
  'Water',
  'Vegetation',
  'Cropland',
  'Bare Land',
  'Built-up'
];


var lulcPalette = [
  '#0b4f9e',
  '#1a7a2e',
  '#def033',
  '#000000',
  '#ec1717'
];


// ============================================================
// PART M — MEMORY-SAFE LULC MAP DISPLAY
// ============================================================

// Set a valid projection only for visualization.
// The original classified image is NOT changed.

var classifiedDisplay =
  classified.setDefaultProjection({
    crs: 'EPSG:32644',
    scale: 30
  });

Map.addLayer(
  classifiedDisplay,
  {
    min: 0,
    max: 4,
    palette: lulcPalette
  },
  'LULC Classification 2023',
  true
);


// ============================================================
// PART N — CROPLAND MASK
// ============================================================
//
// Class 2 = Cropland
//
// Original 10 m mask is preserved.
// Only the DISPLAY version is reduced.
// ============================================================

var croplandMask =
  classified
  .eq(2)
  .selfMask()
  .rename(
    'Cropland'
  );


print(
  'Cropland mask:',
  croplandMask
);


// Memory-safe display version

var croplandDisplay =
  classifiedDisplay
  .eq(2)
  .selfMask();


Map.addLayer(
  croplandDisplay,
  {
    palette: [
      '#def033'
    ]
  },
  'Cropland Mask',
  true
);


// ============================================================
// PART O — INDEPENDENT VALIDATION
// ============================================================

var validated =
  testSet.classify(
    rf
  );


var confusionMatrix =
  validated.errorMatrix(
    'class',
    'classification'
  );


print(
  '=========================================='
);

print(
  'INDEPENDENT ACCURACY ASSESSMENT'
);

print(
  '=========================================='
);


print(
  'Confusion Matrix:',
  confusionMatrix
);


print(
  'Overall Accuracy:',
  confusionMatrix.accuracy()
);


print(
  'Kappa Coefficient:',
  confusionMatrix.kappa()
);


print(
  'Producer Accuracy:',
  confusionMatrix.producersAccuracy()
);


print(
  'User Accuracy:',
  confusionMatrix.consumersAccuracy()
);


// ============================================================
// PART P — AREA CALCULATION
// ============================================================

var areaImage =
  ee.Image.pixelArea()
  .divide(1e6)
  .addBands(
    classified
  );


var areaStats =
  areaImage.reduceRegion({

    reducer:
      ee.Reducer.sum().group({

        groupField: 1,

        groupName: 'class'

      }),

    geometry:
      aoi.geometry(),

    scale: 500,

    maxPixels: 1e9,

    bestEffort: true,

    tileScale: 8

  });


print(
  'Area by LULC class (sq km):',
  areaStats
);


// ============================================================
// PART Q — VARIABLE IMPORTANCE
// ============================================================

var importance =
  ee.Dictionary(
    rf.explain()
      .get('importance')
  );


print(
  'Variable Importance:',
  importance
);


// ============================================================
// PART R — LEGEND
// ============================================================

var legend =
  ui.Panel({
    style: {
      position:
        'bottom-left',

      padding:
        '8px'
    }
  });


legend.add(
  ui.Label(
    'LULC Classes',
    {
      fontWeight:
        'bold',

      fontSize:
        '14px',

      margin:
        '0 0 6px 0'
    }
  )
);


for (
  var i = 0;
  i < 5;
  i++
) {

  var colorBox =
    ui.Label(
      '',
      {
        backgroundColor:
          lulcPalette[i],

        padding:
          '8px',

        margin:
          '0 4px 4px 0'
      }
    );


  var description =
    ui.Label(
      classNames[i],
      {
        margin:
          '0 0 4px 6px'
      }
    );


  var row =
    ui.Panel({
      widgets: [
        colorBox,
        description
      ],

      layout:
        ui.Panel.Layout.Flow(
          'horizontal'
        )
    });


  legend.add(row);
}


// Keep legend OFF initially.
// Uncomment the next line if you want it.


// Map.add(legend);


// ============================================================
// PART S — PNG DOWNLOAD URL
// ============================================================
//
// This is only a thumbnail URL.
// It does not export the original classified asset.
// ============================================================

var thumbnail =
  classified.visualize({

    min: 0,

    max: 4,

    palette:
      lulcPalette

  });


print(
  'LULC Map Download URL:',

  thumbnail.getThumbURL({

    dimensions:
      1600,

    region:
      aoi.geometry(),

    format:
      'png'

  })
);


// ============================================================
// FINAL OUTPUT
// ============================================================

print(
  '=========================================='
);

print(
  'LULC CLASSIFICATION COMPLETE'
);

print(
  '=========================================='
);


print(
  'Training asset:',
  TRAINING_ASSET
);


print(
  'Classes:',
  classNames
);


print(
  'Cropland class:',
  2
);


print(
  '=========================================='
);

// ============================================================
// EXPORT FINAL CROPLAND MASK
// Class 2 = Cropland
// ============================================================

var finalCroplandMask = classified
  .eq(2)
  .selfMask()
  .rename('cropland');

Map.addLayer(
  finalCroplandMask,
  {
    palette: ['00FF00']
  },
  'FINAL CROPLAND MASK',
  true
);


// ============================================================
// EXPORT TO ASSET
// ============================================================

Export.image.toAsset({
  image: finalCroplandMask,
  description: 'PhenoSense_Nagpur_CroplandMask_2023',
  assetId: 'projects/nagar-vani-490005/assets/PhenoSense_Nagpur_CroplandMask_2023',
  region: aoi.geometry(),
  scale: 30,
  maxPixels: 1e13
});
