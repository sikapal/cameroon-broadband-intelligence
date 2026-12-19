"""Functions shared by several pipeline scripts."""
import numpy as np


def assign_tier(df, t, lat_col="avg_lat_ms"):
    """Usability tier, checked from the top down. Missing latency cannot
    reach Good or Usable. lat_col selects idle or loaded latency."""
    d, u, lat = df["download_mbps"], df["upload_mbps"], df[lat_col]
    conditions = [
        (d >= t["good"]["down"]) & (u >= t["good"]["up"]) & (lat < t["good"]["latency"]),
        (d >= t["usable"]["down"]) & (u >= t["usable"]["up"]) & (lat < t["usable"]["latency"]),
        (d >= t["basic"]["down"]),
    ]
    return np.select(conditions, ["good", "usable", "basic"], default="poor")