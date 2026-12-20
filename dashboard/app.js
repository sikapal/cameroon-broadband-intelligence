// Cameroon Broadband Intelligence – dashboard logic (parts 1–2)
const METROS = ["CM005004", "CM002007"];   // Wouri (Douala), Mfoundi (Yaoundé)
const TABS = ["facts", "map", "trends", "priorities", "method"];
const state = { lang: "fr", data: {} };

const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) ?? I18N.fr[key] ?? key;

function fmt(n, digits = 0) {
  const locale = state.lang === "fr" ? "fr-FR" : "en-GB";
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: digits, maximumFractionDigits: digits,
  }).format(n);
}
const pctSign = () => (state.lang === "fr" ? "\u202f%" : "%");
const pct = (n, digits = 0) => fmt(n, digits) + pctSign();

async function loadJSON(name) {
  const r = await fetch(`data/${name}`);
  if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
  return r.json();
}

// ======================= Key facts =======================
function computeFacts() {
  const rows = state.data.departments.filter((d) => d.year === 2025);
  const byLayer = {};
  for (const layer of ["wifi", "cell"]) {
    const r = rows.filter((d) => d.layer === layer);
    const popTotal = r.reduce((s, d) => s + d.pop_total, 0);
    const popMeasured = r.reduce((s, d) => s + d.pop_measured, 0);
    const popUsable = r.reduce((s, d) => s + d.pop_measured * (d.pct_usable_plus ?? 0) / 100, 0);
    const unmeasuredRest = r.filter((d) => !METROS.includes(d.dept_code))
      .reduce((s, d) => s + (d.pop_total - d.pop_measured), 0);
    byLayer[layer] = {
      known: (popUsable / popTotal) * 100,
      usable: (popUsable / popMeasured) * 100,
      unmeasuredRest,
    };
  }
  const mv = state.data.metro.filter((d) => d.layer === "wifi");
  const lastYear = Math.max(...mv.map((d) => d.year));
  const lastQ = Math.max(...mv.filter((d) => d.year === lastYear).map((d) => d.quarter));
  const last = (g) => mv.find((d) => d.year === lastYear && d.quarter === lastQ && d.metro_group === g);
  return { byLayer, metro: last("metropolises").share_pop_measured, rest: last("rest").share_pop_measured };
}

function renderFacts() {
  if (!state.data.departments) return;
  const f = computeFacts();
  const w = f.byLayer.wifi, c = f.byLayer.cell;
  document.getElementById("kpi-known").textContent = t("one_in_four");
  document.getElementById("kpi-known-detail").textContent =
    `${pct(w.known, 1)} ${t("layer_wifi")} · ${pct(c.known, 1)} ${t("layer_cell")}`;
  document.getElementById("kpi-unmeasured").textContent =
    `≈ ${fmt((w.unmeasuredRest + c.unmeasuredRest) / 2 / 1e6, 1)} ${t("millions")}`;
  document.getElementById("kpi-usable").textContent = `≈ ${pct((w.usable + c.usable) / 2)}`;
  document.getElementById("kpi-usable-detail").textContent =
    `${pct(w.usable, 1)} ${t("layer_wifi")} · ${pct(c.usable, 1)} ${t("layer_cell")}`;
  document.getElementById("kpi-gap").textContent =
    `${pct(f.metro)} ${t("versus")} ${pct(f.rest)}`;
}

function renderFooter() {
  const meta = state.data.meta;
  if (!meta) return;
  document.getElementById("citation").textContent =
    `${meta.citation[state.lang]} · ${t("updated")} ${meta.generated}.`;
  document.getElementById("sources-list").innerHTML = meta.sources.map((s) =>
    `<li><a href="${s.url}">${s.name}</a>${s.license ? ` · ${s.license}` : ""}</li>`).join("");
}

// ======================= Map =======================
const SCEN_COL = { main: "pct_usable_plus", original: "pct_usable_plus_original",
                   loaded: "pct_usable_plus_loaded" };
