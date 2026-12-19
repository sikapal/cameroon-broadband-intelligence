# Phase 2 hypotheses (written before analysis)

## Round 1 – Representativeness (written 30/11/2026)
1. Which region has the most tests per 1,000 people? The fewest?
2. Is testing more concentrated than population? Roughly what share of
   tests comes from the 10% of people with the most tests?
3. Does population density explain the share of people measured per
   department (strong / weak / none)?
4. Has measurement become more even across regions between 2024 and 2026?

## Round 2 – Overall picture(written 30/11/2026)
1. Median Wi-Fi download in 2025: below 10, 10–30, or above 30 Mbps? Cellular?
2. Which measure improved most over 2024–2026: download, upload or latency?
3. In the same tile and quarter, is Wi-Fi faster than cellular more than
   half the time? By how much?
4. Is latency under load much higher than idle latency (e.g. more than double)?

## Round 4 – Change, RQ2. Proposed with AI assistance, reviewed by the author on(2026-11-30).

1. Among measured people, the Usable-or-better gap (metropolises minus rest)
   stays under 10 points every quarter, with no significant trend (95%
   interval for the slope includes zero), on both layers.
2. The measurement gap widens: the share of population measured grows
   faster in the metropolises than in the rest of the country.
3. Wi-Fi idle latency falls at a similar pace in both groups (a national
   factor, F17), so the latency gap shows no significant trend.
4. Cellular latency under load, relative to idle latency, is higher in the
   metropolises than in the rest (congestion in dense cells).
5. With the original thresholds, the conclusion on the Usable gap trend
   changes for at least one layer.

### Round 4 results (2026-11-30)
1. Wi-Fi supported (no significant trend); cellular not supported
   (gap 14.7 → 2.5 points, −4 points/year, significant) (F39).
2. Supported in absolute points (Wi-Fi 51 → 70; cellular 40 → 54);
   ratio narrows (18× → 11×; 15× → 8×) (F42).
3. Not supported: Wi-Fi latency gap −46 → +3 ms, +22 ms/year (F40).
4. Not supported: load ratios nearly equal since 2025 Q2 (F43).
5. Not supported: same conclusions under both threshold sets (F39).

## Round 5 – Demand and quality. Proposed with AI assistance, reviewed by the author on <date>.

0. (Check for F39) The cellular gap closes mainly because the metropolises
   worsen (levelling down), not because the rest improves.
1. Demand and quality are weakly related across departments (|ρ| < 0.3).
2. Outside the metropolises, at most 8 reliable departments combine
   above-median demand with below-median Usable+ share.
3. The departments with the highest cellular load ratio are not the most
   populated ones (consistent with nationwide bufferbloat, F43).
4. The ratio of Wi-Fi tests to cellular tests is lowest in the North,
   Far North and East, where home Wi-Fi access is rarest.
5. In absolute numbers, more measured people are below Usable in the
   rest of the country than in the metropolises.

### Round 5 results (2026-11-30)
0. Not supported: mostly levelling up (rest +15.1, metropolises +2.9);
   metropolises −8.2 since 2025 Q1 (F44).
1. Supported: ρ = 0.16 (Wi-Fi), −0.01 (cellular) (F45).
2. Wi-Fi supported (8); cellular not supported (10) (F45).
3. Supported: ρ = −0.13 (Wi-Fi), 0.01 (cellular) (F46).
4. Supported: Far North 0.18, North 0.49, Adamawa 0.73, East 1.52 (F47).
5. Cellular supported (0.55 vs 0.30 M); Wi-Fi not (0.34 vs 0.39 M) (F48).

## Phase 3 – Priorities, RQ4. Proposed with AI assistance, reviewed by the author on (2026-11-30).
*Informed by Phase 2 results.*

1. With thresholds applied to latency under load, under 30% of measured
   people are at Usable or better on cellular nationally (2025).
2. Clustering finds 3 to 5 interpretable department profiles, with a mean
   silhouette score of at least 0.3.
3. "Upgrade quality": at least 3 of Lom-et-Djérem, Menoua, Mvila and Vina
   are in the top 10 in at least 80% of scenario and weight combinations.
4. "Measure first": at least 4 of the top 5 departments are in the
   North-West, South-West or Far North.
5. Weighting by devices instead of tests changes the "upgrade quality"
   top 10 by at most 2 departments.

   ### Phase 3 results
1. Supported: cellular 1.7–2.1% in every quarter of 2025 (F49).

2. Partly supported: 10 features give silhouette 0.20–0.22 (not supported);
   3 principal components give k = 3 with silhouette 0.344 and stability
   0.735 (F52).


3. Not supported: only Mvila is robust (92%); Lom-et-Djérem 42%,
   Menoua 34%, Vina 17% (F54, F56).
4. Supported: 5 of 5 in North-West, South-West or Far North (F57).
5. Supported: 1 department changed (F56).   
6. Supported: Ward and K-means identical (ARI = 1.000) (F53).