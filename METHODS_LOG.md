# Methods Log

## 2026-11-23 – Study period starts in 2024 Q1
- **Decision:** Analyse Ookla data from 2024 Q1 to the latest published quarter.
- **Reason:** Gives more than two years of quarterly data, enough to see a trend.
  The latency-under-load columns exist since 2022 Q4, so they are available
  for the whole period.
- **Alternative rejected:** Starting in 2019 (first Ookla release). More history,
  but older quarters lack latency under load, and 2020–2021 are distorted by COVID.

## 2026-11-23 – Metropolises defined as Wouri and Mfoundi
- **Decision:** The "metropolis" group for RQ2 is the Wouri (Douala) and
  Mfoundi (Yaoundé) departments.
- **Reason:** They contain Cameroon's two largest cities. Fixed before looking
  at any results, so the definition cannot be tuned to fit the findings.
- **Alternative rejected:** Using GHSL "urban centres". More objective, but would
  include smaller cities and blur the comparison with the two capitals.

  ## 2026-11-23 – Department as the main unit of analysis
- **Decision:** Results are computed and reported mainly at department level
  (58 departments), with regions (10) and the national level as summaries.
- **Reason:** Regions are too coarse: a single region mixes a large city with
  remote rural areas and hides the gaps we want to measure. Departments are
  fine enough to show local differences while most still have enough speed
  tests to give reliable averages. Departments are also an administrative
  level used by the State, so results map onto real decision-making units.
- **Alternative rejected:** Arrondissements (about 360). Finer, but many would
  have too few tests per quarter to be reliable, so a large part of the map
  would be flagged as low confidence.

## 2026-11-23 – Test-weighted averages instead of simple means
- **Decision:** When combining tiles into a department, region or country,
  each tile's average is weighted by its number of tests.
- **Reason:** Ookla provides one average per tile, but tiles have very
  different numbers of tests. A simple mean would give a tile with 2 tests
  the same weight as a tile with 2,000 tests, letting a few unrepresentative
  measurements distort the result. Weighting by tests reproduces the average
  over all individual tests, which is what the area really experienced.
- **Alternative rejected:** Simple mean of tile averages (statistically biased),
  and median of tile averages (more robust to outliers, but still ignores how
  many tests each tile represents).

## 2026-11-23 – Minimum number of tests
- **Decision:** A department-quarter with fewer than 30 tests is flagged
  "low confidence" and not used for conclusions. A tile with fewer than 5
  tests is kept in totals but never shown on its own on a map.
- **Reason:** An average based on very few tests can be driven by one or two
  unusual measurements. 30 is a common rule of thumb for a reasonably stable
  average. At tile level, 5 tests filters out the noisiest tiles while keeping
  most of the data.
- **Alternative rejected:** No threshold (fragile results in sparse areas), or
  a higher threshold such as 50 (more reliable but excludes more rural areas,
  which are exactly the ones this study cares about). The effect of choosing
  30 versus 50 will be tested in the sensitivity analysis.

## 2026-11-23 – Usability tiers and thresholds
- **Decision:** Each tile is classified into one of four tiers, checked from
  the top down, a tile needing to meet all conditions of a tier:
  Good (≥ 10 Mbps down, ≥ 3 Mbps up, < 50 ms), Usable (≥ 3 Mbps down,
  ≥ 1 Mbps up, < 100 ms), Basic (≥ 1 Mbps down), Poor (below that).
- **Reason:** Raw speeds mean little to citizens or decision-makers. Tiers
  translate them into what people can actually do online: stream, make video
  calls, use mobile money. Upload and latency are included because video
  calls and online classes depend on them, not only on download speed.
  Sources to be added: published bandwidth requirements of common
  applications (e.g. Zoom, Google Meet, YouTube).
- **Alternative rejected:** Using a single national broadband definition such
  as the US FCC 100/20 Mbps. Designed for a different market, it would
  classify almost all of Cameroon as unserved and hide meaningful differences
  between areas.

  ## 2026-11-23 – Administrative boundaries source
- **Decision:** Use OCHA COD-AB for Cameroon (version v01, valid from 2019-01-04),
  standard layers cmr_admin1 (regions) and cmr_admin2 (departments).
