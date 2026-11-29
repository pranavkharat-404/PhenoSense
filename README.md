# PhenoSense

Crop type mapping and moisture-stress monitoring for **Nagpur district, Maharashtra**,
Kharif season 2025, using free satellite data (Sentinel-1, Sentinel-2, CHIRPS, ERA5-Land, MODIS),
Google Earth Engine and Google Colab.

## What it does
1. **Cropland mask:** Random Forest land-cover map (2023) → cropland only.
2. **Model 1, crop type (10 m):** cotton, rice, soybean, tur from a 6-month, 90-band
   Sentinel-1/2 time series, trained on 293 GPS field points.
3. **Model 2, crop status (30 m):** crop calendar (sowing, peak, maturity), moisture stress,
   crop water requirement, and a Bi-LSTM early warning of stress.

## Key results
| | Value |
|---|---|
| Final crop map | 10 m, 5,309 km² of cropland |
| Area | cotton 45%, rice 22%, tur 20%, soybean 13% |
| Accuracy (61 independent test points) | 62.3%, Kappa 0.43, macro-F1 0.50 |
| Per-crop F1 | cotton 0.78, rice 0.78, tur 0.32, soybean 0.13 |

## Repository structure
- `gee/`: Google Earth Engine scripts (JavaScript, Code Editor), steps 00–08
- `colab/`: Python notebooks (Google Colab), notebooks 1–5
- `data/`: field-point tables and backups of GEE assets

See `gee/README.md` and `colab/README.md` for what each file does.

## How to run
1. **GEE (Code Editor):** run `gee/00` → `01` → `02` → `03` / `04`.
   Assets are in project `nagar-vani-490005` and are shared read-only; to run under another
   account, change the asset paths and `ee.Initialize(project=...)` to your own project.
2. **Colab:** mount Google Drive and run `colab/1` → `2` → `3` → `4` → `5`.
   The notebooks read the GEE exports from Drive folders under `/content/drive/MyDrive/`
   (e.g. `PhenoSense_backup`, `PhenoSense_tiles10_big`, `PhenoSense_tiles30_big`, `PhenoSense_M2`).
   GEE exports take hours; the notebooks' saved outputs show the results without re-running.

## Data sources
Sentinel-2 SR with Cloud Score+, Sentinel-1 GRD, CHIRPS daily rainfall, ERA5-Land soil moisture,
MODIS MOD16A2GF PET, FAO GAUL district boundary, and 307 GPS field points collected for Kharif 2025.
