"""Clip Ookla tiles to Cameroon and attach department and region.

Each tile is assigned to the department containing its centre point.
Tiles whose centre is outside Cameroon are dropped.
"""
from pathlib import Path
import yaml
import pandas as pd
import geopandas as gpd

ROOT = Path(__file__).resolve().parent.parent
with open(ROOT / "config.yaml", encoding="utf-8") as f:
    config = yaml.safe_load(f)

RAW = ROOT / config["paths"]["raw"] / "ookla"
INTERIM = ROOT / config["paths"]["interim"]
REPORTS = ROOT / "reports"

# 1. Load and stack all quarterly files
files = sorted(RAW.glob("*.parquet"))
assert files, f"No Ookla files found in {RAW}"
df = pd.concat([pd.read_parquet(f) for f in files], ignore_index=True)
print(f"Loaded {len(files)} files, {len(df):,} tile rows")

# 2. Turn the WKT text into tile polygons
tiles = gpd.GeoDataFrame(df, geometry=gpd.GeoSeries.from_wkt(df["tile"]), crs=4326)
tiles = tiles.drop(columns="tile")

# 3. Centre point of each tile, computed in a metric projection
centroids = tiles.geometry.to_crs(3857).centroid.to_crs(4326)
tiles["lon"] = centroids.x
tiles["lat"] = centroids.y

# 4. Find the department containing each centre point
departments = gpd.read_file(INTERIM / "departments.geojson")
regions = gpd.read_file(INTERIM / "regions.geojson")

points = gpd.GeoDataFrame(tiles[[]], geometry=centroids, crs=4326)
joined = gpd.sjoin(
    points,
    departments[["dept_code", "dept_name", "region_code", "geometry"]],
    predicate="within",
    how="left",
)
assert joined.index.is_unique, "A tile centre fell in two departments (overlapping boundaries)"

tiles = tiles.join(joined[["dept_code", "dept_name", "region_code"]])
tiles = tiles.merge(regions[["region_code", "region_name_fr", "region_name_en"]],
                    on="region_code", how="left")

# 5. Summary per file before dropping tiles outside Cameroon
tiles["inside"] = tiles["dept_code"].notna()
summary = (tiles.groupby(["net_type", "year", "quarter"])
           .agg(tiles_in=("quadkey", "size"),
                tiles_kept=("inside", "sum"),
                tests_in=("tests", "sum"),
                tests_kept=("tests", lambda s: s[tiles.loc[s.index, "inside"]].sum()))
           .reset_index())
summary["share_tests_kept"] = (summary["tests_kept"] / summary["tests_in"]).round(3)
summary.to_csv(REPORTS / "clip_summary.csv", index=False)
print(summary.to_string(index=False))

# 6. Keep only tiles inside Cameroon
total_tests = tiles["tests"].sum()
tiles = tiles[tiles["inside"]].drop(columns="inside")

# 7. Checks
key = ["quadkey", "net_type", "year", "quarter"]
assert not tiles.duplicated(key).any(), "Duplicate tile for the same type and quarter"
assert tiles["dept_code"].notna().all()
assert tiles["region_name_fr"].notna().all(), "A department has no matching region"
assert tiles["tests"].sum() == summary["tests_kept"].sum(), "Tests not conserved"

tiles.to_parquet(INTERIM / "tiles_cameroon.parquet", index=False)
print(f"\nKept {len(tiles):,} tile rows in {tiles['dept_code'].nunique()} departments.")
print(f"Tests kept: {tiles['tests'].sum():,} of {total_tests:,} "
      f"({tiles['tests'].sum() / total_tests:.1%})")