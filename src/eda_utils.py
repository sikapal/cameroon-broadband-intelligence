"""Helpers shared by the Phase 2 notebooks."""
from pathlib import Path
import pandas as pd
import geopandas as gpd

ROOT = Path(__file__).resolve().parent.parent
PROC = ROOT / "data" / "processed"
INTERIM = ROOT / "data" / "interim"
FIG = ROOT / "reports" / "figures"
FIG.mkdir(parents=True, exist_ok=True)

LAYER = {"fixed": "Wi-Fi (Ookla 'fixed')", "mobile": "Cellular (Ookla 'mobile')"}


def load(name):
    """Load one table from data/processed."""
    return pd.read_parquet(PROC / f"{name}.parquet")


def departments_geo():
    return gpd.read_file(INTERIM / "departments.geojson")


def year_label(year, quarters_in_year):
    """'2025', or '2026 (Q1–Q3)' for a partial year."""
    return str(year) if quarters_in_year == 4 else f"{year} (Q1–Q{quarters_in_year})"


def save(fig, name):
    """Save a figure at publication resolution in reports/figures/."""
    fig.savefig(FIG / f"{name}.png", dpi=200, bbox_inches="tight")
    print(f"Saved reports/figures/{name}.png")