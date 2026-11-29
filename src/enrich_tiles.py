"""Attach population, usability tier and urbanisation class to each tile.

Inputs:  data/interim/tiles_cameroon.parquet (Step 6)
         WorldPop 2025 raster (Step 3), GHS-SMOD 2025 raster
Output:  data/processed/tiles.parquet
"""
from pathlib import Path
import numpy as np
import pandas as pd
import geopandas as gpd
import rasterio
import yaml
from pyproj import Transformer
from rasterstats import zonal_stats

ROOT = Path(__file__).resolve().parent.parent
with open(ROOT / "config.yaml", encoding="utf-8") as f:
    config = yaml.safe_load(f)

RAW = ROOT / config["paths"]["raw"]
INTERIM = ROOT / config["paths"]["interim"]
PROCESSED = ROOT / config["paths"]["processed"]
PROCESSED.mkdir(parents=True, exist_ok=True)

POP_RASTER = RAW / "population" / config["population"]["file"]
GHSL_RASTER = next((RAW / "ghsl").rglob(config["ghsl"]["file"]))

tiles = gpd.read_parquet(INTERIM / "tiles_cameroon.parquet")
print(f"Loaded {len(tiles):,} tile rows")

# 1. Unique tiles: each tile is processed once, not once per quarter
unique = tiles.drop_duplicates("quadkey")[["quadkey", "lon", "lat", "geometry"]].copy()
print(f"Unique tiles: {len(unique):,}")

# 2. Population per tile (WorldPop cells whose centre is inside the tile)
with rasterio.open(POP_RASTER) as src:
    nodata = src.nodata
stats = zonal_stats(unique, str(POP_RASTER), stats="sum", nodata=nodata)
unique["pop"] = [s["sum"] or 0.0 for s in stats]

# 3. Urbanisation class: GHS-SMOD value at the tile centre
with rasterio.open(GHSL_RASTER) as src:
    to_raster = Transformer.from_crs("EPSG:4326", src.crs, always_xy=True)
    xs, ys = to_raster.transform(unique["lon"].values, unique["lat"].values)
    codes = np.array([v[0] for v in src.sample(zip(xs, ys))])

class_map = {int(k): v for k, v in config["ghsl"]["classes"].items()}
unique["smod_code"] = codes
unique["urban_class"] = pd.Series(codes).map(class_map).fillna("no_data").values

# 4. Bring population and class back onto every row
tiles = tiles.merge(unique[["quadkey", "pop", "smod_code", "urban_class"]],
                    on="quadkey", how="left")

# 5. Speeds in Mbps
tiles["download_mbps"] = tiles["avg_d_kbps"] / 1000
tiles["upload_mbps"] = tiles["avg_u_kbps"] / 1000

# 5b. A latency of 0 ms is a failed measurement: treat it as missing
bad_lat = tiles["avg_lat_ms"] <= 0
tiles.loc[bad_lat, "avg_lat_ms"] = np.nan
print(f"Latency set to missing (0 ms): {int(bad_lat.sum())} tile rows, "
      f"{int(tiles.loc[bad_lat, 'tests'].sum())} tests")

# 6. Usability tier, checked from the top down, for both threshold scenarios
def assign_tier(df, t):
    d, u, lat = df["download_mbps"], df["upload_mbps"], df["avg_lat_ms"]
    conditions = [
        (d >= t["good"]["down"]) & (u >= t["good"]["up"]) & (lat < t["good"]["latency"]),
        (d >= t["usable"]["down"]) & (u >= t["usable"]["up"]) & (lat < t["usable"]["latency"]),
        (d >= t["basic"]["down"]),
    ]
    return np.select(conditions, ["good", "usable", "basic"], default="poor")

tiles["tier"] = assign_tier(tiles, config["tiers"]["main"])
tiles["tier_original"] = assign_tier(tiles, config["tiers"]["original"])

# 7. Tile reliability flag
tiles["low_confidence_tile"] = tiles["tests"] < config["reliability"]["min_tests_tile"]

# 8. Checks
assert tiles["pop"].notna().all() and (tiles["pop"] >= 0).all(), "Bad population values"
assert tiles["urban_class"].notna().all()
assert len(tiles) == len(gpd.read_parquet(INTERIM / "tiles_cameroon.parquet")), "Rows lost"

tiles.to_parquet(PROCESSED / "tiles.parquet", index=False)

# 9. Summaries for FINDINGS.md
latest = tiles[(tiles["year"] == tiles["year"].max())]
latest = latest[latest["quarter"] == latest["quarter"].max()]

print("\nTier share of tiles, latest quarter:")
print(pd.crosstab(latest["net_type"], latest["tier"], normalize="index").round(3))

print("\nUrbanisation class of unique tiles:")
print(unique["urban_class"].value_counts())

print("\nTiles with zero population:", int((unique["pop"] == 0).sum()))
print("Low-confidence tile rows (< min tests):",
      int(tiles["low_confidence_tile"].sum()), "of", len(tiles))

# 10. Unmeasured population per department, latest quarter
pop_dep = pd.read_parquet(INTERIM / "population_departments.parquet")
measured = (latest.groupby(["net_type", "dept_code"])["pop"].sum()
            .rename("pop_measured").reset_index())
cov = pop_dep.merge(measured, on="dept_code", how="left").fillna({"pop_measured": 0})
for nt in ["fixed", "mobile"]:
    sub = measured[measured["net_type"] == nt]
    share = sub["pop_measured"].sum() / pop_dep["pop_department"].sum()
    print(f"\n{nt}: population living in measured tiles, latest quarter: {share:.1%}")

print(f"\nSaved {len(tiles):,} rows to tiles.parquet")