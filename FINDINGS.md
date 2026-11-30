Raster vs departments: 0.07% gap, well under the 1% limit. Almost no population is lost along the borders.
WorldPop vs UN: 29,499,946 against 29,879,337, so WorldPop is 1.3% lower.That's normal for two independent estimates.

## Step 5 – Ookla download (2026-11-28)

### F1. Complete coverage of the study period
- **Observation:** 11 quarters downloaded for both fixed and mobile, from
  2024 Q1 to 2026 Q3, with no missing quarter. 2026 Q4 not yet published
  at download time.
- **Status:** Verified.

### F2. "Fixed" is Wi-Fi from phones, not fixed lines (resolved)
- **Observation:** In the raw files, fixed has 1.8 to 3.8 times more tests
  than mobile depending on the quarter (2024 Q1: 14,241 vs 3,788).
- **Explanation (Ookla Open Data documentation):** Both layers contain only
  tests "from mobile devices with GPS-quality location". The fixed layer
  holds those with "a non-cellular connection type (e.g. WiFi, ethernet)";
  the mobile layer those with a cellular connection.
- **Implication:** "Fixed" means phones on Wi-Fi. In Cameroon this includes
  Wi-Fi from 4G home routers and phone hotspots, so part of the "fixed" data
  measures the mobile network. Desktop and laptop tests are not included.
  The article must describe the layers as "Wi-Fi" and "cellular" rather than
  "fixed broadband" and "mobile".
- **Also:** The documentation does not state whether latency is round trip.
  The Usable threshold (< 300 ms) assumes it is; state this assumption.
- **Status:** Resolved.

### F3. Test volume grows strongly over the period
- **Observation:** Raw tests per quarter grew from 14,241 to 32,687 for fixed
  (+130%) and from 3,788 to 9,866 for mobile (+160%) between 2024 Q1 and
  2026 Q3. Mobile peaked at 11,025 tests in 2026 Q1.
- **Implication:** The sample changes over time. Quality trends between
  quarters may partly reflect who tests, not only network changes. Must be
  considered for RQ2 and RQ3.
- **Status:** Verified (volume); effect on trends to be assessed.
  Part of the growth comes from heavy-tester spikes rather than more users (see F9).

### F4. Mobile and fixed volume too low for quarterly department analysis (updated)
- **Observation:** Departments with fewer than 30 tests per quarter: fixed
  35 to 43 of 58 (60–74%); mobile 32 to 47 of 58 (55–81%), depending on
  the quarter.
- **Implication:** Quarterly results are only reliable at country, region and
  metropolis-vs-rest level. Department results need pooling over longer
  periods; some departments remain below 30 tests even over the whole period
  (see F7).
- **Status:** Verified. Pooling decision pending.

## Step 6 – Clipping to Cameroon (2026-11-29)

### F5. Share of tests inside Cameroon is stable
- **Observation:** Of all tests in the 36 squares, the share inside Cameroon
  is 82.1% to 89.0% for fixed (all quarters), and 71.0% to 83.9% for mobile
  (2024 Q1 to 2026 Q2). In total, 27,199 tile rows kept: 14,371 fixed and
  12,828 mobile.
- **Status:** Verified.

### F6. Anomaly: mobile 2026 Q3
- **Observation:** Only 57.8% of mobile tests are inside Cameroon in 2026 Q3,
  against 71.0% to 83.9% in all earlier quarters. Mobile tests inside
  Cameroon fell from 7,717 (2026 Q2) to 5,705 (2026 Q3), −26%, while
  tests in the same squares outside Cameroon rose from 3,153 to 4,161, +32%.
- **Diagnosis (2026-11-29):** Two independent effects.
  1. **Inside:** the drop is concentrated in Mfoundi (Yaoundé), from 2,962
     to 1,438 tests (−1,524), which is 76% of the total drop of 2,012.
     Wouri fell by 340; other changes are small, and some departments rose
     (Fako +133, Lom-et-Djérem +81, Diamaré +53).
  2. **Outside:** the rise is concentrated in two 1-degree cells matching
     Maiduguri, Nigeria (+593) and N'Djamena, Chad (+225).
