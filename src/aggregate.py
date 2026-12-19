"""Aggregate tiles into departments, regions, country and comparison groups.

Speeds and latency are weighted by tests; tier shares by population.
Every area is computed directly from tiles, never by averaging areas.
"""
from pathlib import Path
import numpy as np
import pandas as pd
import geopandas as gpd
import yaml
from common import assign_tier

ROOT = Path(__file__).resolve().parent.parent
with open(ROOT / "config.yaml", encoding="utf-8") as f:
    config = yaml.safe_load(f)

INTERIM = ROOT / config["paths"]["interim"]
PROCESSED = ROOT / config["paths"]["processed"]

TIME = ["net_type", "year", "quarter"]
SPEED = ["download_mbps", "upload_mbps", "avg_lat_ms", "avg_lat_down_ms", "avg_lat_up_ms"]
TIERS = ["good", "usable", "basic", "poor"]
MIN_TESTS = config["reliability"]["min_tests_department"]
METROS = config["study"]["metro_dept_codes"]

tiles = pd.read_parquet(PROCESSED / "tiles.parquet").drop(columns="geometry", errors="ignore")
pop_dep = pd.read_parquet(INTERIM / "population_departments.parquet")
regions = gpd.read_file(INTERIM / "regions.geojson").drop(columns="geometry")

tiles["metro_group"] = np.where(tiles["dept_code"].isin(METROS), "metropolises", "rest")
pop_dep["metro_group"] = np.where(pop_dep["dept_code"].isin(METROS), "metropolises", "rest")
tiles["area"] = "Cameroon"
pop_dep["area"] = "Cameroon"


def aggregate(df, keys):
    """Weighted indicators per area (keys) and per type and quarter."""
    d = df.copy()
    sums = ["tests", "devices", "pop"]
    for c in SPEED:                                   # test-weighted, ignoring missing values
        d[f"{c}_x"] = d[c].fillna(0) * d["tests"]
        d[f"{c}_n"] = d["tests"].where(d[c].notna(), 0)
        sums += [f"{c}_x", f"{c}_n"]
    for k in TIERS:                                   # population in each tier
        d[f"pop_{k}"] = d["pop"].where(d["tier"] == k, 0)
        sums.append(f"pop_{k}")
    d["pop_up_orig"] = d["pop"].where(d["tier_original"].isin(["good", "usable"]), 0)
    d["pop_up_loaded"] = d["pop"].where(d["tier_loaded"].isin(["good", "usable"]), 0)
    d["tiles"] = 1
    sums += ["pop_up_orig", "pop_up_loaded", "tiles"]

    out = d.groupby(keys + TIME, as_index=False)[sums].sum()
    for c in SPEED:
        out[c] = out[f"{c}_x"] / out[f"{c}_n"].replace(0, np.nan)
    pm = out["pop"].replace(0, np.nan)
    for k in TIERS:
        out[f"pct_{k}"] = out[f"pop_{k}"] / pm * 100
    out["pct_usable_plus"] = out["pct_good"] + out["pct_usable"]
    out["pct_usable_plus_original"] = out["pop_up_orig"] / pm * 100
    out["pct_usable_plus_loaded"] = out["pop_up_loaded"] / pm * 100
    out = out.rename(columns={"pop": "pop_measured"})
    helper = [c for c in out.columns
              if c.endswith(("_x", "_n")) or (c.startswith("pop_") and c != "pop_measured")]
    return out.drop(columns=helper)


def full_grid(out, keys, area_values, source=None):
    """Make sure every area appears in every period, even with no tests."""
    source = tiles if source is None else source
    periods = source[TIME].drop_duplicates()
    grid = area_values[keys].drop_duplicates().merge(periods, how="cross")
    out = grid.merge(out, on=keys + TIME, how="left")
    for c in ["tests", "devices", "tiles", "pop_measured"]:
        out[c] = out[c].fillna(0)
    return out


def add_population(out, keys):
    """Total population of each area, and measurement indicators."""
    pop = pop_dep.groupby(keys, as_index=False)["pop_department"].sum()
    pop = pop.rename(columns={"pop_department": "pop_total"})
    out = out.merge(pop, on=keys, how="left")
    out["pop_unmeasured"] = out["pop_total"] - out["pop_measured"]
    out["share_pop_measured"] = out["pop_measured"] / out["pop_total"] * 100
    out["tests_per_1000"] = out["tests"] / out["pop_total"] * 1000
    out["low_confidence"] = out["tests"] < MIN_TESTS
    return out

