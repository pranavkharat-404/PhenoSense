# Google Earth Engine scripts

Run in the GEE Code Editor (https://code.earthengine.google.com), in this order.

## Pipeline

0. **LULC training points**: `00_lulc_training_points.js`
   441 hand-labelled reference points/rectangles in 5 classes
   (0 Water 83, 1 Vegetation 92, 2 Cropland 99, 3 Bare land 88, 4 Built-up 79).
   Exports the asset `LULC_points_v3_new`.

1. **LULC classification + cropland masking**: `01_lulc_rf_cropland_mask.js`
   Random Forest (100 trees) on a Jun–Oct 2023 Sentinel-2 + Sentinel-1 composite
   (B2, B3, B4, B8, B11, NDVI, NDWI, NDBI, VV, VH, VH/VV), trained on `LULC_points_v3_new`
   with an 80/20 split of reference points for validation.
   Keeps class 2 (Cropland) and exports it at 30 m as the asset
   `PhenoSense_Nagpur_CroplandMask_2023`.

2. **Band stacking + training samples**: `02_band_stack_training_samples.js`
   For each month (Jun to mid-Nov 2025), 15 bands:
   B2, B3, B4, B5, B6, B7, B8, B8A, B11, B12, EVI2, NDRe2, VV, VH, Diff
   giving 6 × 15 = 90 bands.
   - Sentinel-2 SR, cloud mask: Cloud Score+ (cs_cdf ≥ 0.6), monthly median
   - Cloudy gaps filled by linear interpolation in time (QA report printed at field points)
   - Sentinel-1 GRD (IW, descending), monthly median in dB
   - Masked to cropland using the asset from step 1

   Samples the stack at the 307 GPS field points (`nagpur_kharif_ground_truth`) and gives
   `PhenoSense_Kharif2025_all.csv`, which is split in Python (grouped by location) into
   `data/train_final.csv` and `data/val_final.csv`.

3. **Tile export, 10 m**: `03_export_PS10B_10m.js`
   Same 90-band stack, int16 (reflectance/indices × 10000, dB × 100, nodata = -32768),
   EPSG:32644, 30 km tiles → 20 × `PS10B_R*_C*` in Drive folder `PhenoSense_tiles10_big`.
   Used to map the whole district (final crop type map).

4. **Tile export, 30 m**: `04_export_PS30_30m.js`
   Same stack and format at 30 m → 20 × `PS30_R*_C*` in Drive folder `PhenoSense_tiles30_big`.
   Used for the texture experiment and the July edge check.

5. **Crop clustering (exploratory)**: `05_crop_clusters_kmeans_2023.js`
   Unsupervised k-means (5 clusters) on 10 overlapping 30-day windows of 2023
   (NDVI, NDWI, EVI, SAVI, NDMI, MSI + VV, VH, VH/VV), on cropland pixels.
   Output: `CropClusters_2023_Nagpur` → Drive folder `GEE_exports`, plus per-cluster
   signatures for labelling against crop calendars.
   Done before field data was available; the final crop map uses supervised
   classification (see `colab/`).

6. **Test tile, 10 m**: `06_export_PS10_test_tile_R3C5.js`
   Same 90-band stack for one 15 km tile → `PS10_R3_C5` in Drive folder `PhenoSense_tiles10`.
   Used in `colab/2_10m_tile.ipynb` to compare 10 m and 30 m predictions on the same area;
   run before the full 20-tile export (step 3).

7. **Moisture-stress screening (exploratory)**: `07_moisture_stress_screening_zscore.js`
   Season NDVI + NDMI (Sentinel-2) vs 2019–2024 baseline as z-scores → 3 stress classes,
   checked against ERA5-Land soil-moisture anomaly.
   Outputs `PhenoSense_SatelliteStress_2025_100m` and `PhenoSense_StressValidation_2025`
   (12 km) → Drive folder `PhenoSense_M2`.
   First version of the stress map; the final Model 2 uses 10-day NDWI anomalies
   (see `colab/5_Model2.ipynb`).

8. **Test tile, 30 m**: `08_export_PS30_test_tile_r3c5.js`
   First test of the 90-band stack: one 15 km tile at 30 m → `PhenoSense30_r3_c5` in Drive
   folder `PhenoSense_tiles30`. Classified with Presto in `colab/1_Model_Training_Presto.ipynb`
   (`class_r3_c5.tif`), and compared with the 10 m test tile (step 6) in `colab/2_10m_tile.ipynb`.

Model 2 (moisture stress) exports its own inputs from Python in `colab/5_Model2.ipynb`
(`PS_M2_TS`, `PS_M2_S1`, `PS_M2_CLIM`), using the same cropland mask asset.

## Assets used (project `nagar-vani-490005`)
- `LULC_points_v3_new`: LULC reference points (step 0 → step 1)
- `PhenoSense_Nagpur_CroplandMask_2023`: cropland mask (step 1 → steps 2–4, Model 2)
- `nagpur_kharif_ground_truth`: 307 GPS field points with crop labels (step 2)
- Boundary: `FAO/GAUL/2015/level2` (Maharashtra → Nagpur)

Backups of these assets are in `../data/`.
