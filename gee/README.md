# Google Earth Engine scripts

Run in the GEE Code Editor (https://code.earthengine.google.com), in this order.

## Pipeline

1. **LULC classification**: `01_lulc_rf_cropland_mask.js`
   Random Forest land-cover map (Water, Vegetation, Cropland, Bare land, Built-up)
   from a Sentinel-2 + Sentinel-1 Kharif composite, trained on hand-labelled points.

2. **Cropland masking**: same script
   Keeps class 2 (Cropland) and exports it as the asset
   `PhenoSense_Nagpur_CroplandMask_2023`.

3. **Band stacking**: `02_export_PS10B_10m.js` / `03_export_PS30_30m.js`
   For each month (Jun to mid-Nov 2025), 15 bands:
   B2, B3, B4, B5, B6, B7, B8, B8A, B11, B12, EVI2, NDRe2, VV, VH, Diff
   giving 6 × 15 = 90 bands.
   - Sentinel-2 SR, cloud mask: Cloud Score+ (cs_cdf ≥ 0.6), monthly median
   - Cloudy gaps filled by linear interpolation in time
   - Sentinel-1 GRD (IW, descending), monthly median in dB
   - Masked to cropland using the asset from step 2

4. **Tile export**: same scripts
   int16 (reflectance/indices × 10000, dB × 100, nodata = -32768), EPSG:32644, 30 km tiles
   - `PS10B_R*_C*` at 10 m → Drive folder `PhenoSense_tiles10_big` (final crop map)
   - `PS30_R*_C*` at 30 m → Drive folder `PhenoSense_tiles30_big` (texture test, edge check)

## Assets used
- `projects/nagar-vani-490005/assets/PhenoSense_Nagpur_CroplandMask_2023`
- `projects/nagar-vani-490005/assets/LULC_training_points_v2`
- Boundary: `FAO/GAUL/2015/level2` (Maharashtra → Nagpur)