def pool_by_year(df):
    """Combine each tile's quarters into one row per year, then recompute tiers.

    Speeds and latency are re-weighted by tests. A tile measured in several
    quarters is counted once, so its population is not double counted.
    """
    d = df.copy()
    sums = {"tests": "sum", "devices": "sum", "quarter": "nunique"}
    for c in ["pop", "dept_code", "region_code", "metro_group", "urban_class"]:
        sums[c] = "first"
    for c in SPEED:
        d[f"{c}_x"] = d[c].fillna(0) * d["tests"]
        d[f"{c}_n"] = d["tests"].where(d[c].notna(), 0)
        sums[f"{c}_x"] = "sum"
        sums[f"{c}_n"] = "sum"
    out = d.groupby(["quadkey", "net_type", "year"], as_index=False).agg(sums)
    out = out.rename(columns={"quarter": "n_quarters_tile"})
    for c in SPEED:
        out[c] = out[f"{c}_x"] / out[f"{c}_n"].replace(0, np.nan)
    out = out.drop(columns=[c for c in out.columns if c.endswith(("_x", "_n"))])
    out["tier"] = assign_tier(out, config["tiers"]["main"])
    out["tier_original"] = assign_tier(out, config["tiers"]["original"])
    out["tier_loaded"] = assign_tier(out, config["tiers"]["main"], config["tiers"]["loaded"]["latency_column"])
    out["quarter"] = 0        # 0 = whole year (or year to date)
    return out

# Departments
dep = aggregate(tiles, ["dept_code"])
dep = full_grid(dep, ["dept_code"], pop_dep)
dep = add_population(dep, ["dept_code"])
dep = dep.merge(pop_dep[["dept_code", "dept_name", "region_code"]], on="dept_code")

# Regions
reg = aggregate(tiles, ["region_code"])
reg = full_grid(reg, ["region_code"], pop_dep)
reg = add_population(reg, ["region_code"])
reg = reg.merge(regions[["region_code", "region_name_fr", "region_name_en"]], on="region_code")

# Country
nat = add_population(aggregate(tiles, ["area"]), ["area"])

# Metropolises vs rest
metro = add_population(aggregate(tiles, ["metro_group"]), ["metro_group"])

# Urbanisation class (no population denominator available per class)
urb = aggregate(tiles[tiles["urban_class"] != "water"], ["urban_class"])
urb["low_confidence"] = urb["tests"] < MIN_TESTS

# Departments, pooled by year
pooled = pool_by_year(tiles)
dep_y = aggregate(pooled, ["dept_code"])
dep_y = full_grid(dep_y, ["dept_code"], pop_dep, source=pooled)
dep_y = add_population(dep_y, ["dept_code"])
dep_y = dep_y.merge(pop_dep[["dept_code", "dept_name", "region_code"]], on="dept_code")
n_q = tiles.groupby("year")["quarter"].nunique().rename("quarters_in_year")
dep_y = dep_y.merge(n_q, left_on="year", right_index=True)

# Checks
tests_by_period = tiles.groupby(TIME)["tests"].sum()
for name, t in [("departments", dep), ("regions", reg), ("national", nat), ("metro", metro)]:
    got = t.groupby(TIME)["tests"].sum()
    assert (got.reindex(tests_by_period.index) == tests_by_period).all(), f"Tests not conserved: {name}"
n_periods = len(tiles[TIME].drop_duplicates())
assert len(dep) == 58 * n_periods, f"Expected {58 * n_periods} department rows, got {len(dep)}"
assert len(reg) == 10 * n_periods
tier_sum = dep.loc[dep["pop_measured"] > 0, [f"pct_{k}" for k in TIERS]].sum(axis=1)
assert np.allclose(tier_sum, 100), "Tier shares do not sum to 100%"

by_year = tiles.groupby(["net_type", "year"])["tests"].sum()
got_y = dep_y.groupby(["net_type", "year"])["tests"].sum().reindex(by_year.index)
assert (got_y == by_year).all(), "Tests not conserved: departments_yearly"

# Save
for name, t in [("departments", dep), ("regions", reg), ("national", nat),
                ("metro_vs_rest", metro), ("urban_class", urb),
                ("departments_yearly", dep_y)]:
    t.to_parquet(PROCESSED / f"{name}.parquet", index=False)
print("Saved 5 tables to data/processed/\n")

# Summaries for FINDINGS.md
pd.set_option("display.width", 200)
cols = ["net_type", "year", "quarter", "tests", "share_pop_measured", "download_mbps",
        "avg_lat_ms", "pct_usable_plus", "pct_usable_plus_original" , "pct_usable_plus_loaded"]

print("1. National, all quarters")
print(nat[cols].round(1).to_string(index=False), "\n")

print("2. Departments flagged low confidence (< 30 tests), per quarter")
print(dep.pivot_table(index=["year", "quarter"], columns="net_type",
                      values="low_confidence", aggfunc="sum"), "\n")

print("3. Metropolises vs rest, latest quarter")
last = metro[(metro["year"] == metro["year"].max())]
last = last[last["quarter"] == last["quarter"].max()]
print(last[["metro_group"] + cols].round(1).to_string(index=False), "\n")

print("4. North-West departments, total tests over the period")
nw = dep[dep["region_code"] == "CM007"]
print(nw.pivot_table(index="dept_name", columns="net_type", values="tests", aggfunc="sum"), "\n")

print("5. Population living in a tile measured at least once over the period")
for nt in ["fixed", "mobile"]:
    u = tiles[tiles["net_type"] == nt].drop_duplicates("quadkey")
    print(f"   {nt}: {u['pop'].sum() / pop_dep['pop_department'].sum():.1%}")

print("\n6. Yearly: departments flagged low confidence (< 30 tests)")
print(dep_y.pivot_table(index=["year", "quarters_in_year"], columns="net_type",
                        values="low_confidence", aggfunc="sum"))