const BREAKS = {                                    // class limits, in %
  known: [0, 2, 5, 10, 25, 50, 100],
  measured: [0, 2, 5, 10, 25, 50, 100],
  usable: [0, 50, 70, 80, 90, 95, 100],
};
const COLORS = ["#f0f9e8", "#ccebc5", "#a8ddb5", "#7bccc4", "#43a2ca", "#0868ac"];
const TIER_COLORS = { good: "#0868ac", usable: "#43a2ca", basic: "#fdae61", poor: "#d7191c" };
const mapState = {
  map: null, depLayer: null, legend: null, selected: null, index: new Map(), bound: false,
  ctl: { indicator: "known", layer: "wifi", year: 2025, scenario: "main" },
};

function buildIndex() {
  for (const d of state.data.departments) mapState.index.set(`${d.dept_code}|${d.layer}|${d.year}`, d);
}
function currentRow(code) {
  const c = mapState.ctl;
  return mapState.index.get(`${code}|${c.layer}|${c.year}`);
}
function yearLabel(year) {
  const r = state.data.departments.find((d) => d.year === year);
  const q = r ? r.quarters_in_year : 4;
  if (q === 4) return String(year);
  return state.lang === "fr" ? `${year} (T1–T${q})` : `${year} (Q1–Q${q})`;
}

function indicatorValue(row) {
  if (!row) return null;
  const c = mapState.ctl;
  if (c.indicator === "measured") return row.share_pop_measured;
  if (row.low_confidence) return null;                       // quality not assessable
  const u = row[SCEN_COL[c.scenario]];
  if (u == null) return null;
  return c.indicator === "usable" ? u : (row.pop_measured * u) / row.pop_total;
}
function colorFor(v) {
  if (v == null) return "url(#hatch)";
  const b = BREAKS[mapState.ctl.indicator];
  for (let i = 0; i < COLORS.length; i++) if (v < b[i + 1]) return COLORS[i];
  return COLORS[COLORS.length - 1];
}
function styleFeature(f) {
  const v = indicatorValue(currentRow(f.properties.dept_code));
  const selected = mapState.selected === f.properties.dept_code;
  return { fillColor: colorFor(v), fillOpacity: 1,
           color: selected ? "#111111" : "#ffffff", weight: selected ? 2.5 : 0.7 };
}
function tooltipText(layer) {
  const p = layer.feature.properties;
  const v = indicatorValue(currentRow(p.dept_code));
  return `<strong>${p.dept_name}</strong><br>${v == null ? t("insufficient") : pct(v, 1)}`;
}

function addHatchPattern() {
  const svg = mapState.map.getPanes().overlayPane.querySelector("svg");
  if (!svg || svg.querySelector("#hatch")) return;
  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
  defs.innerHTML =
    '<pattern id="hatch" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">' +
    '<rect width="6" height="6" fill="#e9e8e3"/>' +
    '<line x1="0" y1="0" x2="0" y2="6" stroke="#9a9992" stroke-width="2"/></pattern>';
  svg.insertBefore(defs, svg.firstChild);
}

function legendHTML() {
  const ind = mapState.ctl.indicator, b = BREAKS[ind];
  let h = `<div class="legend-title">${t("ind_" + ind)}</div>`;
  for (let i = 0; i < COLORS.length; i++) {
    h += `<div><span class="sw" style="background:${COLORS[i]}"></span>${fmt(b[i])}–${fmt(b[i + 1])}${pctSign()}</div>`;
  }
  return h + `<div><span class="sw hatch"></span>${t("insufficient")}</div>`;
}