- **Conclusion:** The low share kept is not a sign of a change in Ookla's
  method. It reflects one large city inside Cameroon testing less and two
  neighbouring cities testing more.
- **Open question:** Whether Mfoundi's 2026 Q2 was a spike or its Q3 a dip
  (checked with tests per device across all quarters).
- **Implication:** National mobile figures are sensitive to activity in
  Mfoundi alone. Results for mobile should be reported per department, and
  any national or regional trend checked with and without the metropolises.
- **Status:** Mostly resolved.

### F7. The North-West outside Bamenda is barely measured (updated)
- **Observation:** Total tests over 11 quarters (fixed / mobile): Mezam
  (Bamenda) 7,691 / 961; Boyo 130 / 21; Donga-Mantung 26 / 1; Menchum 0 / 23;
  Momo 6 / 4; Bui 5 / 3; Ngo-Ketunjia 1 / 0.
- **Interpretation:** Apart from Mezam, the six other North-West departments
  together have 168 fixed and 52 mobile tests in almost three years. The
  pattern is regional, not limited to the two departments without tiles.
- **Hypotheses:** Insecurity in the region since 2016–2017, low smartphone
  use, or Ookla's location filtering. To support with sources and to compare
  with tests per 1,000 people in other regions before any claim.
- **Wording rule:** "Unmeasured", not "unconnected".
- **Status:** Pattern verified; cause open.

### F8. The measured area is a tiny fraction of the territory
- **Observation:** Each tile covers about 0.37 km². At most 1,702 fixed tiles
  (2026 Q3) are measured in one quarter, about 635 km², or 0.14% of
  Cameroon's 466,544 km² (OCHA COD-AB).
- **Implication:** Area is the wrong denominator. Representativeness must be
  measured by population living in measured tiles (Step 7).
- **Status:** Verified (area); population share to come in Step 7.

## Step 7 – Population, tiers and urbanisation (2026-11-29)

### F10. Tile dataset composition
- **Observation:** 27,199 tile rows (type × quarter), 6,258 unique tiles.
  Urbanisation class of unique tiles (GHS-SMOD 2025): urban centre 2,835
  (45.3%), rural 2,126 (34.0%), urban cluster 1,296 (20.7%), water 1.
  139 unique tiles (2.2%) have zero WorldPop population.
- **Interpretation:** Nearly half of measured tiles are in urban centres,
  confirming that tests concentrate in cities. Zero-population tiles are
  probably roads, markets, offices or other non-residential places.
- **Status:** Verified.

### F11. Most tiles have very few tests
- **Observation:** 17,637 of 27,199 tile rows (64.8%) have fewer than 5 tests.
- **Implication:** Individual tiles are too noisy to interpret alone.
  Conclusions must come from test-weighted department aggregates; tiles
  under 5 tests are excluded from maps.
- **Status:** Verified.

### F12. Most of the population lives where no test is recorded (updated)
- **Observation:** National share of population living in a measured tile,
  per quarter: fixed from 14.4% (2024 Q1) to 22.6% (2026 Q3); mobile from
  11.8% to 19.3%. Over the whole period, tiles measured at least once cover
  33.0% (fixed) and 38.7% (mobile) of the population.
- **Implication:** About two thirds of Cameroon's population live in tiles
  never measured by Ookla over almost three years. Core result for RQ3.
- **Status:** Verified.

### F13. Fixed and mobile usability are similar among measured people (updated)
- **Observation:** Population-weighted share of measured people at Usable or
  better (revised thresholds), 2026 Q3: fixed 91.1%, mobile 84.6%. Over the
  period: fixed 78.6–91.9%, mobile 79.6–90.7%.
