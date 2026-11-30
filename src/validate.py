"""Independent validation of the Phase 1 outputs.

Reads the saved files and runs every check. Prints PASS or FAIL for each,
and exits with an error if any check fails.
"""
import sys
from pathlib import Path
import numpy as np
import pandas as pd
import rasterio
import yaml

ROOT = Path(__file__).resolve().parent.parent
with open(ROOT / "config.yaml", encoding="utf-8") as f:
    config = yaml.safe_load(f)

RAW = ROOT / config["paths"]["raw"]
INTERIM = ROOT / config["paths"]["interim"]
PROC = ROOT / config["paths"]["processed"]
TIME = ["net_type", "year", "quarter"]
TIERS = ["pct_good", "pct_usable", "pct_basic", "pct_poor"]

clipped = pd.read_parquet(INTERIM / "tiles_cameroon.parquet", columns=TIME + ["quadkey", "tests"])
tiles = pd.read_parquet(PROC / "tiles.parquet").drop(columns="geometry", errors="ignore")
dep = pd.read_parquet(PROC / "departments.parquet")
reg = pd.read_parquet(PROC / "regions.parquet")
nat = pd.read_parquet(PROC / "national.parquet")
metro = pd.read_parquet(PROC / "metro_vs_rest.parquet")
pop_dep = pd.read_parquet(INTERIM / "population_departments.parquet")
dep_y = pd.read_parquet(PROC / "departments_yearly.parquet")

results = []

def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))

# 1. Tests conserved from clipped tiles to every table
ref = clipped.groupby(TIME)["tests"].sum()
for name, t in [("tiles", tiles), ("departments", dep), ("regions", reg),
                ("national", nat), ("metro_vs_rest", metro)]:
    got = t.groupby(TIME)["tests"].sum().reindex(ref.index)
    check(f"Tests conserved: {name}", (got == ref).all())


ref_y = clipped.groupby(["net_type", "year"])["tests"].sum()
got_y = dep_y.groupby(["net_type", "year"])["tests"].sum().reindex(ref_y.index)
check("Tests conserved: departments_yearly", (got_y == ref_y).all())
n_years = clipped["year"].nunique()
check("Yearly departments: 58 rows per type and year",
      len(dep_y) == 58 * 2 * n_years, f"{len(dep_y)} rows")

# 2. No duplicate tiles
check("No duplicate tile per type and quarter",
      not tiles.duplicated(["quadkey"] + TIME).any())

# 3. Complete, consecutive quarters for both types
periods = tiles[["year", "quarter"]].drop_duplicates().sort_values(["year", "quarter"])
idx = periods["year"] * 4 + periods["quarter"]
consecutive = (idx.diff().dropna() == 1).all()
same_for_both = tiles.groupby("net_type")[["year", "quarter"]].apply(
    lambda d: len(d.drop_duplicates())).nunique() == 1
check("Quarters consecutive and identical for fixed and mobile",
      consecutive and same_for_both, f"{len(periods)} quarters")

# 4. One row per area and period
n = len(periods) * 2
check("Departments: 58 rows per period", len(dep) == 58 * n, f"{len(dep)} rows")
check("Regions: 10 rows per period", len(reg) == 10 * n, f"{len(reg)} rows")

# 5. Metropolises present every quarter, among the 3 busiest departments
metros = config["study"]["metro_dept_codes"]
ranks = dep.assign(rank=dep.groupby(TIME)["tests"].rank(ascending=False, method="min"))
m = ranks[ranks["dept_code"].isin(metros)]
check("Metropolises present every quarter with tests", (m["tests"] > 0).all())
check("Metropolises among the 3 busiest departments for fixed",
      (m.loc[m["net_type"] == "fixed", "rank"] <= 3).all())

# 6. Plausible values
check("Speeds positive", (tiles["download_mbps"] > 0).all() and (tiles["upload_mbps"] > 0).all())
check("Speeds in Mbps, not kbps (max < 5,000)", tiles["download_mbps"].max() < 5000,
      f"max {tiles['download_mbps'].max():.0f} Mbps")
lat = tiles["avg_lat_ms"].dropna()
check("Latency between 1 and 5,000 ms (when present)", lat.between(1, 5000).all(),
      f"range {lat.min():.0f}–{lat.max():.0f} ms, {tiles['avg_lat_ms'].isna().sum()} missing")

# 7. Tier shares sum to 100% wherever people are measured
s = dep.loc[dep["pop_measured"] > 0, TIERS].sum(axis=1)
check("Department tier shares sum to 100%", np.allclose(s, 100))

# 8. Shares within 0–100%
check("Share of population measured within 0–100%",
      dep["share_pop_measured"].between(0, 100.0001).all())

# 9. Population: departments match the raster total within 1%
with rasterio.open(RAW / "population" / config["population"]["file"]) as src:
    total = 0.0
    for _, w in src.block_windows(1):
        b = src.read(1, window=w, masked=True)
        total += float(b.sum()) if b.count() else 0.0
gap = abs(pop_dep["pop_department"].sum() - total) / total
check("Department population within 1% of raster total", gap < 0.01, f"gap {gap:.2%}")

# 10. Low-confidence flag consistent with the rule
min_t = config["reliability"]["min_tests_department"]
check("Low-confidence flag matches the 30-test rule",
      (dep["low_confidence"] == (dep["tests"] < min_t)).all())

# Report
width = max(len(r[0]) for r in results)
for name, ok, detail in results:
    print(f"{'PASS' if ok else 'FAIL'}  {name.ljust(width)}  {detail}")
failed = sum(not ok for _, ok, _ in results)
print(f"\n{len(results) - failed}/{len(results)} checks passed.")
sys.exit(1 if failed else 0)