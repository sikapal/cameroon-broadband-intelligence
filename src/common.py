"""Functions shared by several pipeline scripts."""
import numpy as np


def assign_tier(df, t):
    """Usability tier, checked from the top down. Missing latency cannot
    reach Good or Usable."""
    d, u, lat = df["download_mbps"], df["upload_mbps"], df["avg_lat_ms"]
    conditions = [
        (d >= t["good"]["down"]) & (u >= t["good"]["up"]) & (lat < t["good"]["latency"]),
        (d >= t["usable"]["down"]) & (u >= t["usable"]["up"]) & (lat < t["usable"]["latency"]),
        (d >= t["basic"]["down"]),
    ]
    return np.select(conditions, ["good", "usable", "basic"], default="poor")