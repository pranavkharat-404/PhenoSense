// ============================================================
// Pipeline step 7 (exploratory): moisture-stress screening, Kharif 2025
//
// Whole-season (Jun-Nov) Sentinel-2 NDVI + NDMI compared with the 2019-2024
// baseline as z-scores; stress class 0 normal / 1 mild (z <= -1) / 2 severe (z <= -1.5).
// Checked against ERA5-Land monthly soil-moisture anomaly.
// Outputs -> Drive folder PhenoSense_M2:
//   PhenoSense_SatelliteStress_2025_100m.tif  (NDVI_z, NDMI_z, combined_z, class; 100 m)
//   PhenoSense_StressValidation_2025.tif      (same, averaged to 12 km + ERA5 anomaly)
// Note: first version of the stress map. The final Model 2 (notebooks/5_Model2.ipynb)
//       uses 10-day NDWI anomalies within each pixel's growing season instead;
//       these outputs are not inputs to it.
// ============================================================

/************************************************************
 PHENOSENSE: KHARIF 2025 MOISTURE-STRESS SCREENING
 Study area: Nagpur district, Maharashtra
 Target: June-November 2025
 Baseline: June-November, 2019-2024
 Satellite: Sentinel-2 SR Harmonized
 Reference: ERA5-Land monthly soil water, layer 1
************************************************************/

// ---------------- 1. PARAMETERS ----------------

var TARGET_YEAR = 2025;
var BASELINE_YEARS = [2019, 2020, 2021, 2022, 2023, 2024];
var START_MONTH = 6;
var END_MONTH = 12;
var EXPORT_FOLDER = "PhenoSense_M2";

var EXPORT_CRS = "EPSG:32644";
var VALIDATION_SCALE = 12000;
var SATELLITE_SCALE = 100;

// ---------------- 2. STUDY AREA ----------------

var districts = ee.FeatureCollection("FAO/GAUL/2015/level2")
  .filter(ee.Filter.eq("ADM0_NAME", "India"))
  .filter(ee.Filter.eq("ADM1_NAME", "Maharashtra"))
  .filter(ee.Filter.eq("ADM2_NAME", "Nagpur"));

var aoi = districts.geometry();

Map.centerObject(aoi, 8);
Map.addLayer(aoi, {color: "yellow"}, "Nagpur boundary", false);
print("Study area feature count:", districts.size());

// ---------------- 3. SENTINEL-2 PROCESSING ----------------

function maskS2(image) {
  var scl = image.select("SCL");

  var mask = scl.neq(3)
    .and(scl.neq(8))
    .and(scl.neq(9))
    .and(scl.neq(10))
    .and(scl.neq(11));

  return image.updateMask(mask)
    .select(["B4", "B8", "B11"])
    .multiply(0.0001)
    .copyProperties(image, ["system:time_start"]);
}

function getS2Season(year) {
  var start = ee.Date.fromYMD(year, START_MONTH, 1);
  var end = ee.Date.fromYMD(year, END_MONTH, 1);

  var collection = ee.ImageCollection(
      "COPERNICUS/S2_SR_HARMONIZED"
    )
    .filterBounds(aoi)
    .filterDate(start, end)
    .filter(ee.Filter.lte("CLOUDY_PIXEL_PERCENTAGE", 80))
    .map(maskS2);

  var composite = collection.median();

  var ndvi = composite
    .normalizedDifference(["B8", "B4"])
    .rename("NDVI");

  var ndmi = composite
    .normalizedDifference(["B8", "B11"])
    .rename("NDMI");

  return ndvi.addBands(ndmi)
    .clip(aoi)
    .set("year", year)
    .set("image_count", collection.size());
}

// ---------------- 4. TARGET AND BASELINE ----------------

var baselineS2 = ee.ImageCollection.fromImages(
  BASELINE_YEARS.map(function(year) {
    return getS2Season(year);
  })
);

var targetS2 = getS2Season(TARGET_YEAR);

print("Baseline image counts:",
  baselineS2.aggregate_array("image_count"));
print("Target image count:", targetS2.get("image_count"));

// ---------------- 5. BASELINE STATISTICS ----------------

var baselineMean = baselineS2.mean()
  .rename(["NDVI", "NDMI"]);

var baselineStd = baselineS2.reduce(ee.Reducer.stdDev());

var ndviStd = baselineStd.select("NDVI_stdDev");
var ndmiStd = baselineStd.select("NDMI_stdDev");

// ---------------- 6. SATELLITE ANOMALIES ----------------

var ndviZ = targetS2.select("NDVI")
  .subtract(baselineMean.select("NDVI"))
  .divide(ndviStd.max(0.02))
  .rename("NDVI_anomaly_z");

var ndmiZ = targetS2.select("NDMI")
  .subtract(baselineMean.select("NDMI"))
  .divide(ndmiStd.max(0.02))
  .rename("NDMI_anomaly_z");