- **Note:** The earlier unweighted tile shares (73.0% vs 42.5%) were driven by
  the original latency thresholds and by low-test tiles.
- **Status:** Verified (revised thresholds).

### F14. No urban advantage in tier shares; urban centres score lowest (updated)
- **Observation:** Test-weighted tier shares, tiles with at least 5 tests, all
  quarters. Usable or better: fixed: rural 57.7%, urban centre 54.4%, urban
  cluster 65.9%; mobile: rural 57.7%, urban centre 43.8%, urban cluster
  59.1%. Poor is at most 0.5% in every class.
- **Explanation:** Speeds are similar across classes (median download 21–31
  Mbps), but urban centres have the highest median latency (96 ms fixed,
  101 ms mobile, vs 71–85 ms elsewhere). With the 100 ms Usable threshold,
  latency decides the tier (see F15).
- **Caveat:** Rural results rest on few reliable tile rows (267 fixed, 230
  mobile, vs 5,784 and 2,608 in urban centres). Rural tests are also likely
  biased toward places with coverage (selection bias).
- **Hypothesis:** Congestion in dense urban cells and backhaul raises latency.
  To test in Phase 2 by comparing idle latency with latency under load.
- **Status:** Explained for the current thresholds; to re-check after the
  threshold decision.

### F15. Latency, not speed, determines the tier for about 4 in 10 tiles (updated)
- **Observation:** 87.2% of fixed and 85.8% of mobile tile rows meet the
  Usable speed conditions (≥ 3 Mbps down, ≥ 1 Mbps up). Of all tile rows,
  40.7% (fixed) and 41.8% (mobile) meet them but have latency ≥ 100 ms, which
  places them in Basic.
- **Implication:** With the current thresholds, "Basic" mostly means "fast
  but high latency", not "messaging only". Tier labels do not match what
  the tiers measure.
- **Next action:** Review latency thresholds against published application
  requirements. A voice/video provider recommends < 150 ms one-way,
  i.e. < 300 ms round trip (RingCentral QoS guidelines).
- **Status:** Open, pending threshold decision.

### F16. Median speeds are well above the Usable thresholds everywhere
- **Observation:** Tiles with at least 5 tests, all quarters, medians:
  fixed: rural 30.8 / 11.0 Mbps (down / up), urban centre 24.2 / 7.4, urban
  cluster 24.9 / 9.0; mobile: rural 22.7 / 15.3, urban centre 25.7 / 15.6,
  urban cluster 21.2 / 13.7.
- **Implication:** For people in measured tiles, download speed is rarely the
  limiting factor; latency and coverage are. The main quality gap may be
  between measured and unmeasured areas (F12) rather than within measured ones.
- **Caveat:** Ookla gives averages per tile; medians here are medians of tile
  averages, not of individual tests.
- **Status:** Verified.

### F17. Fixed and mobile latency move in opposite directions (updated)
- **Observation (national):** Test-weighted fixed latency fell from 197.9 ms
  (2024 Q1) to 69.4 ms (2026 Q3), −65%. Mobile latency rose from 95.9 ms
  (2024 Q2) to 124.1 ms (2026 Q3), +29%.
- **Fixed, by region (regions with ≥ 30 tests):**
  1. A simultaneous step between 2024 Q1 and Q2 in most regions: North
     −150 ms, South −94, North-West −85, West −81, Centre −57,
     South-West −53, Littoral −37.
  2. Then a gradual decline in every region through 2025, levelling off at
     about 50–90 ms in 2026 (e.g. Centre 158 → 65 ms, Littoral 145 → 73 ms,
     2024 Q2 → 2026 Q3).
- **Interpretation (fixed):** A single new test server would produce one step,
  not a seven-quarter decline. The synchronised movement across regions
  points to a national-level factor on the path to test servers: backbone,
  international transit, peering at the internet exchange, content caching,
  or test servers added over time. The 2024 Q2 step may include a
  measurement change.