- **Reason:** Official boundary set used by the UN, with stable P-codes for every
  region and department. Joining on codes avoids errors from spelling and accents.
  Standard layers used, not the edge-matched (_em) ones, which are meant for
  cartography. Downloaded from HDX on <date>.
- **Alternative rejected:** GADM 4.1. Widely used, but joins would rely on names,
  and its license restricts commercial reuse.

## 2026-11-23 – Metropolises identified by code
- **Decision:** Metropolis departments are referenced by P-code in config.yaml:
  CM005004 (Wouri, Douala) and CM002007 (Mfoundi, Yaoundé).
- **Reason:** Codes are stable and independent of spelling or accents, unlike names.

## 2026-11-23 – Population source and year
- **Decision:** Use WorldPop constrained 100 m population, release R2025A,
  year 2025 (cmr_pop_2025_CN_100m_R2025A_v1.tif). Population summed per
  department with zonal statistics (cells counted where their centre falls).
- **Reason:** Constrained estimates place people only where buildings exist,
  which suits a country with large forested and sparsely settled areas.
  2025 is the middle of the study period. Raster total: <your number>;
  UN 2025 estimate: 29,879,337. Downloaded on <date>.
- **Alternative rejected:** Unconstrained WorldPop (spreads people into
  uninhabited areas), and a separate population year per quarter (adds
  complexity for little gain over a 2–3 year period).

  ## 2026-11-23 – Spatial pre-filter for Ookla data
- **Decision:** Pre-filter Ookla's global files with the list of zoom-8
  quadkeys whose squares intersect Cameroon (36 squares).
- **Reason:** Every zoom-16 Ookla tile shares the first 8 digits of the
  zoom-8 square that contains it, so this filter keeps all of Cameroon's
  tiles while discarding most of the world. It makes downloads fast and
  cheap. Exact clipping to the national border is done later, in Step 6.
- **Alternative rejected:** Downloading full global files and clipping
  locally (several hundred MB per file, slow), or filtering by bounding
  box only (keeps many more tiles from neighbouring countries).


  ## 2026-11-23 – Ookla data download
- **Decision:** Download Ookla Open Data fixed and mobile Parquet tiles from
  2024 Q1 to <last quarter found>, keeping only tiles in the 36 zoom-8
  squares covering Cameroon. Columns kept: quadkey, tile, avg_d_kbps,
  avg_u_kbps, avg_lat_ms, avg_lat_down_ms, avg_lat_up_ms, tests, devices.
- **Reason:** Parquet allows remote, filtered reading. Ookla may revise past
  data, so download dates are recorded in reports/download_log.csv.
- **Alternative rejected:** Shapefile format (larger, slower, no latency
  under load fields).

  ## 2026-11-29 – Assigning tiles to departments
- **Decision:** Each Ookla tile is assigned to the department containing its
  centre point (computed in EPSG:3857, then returned to EPSG:4326). Tiles
  whose centre lies outside Cameroon are dropped.
- **Reason:** Tiles are about 610 m wide, so the centre gives each tile exactly
  one department, with no double counting on borders. The share of tests
  kept per quarter is recorded in reports/clip_summary.csv.
- **Alternative rejected:** Splitting tiles across departments by overlapping
  area. More precise on borders, but Ookla gives one average per tile, so
  splitting it would invent sub-tile detail that does not exist.

  ## 2026-11-29 – Urbanisation class per tile
- **Decision:** Each tile gets the GHS-SMOD R2023A class (epoch 2025, 1 km)
  read at its centre point, grouped into urban centre (30), urban cluster
  (21–23), rural (11–13) and water (10). File: <file name>, downloaded <date>.
- **Reason:** GHS-SMOD applies the UN-recommended Degree of Urbanisation
  method, so results are comparable with OECD and EU studies. Sampling at
  the tile centre avoids reprojecting the raster.
- **Alternative rejected:** Using administrative status (city vs not), which
  is not standardised and does not capture peri-urban areas.

## 2026-11-29 – Population per tile
- **Decision:** Tile population = sum of WorldPop 2025 cells whose centre lies
  inside the tile, computed once per unique tile.
