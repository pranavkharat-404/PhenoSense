# Colab notebooks

Run in Google Colab with Google Drive mounted. Inputs come from the GEE exports (see `../gee/`)
and are read from Drive folders under `/content/drive/MyDrive/`.

## 1_Model_Training_Presto.ipynb
Data preparation and Presto baseline for Model 1 (crop type).
- **Train/val split:** reads `PhenoSense_Kharif2025_all.csv` (GEE step 02, 307 field points),
  drops 14 points with conflicting labels (→ 293), groups nearby points into location clusters
  and splits by cluster → `train_final.csv` (232) / `val_final.csv` (61), `dropped_conflicts.csv`.
- **Presto:** pretrained Presto encoder (nasaharvest/presto) embeddings + classifier head,
  grouped cross-validation, confusion matrix → `presto_embeddings.npz`,
  `phenosense_final_head.pt`, `final_cv_summary.csv`, `final_cv_confusion.csv`, `final_cv_per_class.csv`.
- **Mapping at 30 m:** test tile `PhenoSense30_r3_c5.tif` (GEE step 08) → `class_r3_c5.tif`;
  all 20 `PS30_*.tif` tiles (GEE step 04) → `Nagpur_Kharif2025_crop_map_30m.tif`, `class_area_stats.csv`.
- Drive folders: `PhenoSense_backup`, `PhenoSense_tiles30`, `PhenoSense_tiles30_big`, `PhenoSense_class_tiles`.