function renderPanel() {
  const box = document.getElementById("dept-panel");
  const code = mapState.selected;
  if (!code) { box.innerHTML = `<p class="muted">${t("click_hint")}</p>`; return; }
  const props = state.data.geoDep.features.find((f) => f.properties.dept_code === code).properties;
  const reg = state.data.regionNames[props.region_code];
  const row = currentRow(code);
  const c = mapState.ctl;
  const val = (x, d, unit) => (x == null ? "—" : `${fmt(x, d)} ${unit}`);
  const q = (x) => (row.low_confidence || x == null ? "—" : pct(x, 1));

  let h = `<h3>${props.dept_name}</h3><p class="muted">${reg ? reg[state.lang] : ""}`;
  if (METROS.includes(code)) h += ` · <span class="badge">${t("metro_badge")}</span>`;
  h += `</p><p class="muted small">${t(c.layer === "wifi" ? "layer_wifi_full" : "layer_cell_full")} · ${yearLabel(c.year)}</p>`;
  if (!row) { box.innerHTML = h + `<p>${t("no_data")}</p>`; return; }
  if (row.low_confidence) h += `<p class="warn">${t("insufficient_long")}</p>`;

  const rows = [
    [t("pop_total"), fmt(row.pop_total, 0)],
    [t("tests"), fmt(row.tests, 0)],
    [t("ind_measured"), pct(row.share_pop_measured, 1)],
    [t("usable_main"), q(row.pct_usable_plus)],
    [t("usable_original"), q(row.pct_usable_plus_original)],
    [t("usable_loaded"), q(row.pct_usable_plus_loaded)],
    [t("download"), val(row.download_mbps, 1, t("mbps"))],
    [t("upload"), val(row.upload_mbps, 1, t("mbps"))],
    [t("latency"), val(row.avg_lat_ms, 0, "ms")],
    [t("latency_loaded"), val(row.avg_lat_down_ms, 0, "ms")],
  ];
  h += `<table class="kv">${rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("")}</table>`;

  if (!row.low_confidence && row.pct_good != null) {
    const tiers = ["good", "usable", "basic", "poor"];
    h += `<p class="muted small">${t("tiers_title")}</p><div class="tierbar">` +
      tiers.map((k) => `<span style="width:${row["pct_" + k]}%;background:${TIER_COLORS[k]}"></span>`).join("") +
      `</div><div class="tierlegend">` +
      tiers.map((k) => `<span><i style="background:${TIER_COLORS[k]}"></i>${t("tier_" + k)} ${pct(row["pct_" + k], 0)}</span>`).join("") +
      `</div>`;
  }
  box.innerHTML = h;
}

function fillYearOptions() {
  const sel = document.getElementById("ctl-year");
  const years = [...new Set(state.data.departments.map((d) => d.year))].sort();
  sel.innerHTML = years.map((y) => `<option value="${y}">${yearLabel(y)}</option>`).join("");
  sel.value = String(mapState.ctl.year);
}

function bindControls() {
  if (mapState.bound) return;
  mapState.bound = true;
  for (const [id, key] of [["ctl-indicator", "indicator"], ["ctl-layer", "layer"],
                           ["ctl-year", "year"], ["ctl-scenario", "scenario"]]) {
    const el = document.getElementById(id);
    el.value = String(mapState.ctl[key]);
    el.addEventListener("change", () => {
      mapState.ctl[key] = key === "year" ? Number(el.value) : el.value;
      refreshMap();
    });
  }
}

function refreshMap() {
  if (!mapState.map) return;
  document.getElementById("ctl-scenario").disabled = mapState.ctl.indicator === "measured";
  mapState.depLayer.setStyle(styleFeature);
  mapState.legend.getContainer().innerHTML = legendHTML();
  renderPanel();
}

