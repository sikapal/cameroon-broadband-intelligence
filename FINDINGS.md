Raster vs departments: 0.07% gap, well under the 1% limit. Almost no population is lost along the borders.
WorldPop vs UN: 29,499,946 against 29,879,337, so WorldPop is 1.3% lower.That's normal for two independent estimates.

## Step 5 – Ookla download (2026-11-28)

### F1. Complete coverage of the study period
- **Observation:** 11 quarters downloaded for both fixed and mobile, from
  2024 Q1 to 2026 Q3, with no missing quarter. 2026 Q4 not yet published
  at download time.
- **Status:** Verified.

### F2. Mobile has fewer tests than fixed
- **Observation:** In the raw files (36 zoom-8 squares), fixed has 1.8 to 3.8
  times more tests than mobile depending on the quarter. Example 2024 Q1:
  14,241 fixed vs 3,788 mobile tests.
- **Hypotheses to verify:** (1) Ookla mobile tiles keep only tests with
  GPS-quality location, which may drop many mobile tests. (2) Tests made
  over Wi-Fi from 4G home routers may be classified as "fixed", so part of
  the "fixed" data may in fact measure the mobile network.
- **Next action:** Check Ookla's documentation on how fixed and mobile tests
  are classified and filtered.
- **Status:** Open. Important for the article's methodology section.

### F3. Test volume grows strongly over the period
- **Observation:** Raw tests per quarter grew from 14,241 to 32,687 for fixed
  (+130%) and from 3,788 to 9,866 for mobile (+160%) between 2024 Q1 and
  2026 Q3. Mobile peaked at 11,025 tests in 2026 Q1.
- **Implication:** The sample changes over time. Quality trends between
  quarters may partly reflect who tests, not only network changes. Must be
  considered for RQ2 and RQ3.
- **Status:** Verified (volume); effect on trends to be assessed.
  Part of the growth comes from heavy-tester spikes rather than more users (see F9).

### F4. Mobile volume may be too low for department-level analysis
- **Observation:** 2,722 to 8,340 mobile tests per quarter inside Cameroon,
  spread across 58 departments, which is 47 to 144 tests per department on
  average, and tests are concentrated in cities.
- **Implication:** Many departments will likely fall below the 30-test rule
  for mobile. Option to evaluate: pool mobile quarters into half-years.
- **Status:** Open. To decide after Step 8 counts.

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

### F7. Two departments never measured, both in the North-West
- **Observation:** Over the whole period, Menchum has no fixed tiles and
  Ngo-Ketunjia has no mobile tiles. Both are in the North-West region.
- **Hypotheses:** Low population or smartphone use, Ookla's location
  filtering, or the effect of insecurity in the region since 2016–2017.
  To support with sources before any claim.
- **Wording rule:** These departments are "unmeasured", not "unconnected".
- **Next action:** In Step 8, check whether neighbouring North-West
  departments also have very few tests.
- **Status:** Open.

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

### F12. About one fifth of the population lives in measured tiles
- **Observation:** In 2026 Q3, 22.6% of Cameroon's population (WorldPop 2025)
  lives in a tile with at least one fixed test, and 19.3% in a tile with at
  least one mobile test.
- **Implication:** For about four people in five, Ookla gives no direct
  measurement in a given quarter. Core result for RQ3. "Measured" here
  means at least one test in the quarter; the share over the whole period
  will be higher (to compute in Step 8).
- **Status:** Verified for 2026 Q3; other quarters in Step 8.

### F13. Fixed tiles show better usability than mobile tiles
- **Observation:** 2026 Q3, share of tiles by tier (unweighted, all tiles):
  fixed: Good 36.0%, Usable 37.0%, Basic 24.4%, Poor 2.6% (Usable or better
  73.0%); mobile: Good 23.9%, Usable 18.6%, Basic 51.6%, Poor 5.9% (Usable
  or better 42.5%).
- **Caveat:** Unweighted tile shares, including low-confidence tiles.
  Population-weighted department figures come in Step 8. Consistent with
  F2's hypothesis that "fixed" includes Wi-Fi tests over home routers.
- **Status:** Preliminary.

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