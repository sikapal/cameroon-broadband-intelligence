"""Build the 2025 department feature table for Phase 3 (one row per department)."""
from pathlib import Path
import numpy as np
import pandas as pd
import geopandas as gpd
import yaml

ROOT = Path(__file__).resolve().parent.parent
with open(ROOT / "config.yaml", encoding="utf-8") as f:
    config = yaml.safe_load(f)
PROC = ROOT / config["paths"]["processed"]
INTERIM = ROOT / config["paths"]["interim"]

YEAR = 2025
CAPITALS = ["Wouri", "Mfoundi", "Vina", "Lom-et-Djérem", "Diamaré",
            "Bénoué", "Mezam", "Mifi", "Mvila", "Fako"]       # the 10 regional capitals
LAYER = {"fixed": "wifi", "mobile": "cell"}

depy = pd.read_parquet(PROC / "departments_yearly.parquet")
d = depy[depy["year"] == YEAR].copy()
d["load_ratio"] = d["avg_lat_down_ms"] / d["avg_lat_ms"]
d["tests_per_device"] = d["tests"] / d["devices"].replace(0, np.nan)

cols = ["tests", "tests_per_device", "share_pop_measured", "tests_per_1000",
        "pop_measured", "pct_usable_plus", "pct_usable_plus_original",
        "pct_usable_plus_loaded", "pct_poor", "download_mbps", "upload_mbps",
        "avg_lat_ms", "load_ratio", "low_confidence"]
wide = d.pivot(index="dept_code", columns="net_type", values=cols)
wide.columns = [f"{c}_{LAYER[t]}" for c, t in wide.columns]
for c in wide.columns:
    wide[c] = wide[c].astype(bool) if c.startswith("low_confidence") else wide[c].astype(float)

# Change in Usable+ since the previous year, only where both years are reliable
prev = depy[depy["year"] == YEAR - 1].pivot(index="dept_code", columns="net_type",
                                            values=["pct_usable_plus", "low_confidence"])
for t, s in LAYER.items():
    ok = (~prev[("low_confidence", t)].astype(bool)) & (~wide[f"low_confidence_{s}"])
    wide[f"usable_change_{s}"] = (wide[f"pct_usable_plus_{s}"]
                                  - prev[("pct_usable_plus", t)].astype(float)).where(ok)

# Department basics: population, density (equal-area), region, flags
geo = gpd.read_file(INTERIM / "departments.geojson").to_crs(6933)
geo["area_km2"] = geo.area / 1e6
regions = gpd.read_file(INTERIM / "regions.geojson")[["region_code", "region_name_en"]]
base = (d[d["net_type"] == "fixed"][["dept_code", "dept_name", "region_code", "pop_total"]]
        .merge(geo[["dept_code", "area_km2"]], on="dept_code")
        .merge(regions, on="region_code"))
base["density"] = base["pop_total"] / base["area_km2"]
base["is_metro"] = base["dept_code"].isin(config["study"]["metro_dept_codes"])
base["is_regional_capital"] = base["dept_name"].isin(CAPITALS)

feat = base.merge(wide, left_on="dept_code", right_index=True)
feat["wifi_per_cell_test"] = feat["tests_wifi"] / feat["tests_cell"].replace(0, np.nan)
for s in LAYER.values():
    feat[f"pop_unmeasured_{s}"] = feat["pop_total"] - feat[f"pop_measured_{s}"]
feat["reliable_both"] = ~feat["low_confidence_wifi"] & ~feat["low_confidence_cell"]
feat["reliable_none"] = feat["low_confidence_wifi"] & feat["low_confidence_cell"]

# Checks
assert len(feat) == 58, f"Expected 58 departments, got {len(feat)}"
assert feat["dept_code"].is_unique
assert feat["is_regional_capital"].sum() == 10, "A regional capital name did not match"

feat.to_parquet(PROC / f"features_{YEAR}.parquet", index=False)
print(f"Saved features_{YEAR}.parquet: {len(feat)} departments, {feat.shape[1]} columns")
print(f"Reliable on both layers: {feat['reliable_both'].sum()}; "
      f"on Wi-Fi only: {(~feat['low_confidence_wifi'] & feat['low_confidence_cell']).sum()}; "
      f"on cellular only: {(feat['low_confidence_wifi'] & ~feat['low_confidence_cell']).sum()}; "
      f"on neither: {feat['reliable_none'].sum()}")