- **Caveat:** In 2024 Q1, several regions have fewer than 30 tests, so the
  national 197.9 ms partly reflects which regions were measured.
- **Mobile, by region:** No common trend; most regions vary between about
  80 and 160 ms, consistent with low test counts. Exception: Littoral
  (Douala) rises steadily from 65 ms (2024 Q1) to 133 ms (2026 Q3), roughly
  double; Centre rises less regularly from 74 to 103 ms.
- **Interpretation (mobile):** Consistent with growing congestion in Douala's
  mobile network. To test with latency under load (Phase 2).
- **Next action:** Find external evidence: history of Ookla test servers in
  Cameroon, public information on national backbone, internet exchange and
  caching changes in 2024–2026.
- **Status:** Pattern verified; causes open.

### F18. Results are highly sensitive to the latency threshold
- **Observation:** Fixed, share of measured people at Usable or better:
  revised thresholds 78.6% → 91.1% (2024 Q1 → 2026 Q3); original thresholds
  12.1% → 74.7%. Mobile: revised 79.6% → 84.6%; original 63.2% → 41.4%.
- **Implication:** With the original thresholds, almost the whole fixed trend
  comes from latency (F17). The article must report both scenarios and
  explain why the revised thresholds are the main ones (F15).
- **Status:** Verified.

### F19. The main divide is measurement, not quality among the measured
- **Observation:** 2026 Q3, metropolises (Wouri + Mfoundi) vs rest of the
  country. Share of population in measured tiles: fixed 77.3% vs 7.0%;
  mobile 61.1% vs 7.3%. Usable or better among measured people: fixed 93.2%
  vs 84.3%; mobile 85.3% vs 82.8%. Fixed download: 32.8 vs 41.7 Mbps.
  Metropolises account for 76.5% of fixed tests and 60.3% of mobile tests.
- **Interpretation:** Outside Douala and Yaoundé, more than 92% of people live
  where no test was recorded in the quarter. Among those measured, quality is
  only somewhat lower than in the metropolises.
