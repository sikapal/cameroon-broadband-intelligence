"""Export light JSON / GeoJSON files for the static dashboard (dashboard/data/)."""
import json
from datetime import date
from pathlib import Path

import geopandas as gpd
import pandas as pd
import shapely
import yaml

ROOT = Path(__file__).resolve().parent.parent
with open(ROOT / "config.yaml", encoding="utf-8") as f:
    config = yaml.safe_load(f)
PROC = ROOT / config["paths"]["processed"]
INTERIM = ROOT / config["paths"]["interim"]
OUT = ROOT / "dashboard" / "data"
OUT.mkdir(parents=True, exist_ok=True)
LAYER = {"fixed": "wifi", "mobile": "cell"}


def write(name, obj):
    path = OUT / name
    with open(path, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
    print(f"  {name}: {path.stat().st_size / 1024:.0f} KB")


def records(df, cols, decimals=1):
    """Rows as a list of dicts, numbers rounded, missing values as null."""
    d = df[cols].copy()
    num = d.select_dtypes("number").columns
    d[num] = d[num].round(decimals)
    return json.loads(d.to_json(orient="records", force_ascii=False))


def light_geojson(src, cols, name):
    """Simplify shapes (~500 m) and round coordinates (~10 m) to keep files small."""
    g = gpd.read_file(src)[cols + ["geometry"]]
    g["geometry"] = g.geometry.simplify(0.005, preserve_topology=True)
    g["geometry"] = shapely.set_precision(g.geometry.values, 0.0001)
    g.to_file(OUT / name, driver="GeoJSON")
    print(f"  {name}: {(OUT / name).stat().st_size / 1024:.0f} KB")


print("Writing dashboard/data/")

# 1. Shapes
light_geojson(INTERIM / "departments.geojson", ["dept_code", "dept_name", "region_code"],
              "departments.geojson")
light_geojson(INTERIM / "regions.geojson", ["region_code", "region_name_fr", "region_name_en"],
              "regions.geojson")

# 2. Departments by year
depy = pd.read_parquet(PROC / "departments_yearly.parquet")
depy["layer"] = depy["net_type"].map(LAYER)
depy["pct_known_usable"] = (depy["pop_measured"] * depy["pct_usable_plus"].fillna(0)
                            / depy["pop_total"])
write("departments_yearly.json", records(depy, [
    "dept_code", "layer", "year", "quarters_in_year", "tests", "pop_total",
    "pop_measured", "share_pop_measured", "tests_per_1000", "pct_known_usable",
    "pct_usable_plus", "pct_usable_plus_original", "pct_usable_plus_loaded",
    "pct_good", "pct_usable", "pct_basic", "pct_poor", "download_mbps",
    "upload_mbps", "avg_lat_ms", "avg_lat_down_ms", "low_confidence"]))

# 3. Quarterly trends
TREND = ["layer", "year", "quarter", "tests", "share_pop_measured", "pct_usable_plus",
         "pct_usable_plus_original", "pct_usable_plus_loaded", "download_mbps",
         "upload_mbps", "avg_lat_ms", "avg_lat_down_ms"]
for name, key in [("national", None), ("regions", "region_code"), ("metro_vs_rest", "metro_group")]:
    t = pd.read_parquet(PROC / f"{name}.parquet")
    t["layer"] = t["net_type"].map(LAYER)
    write(f"{name}.json", records(t, ([key] if key else []) + TREND))

# 4. Phase 3 results (produced by the notebooks)
codes = pd.read_parquet(PROC / "features_2025.parquet")[["dept_code", "dept_name"]]
for src, name in [("profiles_2025", "profiles.json"),
                  ("priorities_upgrade_2025", "priorities_upgrade.json"),
                  ("priorities_measure_2025", "priorities_measure.json")]:
    path = PROC / f"{src}.parquet"
    if not path.exists():
        print(f"  WARNING: {src}.parquet missing, skipped (run the Phase 3 notebooks)")
        continue
    t = pd.read_parquet(path)
    if "dept_code" not in t.columns:
        t = t.merge(codes, on="dept_name", how="left")
    assert t["dept_code"].notna().all(), f"Unmatched department names in {src}"
    write(name, records(t, list(t.columns), decimals=3))

# 5. Metadata, bilingual
write("meta.json", {
    "period": "2024 Q1 – 2026 Q3",
    "reference_year": 2025,
    "generated": date.today().isoformat(),
    "ookla_accessed": "2026-11-28",
    "thresholds": config["tiers"],
    "min_tests_department": config["reliability"]["min_tests_department"],
    "citation": {
        "en": ("Speedtest® by Ookla® Global Fixed and Mobile Network Performance Maps. "
               "Based on analysis by Ookla of Speedtest Intelligence® data for "
               "2024 Q1 – 2026 Q3. Provided by Ookla and accessed 28 November 2026. "
               "Ookla trademarks used under license and reprinted with permission."),
        "fr": ("Speedtest® by Ookla® Global Fixed and Mobile Network Performance Maps. "
               "Analyse réalisée à partir des données Speedtest Intelligence® d'Ookla "
               "pour la période 2024 T1 – 2026 T3. Données fournies par Ookla, "
               "consultées le 28 novembre 2026. Marques Ookla utilisées sous licence "
               "et reproduites avec autorisation."),
    },
    "sources": [
        {"name": "Speedtest by Ookla Open Data", "license": "CC BY-NC-SA 4.0",
         "url": "https://registry.opendata.aws/speedtest-global-performance/"},
        {"name": "OCHA COD-AB Cameroon", "url": "https://data.humdata.org/dataset/cod-ab-cmr"},
        {"name": "WorldPop R2025A", "license": "CC BY 4.0",
         "url": "https://hub.worldpop.org/geodata/listing?id=100"},
        {"name": "GHS-SMOD R2023A",
         "url": "https://human-settlement.emergency.copernicus.eu/ghs_smod2023.php"},
    ],
})

total = sum(p.stat().st_size for p in OUT.iterdir()) / 1024
print(f"Total: {total:.0f} KB")