var combinedZ = ndviZ.add(ndmiZ)
  .divide(2)
  .rename("combined_anomaly_z");

var satelliteClass = combinedZ.expression(
  "z <= -1.5 ? 2 : (z <= -1.0 ? 1 : 0)",
  {z: combinedZ}
).rename("satellite_screening_class")
 .toFloat();

// ---------------- 7. ERA5-LAND REFERENCE ----------------

var era5 = ee.ImageCollection("ECMWF/ERA5_LAND/MONTHLY_AGGR")
  .filterBounds(aoi)
  .filter(ee.Filter.calendarRange(
    START_MONTH, END_MONTH - 1, "month"
  ))
  .select("volumetric_soil_water_layer_1");

function getSoilSeason(year) {
  return era5
    .filter(ee.Filter.calendarRange(year, year, "year"))
    .mean()
    .rename("soil_water")
    .set("year", year);
}

var baselineSoil = ee.ImageCollection.fromImages(
  BASELINE_YEARS.map(function(year) {
    return getSoilSeason(year);
  })
);

var soilMean = baselineSoil.mean();

var soilStd = baselineSoil
  .reduce(ee.Reducer.stdDev())
  .rename("soil_water_stdDev");

var targetSoil = getSoilSeason(TARGET_YEAR);

var soilZ = targetSoil
  .subtract(soilMean)
  .divide(soilStd.max(0.005))
  .rename("ERA5_soil_moisture_anomaly_z");

var soilReference = soilZ.lt(-1)
  .rename("ERA5_dry_reference")
  .toFloat();

// ---------------- 8. EXPLICIT DEFAULT PROJECTIONS ----------------

// Establish explicit projections before reduceResolution.
// Sentinel-2 B8 is 10 m; the indices inherit its grid here.
var s2Projection = ee.Image(
  ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
    .filterBounds(aoi)
    .filterDate("2025-06-01", "2025-12-01")
    .first()
).select("B8").projection();

var satelliteFine = ndviZ
  .addBands(ndmiZ)
  .addBands(combinedZ)
  .addBands(satelliteClass)
  .setDefaultProjection(s2Projection);

// Aggregate continuous indicators and the screening-class fraction
// to the coarse validation grid.
var satelliteCoarse = satelliteFine
  .reduceResolution({
    reducer: ee.Reducer.mean(),
    maxPixels: 65535
  })
  .reproject({
    crs: EXPORT_CRS,
    scale: VALIDATION_SCALE
  })
  .clip(aoi);

// Force every band to Float32.
var validationStack = satelliteCoarse
  .addBands(soilZ)
  .addBands(soilReference)
  .clip(aoi)
  .toFloat();

// ---------------- 9. MAP DISPLAY ----------------

Map.addLayer(
  combinedZ.clip(aoi),
  {
    min: -2,
    max: 2,
    palette: ["8c2d04", "fdae6b", "ffffbf", "a1d99b", "238443"]
  },
  "Combined satellite anomaly"
);

Map.addLayer(
  soilZ.clip(aoi),
  {
    min: -2,
    max: 2,
    palette: ["b2182b", "ef8a62", "f7f7f7", "67a9cf", "2166ac"]
  },
  "ERA5 soil-water anomaly",
  false
);

Map.addLayer(
  satelliteClass.clip(aoi),
  {
    min: 0,
    max: 2,
    palette: ["238443", "fdae61", "d7191c"]
  },
  "Satellite screening classes"
);

// ---------------- 10. EXPORT VALIDATION GRID ----------------

Export.image.toDrive({
  image: validationStack,
  description: "PhenoSense_StressValidation_2025",
  folder: EXPORT_FOLDER,
  fileNamePrefix: "PhenoSense_StressValidation_2025",
  region: aoi,
  crs: EXPORT_CRS,
  scale: VALIDATION_SCALE,
  maxPixels: 1e13,
  fileFormat: "GeoTIFF"
});

// ---------------- 11. EXPORT SATELLITE ANOMALIES ----------------

var satelliteOutput = ndviZ
  .addBands(ndmiZ)
  .addBands(combinedZ)
  .addBands(satelliteClass)
  .clip(aoi)
  .toFloat();

Export.image.toDrive({
  image: satelliteOutput,
  description: "PhenoSense_SatelliteStress_2025_100m",
  folder: EXPORT_FOLDER,
  fileNamePrefix: "PhenoSense_SatelliteStress_2025_100m",
  region: aoi,
  crs: EXPORT_CRS,
  scale: SATELLITE_SCALE,
  maxPixels: 1e13,
  fileFormat: "GeoTIFF"
});

// ---------------- 12. DIAGNOSTICS ----------------

print("Satellite bands:", satelliteOutput.bandNames());
print("Validation bands:", validationStack.bandNames());
print("Satellite projection:", s2Projection);
print("Export tasks created. Start them from the Tasks tab.");