- **Reason:** Allows results to be expressed in people, not tiles, and
  measures how much of the population lives in measured tiles.

  ## 2026-11-29 – Latency thresholds revised
- **Decision:** Good tier latency < 100 ms (was < 50 ms); Usable tier latency
  < 300 ms (was < 100 ms). Speed thresholds unchanged.
- **Reason:** The first run showed latency decided the tier for about 41% of
  tiles (F15). The original values were stricter than published application
  requirements: < 150 ms one-way, about < 300 ms round trip, for voice and
  video (RingCentral QoS guidelines). Ookla latency is round trip.
- **Transparency:** This change was made after seeing initial results. The
  original thresholds are kept as a sensitivity scenario, and both results
  are reported in the article.
- **Alternative rejected:** Keeping 50/100 ms, which would label most fast
  connections as "Basic" and misdescribe what users can do.

  ## 2026-11-29 – Aggregation rules
- **Decision:** Speeds and latency are averaged with test weights; tier
  shares are weighted by population living in measured tiles. Every area
  (department, region, country, metropolises vs rest, urbanisation class)
  is computed directly from tiles. Every department appears in every
  quarter, including those with no tests.
- **Reason:** Test weighting reproduces the average over individual tests.
  Population weighting expresses tiers in people, matching RQ1. Averaging
  department averages would give a small department the same weight as a
  large one. Keeping empty departments makes unmeasured areas visible (RQ3).
- **Note:** Urbanisation-class tables have no population denominator,
  because population per class is not computed.

  ## 2026-11-29 – Zero latency treated as missing
- **Decision:** Tile rows with an average latency of 0 ms are given a missing
  latency. They are excluded from latency averages and cannot be classified
  Good or Usable.
- **Reason:** 3 mobile tile rows, 1 test each, report 0 ms idle latency but
  705–1,622 ms latency under load, which is contradictory: the idle latency
  measurement failed. Treating it as missing avoids crediting unmeasured low
  latency. Impact: 3 of about 244,000 tests.

  ## 2026-11-29 – Reporting levels and pooling
- **Decision:** Quarterly results for the country, regions and metropolises
  vs rest. Department results pooled by year (2024, 2025, 2026 Q1–Q3): each
  tile's quarters are combined, speeds re-weighted by tests, tiers
  recomputed, and each tile's population counted once per year.
- **Reason:** 35–43 (fixed) and 32–47 (mobile) of 58 departments have fewer
  than 30 tests per quarter. Departments still under 30 tests in a year are
  reported as insufficient data, itself a result for RQ3.
- **Alternative rejected:** Quarterly department results (mostly unreliable);
  whole-period pooling only (hides change over time).

  ## 2026-11-30 – Loaded-latency tier scenario
- **Decision:** A third tier scenario applies the main thresholds (Good
  < 100 ms, Usable < 300 ms) to latency under load (download phase,
  avg_lat_down_ms) instead of idle latency. Missing loaded latency cannot
  reach Good or Usable.
- **Reason:** Cellular latency under load is 12–20 times idle latency (F31),
  so idle-latency tiers describe an unloaded connection. The application
  requirement is the same whether the connection is busy or not.
- **Use:** Stress scenario, reported alongside the main and original
  scenarios, and used in the robustness test of the RQ4 ranking.

  ## 2026-12-19 – Clustering: weak structure, one pre-declared alternative
- **Observation:** K-means on 10 standardised features (28 departments)
  gives silhouette 0.20–0.22 for k = 2–6; k = 5–6 produce groups of 1–2.
- **Decision:** Keep k = 4 as a descriptive typology (silhouette 0.220,
  stability 0.579, smallest group 5). Check with hierarchical clustering
  (Ward). Test ONE alternative, added after seeing the weak silhouette:
  K-means on the first 3 principal components. No other variants.
- **Reason:** Several features are correlated; PCA removes redundancy.
  Limiting to one declared alternative avoids searching for a favourable
  result.
- **Note:** The priority lists (Steps 3.4–3.5) do not depend on the clustering.

## 2026-12-19 – "Upgrade quality" priority score
- **Scope:** 30 departments reliable on both layers in 2025 (metropolises
  included and flagged).
