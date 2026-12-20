// All interface texts, in French and English. Keys match data-i18n attributes.
const I18N = {
  fr: {
    title: "Qualité d'internet au Cameroun",
    subtitle: "Où internet est réellement utilisable, et où on ne le sait pas · 2024 T1 – 2026 T3",
    tab_facts: "L'essentiel",
    tab_map: "Carte",
    tab_trends: "Évolution",
    tab_priorities: "Priorités",
    tab_method: "Méthode et sources",
    facts_title: "L'essentiel en quatre chiffres",
    kpi_known: "de la population vit là où une connexion utilisable est confirmée par des tests de vitesse (2025)",
    kpi_unmeasured: "de personnes, hors Douala et Yaoundé, vivent là où aucun test n'est enregistré (2025, moyenne Wi-Fi et cellulaire)",
    kpi_usable: "des personnes mesurées ont une connexion utilisable (2025)",
    kpi_gap: "de la population mesurée en Wi-Fi : Douala et Yaoundé contre le reste du pays (dernier trimestre)",
    facts_message: "Au Cameroun, le principal problème n'est pas seulement la qualité d'internet, c'est l'absence de mesure. Là où l'on mesure, la connexion est le plus souvent utilisable ; mais pour la grande majorité des habitants hors des deux métropoles, on ne sait tout simplement pas.",
    facts_note: "« Non mesuré » ne veut pas dire « non connecté ». « Utilisable » : au moins 3 Mbit/s en réception, 1 Mbit/s en envoi et une latence inférieure à 300 ms.",
    layer_wifi: "Wi-Fi",
    layer_cell: "cellulaire",
    one_in_four: "≈ 1 sur 4",
    millions: "M",
    versus: "contre",
    coming_soon: "Section en construction.",
    license: "Données dérivées d'Ookla sous licence CC BY-NC-SA 4.0 · Population : WorldPop (CC BY 4.0) · Limites administratives : OCHA.",
    load_error: "Impossible de charger les données. Ouvrez la page via un serveur web (par exemple « python -m http.server »), pas en double-cliquant sur le fichier.",
        map_title: "Carte par département",
    ctl_indicator: "Indicateur",
    ctl_layer: "Réseau",
    ctl_year: "Année",
    ctl_scenario: "Scénario",
    ind_known: "Utilisable confirmé (% de la population)",
    ind_measured: "Population mesurée (%)",
    ind_usable: "Utilisable parmi les personnes mesurées (%)",
    layer_wifi_full: "Wi-Fi (« fixe » chez Ookla)",
    layer_cell_full: "Cellulaire (« mobile » chez Ookla)",
    sc_main: "Principal : latence au repos < 300 ms",
    sc_original: "Strict : latence au repos < 100 ms",
    sc_loaded: "Sous charge : latence en charge < 300 ms",
    click_hint: "Cliquez sur un département pour voir ses chiffres.",
    map_note: "Hachuré : moins de 30 tests dans l'année, la qualité n'est pas évaluable. La population mesurée reste affichée pour tous les départements. « Non mesuré » ne veut pas dire « non connecté ».",
    insufficient: "Données insuffisantes",
    insufficient_long: "Moins de 30 tests cette année : les chiffres de qualité ne sont pas fiables.",
    metro_badge: "Métropole",
    no_data: "Aucune donnée.",
    pop_total: "Population",
    tests: "Tests",
    usable_main: "Utilisable (principal)",
    usable_original: "Utilisable (strict)",
    usable_loaded: "Utilisable (sous charge)",
    download: "Débit descendant",
    upload: "Débit montant",
    latency: "Latence au repos",
    latency_loaded: "Latence en charge",
    mbps: "Mbit/s",
    tiers_title: "Répartition des personnes mesurées (scénario principal)",
    tier_good: "Bon",
    tier_usable: "Utilisable",
    tier_basic: "Basique",
    tier_poor: "Faible",
        trends_title: "Évolution trimestrielle",
    grp_metropolises: "Douala et Yaoundé",
    grp_rest: "Reste du pays",
    ch_usable_title: "Utilisable parmi les personnes mesurées",
    ch_measured_title: "Population mesurée",
    ch_latency_title: "Latence nationale, au repos et en charge (échelle logarithmique)",
    ch_latency_note: "En charge : latence mesurée pendant que le test sature la connexion, soit le pire cas.",
    lat_idle_short: "au repos",
    lat_loaded_short: "en charge",
    latency_ms: "Latence (ms)",
    trends_note: "Certains trimestres reposent sur peu de tests, surtout en cellulaire : les variations d'un trimestre à l'autre sont à lire avec prudence.",
    prio_title: "Où agir en priorité",
    prio_intro: "Deux listes, pour deux actions différentes. Chaque barre indique dans quelle part des classements, obtenus avec des pondérations et des scénarios différents, le département figure parmi les 10 premiers. Au-delà de 80 % : priorité robuste ; de 50 à 80 % : priorité probable.",
    list_upgrade: "Améliorer la qualité",
    list_measure: "Mesurer d'abord",
    upgrade_desc: "Départements bien mesurés où la qualité, la demande, le nombre de personnes concernées et la congestion justifient un investissement réseau (3 000 classements).",
    measure_desc: "Départements peuplés où l'on ne sait presque rien : une campagne de mesure (drive tests, données des opérateurs) est la première étape (1 000 classements).",
    pct_rankings: "% des classements dans le top 10",
    cat_robust: "robuste",
    cat_likely: "probable",
    leg_up_robust: "Améliorer la qualité · robuste",
    leg_up_likely: "Améliorer la qualité · probable",
    leg_me_robust: "Mesurer d'abord · robuste",
    leg_me_likely: "Mesurer d'abord · probable",
    leg_none: "Non prioritaire ou non classé",
    profile_hubs: "Pôle urbain secondaire",
    profile_cell: "Dépendant du cellulaire, qualité la plus faible",
    profile_sparse: "Peu dense, correct au repos, fragile en charge",
    profile_metro: "Métropole",
    profile_other: "—",
    people: "habitants",
    prio_note: "Les données ne distinguent pas les opérateurs : ces priorités concernent des territoires, pas un réseau en particulier.",
        method_title: "Méthode et sources",
    sources_title: "Sources des données",
    updated: "Données mises à jour le",
    method_body: `
      <h3>D'où viennent les données ?</h3>
      <p>De tests de vitesse réalisés volontairement par les utilisateurs de l'application Speedtest d'Ookla, publiés chaque trimestre sous forme de carreaux d'environ 600 m de côté. Seuls les tests faits depuis un téléphone avec une localisation GPS précise sont inclus. La couche « fixe » d'Ookla correspond aux téléphones connectés en Wi-Fi, y compris derrière une box 4G ou un partage de connexion ; la couche « mobile » correspond aux téléphones sur le réseau cellulaire.</p>
      <h3>Que veut dire « utilisable » ?</h3>
      <table class="kv tiers-table">
        <tr><th>Niveau</th><th>Réception</th><th>Envoi</th><th>Latence au repos</th></tr>
        <tr><td>Bon</td><td>≥ 10 Mbit/s</td><td>≥ 3 Mbit/s</td><td>&lt; 100 ms</td></tr>
        <tr><td>Utilisable</td><td>≥ 3 Mbit/s</td><td>≥ 1 Mbit/s</td><td>&lt; 300 ms</td></tr>
        <tr><td>Basique</td><td>≥ 1 Mbit/s</td><td>—</td><td>—</td></tr>
        <tr><td>Faible</td><td>&lt; 1 Mbit/s</td><td>—</td><td>—</td></tr>
      </table>
      <p>Le niveau « Utilisable » permet un appel vidéo ou un cours en ligne. Le scénario « strict » exige une latence inférieure à 100 ms pour ce niveau ; le scénario « sous charge » applique les seuils à la latence mesurée pendant que la connexion est saturée, soit le pire cas.</p>
      <h3>Comment lire les indicateurs</h3>
      <ul>
        <li><strong>Population mesurée :</strong> part des habitants qui vivent dans un carreau où au moins un test a été réalisé dans l'année.</li>
        <li><strong>Utilisable parmi les personnes mesurées :</strong> part de ces habitants dont le carreau atteint le niveau « Utilisable » ou mieux.</li>
        <li><strong>Utilisable confirmé :</strong> habitants à la fois mesurés et au niveau « Utilisable », rapportés à toute la population. C'est un minimum : des habitants non mesurés peuvent aussi avoir un bon service.</li>
        <li>Un département avec moins de 30 tests dans l'année est marqué « données insuffisantes » : sa qualité n'est pas évaluée.</li>
      </ul>
      <h3>Comment les priorités sont établies</h3>
      <p>« Améliorer la qualité » combine l'écart de qualité, le nombre de personnes concernées, la demande, la dégradation récente et la congestion. « Mesurer d'abord » combine la population non mesurée, la densité et le manque de mesures. Chaque liste est recalculée avec des milliers de pondérations aléatoires et, pour la première, trois scénarios de latence : seuls les départements qui restent en tête dans la plupart des cas sont retenus.</p>
      <h3>Limites</h3>
      <ul>
        <li>« Non mesuré » ne veut pas dire « non connecté ».</li>
        <li>Les tests sont volontaires : ils surreprésentent les utilisateurs urbains et déjà connectés.</li>
        <li>Ookla ne publie que des moyennes par carreau, pas la distribution des tests.</li>
        <li>Les données ne distinguent pas les opérateurs.</li>
        <li>Quelques appareils qui testent beaucoup peuvent influencer un trimestre ; les tendances ont été vérifiées sans ces trimestres.</li>
      </ul>`,
    links_body: `Code, méthode et données dérivées : <a href="https://github.com/sikapal/cameroon-broadband-intelligence">dépôt GitHub</a> · Article scientifique : prépublication à venir · Réalisé par <a href="https://sikapal.org">Sikapa Lucien</a>.`, 
    menu_label: "Choisir une section",
},
  en: {
    title: "Internet quality in Cameroon",
    subtitle: "Where internet is actually usable, and where we don't know · 2024 Q1 – 2026 Q3",
    tab_facts: "Key facts",
    tab_map: "Map",
    tab_trends: "Trends",
    tab_priorities: "Priorities",
    tab_method: "Method and sources",
    facts_title: "Four numbers to remember",
    kpi_known: "of the population lives where a usable connection is confirmed by speed tests (2025)",
    kpi_unmeasured: "people outside Douala and Yaoundé live where no test is recorded (2025, average of Wi-Fi and cellular)",
    kpi_usable: "of measured people have a usable connection (2025)",
    kpi_gap: "of the population measured on Wi-Fi: Douala and Yaoundé vs the rest of the country (latest quarter)",
    facts_message: "In Cameroon, the main problem is not only internet quality, it is the lack of measurement. Where people are measured, the connection is mostly usable; but for most people outside the two metropolises, we simply do not know.",
    facts_note: "\"Unmeasured\" does not mean \"unconnected\". \"Usable\": at least 3 Mbps download, 1 Mbps upload and latency under 300 ms.",
    layer_wifi: "Wi-Fi",
    layer_cell: "cellular",
    one_in_four: "≈ 1 in 4",
    millions: "M",
    versus: "vs",
    coming_soon: "Section under construction.",
    license: "Ookla-derived data under CC BY-NC-SA 4.0 · Population: WorldPop (CC BY 4.0) · Boundaries: OCHA.",
    load_error: "The data could not be loaded. Open the page through a web server (for example \"python -m http.server\"), not by double-clicking the file.",
        map_title: "Map by department",
    ctl_indicator: "Indicator",
    ctl_layer: "Network",
    ctl_year: "Year",
    ctl_scenario: "Scenario",
    ind_known: "Confirmed usable (% of population)",
    ind_measured: "Population measured (%)",
    ind_usable: "Usable among measured people (%)",
    layer_wifi_full: "Wi-Fi (Ookla 'fixed')",
    layer_cell_full: "Cellular (Ookla 'mobile')",
    sc_main: "Main: idle latency < 300 ms",
    sc_original: "Strict: idle latency < 100 ms",
    sc_loaded: "Under load: loaded latency < 300 ms",
    click_hint: "Click a department to see its figures.",
    map_note: "Hatched: fewer than 30 tests in the year, so quality cannot be assessed. Population measured is shown for every department. \"Unmeasured\" does not mean \"unconnected\".",
    insufficient: "Insufficient data",
    insufficient_long: "Fewer than 30 tests this year: quality figures are not reliable.",
    metro_badge: "Metropolis",
    no_data: "No data.",
    pop_total: "Population",
    tests: "Tests",
    usable_main: "Usable (main)",
    usable_original: "Usable (strict)",
    usable_loaded: "Usable (under load)",
    download: "Download",
    upload: "Upload",
    latency: "Idle latency",
    latency_loaded: "Latency under load",
    mbps: "Mbps",
    tiers_title: "Measured people by tier (main scenario)",
    tier_good: "Good",
    tier_usable: "Usable",
    tier_basic: "Basic",
    tier_poor: "Poor",
        trends_title: "Quarterly trends",
    grp_metropolises: "Douala and Yaoundé",
    grp_rest: "Rest of the country",
    ch_usable_title: "Usable among measured people",
    ch_measured_title: "Measured population",
    ch_latency_title: "National latency, idle and under load (log scale)",
    ch_latency_note: "Under load: latency measured while the test saturates the connection, i.e. the worst case.",
    lat_idle_short: "idle",
    lat_loaded_short: "under load",
    latency_ms: "Latency (ms)",
    trends_note: "Some quarters rest on few tests, especially on cellular: read quarter-to-quarter changes with caution.",
    prio_title: "Where to act first",
    prio_intro: "Two lists, for two different actions. Each bar shows the share of rankings, computed with different weightings and scenarios, in which the department is in the top 10. Above 80%: robust priority; 50 to 80%: likely priority.",
    list_upgrade: "Upgrade quality",
    list_measure: "Measure first",
    upgrade_desc: "Well-measured departments where quality, demand, people affected and congestion justify network investment (3,000 rankings).",
    measure_desc: "Populated departments where almost nothing is known: a measurement campaign (drive tests, operator data) is the first step (1,000 rankings).",
    pct_rankings: "% of rankings in the top 10",
    cat_robust: "robust",
    cat_likely: "likely",
    leg_up_robust: "Upgrade quality · robust",
    leg_up_likely: "Upgrade quality · likely",
    leg_me_robust: "Measure first · robust",
    leg_me_likely: "Measure first · likely",
    leg_none: "Not prioritised or not ranked",
    profile_hubs: "Secondary urban hub",
    profile_cell: "Cellular-dependent, weakest quality",
    profile_sparse: "Sparse, fine at rest, fragile under load",
    profile_metro: "Metropolis",
    profile_other: "—",
    people: "people",
    prio_note: "The data does not distinguish operators: these priorities concern areas, not a particular network.",  
         method_title: "Method and sources",
    sources_title: "Data sources",
    updated: "Data updated on",
    method_body: `
      <h3>Where does the data come from?</h3>
      <p>From speed tests run voluntarily by users of Ookla's Speedtest app, published every quarter as tiles of about 600 m. Only tests from phones with precise GPS location are included. Ookla's "fixed" layer is phones on Wi-Fi, including behind a 4G home router or a hotspot; the "mobile" layer is phones on the cellular network.</p>
      <h3>What does "usable" mean?</h3>
      <table class="kv tiers-table">
        <tr><th>Tier</th><th>Download</th><th>Upload</th><th>Idle latency</th></tr>
        <tr><td>Good</td><td>≥ 10 Mbps</td><td>≥ 3 Mbps</td><td>&lt; 100 ms</td></tr>
        <tr><td>Usable</td><td>≥ 3 Mbps</td><td>≥ 1 Mbps</td><td>&lt; 300 ms</td></tr>
        <tr><td>Basic</td><td>≥ 1 Mbps</td><td>—</td><td>—</td></tr>
        <tr><td>Poor</td><td>&lt; 1 Mbps</td><td>—</td><td>—</td></tr>
      </table>
      <p>The "Usable" tier allows a video call or an online class. The "strict" scenario requires latency under 100 ms for that tier; the "under load" scenario applies the thresholds to latency measured while the connection is saturated, i.e. the worst case.</p>
      <h3>How to read the indicators</h3>
      <ul>
        <li><strong>Population measured:</strong> share of people living in a tile with at least one test in the year.</li>
        <li><strong>Usable among measured people:</strong> share of those people whose tile reaches the "Usable" tier or better.</li>
        <li><strong>Confirmed usable:</strong> people both measured and at "Usable", as a share of the whole population. It is a minimum: unmeasured people may also have good service.</li>
        <li>A department with fewer than 30 tests in the year is marked "insufficient data": its quality is not assessed.</li>
      </ul>
      <h3>How the priorities are set</h3>
      <p>"Upgrade quality" combines the quality gap, the number of people affected, demand, recent decline and congestion. "Measure first" combines unmeasured population, density and lack of measurement. Each list is recomputed with thousands of random weightings and, for the first, three latency scenarios: only departments that stay at the top in most cases are kept.</p>
      <h3>Limitations</h3>
      <ul>
        <li>"Unmeasured" does not mean "unconnected".</li>
        <li>Tests are voluntary: they over-represent urban, already connected users.</li>
        <li>Ookla only publishes averages per tile, not the distribution of tests.</li>
        <li>The data does not distinguish operators.</li>
        <li>A few heavy-testing devices can influence a quarter; trends were checked without those quarters.</li>
      </ul>`,
    links_body: `Code, method and derived data: <a href="https://github.com/sikapal/cameroon-broadband-intelligence">GitHub repository</a> · Scientific article: preprint coming soon · Made by <a href="https://sikapal.org">Sikapa Lucien</a>.`,
    menu_label: "Choose a section",
},
};