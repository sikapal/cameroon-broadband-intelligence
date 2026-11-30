# Data quality report – Phase 1

*Cameroon Broadband Quality Intelligence · 2026-11-29*

## Coverage

| Item | Value |
|---|---|
| Period | 2024 Q1 – 2026 Q3 (11 quarters), fixed and mobile |
| Tile rows inside Cameroon | 27,199 (14,371 fixed, 12,828 mobile) |
| Unique tiles | 6,258 |
| Tests inside Cameroon | 244,390 (183,836 fixed, 60,554 mobile) |
| Share of tests in the 36 squares that fall inside Cameroon | fixed 82–89%; mobile 71–84%, except 2026 Q3 (58%, see anomalies) |
| Departments with no tiles over the whole period | Menchum (fixed), Ngo-Ketunjia (mobile) |

## Where results are reliable

- **Quarterly:** country, regions, metropolises vs rest.
- **Yearly:** departments. Low-confidence departments (< 30 tests):
  quarterly 35–43 of 58 (fixed) and 32–47 (mobile); yearly: fixed 33 (2024),
  24 (2025), 21 (2026 Q1–Q3); mobile 28, 20 and 19.
- **Tiles:** 64.8% of tile rows have fewer than 5 tests; they count in totals
  but are never shown alone on maps.

## How much of the population is measured

| | Fixed | Mobile |
|---|---|---|
| Population in measured tiles, per quarter | 14.4% → 22.6% | 11.8% → 19.3% |
| Population in tiles measured at least once, 2024–2026 | 33.0% | 38.7% |
| 2026 Q3, metropolises (Wouri + Mfoundi) | 77.3% | 61.1% |
| 2026 Q3, rest of the country | 7.0% | 7.3% |

The North-West outside Mezam (Bamenda) is barely measured: 168 fixed and 52
mobile tests over 11 quarters for six departments.

## Anomalies found and how they were handled

| Issue | Finding | Handling |
|---|---|---|
| Mobile 2026 Q3 share inside Cameroon at 58% | Mfoundi returned to normal after two heavy-tester quarters; more tests in Maiduguri and N'Djamena | No correction; documented |
| Heavy testers | Mfoundi mobile spikes in 2024 Q2, 2026 Q1–Q2 (4.2–5.5 tests per device vs 2–2.7 normally) | Sensitivity analysis weighting by devices (Phase 3) |
| 0 ms latency | 3 mobile tile rows, 1 test each, with 705–1,622 ms latency under load | Latency set to missing |
| Fixed latency trend | 198 → 69 ms, step in 2024 Q2 then gradual decline in every region | Cause to establish with external sources |
| Latency thresholds | First thresholds made latency decide the tier for ~41% of tiles | Revised to < 100 / < 300 ms; original kept as sensitivity scenario |

## Validation

`src/validate.py`: 20/20 checks pass (tests conserved at every level, no
duplicates, complete quarters, row counts, plausible values, tier shares,
population totals).

## Known limitations

- Speed tests are voluntary: they over-represent connected, urban users.
- An unmeasured area is not an unconnected area.
- Ookla provides averages per tile, not medians or distributions.
- "Fixed" may include Wi-Fi tests over 4G home routers (to verify).
- Device counts are over-counted across tiles.

## Figures

`boundaries_check.png`, `population_density.png`, `quadkey_filter.png`,
`ookla_tiles_mobile_2024q1.png`, `tiles_clipped_fixed_2026q3.png`,
`tiers_2026q3.png`