- **Components:** quality gap (100 − Usable+, mean of layers); measured
  people below Usable (mean of layers); demand (tests per 1,000, mean of
  layers); worsening (fall in Usable+ since 2024, main scenario, 0 if 2024
  unreliable); congestion (cellular load ratio). Each converted to a
  percentile rank among the 30 departments.
- **Score:** weighted sum of the five ranks.
- **Robustness:** 3 tier scenarios × 1,000 weight vectors drawn from a
  uniform Dirichlet(1, 1, 1, 1, 1) (seed 42) = 3,000 rankings. Robust
  priority = top 10 in ≥ 80% of rankings; likely = 50–80%.
- **Check:** demand measured by devices per 1,000 instead of tests per 1,000.
- **Reason:** results do not rest on one arbitrary weighting; percentile
  ranks prevent any component from dominating through its units.

  ## Phase 3, Step 3.4 – "Upgrade quality" priorities (2026-12-19)

*30 departments reliable on both layers; 5 components as percentile ranks;
3 tier scenarios × 1,000 Dirichlet weightings = 3,000 rankings.*

### F54. Three robust "upgrade quality" priorities, two outside the metropolises
- **Observation (share of rankings in the top 10):** robust (≥ 80%): Mvila
  92% (Ebolowa), Mezam 89% (Bamenda), Wouri 87% (Douala). Likely (50–80%):
  Noun 80% (just below the threshold), Ndé 65%, Moungo 65%, Fako 60% (Buea),
  Mfoundi 58% (Yaoundé). Next: Lekié 49%, Lom-et-Djérem 42%, Mayo-Danay
  40%, Menoua 34%, Mifi 34%.
- **Interpretation:** Five of the eight departments at ≥ 50% contain a
  regional capital. Outside the metropolises, Mvila and Mezam are robust
  priorities, with Noun at the threshold.
- **Profiles:** sparse, fragile under load (Mvila, Noun, Ndé); secondary
  urban hubs (Mezam, Fako); metropolises (Wouri, Mfoundi); cellular-
  dependent (Moungo).
- **Figure:** reports/figures/p3_upgrade_priorities_2025.png
- **Status:** Verified.

### F55. The composite ranking is robust to the latency thresholds
- **Observation:** Spearman correlation between equal-weight rankings:
  main–original 0.81, main–loaded 0.79, original–loaded 0.86. Six
  departments are in the equal-weight top 10 in all three scenarios: Fako,
  Mezam, Moungo, Mvila, Noun, Wouri.
- **Comparison:** quality-only department rankings correlate at 0.12–0.53
  across thresholds (F37).
- **Interpretation:** Demand, people affected and congestion do not depend
  on the thresholds and stabilise the ranking. Answers the robustness part
  of RQ4.
- **Status:** Verified.

### F56. The score favours well-measured places; thinly measured weak areas rank lower
- **Observation:** Of the four double-quadrant departments (F45), only Mvila
  is robust (92%); Lom-et-Djérem 42% (70% main, 16% loaded), Menoua 34%,
  Vina 17%. Departments of the "cellular-dependent, weakest quality" profile
  rarely reach the top 10 (Moungo 65%, Mayo-Danay 40%, Menoua 34%).
- **Interpretation:** Demand and people affected are measured quantities, so
  departments with poor quality but few tests and few measured people rank
  lower. This reflects thin measurement, not good service; these areas are
  addressed by the "measure first" list.
- **Check (heavy testers, F9):** with devices per 1,000 instead of tests,
  the top 10 changes by one department (Lom-et-Djérem out, Mayo-Danay in).
- **Status:** Verified. Phase 3 hypothesis 3 not supported (1 of 4);
  hypothesis 5 supported.

## 2026-12-19 – "Measure first" priority score
- **Scope:** 28 departments not reliable on both layers in 2025.
- **Components:** unmeasured population (mean of layers), density,
  measurement deficit (100 − share measured, mean of layers), number of
  unreliable layers; percentile ranks among the 28.
- **Robustness:** 1,000 Dirichlet(1, 1, 1, 1) weightings (seed 42). Robust =
  top 10 in ≥ 80% of rankings; top-5 frequency also reported.
- **Reason:** identifies where field measurement (drive tests, operator data)
  would cover the most people most efficiently. Quality is not used.