function initMap() {
  if (mapState.map || !state.data.geoDep) return;
  const map = L.map("leaflet-map", { renderer: L.svg(), zoomSnap: 0.25, minZoom: 5, maxZoom: 10 });
  mapState.map = map;
  map.attributionControl.setPrefix(false).addAttribution("Ookla · OCHA · WorldPop");

  mapState.depLayer = L.geoJSON(state.data.geoDep, {
    style: styleFeature,
    onEachFeature: (f, layer) => {
      layer.bindTooltip(tooltipText, { sticky: true });
      layer.on("click", () => {
        mapState.selected = f.properties.dept_code;
        mapState.depLayer.setStyle(styleFeature);
        renderPanel();
      });
    },
  }).addTo(map);
  L.geoJSON(state.data.geoReg, { style: { color: "#4a4a45", weight: 1.4, fill: false },
                                 interactive: false }).addTo(map);
  addHatchPattern();
  map.fitBounds(mapState.depLayer.getBounds(), { padding: [10, 10] });

  mapState.legend = L.control({ position: "bottomleft" });
  mapState.legend.onAdd = () => L.DomUtil.create("div", "legend");
  mapState.legend.addTo(map);

  fillYearOptions();
  bindControls();
  refreshMap();
}
// ======================= Shared chart helpers =======================
const charts = {};
const cssVar = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

function periodList(rows) {
  return [...new Set(rows.map((r) => `${r.year}|${r.quarter}`))].sort().map((k) => k.split("|").map(Number));
}
const periodLabel = ([y, q]) => (state.lang === "fr" ? `${y} T${q}` : `${y} Q${q}`);
function series(rows, keep, col, periods) {
  return periods.map(([y, q]) => {
    const r = rows.find((d) => d.year === y && d.quarter === q && keep(d));
    return r ? r[col] : null;
  });
}

function lineChart(id, labels, datasets, opts = {}) {
  if (charts[id]) charts[id].destroy();
  const text = cssVar("--text"), grid = cssVar("--border");
  charts[id] = new Chart(document.getElementById(id), {
    type: "line",
    data: { labels, datasets },
    options: {
      responsive: true, maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { labels: { color: text, usePointStyle: true, boxWidth: 8 } },
        tooltip: { callbacks: { label: (c) =>
          `${c.dataset.label}: ${c.parsed.y == null ? "—" : fmt(c.parsed.y, opts.digits ?? 1)}${opts.unit ?? ""}` } },
      },
      scales: {
        x: { ticks: { color: text }, grid: { color: grid } },
        y: { type: opts.log ? "logarithmic" : "linear", min: opts.min, max: opts.max,
             title: { display: !!opts.yTitle, text: opts.yTitle, color: text },
             ticks: { color: text }, grid: { color: grid } },
      },
    },
  });
}

// ======================= Trends =======================
const trendState = { layer: "wifi", scenario: "main", bound: false };
const GROUP_COLORS = { metropolises: "#0868ac", rest: "#e08214" };

function renderTrends() {
  if (!state.data.national) return;
  const mv = state.data.metro, nat = state.data.national;
  const periods = periodList(nat);
  const labels = periods.map(periodLabel);
  const L = trendState.layer;
  const groups = (col) => ["metropolises", "rest"].map((g) => ({
    label: t("grp_" + g),
    data: series(mv, (d) => d.layer === L && d.metro_group === g, col, periods),
    borderColor: GROUP_COLORS[g], backgroundColor: GROUP_COLORS[g], tension: 0.2, spanGaps: true,
  }));
    lineChart("ch-usable", labels, groups(SCEN_COL[trendState.scenario]),
            { unit: pctSign(), min: 0, max: 100 });
  lineChart("ch-measured", labels, groups("share_pop_measured"),
            { unit: pctSign(), min: 0, max: 100 });
  const lat = [["wifi", "avg_lat_ms", false], ["cell", "avg_lat_ms", false],
               ["wifi", "avg_lat_down_ms", true], ["cell", "avg_lat_down_ms", true]].map(([lay, col, loaded]) => ({
       label: `${t(lay === "wifi" ? "layer_wifi" : "layer_cell").replace(/^./, (c) => c.toUpperCase())} · ${t(loaded ? "lat_loaded_short" : "lat_idle_short")}`,
    data: series(nat, (d) => d.layer === lay, col, periods),
    borderColor: lay === "wifi" ? "#0868ac" : "#e08214",
    backgroundColor: lay === "wifi" ? "#0868ac" : "#e08214",
    borderDash: loaded ? [6, 4] : [], tension: 0.2,
  }));
  lineChart("ch-latency", labels, lat, { unit: " ms", digits: 0, yTitle: t("latency_ms"), log: true });
}

