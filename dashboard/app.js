// Cameroon Broadband Intelligence – dashboard logic (part 1: tabs, language, key facts)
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
const pct = (n, digits = 0) => fmt(n, digits) + (state.lang === "fr" ? "\u202f%" : "%");

async function loadJSON(name) {
  const r = await fetch(`data/${name}`);
  if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
  return r.json();
}

// ---------- Key facts, computed from the data ----------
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
  if (state.data.meta) document.getElementById("citation").textContent = state.data.meta.citation[state.lang];
}

// ---------- Language ----------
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
  document.title = t("title");
  try { localStorage.setItem("lang", lang); } catch (e) {}
  renderFacts();
  renderFooter();
}

// ---------- Tabs ----------
function showTab(id) {
  if (!TABS.includes(id)) id = "facts";
  TABS.forEach((tab) => { document.getElementById(tab).hidden = tab !== id; });
  document.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-selected", b.dataset.tab === id));
  history.replaceState(null, "", `${location.pathname}${location.search}#${id}`);
}

// ---------- Start ----------
async function init() {
  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  document.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => showTab(b.dataset.tab)));
  applyLang(initialLang());
  showTab(location.hash.slice(1));
  try {
    const [departments, metro, meta] = await Promise.all([
      loadJSON("departments_yearly.json"), loadJSON("metro_vs_rest.json"), loadJSON("meta.json"),
    ]);
    Object.assign(state.data, { departments, metro, meta });
    renderFacts();
    renderFooter();
  } catch (err) {
    console.error(err);
    const box = document.getElementById("load-error");
    box.textContent = t("load_error");
    box.hidden = false;
  }
}
init();