"""Run the whole Phase 1 pipeline in order.

Usage:
    python src/run_pipeline.py                  # all steps except the download
    python src/run_pipeline.py --with-download  # also fetch new Ookla quarters

Manual prerequisites (see README): OCHA boundaries, WorldPop raster and
GHS-SMOD raster in data/raw/.
"""
import argparse
import subprocess
import sys
from pathlib import Path

SRC = Path(__file__).resolve().parent

STEPS = [
    "prepare_boundaries.py",
    "prepare_population.py",
    "build_quadkey_filter.py",
    "download_ookla.py",          # skipped unless --with-download
    "clip_and_join.py",
    "enrich_tiles.py",
    "aggregate.py",
    "build_features.py",
    "validate.py",
    "export_dashboard.py",

]

parser = argparse.ArgumentParser()
parser.add_argument("--with-download", action="store_true")
args = parser.parse_args()

for script in STEPS:
    if script == "download_ookla.py" and not args.with_download:
        print(f"--- skip {script} (use --with-download to fetch new quarters)")
        continue
    print(f"\n=== {script} ===")
    result = subprocess.run([sys.executable, str(SRC / script)])
    if result.returncode != 0:
        sys.exit(f"Pipeline stopped: {script} failed.")

print("\nPipeline complete. All validation checks passed.")