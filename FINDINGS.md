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