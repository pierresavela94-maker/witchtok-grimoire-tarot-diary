import { store } from "../core/store.js";
import { TRANSLATIONS } from "../core/i18n.js";
import { escapeHtml } from "../core/tarot-helpers.js";
import { CRYSTAL_CARE_GUIDE, CRYSTALS_DATA } from "../data/crystals.js";
import { DEITIES_DATA } from "../data/deities.js";
import { CANDLE_COLORS, HERBS_DATA, WHEEL_OF_THE_YEAR, RITUALS_DATA } from "../data/grimoire.js";
import { CITIES, NUMEROLOGY_DATA } from "../data/cosmic-data.js";
import { calculateBirthChart, getPlacementDescription } from "../engines/astro-engine.js";
import { calculateNumerologyProfile } from "../engines/numerology-engine.js";
import { getCrystalSVG } from "../engines/crystal-svg.js";

function renderCrystalsList() {
  const isSv = store.lang === "sv";
  const q = store.guideSearch.trim().toLowerCase();

  const filtered = CRYSTALS_DATA.filter((c) => {
    if (!q) return true;
    return `${c.name.sv} ${c.name.en} ${c.keywords[store.lang]} ${c.element[store.lang]} ${c.description[store.lang]}`.toLowerCase().includes(q);
  });

  if (!filtered.length) {
    return `<p class="text-center text-sm text-purple-300/70 py-6">${isSv ? "Inga kristaller matchade sökningen." : "No crystals matched your search."}</p>`;
  }

  return filtered.map((c) => `
    <article class="gold-card rounded-2xl p-4 sm:p-5 space-y-2.5">
      <div class="flex flex-wrap items-start justify-between gap-2.5">
        <div class="flex items-center gap-3">
          ${getCrystalSVG(c.name.en)}
          <div>
            <h3 class="font-display text-base sm:text-lg font-semibold text-gold-300">${c.name[store.lang]}</h3>
            <p class="text-[11px] uppercase tracking-wider text-purple-300/80">${c.keywords[store.lang]}</p>
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5 text-[10px]">
          <span class="px-2 py-0.5 rounded-full bg-plum-950 border border-gold-500/30 text-gold-300">Mohs ${c.mohs}</span>
          <span class="px-2 py-0.5 rounded-full border ${c.waterSafe ? "bg-emerald-500/15 border-emerald-400/35 text-emerald-300" : "bg-rose-500/15 border-rose-400/35 text-rose-300"}">
            ${c.waterSafe ? (isSv ? "Vattentålig" : "Water-safe") : (isSv ? "Ej vatten" : "No water")}
          </span>
          <span class="px-2 py-0.5 rounded-full border ${c.sunSafe ? "bg-yellow-400/15 border-yellow-400/40 text-yellow-300" : "bg-purple-500/15 border-purple-400/35 text-purple-200"}">
            ${c.sunSafe ? (isSv ? "Tål sol" : "Sun-safe") : (isSv ? "Bleks i sol" : "Fades in sun")}
          </span>
        </div>
      </div>

      <div class="flex flex-wrap gap-3 text-[11px] text-gold-400/90">
        <span><strong>${isSv ? "Element" : "Element"}:</strong> ${c.element[store.lang]}</span>
        <span><strong>Chakra:</strong> ${c.chakra[store.lang]}</span>
      </div>

      <p class="text-xs sm:text-sm text-purple-100/90 leading-relaxed">${c.description[store.lang]}</p>

      ${c.toxicity ? `
        <div class="p-2.5 rounded-xl bg-rose-950/50 border border-rose-400/35 text-xs text-rose-200">
          <strong>${isSv ? "Säkerhetsnotis:" : "Safety note:"}</strong> ${c.toxicity[store.lang]}
        </div>
      ` : ""}

      <div class="grid sm:grid-cols-2 gap-2 pt-1 text-xs">
        <div class="p-2.5 rounded-xl bg-plum-950/80 border border-gold-500/20">
          <span class="block text-[10px] uppercase tracking-wider text-gold-400 font-semibold mb-0.5">${isSv ? "Tömma / Rena" : "Cleanse"}</span>
          <p class="text-purple-100/85">${c.cleanse[store.lang]}</p>
        </div>
        <div class="p-2.5 rounded-xl bg-plum-950/80 border border-gold-500/20">
          <span class="block text-[10px] uppercase tracking-wider text-yellow-300 font-semibold mb-0.5">${isSv ? "Ladda" : "Charge"}</span>
          <p class="text-purple-100/85">${c.charge[store.lang]}</p>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCrystalsSection() {
  const isSv = store.lang === "sv";
  return `
    <div class="space-y-3.5">
      <div class="gold-card rounded-2xl p-4 space-y-3 border-yellow-400/35">
        <button id="toggle-crystal-care" class="w-full flex items-center justify-between text-left">
          <div>
            <h3 class="font-display text-sm sm:text-base font-semibold text-yellow-300">
              ${isSv ? "Guide: Tömma (Rena) & Ladda kristaller" : "Guide: Cleansing & Charging Crystals"}
            </h3>
            <p class="text-[11px] text-purple-300/80">
              ${isSv ? "Tryck för metoder, säkerhet och etik kring rökelse" : "Tap for methods, safety, and smoke-cleansing ethics"}
            </p>
          </div>
          <span class="text-gold-300 text-sm">${store.showCrystalCare ? "▲" : "▼"}</span>
        </button>

        ${store.showCrystalCare ? `
          <div class="space-y-4 pt-2 border-t border-gold-500/20 text-xs sm:text-sm">
            <div class="p-3 rounded-xl bg-yellow-400/10 border border-yellow-400/30 text-xs text-purple-100 leading-relaxed">
              ${CRYSTAL_CARE_GUIDE.ethicsNote[store.lang]}
            </div>
            <div class="space-y-2">
              <h4 class="font-display text-xs uppercase tracking-widest text-gold-400">
                ${isSv ? "1. Tömma & Rena från tung energi" : "1. Cleansing Stagnant Energy"}
              </h4>
              ${CRYSTAL_CARE_GUIDE.cleansing.map((m) => `
                <div class="p-3 rounded-xl bg-plum-950/80 border border-gold-500/20 space-y-1">
                  <strong class="text-gold-300 block">${m.title[store.lang]}</strong>
                  <p class="text-purple-100/85 leading-relaxed">${m.desc[store.lang]}</p>
                </div>
              `).join("")}
            </div>
            <div class="space-y-2">
              <h4 class="font-display text-xs uppercase tracking-widest text-yellow-300">
                ${isSv ? "2. Ladda med ny energi & intention" : "2. Charging with Fresh Energy"}
              </h4>
              ${CRYSTAL_CARE_GUIDE.charging.map((m) => `
                <div class="p-3 rounded-xl bg-plum-950/80 border border-gold-500/20 space-y-1">
                  <strong class="text-gold-300 block">${m.title[store.lang]}</strong>
                  <p class="text-purple-100/85 leading-relaxed">${m.desc[store.lang]}</p>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </div>
      <div id="guides-filtered-list" class="space-y-3.5">${renderCrystalsList()}</div>
    </div>
  `;
}

function renderDeitiesList() {
  const isSv = store.lang === "sv";
  const q = store.guideSearch.trim().toLowerCase();

  const filtered = DEITIES_DATA.filter((d) => {
    const matchesPantheon = store.deityFilter === "all" || d.pantheon[store.lang] === store.deityFilter;
    if (!matchesPantheon) return false;
    if (!q) return true;
    return `${d.name.sv} ${d.name.en} ${d.epithets[store.lang]} ${d.domains[store.lang]} ${d.overview[store.lang]}`.toLowerCase().includes(q);
  });

  if (!filtered.length) {
    return `<p class="text-center text-sm text-purple-300/70 py-6">${isSv ? "Inga gudomar matchade sökningen." : "No deities matched your search."}</p>`;
  }

  return filtered.map((d) => `
    <article class="gold-card rounded-2xl p-4 sm:p-5 space-y-3">
      <div class="flex flex-wrap items-start justify-between gap-2">
        <div>
          <span class="text-[10px] uppercase tracking-widest text-yellow-300 font-semibold">${d.pantheon[store.lang]}</span>
          <h3 class="font-display text-lg font-semibold text-gold-300">${d.name[store.lang]}</h3>
          <p class="text-xs text-purple-200/85 italic">${d.title[store.lang]}</p>
          ${d.epithets ? `<p class="text-[11px] text-purple-300/75 mt-0.5">${d.epithets[store.lang]}</p>` : ""}
        </div>
        <span class="text-[10px] px-2.5 py-1 rounded-full bg-plum-950 border border-gold-500/30 text-gold-300">${d.bestTime[store.lang]}</span>
      </div>
      <p class="text-[11px] uppercase tracking-wider text-gold-400/90">${d.domains[store.lang]}</p>
      <p class="text-xs sm:text-sm text-purple-100/90 leading-relaxed">${d.overview[store.lang]}</p>
      <div class="grid sm:grid-cols-2 gap-2.5 text-xs">
        <div class="p-3 rounded-xl bg-plum-950/80 border border-gold-500/20 space-y-1">
          <span class="block text-[10px] uppercase tracking-wider text-gold-400 font-semibold">${isSv ? "Symboler & Tecken" : "Symbols & Signs"}</span>
          <p class="text-purple-100/85 leading-relaxed">${d.symbols[store.lang]}</p>
        </div>
        <div class="p-3 rounded-xl bg-plum-950/80 border border-gold-500/20 space-y-1">
          <span class="block text-[10px] uppercase tracking-wider text-gold-400 font-semibold">${isSv ? "Offergåvor & Handlingar" : "Offerings & Devotional Acts"}</span>
          <p class="text-purple-100/85 leading-relaxed">${d.offerings[store.lang]}</p>
        </div>
      </div>
      <div class="p-3 rounded-xl bg-plum-950/75 border border-gold-500/20 text-xs space-y-1">
        <span class="block text-[10px] uppercase tracking-wider text-gold-400 font-semibold">${isSv ? "Altare, Ljus & Kristaller" : "Altar, Candles & Crystals"}</span>
        <p class="text-purple-100/85 leading-relaxed">${d.altar[store.lang]}</p>
      </div>
      <div class="p-3 rounded-xl bg-yellow-400/10 border border-yellow-400/30 text-xs space-y-1">
        <span class="block text-[10px] uppercase tracking-wider text-yellow-300 font-semibold">${isSv ? "Hur du dyrkar & arbetar med dem" : "How to Worship & Work With Them"}</span>
        <p class="text-purple-50/95 leading-relaxed">${d.worship[store.lang]}</p>
      </div>
    </article>
  `).join("");
}

function renderDeitiesSection() {
  const isSv = store.lang === "sv";
  const pantheons = ["all", ...new Set(DEITIES_DATA.map((d) => d.pantheon[store.lang]))];

  return `
    <div class="space-y-4">
      <div class="flex flex-wrap gap-1.5">
        ${pantheons.map((p) => `
          <button data-deity-filter="${escapeHtml(p)}" class="px-3 py-1.5 rounded-full text-xs font-medium transition ${
            store.deityFilter === p ? "gold-btn" : "bg-plum-950/85 text-purple-200/80 border border-gold-500/25 hover:text-gold-300"
          }">${p === "all" ? (isSv ? "Alla panteon" : "All Pantheons") : escapeHtml(p)}</button>
        `).join("")}
      </div>
      <div id="guides-filtered-list" class="space-y-3.5">${renderDeitiesList()}</div>
    </div>
  `;
}

function renderGrimoireList() {
  const isSv = store.lang === "sv";
  const q = store.guideSearch.trim().toLowerCase();

  const match = (text) => !q || text.toLowerCase().includes(q);

  const candles = CANDLE_COLORS.filter((c) => match(`${c.name[store.lang]} ${c.uses[store.lang]}`));
  const herbs = HERBS_DATA.filter((h) => match(`${h.name[store.lang]} ${h.uses[store.lang]} ${h.element[store.lang]}`));
  const sabbats = WHEEL_OF_THE_YEAR.filter((s) => match(`${s.name[store.lang]} ${s.theme[store.lang]} ${s.date}`));
  const rituals = RITUALS_DATA.filter((r) => match(`${r.title[store.lang]} ${r.steps[store.lang]} ${r.moonPhase[store.lang]}`));

  return `
    <div class="space-y-5">
      ${candles.length ? `
        <div class="space-y-2.5">
          <h3 class="font-display text-sm uppercase tracking-widest text-yellow-300">${isSv ? "Ljusmagi & Färger" : "Candle Color Magic"}</h3>
          <div class="grid sm:grid-cols-2 gap-2.5">
            ${candles.map((c) => `
              <div class="gold-card rounded-xl p-3.5 flex items-start gap-3">
                <span class="w-4 h-4 rounded-full border border-gold-400/60 shrink-0 mt-0.5" style="background:${c.color}"></span>
                <div class="text-xs space-y-0.5">
                  <strong class="font-display text-gold-300 block">${c.name[store.lang]}</strong>
                  <p class="text-purple-100/85 leading-relaxed">${c.uses[store.lang]}</p>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}

      ${herbs.length ? `
        <div class="space-y-2.5">
          <h3 class="font-display text-sm uppercase tracking-widest text-yellow-300">${isSv ? "Örtlexikon" : "Herb Correspondences"}</h3>
          <div class="space-y-2.5">
            ${herbs.map((h) => `
              <div class="gold-card rounded-xl p-3.5 space-y-1 text-xs">
                <div class="flex items-center justify-between">
                  <strong class="font-display text-sm text-gold-300">${h.name[store.lang]}</strong>
                  <span class="text-[10px] text-gold-400">${h.element[store.lang]}</span>
                </div>
                <p class="text-purple-100/90 leading-relaxed">${h.uses[store.lang]}</p>
                <p class="text-[11px] text-purple-300/75 italic">${h.safety[store.lang]}</p>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}

      ${sabbats.length ? `
        <div class="space-y-2.5">
          <h3 class="font-display text-sm uppercase tracking-widest text-yellow-300">${isSv ? "Årshjulet (8 Sabbater)" : "Wheel of the Year (8 Sabbats)"}</h3>
          <div class="grid sm:grid-cols-2 gap-2.5">
            ${sabbats.map((s) => `
              <div class="gold-card rounded-xl p-3.5 space-y-1 text-xs">
                <div class="flex items-center justify-between gap-2">
                  <strong class="font-display text-gold-300">${s.name[store.lang]}</strong>
                  <span class="text-[10px] text-yellow-300/90">${s.date}</span>
                </div>
                <p class="text-purple-100/85 leading-relaxed">${s.theme[store.lang]}</p>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}

      ${rituals.length ? `
        <div class="space-y-2.5">
          <h3 class="font-display text-sm uppercase tracking-widest text-yellow-300">${isSv ? "Ritualer" : "Rituals"}</h3>
          <div class="space-y-2.5">
            ${rituals.map((r) => `
              <div class="gold-card rounded-2xl p-4 space-y-2">
                <div class="flex flex-wrap justify-between items-center gap-2">
                  <h4 class="font-display text-base font-semibold text-gold-300">${r.title[store.lang]}</h4>
                  <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300">${r.moonPhase[store.lang]}</span>
                </div>
                <p class="text-xs sm:text-sm text-purple-100/85 leading-relaxed">${r.steps[store.lang]}</p>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}
    </div>
  `;
}

function renderCosmicAndNumerologyResult(chart, profile) {
  const tr = TRANSLATIONS[store.lang].guides;
  const isSv = store.lang === "sv";
  const lp = NUMEROLOGY_DATA[profile.lifePath];
  const bd = NUMEROLOGY_DATA[profile.birthday];
  const py = NUMEROLOGY_DATA[profile.personalYear];
  const bp = profile.birthPlaceNum ? NUMEROLOGY_DATA[profile.birthPlaceNum] : null;
  const ex = profile.expressionNum ? NUMEROLOGY_DATA[profile.expressionNum] : null;

  const placements = [
    { key: "sun", label: isSv ? "Soltecken (Kärna)" : "Sun Sign (Core)" },
    { key: "moon", label: isSv ? "Måntecken (Känslor)" : "Moon Sign (Emotions)" },
    { key: "rising", label: isSv ? "Ascendent / Rising" : "Ascendant / Rising" },
    { key: "mercury", label: isSv ? "Merkurius (Tanke & Tal)" : "Mercury (Mind & Speech)" },
    { key: "venus", label: isSv ? "Venus (Kärlek & Estetik)" : "Venus (Love & Beauty)" },
    { key: "mars", label: isSv ? "Mars (Driv & Passion)" : "Mars (Drive & Passion)" }
  ];

  const chartHtml = chart ? `
    <div class="space-y-3 pt-2">
      <div class="flex items-center justify-between">
        <h3 class="font-display text-sm uppercase tracking-widest text-yellow-300">${isSv ? "Din Födelsekarta" : "Your Birth Chart"}</h3>
        <span class="text-[10px] text-purple-300/75">${escapeHtml(profile.cityName || "")}</span>
      </div>
      <div class="space-y-2.5">
        ${placements.map((p) => {
          const data = chart[p.key];
          if (!data?.sign) return "";
          const s = data.sign;
          const desc = getPlacementDescription(p.key, s, store.lang);
          return `
            <div class="p-4 rounded-xl bg-plum-950/85 border border-gold-500/30 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10px] uppercase tracking-wider text-gold-400 font-semibold">${p.label}</span>
                <span class="text-[10px] text-purple-300/70">${data.degree}° • ${s.element[store.lang]}</span>
              </div>
              <h4 class="font-display text-base font-semibold text-gold-300">${s.name[store.lang]}</h4>
              <p class="text-xs sm:text-sm text-purple-100/85 leading-relaxed">${desc}</p>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  ` : "";

  const numHtml = lp ? `
    <div class="space-y-3.5 pt-3 border-t border-gold-500/20">
      <h3 class="font-display text-sm uppercase tracking-widest text-yellow-300">${isSv ? "Din Numerologi" : "Your Numerology"}</h3>
      <div class="p-4 sm:p-5 rounded-2xl bg-plum-950/80 border border-gold-500/40 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <span class="text-[11px] uppercase tracking-widest text-gold-400">${tr.lifePathTitle}</span>
            <h4 class="font-display text-lg font-semibold text-gold-300">${profile.lifePath} – ${lp.title[store.lang]}</h4>
          </div>
          <div class="w-11 h-11 rounded-full bg-gold-500/15 border border-gold-400/50 flex items-center justify-center font-display text-xl font-bold text-gold-300 shrink-0">${profile.lifePath}</div>
        </div>
        <p class="text-xs uppercase tracking-wider text-purple-300/85">${lp.keywords[store.lang]}</p>
        <p class="text-sm text-purple-100/90 leading-relaxed">${lp.overview[store.lang]}</p>
        <div class="grid sm:grid-cols-2 gap-2.5 pt-1 text-xs">
          <div class="p-3 rounded-xl bg-plum-900/70 border border-gold-500/20">
            <span class="block text-gold-400 font-semibold uppercase tracking-wider mb-1">${tr.strengths}</span>
            <p class="text-purple-100/85 leading-relaxed">${lp.strengths[store.lang]}</p>
          </div>
          <div class="p-3 rounded-xl bg-plum-900/70 border border-gold-500/20">
            <span class="block text-purple-300 font-semibold uppercase tracking-wider mb-1">${tr.challenges}</span>
            <p class="text-purple-100/85 leading-relaxed">${lp.challenges[store.lang]}</p>
          </div>
        </div>
        <p class="text-xs text-purple-200/80 pt-1"><strong class="text-gold-300">${tr.tarotLink}:</strong> ${lp.tarot[store.lang]}</p>
        <p class="text-xs italic text-gold-300/90">✦ ${tr.advice}: ${lp.advice[store.lang]}</p>
      </div>

      <div class="grid sm:grid-cols-2 gap-2.5">
        ${bd ? `
          <div class="p-3.5 rounded-xl bg-plum-950/75 border border-gold-500/25 space-y-1">
            <div class="flex items-center justify-between"><span class="text-[10px] uppercase tracking-wider text-gold-400">${tr.birthdayTitle}</span><span class="font-display font-bold text-gold-300">${profile.birthday}</span></div>
            <h5 class="font-display text-xs text-purple-50">${bd.title[store.lang]}</h5>
            <p class="text-[11px] text-purple-200/80 leading-relaxed">${bd.overview[store.lang]}</p>
          </div>
        ` : ""}
        ${py ? `
          <div class="p-3.5 rounded-xl bg-plum-950/75 border border-gold-500/25 space-y-1">
            <div class="flex items-center justify-between"><span class="text-[10px] uppercase tracking-wider text-gold-400">${tr.personalYearTitle} (${profile.currentYear})</span><span class="font-display font-bold text-gold-300">${profile.personalYear}</span></div>
            <h5 class="font-display text-xs text-purple-50">${py.title[store.lang]}</h5>
            <p class="text-[11px] text-purple-200/80 leading-relaxed">${py.advice[store.lang]}</p>
          </div>
        ` : ""}
        ${bp ? `
          <div class="p-3.5 rounded-xl bg-plum-950/75 border border-gold-500/25 space-y-1">
            <div class="flex items-center justify-between"><span class="text-[10px] uppercase tracking-wider text-yellow-300">${tr.birthPlaceNumberTitle}</span><span class="font-display font-bold text-yellow-300">${profile.birthPlaceNum}</span></div>
            <h5 class="font-display text-xs text-purple-50">${bp.title[store.lang]}</h5>
            <p class="text-[11px] text-purple-200/80 leading-relaxed">${bp.keywords[store.lang]}</p>
          </div>
        ` : ""}
        ${ex ? `
          <div class="p-3.5 rounded-xl bg-plum-950/75 border border-gold-500/25 space-y-1">
            <div class="flex items-center justify-between"><span class="text-[10px] uppercase tracking-wider text-yellow-300">${tr.expressionTitle}</span><span class="font-display font-bold text-yellow-300">${profile.expressionNum}</span></div>
            <h5 class="font-display text-xs text-purple-50">${ex.title[store.lang]}</h5>
            <p class="text-[11px] text-purple-200/80 leading-relaxed">${ex.overview[store.lang]}</p>
          </div>
        ` : ""}
      </div>
    </div>
  ` : "";

  return `<div class="space-y-4 pt-3">${chartHtml}${numHtml}</div>`;
}

export function renderGuidesView() {
  const tr = TRANSLATIONS[store.lang].guides;
  const sub = store.activeGuideSubtab;
  const showSearch = sub !== "numerology";

  let bodyHtml = "";
  if (sub === "crystals") bodyHtml = renderCrystalsSection();
  else if (sub === "deities") bodyHtml = renderDeitiesSection();
  else if (sub === "grimoire") bodyHtml = `<div id="guides-filtered-list">${renderGrimoireList()}</div>`;
  else {
    bodyHtml = `
      <div class="gold-card rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div class="grid sm:grid-cols-2 gap-3">
          <div class="space-y-1">
            <label class="block text-xs uppercase tracking-wider text-gold-300/85">${tr.birthDateLabel}</label>
            <input id="birth-date-input" type="date" class="w-full bg-plum-950 border border-gold-500/35 rounded-lg px-3 py-2 text-sm text-purple-50 focus:outline-none focus:border-gold-400" />
          </div>
          <div class="space-y-1">
            <label class="block text-xs uppercase tracking-wider text-gold-300/85">${tr.birthTimeLabel}</label>
            <input id="birth-time-input" type="time" value="12:00" class="w-full bg-plum-950 border border-gold-500/35 rounded-lg px-3 py-2 text-sm text-purple-50 focus:outline-none focus:border-gold-400" />
          </div>
        </div>
        <div class="grid sm:grid-cols-2 gap-3">
          <div class="space-y-1">
            <label class="block text-xs uppercase tracking-wider text-gold-300/85">${tr.birthPlaceLabel}</label>
            <select id="birth-city-select" class="w-full bg-plum-950 border border-gold-500/35 rounded-lg px-3 py-2 text-sm text-purple-50 focus:outline-none focus:border-gold-400">
              ${CITIES.map((c, idx) => `<option value="${idx}" class="bg-plum-950">${escapeHtml(c.name)}</option>`).join("")}
            </select>
          </div>
          <div class="space-y-1">
            <label class="block text-xs uppercase tracking-wider text-gold-300/85">${tr.fullNameLabel}</label>
            <input id="full-name-input" type="text" placeholder="t.ex. Anna Lind" class="w-full bg-plum-950 border border-gold-500/35 rounded-lg px-3 py-2 text-sm text-purple-50 placeholder:text-purple-300/40 focus:outline-none focus:border-gold-400" />
          </div>
        </div>
        <button id="calc-lifepath-btn" class="gold-btn w-full py-2.5 rounded-lg text-sm">${tr.calcBtn}</button>
        <div id="lifepath-output"></div>
      </div>
    `;
  }

  return `
    <section class="space-y-4">
      <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>
      <div class="flex flex-wrap gap-1.5 border-b border-gold-500/20 pb-3">
        ${["crystals", "deities", "grimoire", "numerology"].map((key) => `
          <button data-subtab="${key}" class="px-3 py-1.5 rounded-lg text-xs font-medium transition ${
            sub === key ? "gold-btn" : "bg-plum-900/80 text-purple-200/75 border border-gold-500/25 hover:text-gold-300"
          }">${tr[key]}</button>
        `).join("")}
      </div>
      ${showSearch ? `
        <input id="guide-search-input" type="search" value="${escapeHtml(store.guideSearch)}" placeholder="${tr.searchPlaceholder}"
          class="w-full bg-plum-950/90 border border-gold-500/35 rounded-xl px-4 py-2.5 text-sm text-purple-50 placeholder:text-purple-300/45 focus:outline-none focus:border-gold-400" />
      ` : ""}
      <div class="space-y-3.5">${bodyHtml}</div>
    </section>
  `;
}

export function bindGuidesEvents(rerender) {
  document.querySelectorAll("[data-subtab]").forEach((btn) => {
    btn.onclick = () => {
      store.activeGuideSubtab = btn.dataset.subtab;
      store.guideSearch = "";
      rerender();
    };
  });

  const searchInput = document.getElementById("guide-search-input");
  if (searchInput) {
    searchInput.oninput = (e) => {
      store.guideSearch = e.target.value;
      const list = document.getElementById("guides-filtered-list");
      if (!list) return;
      if (store.activeGuideSubtab === "crystals") list.innerHTML = renderCrystalsList();
      else if (store.activeGuideSubtab === "deities") list.innerHTML = renderDeitiesList();
      else if (store.activeGuideSubtab === "grimoire") list.innerHTML = renderGrimoireList();
    };
  }

  const toggleCare = document.getElementById("toggle-crystal-care");
  if (toggleCare) {
    toggleCare.onclick = () => {
      store.showCrystalCare = !store.showCrystalCare;
      rerender();
    };
  }

  document.querySelectorAll("[data-deity-filter]").forEach((btn) => {
    btn.onclick = () => {
      store.deityFilter = btn.dataset.deityFilter;
      rerender();
    };
  });

  const calcBtn = document.getElementById("calc-lifepath-btn");
  if (calcBtn) {
    calcBtn.onclick = () => {
      const dateVal = document.getElementById("birth-date-input").value;
      const timeVal = document.getElementById("birth-time-input").value || "12:00";
      const cityIdx = Number(document.getElementById("birth-city-select").value || 0);
      const fullName = document.getElementById("full-name-input").value.trim();
      const cityObj = CITIES[cityIdx] || CITIES[0];
      const out = document.getElementById("lifepath-output");
      if (!dateVal || !out) return;
      const profile = calculateNumerologyProfile(dateVal, cityObj.name, fullName);
      const chart = calculateBirthChart(dateVal, timeVal, cityObj);
      out.innerHTML = renderCosmicAndNumerologyResult(chart, profile);
    };
  }
}