function bindTrendControls() {
  if (trendState.bound) return;
  trendState.bound = true;
  for (const [id, key] of [["tr-layer", "layer"], ["tr-scenario", "scenario"]]) {
    const el = document.getElementById(id);
    el.value = trendState[key];
    el.addEventListener("change", () => { trendState[key] = el.value; renderTrends(); });
  }
}

// ======================= Priorities =======================
const UP_COLORS = { robust: "#0868ac", likely: "#7bccc4", "": "#d9d9d6" };
const ME_COLORS = { robust: "#6a3d9a", likely: "#b8a3d6", "": "#d9d9d6" };
const PROFILE_KEYS = {
  "Secondary urban hubs": "profile_hubs",
  "Cellular-dependent, weakest quality": "profile_cell",
  "Sparse, fine at rest, fragile under load": "profile_sparse",
  "Metropolis": "profile_metro",
};
const prioState = { map: null, layer: null };

const thresholdLines = {          // dashed lines at 50% and 80%
  id: "thresholds",
  afterDraw(chart) {
    const x = chart.scales.x, a = chart.chartArea, ctx = chart.ctx;
    ctx.save();
    ctx.strokeStyle = cssVar("--muted");
    ctx.setLineDash([4, 4]);
    for (const v of [50, 80]) {
      const px = x.getPixelForValue(v);
      ctx.beginPath(); ctx.moveTo(px, a.top); ctx.lineTo(px, a.bottom); ctx.stroke();
    }
    ctx.restore();
  },
};

function regionOf(code) {
  const f = state.data.geoDep.features.find((x) => x.properties.dept_code === code);
  const r = f && state.data.regionNames[f.properties.region_code];
  return r ? r[state.lang] : "";
}

function barChart(id, rows, key, colors, detail) {
  if (charts[id]) charts[id].destroy();
  const text = cssVar("--text"), grid = cssVar("--border");
  charts[id] = new Chart(document.getElementById(id), {
    type: "bar",
    data: {
      labels: rows.map((r) => `${r.dept_name} (${regionOf(r.dept_code)})`),
      datasets: [{ data: rows.map((r) => r[key] * 100),
                   backgroundColor: rows.map((r) => colors[r.category || ""]) }],
    },
    options: {
      indexAxis: "y", responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (c) => `${pct(c.parsed.x, 0)} · ${detail(rows[c.dataIndex])}` } },
      },
      scales: {
        x: { min: 0, max: 100, title: { display: true, text: t("pct_rankings"), color: text },
             ticks: { color: text }, grid: { color: grid } },
        y: { ticks: { color: text }, grid: { display: false } },
      },
    },
    plugins: [thresholdLines],
  });
}

function renderPrioMap() {
  const cat = {};
  for (const r of state.data.prioUp) if (r.category) cat[r.dept_code] = ["up", r.category];
  for (const r of state.data.prioMe) if (r.category) cat[r.dept_code] = ["me", r.category];
  const style = (f) => {
    const c = cat[f.properties.dept_code];
    const fill = !c ? "#efeee9" : (c[0] === "up" ? UP_COLORS : ME_COLORS)[c[1]];
    return { fillColor: fill, fillOpacity: 1, color: "#ffffff", weight: 0.7 };
  };
  const tip = (layer) => {
    const p = layer.feature.properties, c = cat[p.dept_code];
    return `<strong>${p.dept_name}</strong>` +
      (c ? `<br>${t(c[0] === "up" ? "list_upgrade" : "list_measure")} · ${t("cat_" + c[1])}` : "");
  };
  if (!prioState.map) {
    prioState.map = L.map("prio-map", { renderer: L.svg(), zoomSnap: 0.25, minZoom: 5, maxZoom: 9 });
    prioState.map.attributionControl.setPrefix(false).addAttribution("Ookla · OCHA · WorldPop");
    prioState.layer = L.geoJSON(state.data.geoDep, {
      style, onEachFeature: (f, layer) => layer.bindTooltip(tip, { sticky: true }),
    }).addTo(prioState.map);
    L.geoJSON(state.data.geoReg, { style: { color: "#4a4a45", weight: 1.2, fill: false },
                                   interactive: false }).addTo(prioState.map);
    prioState.map.fitBounds(prioState.layer.getBounds(), { padding: [8, 8] });
  } else {
    prioState.layer.setStyle(style);
  }
}