- **Implication for RQ1:** The hypothesis ("less than half outside the
  metropolises reach Usable") is not supported for measured people. RQ1 must
  be answered with the measured share alongside: quality is known for only a
  small minority outside the metropolises.
- **Status:** Verified (2026 Q3). Trend over quarters to compute for RQ2.

### F20. RQ2 hypothesis cannot yet be assessed
- **Observation:** The metropolis vs rest quality gap in 2026 Q3 is small
  (8.9 points fixed, 2.5 points mobile, Usable or better), but the trend
  over quarters has not been computed yet.
- **Next action:** Phase 2, round 4: quarterly gap, absolute and relative,
  with and without the 2026 heavy-tester quarters (F9).
- **Status:** Open.

### F21. Validation: all 20 checks pass (updated)
- **Observation:** Full pipeline rebuilt from raw files with
  `run_pipeline.py`; all 20 checks pass, including the yearly department
  table (348 rows, tests conserved). Latency range 1–1,968 ms, 3 values
  missing (F22). 244,390 of 297,600 tests in the 36 squares (82.1%) fall
  inside Cameroon.
- **Status:** Verified. Phase 1 dataset tagged v0.1-data.

### F22. Three tiles with a failed latency measurement (updated)
- **Observation:** 3 mobile tile rows report 0 ms idle latency, each with a
  single test and a single device: Mfoundi 2025 Q2 and 2026 Q2,
  Mefou-et-Afamba 2026 Q2. Their latency under load is 705–1,622 ms, which
  contradicts a 0 ms idle latency.
- **Conclusion:** Failed idle latency measurement, not on-site testing near a
  server. Treated as missing (see METHODS_LOG). Impact: 3 of about 244,000
  tests, i.e. about 0.001%.
- **Status:** Resolved.

### F23. Yearly pooling makes most departments usable, but not all
- **Observation:** Departments with fewer than 30 tests per year: fixed
  33 of 58 (2024), 24 (2025), 21 (2026 Q1–Q3); mobile 28, 20 and 19.
  Reliable departments therefore rise from 25 to 37 (fixed) and from 30 to
  39 (mobile) over the period.
- **Implication:** Even pooled by year, about a third of departments remain
  insufficiently measured in 2026. These are shown as "insufficient data"
  and form part of the RQ3 result. The rise reflects growing test volume (F3).
- **Status:** Verified.

### F24. Revised thresholds: most measured tiles are Good or Usable
- **Observation:** 2026 Q3, unweighted share of tiles by tier with revised
  thresholds: fixed Good 60.8%, Usable 28.4%, Basic 8.2%, Poor 2.6%;
  mobile Good 34.8%, Usable 48.7%, Basic 10.7%, Poor 5.9%.
- **Comparison:** With the original thresholds, Basic was the largest tier
  (24.4% fixed, 51.6% mobile, F13/F15). The change comes entirely from
  latency, since speed thresholds are unchanged.
- **Status:** Verified.

## Phase 2, Round 1 – Representativeness (2026-11-30)

### F25. Wi-Fi testing is about 100 times more frequent in the Littoral than in the North
- **Observation (2026 Q3, tests per 1,000 people):** Wi-Fi: Littoral 3.44,
  Centre 1.45, South-West 0.69, South 0.50, North-West 0.48, West 0.41,
  Adamawa 0.16, East 0.15, Far North 0.04, North 0.03. Cellular: Littoral
  0.50, Centre 0.31, West 0.17, East 0.15, South 0.15, Adamawa 0.11,
  South-West 0.11, North 0.08, North-West 0.06, Far North 0.05.
- **Interpretation:** About a 100-fold range for Wi-Fi and 10-fold for
  cellular. Wi-Fi measurement follows where Wi-Fi access (home routers,
  offices, hotspots) exists, which is concentrated in Douala and Yaoundé.
- **Figure:** reports/figures/r1_tests_per_1000_region.png
- **Status:** Verified.

### F26. In seven of ten regions, under 10% of the population is measured on Wi-Fi
- **Observation (2026 Q3, share of population in measured tiles):** Wi-Fi:
  Littoral 61.7%, Centre 49.9%, South-West 14.4%, West 9.4%, South 8.8%,
  North-West 6.6%, Adamawa 5.2%, East 4.8%, North 3.7%, Far North 2.1%.
  Cellular: Littoral 47.7%, Centre 39.3%, Adamawa 11.7%, South-West 10.7%,
  South 9.0%, West 8.7%, North 7.4%, East 7.1%, Far North 4.4%,
  North-West 4.2%.
- **Implication:** Outside Littoral and Centre, quality estimates describe a
  small minority of residents. Results for those regions must always be
  shown with the share measured.
- **Status:** Verified.

### F27. Testing is strongly concentrated; slight easing after 2024
- **Observation (Gini of tests across departments, weighted by population):**
  Wi-Fi 0.724 (2024), 0.696 (2025), 0.705 (2026 Q1–Q3); cellular 0.640,
  0.579, 0.582. Share of tests from the 10% of people in the most-tested
  departments: Wi-Fi 47.7%, 40.8%, 44.3%; cellular 36.4%, 36.8%, 30.8%.
- **Interpretation:** Testing spread somewhat between 2024 and 2025, then
  stabilised. Cellular is less concentrated than Wi-Fi every year.
- **Caveat:** Computed across departments, so it is a lower bound: testing
  is also concentrated within departments.
- **Figure:** reports/figures/r1_concentration_curve.png
- **Status:** Verified.

### F28. Density explains little of who is measured, beyond the two metropolises
- **Observation (2025, 58 departments):** Spearman correlation between
  population density and share of population measured: Wi-Fi 0.20,
  cellular 0.24, below the ~0.26 needed for significance at 5% with n = 58.
  Wouri and Mfoundi (densities above 3,000 per km²) are measured at about
  87–90%; the other 56 departments range from 0% to 52% with no clear link
  to density, and several departments of 100–300 people per km² have almost
  no one measured.
- **Interpretation:** Measurement depends on factors other than density:
  presence of a regional town, network deployment, local conditions
  (e.g. insecurity in the North-West, F7).
- **Next action:** List dense but unmeasured departments.
- **Figure:** reports/figures/r1_density_vs_measured.png
- **Status:** Verified; causes open.

## Phase 2, Round 2 – Overall picture (2026-11-30)

*Hypotheses for Rounds 1 and 2 were not written before analysis.*

### F29. Typical quality, 2025: similar download, cellular uploads twice as fast
- **Observation (tiles with ≥ 5 tests, weighted by tests; p10 / median / p90):**
  download Wi-Fi 7.0 / 27.7 / 69.5 Mbps, cellular 8.2 / 28.3 / 51.9;
  upload Wi-Fi 3.1 / 7.9 / 15.5, cellular 5.8 / 16.9 / 33.6;
  idle latency Wi-Fi 41 / 81 / 170 ms, cellular 41 / 110 / 197 ms.
- **Note:** 90% of tests are below 197 ms idle latency, so the 300 ms Usable
  threshold rarely binds. A separate group of cellular tiles sits below
  1 Mbps download (about 0.3–0.6 Mbps), probably 3G/2G-only areas.
- **Caveat:** Distributions of tile averages, not of individual tests.
- **Figure:** reports/figures/r2_distributions_2025.png
- **Status:** Verified.

### F30. In the same place, cellular is at least as good as Wi-Fi
- **Observation:** 1,507 tile-quarters (523 tiles) with ≥ 5 tests on both
  layers. Wi-Fi minus cellular, median: download −4.5 Mbps (Wi-Fi faster
  in 41% of pairs), upload −8.4 Mbps (Wi-Fi faster in 20%), idle latency
  +2.0 ms (Wi-Fi lower in 49%).
- **Interpretation:** Consistent with F2: Wi-Fi tests often go through 4G
  home routers or hotspots, adding a shared link and a weaker uplink.
- **Caveat:** Paired tiles are mostly urban, where both layers are tested.
- **Status:** Verified.

### F31. Latency under load is extreme on cellular
- **Observation (national, test-weighted):** cellular latency under load
  (download phase) 1,190–1,874 ms per quarter, 12.2 to 19.7 times idle
  latency. Wi-Fi 548–1,241 ms, 3.9 to 8.5 times idle latency, falling from
  1,241 ms (2024 Q4) to 548–588 ms (2026).
- **Interpretation:** Strong sign of congestion or oversized buffers
  (bufferbloat): responsiveness collapses when the connection is busy.
- **Implication:** Tiers use idle latency, so they likely overstate the real
  experience. Proposed: a third tier scenario using latency under load
  (Phase 3).
- **Figure:** reports/figures/r2_national_trends.png
- **Status:** Verified; causes to discuss in Round 4.

### F32. National trends: download flat, Wi-Fi upload and latency improve
- **Observation (2024 Q1 → 2026 Q3):** cellular download 29–31 Mbps from
  2024 Q2 (thin quarters excluded: 2024 Q1 18.6, 2026 Q2 24.9); cellular
  upload 16.9 → 16.3 Mbps (from 2024 Q2). Wi-Fi upload 7.7 → 11.3 Mbps
  (+47%); Wi-Fi download dipped to 27.5 (2024 Q4), peaked at 43.9
  (2026 Q1), then 34.9.
- **Interpretation:** The Wi-Fi download peak coincides with the Mfoundi
  heavy-tester quarters (F9) and is not a clear trend.
- **Status:** Verified.