function renderPriorities() {
  const up = state.data.prioUp, me = state.data.prioMe;
  if (!up || !me || !state.data.geoDep) return;
  const upTop = [...up].sort((a, b) => b.all - a.all).slice(0, 12);
  const meTop = [...me].sort((a, b) => b.top10 - a.top10).slice(0, 12);
  barChart("ch-upgrade", upTop, "all", UP_COLORS,
           (r) => t(PROFILE_KEYS[r.profile_name] || "profile_other"));
  barChart("ch-measure", meTop, "top10", ME_COLORS,
           (r) => `${fmt(r.pop_total, 0)} ${t("people")}`);
  renderPrioMap();
}

function renderCurrentTab() {
  if (state.tab === "trends") { bindTrendControls(); renderTrends(); }
  if (state.tab === "priorities") {
    renderPriorities();
    if (prioState.map) setTimeout(() => prioState.map.invalidateSize(), 0);
  }
}

// ======================= Language =======================
function initialLang() {
  const p = new URLSearchParams(location.search).get("lang");
  if (p === "fr" || p === "en") return p;
  try { const s = localStorage.getItem("lang"); if (s === "fr" || s === "en") return s; } catch (e) {}
  return (navigator.language || "fr").startsWith("en") ? "en" : "fr";
}

function applyLang(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.title = t("title");
  try { localStorage.setItem("lang", lang); } catch (e) {}
  renderFacts();
  renderFooter();
  if (mapState.map) { fillYearOptions(); refreshMap(); }
  renderCurrentTab();
}

// ======================= Tabs =======================
function showTab(id) {
  if (!TABS.includes(id)) id = "facts";
  state.tab = id;
  const sel = document.getElementById("tab-select");
  if (sel) sel.value = id;
  TABS.forEach((tab) => { document.getElementById(tab).hidden = tab !== id; });
  document.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-selected", b.dataset.tab === id));
  history.replaceState(null, "", `${location.pathname}${location.search}#${id}`);
  if (id === "map") {
    initMap();
    if (mapState.map) setTimeout(() => mapState.map.invalidateSize(), 0);  // map was hidden
  }
  renderCurrentTab();
}

// ======================= Start =======================
async function init() {
  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  document.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => showTab(b.dataset.tab)));
  document.getElementById("tab-select")?.addEventListener("change", (e) => showTab(e.target.value));
  applyLang(initialLang());
  showTab(location.hash.slice(1));
    try {
    const optional = (name) => loadJSON(name).catch(() => null);   // Phase 3 files may be missing
    const [departments, metro, meta, geoDep, geoReg, national, prioUp, prioMe] = await Promise.all([
      loadJSON("departments_yearly.json"), loadJSON("metro_vs_rest.json"), loadJSON("meta.json"),
      loadJSON("departments.geojson"), loadJSON("regions.geojson"), loadJSON("national.json"),
      optional("priorities_upgrade.json"), optional("priorities_measure.json"),
    ]);
    const regionNames = {};
    for (const f of geoReg.features) {
      regionNames[f.properties.region_code] = { fr: f.properties.region_name_fr, en: f.properties.region_name_en };
    }
    Object.assign(state.data, { departments, metro, meta, geoDep, geoReg, regionNames,
                                national, prioUp, prioMe });
    buildIndex();
    renderFacts();
    renderFooter();
    showTab(location.hash.slice(1));
  } catch (err) {
    console.error(err);
    const box = document.getElementById("load-error");
    box.textContent = t("load_error");
    box.hidden = false;
  }
}
init();