(() => {
  const STORAGE_KEY = "tarotdagboken_entries_v1";
  const LANG_KEY = "tarotdagboken_lang";

  const state = {
    lang: localStorage.getItem(LANG_KEY) || "sv",
    activeTab: "draw",
    activeGuideSubtab: "crystals",
    deckFilter: "all",
    deckSearch: "",
    currentDraw: [], // { card, reversed, flipped }
    entries: JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")
  };

  const t = () => window.TRANSLATIONS[state.lang];
  const getDeck = () => window.TAROT_DECK || [];

  function saveEntries() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.entries));
  }

  function updateStaticUI() {
    const tr = t();
    document.querySelector("header h1").textContent = tr.appTitle;
    document.getElementById("backup-btn").textContent = tr.backup;
    document.getElementById("lang-toggle").textContent = state.lang === "sv" ? "SV → EN" : "EN → SV";

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      const tab = btn.dataset.tab;
      const label = btn.querySelector(".nav-label");
      if (label && tr.nav[tab]) label.textContent = tr.nav[tab];

      const isActive = tab === state.activeTab;
      btn.classList.toggle("is-active", isActive);
      btn.classList.toggle("font-semibold", isActive);
    });
  }

  // --- Månfas + nedräkning till nästa fas, fullmåne & nymåne ---
  const PHASE_ORDER = [
    { key: "new_moon", ratio: 0 },
    { key: "waxing_crescent", ratio: 0.125 },
    { key: "first_quarter", ratio: 0.25 },
    { key: "waxing_gibbous", ratio: 0.375 },
    { key: "full_moon", ratio: 0.5 },
    { key: "waning_gibbous", ratio: 0.625 },
    { key: "last_quarter", ratio: 0.75 },
    { key: "waning_crescent", ratio: 0.875 }
  ];

  function daysToDuration(daysFloat) {
    const totalMinutes = Math.max(0, Math.round(daysFloat * 24 * 60));
    const days = Math.floor(totalMinutes / (24 * 60));
    const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
    const minutes = totalMinutes % 60;
    return { days, hours, minutes, ms: daysFloat * 24 * 60 * 60 * 1000 };
  }

  function formatDuration(dur) {
    const tr = t().moon;
    if (dur.days > 0) return `${dur.days} ${tr.daysShort} ${dur.hours} ${tr.hoursShort}`;
    return `${dur.hours} ${tr.hoursShort} ${dur.minutes} ${tr.minsShort}`;
  }

  function getMoonInfo(date = new Date()) {
    const synodicMonth = 29.53058867;
    const knownNewMoon = new Date(Date.UTC(2000, 0, 6, 18, 14, 0));
    const diffDays = (date.getTime() - knownNewMoon.getTime()) / (1000 * 60 * 60 * 24);
    const cycleDay = ((diffDays % synodicMonth) + synodicMonth) % synodicMonth;
    const phaseRatio = cycleDay / synodicMonth;
    const illumination = Math.round(((1 - Math.cos(phaseRatio * 2 * Math.PI)) / 2) * 100);
    const isWaxing = phaseRatio < 0.5;

    const transitions = [
      { key: "new_moon", nextKey: "waxing_crescent", nextAt: 0.03 },
      { key: "waxing_crescent", nextKey: "first_quarter", nextAt: 0.22 },
      { key: "first_quarter", nextKey: "waxing_gibbous", nextAt: 0.28 },
      { key: "waxing_gibbous", nextKey: "full_moon", nextAt: 0.47 },
      { key: "full_moon", nextKey: "waning_gibbous", nextAt: 0.53 },
      { key: "waning_gibbous", nextKey: "last_quarter", nextAt: 0.72 },
      { key: "last_quarter", nextKey: "waning_crescent", nextAt: 0.78 },
      { key: "waning_crescent", nextKey: "new_moon", nextAt: 0.97 }
    ];

    let current = transitions[0];
    if (phaseRatio < 0.03 || phaseRatio >= 0.97) current = transitions[0];
    else if (phaseRatio < 0.22) current = transitions[1];
    else if (phaseRatio < 0.28) current = transitions[2];
    else if (phaseRatio < 0.47) current = transitions[3];
    else if (phaseRatio < 0.53) current = transitions[4];
    else if (phaseRatio < 0.72) current = transitions[5];
    else if (phaseRatio < 0.78) current = transitions[6];
    else current = transitions[7];

    const daysUntilRatio = (targetRatio) => {
      let delta = targetRatio - phaseRatio;
      if (delta <= 0) delta += 1;
      return delta * synodicMonth;
    };

    const nextPhaseDur = daysToDuration(daysUntilRatio(current.nextAt));
    const nextFullDur = daysToDuration(daysUntilRatio(0.5));
    const nextNewDur = daysToDuration(daysUntilRatio(1.0));

    return {
      cycleDay: cycleDay.toFixed(1),
      phaseRatio,
      illumination,
      isWaxing,
      phaseKey: current.key,
      nextPhaseKey: current.nextKey,
      nextPhaseDur,
      nextPhaseDate: new Date(date.getTime() + nextPhaseDur.ms),
      nextFullDur,
      nextNewDur
    };
  }

  // --- Gemensam SVG-geometri för exakt månfas (norra halvklotet) ---
  function buildMoonLitPath(cx, cy, r, phaseRatio) {
    const p = ((phaseRatio % 1) + 1) % 1;
    if (p < 0.015 || p > 0.985) return ""; // Nymåne
    if (p > 0.485 && p < 0.515) {
      return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;
    }

    const cosVal = Math.cos(p * 2 * Math.PI);
    const rx = Math.max(0.1, Math.abs(cosVal) * r);
    const isWaxing = p < 0.5;
    const outerSweep = isWaxing ? 1 : 0;
    const innerSweep = isWaxing
      ? (cosVal > 0 ? 0 : 1)
      : (cosVal < 0 ? 0 : 1);

    return `M ${cx} ${cy - r} A ${r} ${r} 0 0 ${outerSweep} ${cx} ${cy + r} A ${rx.toFixed(2)} ${r} 0 0 ${innerSweep} ${cx} ${cy - r} Z`;
  }

  // --- Stor ornaterad SVG-måne i samma stil som tarotkorten ---
  function getMoonOrbSVG(phaseRatio, illumination) {
    const litPath = buildMoonLitPath(90, 90, 50, phaseRatio);
    const glowOpacity = (0.18 + (illumination / 100) * 0.48).toFixed(2);

    return `
      <svg viewBox="0 0 180 180" class="w-40 sm:w-44 h-auto mx-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="moonHaloGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fde047" stop-opacity="${glowOpacity}"/>
            <stop offset="55%" stop-color="#d4af37" stop-opacity="${(glowOpacity * 0.4).toFixed(2)}"/>
            <stop offset="100%" stop-color="#d4af37" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="moonLitGrad" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stop-color="#fff8d6"/>
            <stop offset="45%" stop-color="#f5df98"/>
            <stop offset="100%" stop-color="#c99e28"/>
          </linearGradient>
          <linearGradient id="moonRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fde047"/>
            <stop offset="50%" stop-color="#d4af37"/>
            <stop offset="100%" stop-color="#8c6716"/>
          </linearGradient>
        </defs>

        <!-- Mjukt guldsken -->
        <circle cx="90" cy="90" r="82" fill="url(#moonHaloGrad)"/>

        <!-- Yttre tarot-inspirerade celesta ringar -->
        <circle cx="90" cy="90" r="76" fill="none" stroke="url(#moonRingGrad)" stroke-width="0.9" opacity="0.55"/>
        <circle cx="90" cy="90" r="68" fill="none" stroke="#d4af37" stroke-width="0.7" stroke-dasharray="2.5 4" opacity="0.5"/>

        <!-- Kompassmarkeringar & stjärnor runt månen -->
        <path d="M90 8v10 M90 162v10 M8 90h10 M162 90h10" stroke="#e6c365" stroke-width="1.2" stroke-linecap="round" opacity="0.75"/>
        <polygon points="32,32 34,37 39,39 34,41 32,46 30,41 25,39 30,37" fill="#f5df98" opacity="0.8"/>
        <polygon points="148,32 150,37 155,39 150,41 148,46 146,41 141,39 146,37" fill="#f5df98" opacity="0.8"/>
        <circle cx="34" cy="146" r="1.8" fill="#fde047" opacity="0.75"/>
        <circle cx="146" cy="146" r="1.8" fill="#fde047" opacity="0.75"/>

        <!-- Månens mörka grundskiva -->
        <circle cx="90" cy="90" r="50" fill="#120821" stroke="url(#moonRingGrad)" stroke-width="1.8"/>

        <!-- Belyst del av månen -->
        ${litPath ? `<path d="${litPath}" fill="url(#moonLitGrad)"/>` : ""}

        <!-- Subtila celesta linjer & kratrar i kortstil -->
        <circle cx="90" cy="90" r="46" fill="none" stroke="#f5df98" stroke-width="0.5" opacity="0.35"/>
        <circle cx="74" cy="74" r="7" fill="none" stroke="#b38b22" stroke-width="0.7" opacity="0.35"/>
        <circle cx="106" cy="82" r="4.5" fill="none" stroke="#b38b22" stroke-width="0.7" opacity="0.32"/>
        <circle cx="84" cy="108" r="5.5" fill="none" stroke="#b38b22" stroke-width="0.7" opacity="0.32"/>
        <circle cx="102" cy="106" r="2.5" fill="none" stroke="#b38b22" stroke-width="0.7" opacity="0.3"/>

        <!-- Skarp yttre guldkant -->
        <circle cx="90" cy="90" r="50" fill="none" stroke="url(#moonRingGrad)" stroke-width="1.8"/>
      </svg>
    `;
  }

  // --- Kompakt guldig SVG-ikon för valfri månfas (ersätter emojis) ---
  function getMoonPhaseIconSVG(phaseKey, sizeClass = "w-6 h-6") {
    const found = PHASE_ORDER.find((p) => p.key === phaseKey) || PHASE_ORDER[0];
    const litPath = buildMoonLitPath(16, 16, 11.5, found.ratio);

    return `
      <svg viewBox="0 0 32 32" class="${sizeClass} inline-block align-middle shrink-0" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="14" fill="none" stroke="#d4af37" stroke-width="0.6" opacity="0.4"/>
        <circle cx="16" cy="16" r="11.5" fill="#120821" stroke="#e6c365" stroke-width="1.2"/>
        ${litPath ? `<path d="${litPath}" fill="#f5df98"/>` : `<circle cx="16" cy="16" r="7.5" fill="none" stroke="#d4af37" stroke-width="0.6" stroke-dasharray="1.8 2" opacity="0.5"/>`}
        <circle cx="16" cy="16" r="11.5" fill="none" stroke="#e6c365" stroke-width="1.2"/>
      </svg>
    `;
  }

  // --- Numerologi-beräkningar ---
  function reduceNumber(num, keepMaster = true) {
    let n = Number(num);
    while (n > 9 && !(keepMaster && [11, 22, 33].includes(n))) {
      n = String(n).split("").map(Number).reduce((a, b) => a + b, 0);
    }
    return n;
  }

  function calculateNumerologyProfile(dateStr) {
    if (!dateStr || !dateStr.includes("-")) return null;
    const [yearStr, monthStr, dayStr] = dateStr.split("-");
    const year = Number(yearStr);
    const month = Number(monthStr);
    const day = Number(dayStr);

    const lifePath = reduceNumber(
      reduceNumber(year, true) + reduceNumber(month, true) + reduceNumber(day, true),
      true
    );
    const birthday = reduceNumber(day, true);
    const currentYear = new Date().getFullYear();
    const personalYear = reduceNumber(
      reduceNumber(currentYear, false) + reduceNumber(month, false) + reduceNumber(day, false),
      true
    );

    return { lifePath, birthday, personalYear, currentYear };
  }

  // --- KORTDRAGNING ---
  function renderCardCaption(item, idx) {
    const tr = t().draw;
    const tapHint = state.lang === "sv" ? "Tryck för att vända" : "Tap to reveal";
    const cardName = item.card.name[state.lang];
    const meaning = item.reversed ? item.card.reversed[state.lang] : item.card.upright[state.lang];

    if (!item.flipped) {
      return `
        <div class="flex items-center justify-between">
          <span class="text-[11px] text-gold-300/80 italic">${tapHint}</span>
          <button data-remove-card="${idx}" class="text-xs text-purple-300/50 hover:text-red-400 px-1">✕</button>
        </div>
      `;
    }

    return `
      <div class="flex items-center justify-between gap-1.5">
        <span class="font-display text-xs sm:text-sm font-semibold text-gold-300 truncate">${cardName}</span>
        <button data-remove-card="${idx}" class="text-xs text-purple-300/50 hover:text-red-400 px-1">✕</button>
      </div>
      <div class="flex justify-start">
        <span class="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300">
          ${item.reversed ? tr.reversed : tr.upright}
        </span>
      </div>
      <p class="text-xs text-purple-100/85 text-left leading-relaxed pt-0.5">${meaning}</p>
    `;
  }

  function flipCardDOM(idx, forceOpen = false) {
    const item = state.currentDraw[idx];
    if (!item) return;
    if (forceOpen && item.flipped) return;

    item.flipped = forceOpen ? true : !item.flipped;

    const cardEl = document.querySelector(`[data-flip-card="${idx}"]`);
    const sceneEl = cardEl?.closest(".tarot-scene");

    if (cardEl) {
      cardEl.classList.toggle("is-flipped", item.flipped);
    }
    if (sceneEl) {
      sceneEl.classList.remove("is-animating");
      void sceneEl.offsetWidth;
      sceneEl.classList.add("is-animating");
      setTimeout(() => sceneEl.classList.remove("is-animating"), 760);
    }

    const captionEl = document.querySelector(`[data-card-caption="${idx}"]`);
    if (captionEl) {
      captionEl.innerHTML = renderCardCaption(item, idx);
      const removeBtn = captionEl.querySelector("[data-remove-card]");
      if (removeBtn) {
        removeBtn.onclick = (e) => {
          e.stopPropagation();
          state.currentDraw.splice(idx, 1);
          render();
        };
      }
    }

    const flipAllBtn = document.getElementById("flip-all-btn");
    if (flipAllBtn && state.currentDraw.every((c) => c.flipped)) {
      flipAllBtn.remove();
    }
  }

  function renderDrawView() {
    const tr = t().draw;
    const deck = getDeck();
    if (!deck.length) {
      return `<p class="text-purple-300/70 text-sm">${tr.emptyDeck}</p>`;
    }

    const optionsHtml = deck
      .map((c) => `<option value="${c.id}" class="bg-plum-950">${c.name[state.lang]}</option>`)
      .join("");

    const hasUnflipped = state.currentDraw.some((item) => !item.flipped);
    const flipAllLabel = state.lang === "sv" ? "Vänd alla kort" : "Reveal All Cards";

    const cardsHtml = state.currentDraw
      .map((item, idx) => {
        const cardName = item.card.name[state.lang];
        const frontSvg = window.getCardFrontSVG ? window.getCardFrontSVG(item.card.id, cardName) : "";
        const backSvg = window.getCardBackSVG ? window.getCardBackSVG() : "";

        return `
          <div class="flex flex-col items-center space-y-2.5">
            <div class="tarot-scene w-full max-w-[138px] sm:max-w-[155px] mx-auto">
              <div data-flip-card="${idx}" class="tarot-inner ${item.flipped ? "is-flipped" : ""}">
                <div class="tarot-face tarot-back flex items-center justify-center p-1">
                  ${backSvg}
                </div>
                <div class="tarot-face tarot-front flex items-center justify-center p-1">
                  <div class="w-full h-full ${item.reversed ? "rotate-180" : ""}">
                    ${frontSvg}
                  </div>
                </div>
              </div>
            </div>

            <div data-card-caption="${idx}" class="w-full gold-card rounded-xl p-3 space-y-1.5 text-center">
              ${renderCardCaption(item, idx)}
            </div>
          </div>
        `;
      })
      .join("");

    const gridCols = state.currentDraw.length === 1
      ? "grid-cols-1 max-w-[260px] mx-auto"
      : state.currentDraw.length === 2
        ? "grid-cols-2 max-w-lg mx-auto"
        : "grid-cols-2 sm:grid-cols-3";

    return `
      <section class="space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>
          <div class="flex flex-wrap gap-2">
            <button id="draw-1-btn" class="gold-btn px-3.5 py-2 text-xs sm:text-sm rounded-lg">${tr.auto1}</button>
            <button id="draw-3-btn" class="px-3.5 py-2 text-xs sm:text-sm rounded-lg bg-plum-900 hover:bg-plum-800 border border-gold-500/40 text-gold-300 font-medium transition">${tr.auto3}</button>
            ${hasUnflipped ? `
              <button id="flip-all-btn" class="px-3 py-2 text-xs sm:text-sm rounded-lg bg-yellow-400/15 hover:bg-yellow-400/25 border border-yellow-400/50 text-yellow-300 transition">
                ${flipAllLabel}
              </button>
            ` : ""}
          </div>
        </div>

        <div class="gold-card rounded-2xl p-4 space-y-3">
          <label class="block text-xs uppercase tracking-wider text-gold-300/80">${tr.manualLabel}</label>
          <div class="flex flex-wrap gap-2.5 items-center">
            <select id="manual-card-select" class="flex-1 min-w-[180px] bg-plum-950 border border-gold-500/35 rounded-lg px-3 py-2 text-sm text-purple-50 focus:outline-none focus:border-gold-400">
              ${optionsHtml}
            </select>
            <label class="flex items-center gap-1.5 text-xs text-purple-200 px-1 cursor-pointer">
              <input type="checkbox" id="manual-reversed" class="accent-gold-500" />
              ${tr.reversed}
            </label>
            <button id="manual-add-btn" class="px-3.5 py-2 text-sm rounded-lg bg-plum-800 hover:bg-plum-700 border border-gold-500/40 text-gold-300 font-medium transition">
              ${tr.manualAdd}
            </button>
          </div>
        </div>

        ${state.currentDraw.length ? `<div class="grid ${gridCols} gap-4">${cardsHtml}</div>` : ""}

        ${state.currentDraw.length ? `
          <form id="save-reading-form" class="gold-card rounded-2xl p-5 space-y-3.5">
            <input id="reading-question" type="text" placeholder="${tr.questionPlaceholder}"
              class="w-full bg-plum-950/90 border border-gold-500/30 rounded-lg px-3.5 py-2.5 text-sm text-purple-50 placeholder:text-purple-300/40 focus:outline-none focus:border-gold-400" />
            <textarea id="reading-notes" rows="4" placeholder="${tr.notesPlaceholder}"
              class="w-full bg-plum-950/90 border border-gold-500/30 rounded-lg px-3.5 py-2.5 text-sm text-purple-50 placeholder:text-purple-300/40 focus:outline-none focus:border-gold-400"></textarea>
            <button type="submit" class="gold-btn w-full py-2.5 rounded-lg text-sm tracking-wide">
              ${tr.saveBtn}
            </button>
          </form>
        ` : ""}
      </section>
    `;
  }

  // --- VY: DAGBOK ---
  function renderJournalView() {
    const tr = t().journal;
    if (!state.entries.length) {
      return `
        <section class="space-y-4">
          <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>
          <div class="gold-card rounded-2xl p-8 text-center text-sm text-purple-200/70">${tr.empty}</div>
        </section>
      `;
    }

    const listHtml = state.entries
      .map((entry) => {
        const dateLabel = new Date(entry.date).toLocaleDateString(state.lang === "sv" ? "sv-SE" : "en-US", {
          year: "numeric", month: "short", day: "numeric"
        });
        const cardBadges = entry.cards
          .map((c) => `
            <span class="text-xs px-2.5 py-1 rounded-full bg-plum-800/80 border border-gold-500/35 text-gold-300 font-medium">
              ${c.name}${c.reversed ? " ↓" : ""}
            </span>
          `).join(" ");

        return `
          <article class="gold-card rounded-2xl p-4 sm:p-5 space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div>
                <span class="text-[11px] uppercase tracking-wider text-gold-400/80">${dateLabel}</span>
                ${entry.question ? `<h3 class="font-display text-base text-purple-50 mt-0.5">${entry.question}</h3>` : ""}
              </div>
              <button data-delete-entry="${entry.id}" class="text-xs text-purple-300/50 hover:text-red-400 transition">${tr.delete}</button>
            </div>
            <div class="flex flex-wrap gap-1.5">${cardBadges}</div>
            ${entry.notes ? `<p class="text-sm text-purple-100/85 whitespace-pre-line pt-1 leading-relaxed">${entry.notes}</p>` : ""}
          </article>
        `;
      })
      .join("");

    return `
      <section class="space-y-4">
        <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>
        <div class="space-y-3.5">${listHtml}</div>
      </section>
    `;
  }

  // --- VY: KOMPENDIUM (Alla 78 kort) ---
  function renderDeckGridItems() {
    const tr = t().deck;
    const query = state.deckSearch.trim().toLowerCase();
    const filtered = getDeck().filter((card) => {
      const matchesSuit = state.deckFilter === "all" || card.id.startsWith(state.deckFilter + "-");
      if (!matchesSuit) return false;
      if (!query) return true;
      const hay = `${card.name.sv} ${card.name.en} ${card.upright[state.lang]} ${card.reversed[state.lang]}`.toLowerCase();
      return hay.includes(query);
    });

    if (!filtered.length) {
      return `<p class="col-span-full text-center text-sm text-purple-300/70 py-8">${tr.empty}</p>`;
    }

    return filtered.map((card) => {
      const cardName = card.name[state.lang];
      const svg = window.getCardFrontSVG ? window.getCardFrontSVG(card.id, cardName) : "";
      return `
        <button data-inspect-card="${card.id}" class="group gold-card rounded-xl p-2 flex flex-col items-center gap-1.5 hover:border-gold-400/70 hover:-translate-y-0.5 transition text-center">
          <div class="w-full aspect-[2/3] rounded-lg overflow-hidden bg-plum-950/80 border border-gold-500/25">
            ${svg}
          </div>
          <span class="font-display text-[11px] text-gold-300 group-hover:text-gold-400 leading-tight line-clamp-1">${cardName}</span>
        </button>
      `;
    }).join("");
  }

  function renderDeckView() {
    const tr = t().deck;
    const filters = ["all", "maj", "wan", "cup", "swo", "pen"];

    return `
      <section class="space-y-4">
        <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>

        <input id="deck-search-input" type="search" value="${state.deckSearch}" placeholder="${tr.searchPlaceholder}"
          class="w-full bg-plum-950/90 border border-gold-500/35 rounded-xl px-4 py-2.5 text-sm text-purple-50 placeholder:text-purple-300/45 focus:outline-none focus:border-gold-400" />

        <div class="flex flex-wrap gap-1.5">
          ${filters.map((key) => `
            <button data-deck-filter="${key}" class="px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              state.deckFilter === key
                ? "gold-btn"
                : "bg-plum-900/80 text-purple-200/75 border border-gold-500/25 hover:text-gold-300"
            }">
              ${tr[key]}
            </button>
          `).join("")}
        </div>

        <div id="deck-grid" class="grid grid-cols-3 sm:grid-cols-4 gap-3">
          ${renderDeckGridItems()}
        </div>
      </section>
    `;
  }

  function openCardDetailModal(cardId) {
    const card = getDeck().find((c) => c.id === cardId);
    if (!card) return;
    const tr = t().deck;
    const cardName = card.name[state.lang];
    const svg = window.getCardFrontSVG ? window.getCardFrontSVG(card.id, cardName) : "";

    const modal = document.createElement("div");
    modal.className = "fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50";
    modal.innerHTML = `
      <div class="gold-card rounded-2xl max-w-md w-full p-5 space-y-4 max-h-[90vh] overflow-y-auto">
        <div class="flex items-start justify-between gap-2">
          <h3 class="font-display text-lg font-semibold text-gold-300">${cardName}</h3>
          <button id="close-card-modal" class="text-purple-300/60 hover:text-gold-300 text-sm px-1">✕</button>
        </div>
        <div class="w-40 mx-auto aspect-[2/3] rounded-xl overflow-hidden bg-plum-950 border border-gold-500/50 shadow-lg">
          ${svg}
        </div>
        <div class="space-y-3 text-sm">
          <div class="p-3 rounded-xl bg-plum-950/70 border border-gold-500/20">
            <h4 class="text-[11px] uppercase tracking-wider text-gold-400 font-semibold mb-1">${tr.uprightLabel}</h4>
            <p class="text-purple-100/90 leading-relaxed">${card.upright[state.lang]}</p>
          </div>
          <div class="p-3 rounded-xl bg-plum-950/70 border border-gold-500/20">
            <h4 class="text-[11px] uppercase tracking-wider text-purple-300 font-semibold mb-1">${tr.reversedLabel}</h4>
            <p class="text-purple-100/85 leading-relaxed">${card.reversed[state.lang]}</p>
          </div>
        </div>
        <button id="close-card-modal-btn" class="gold-btn w-full py-2 rounded-lg text-sm">${tr.close}</button>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) close(); };
    document.getElementById("close-card-modal").onclick = close;
    document.getElementById("close-card-modal-btn").onclick = close;
  }

  // --- VY: MÅNE (SVG-måne i kortstil + tidslinje med 8 faser, inga emojis) ---
  function renderMoonView() {
    const tr = t().moon;
    const moon = getMoonInfo();
    const phases = window.COSMIC_DATA?.moonPhases || {};

    const phaseData = phases[moon.phaseKey] || {
      name: { sv: moon.phaseKey, en: moon.phaseKey },
      focus: { sv: "", en: "" }
    };
    const nextPhaseData = phases[moon.nextPhaseKey] || {
      name: { sv: moon.nextPhaseKey, en: moon.nextPhaseKey }
    };

    const locale = state.lang === "sv" ? "sv-SE" : "en-US";
    const nextDateStr = moon.nextPhaseDate.toLocaleDateString(locale, {
      weekday: "short", day: "numeric", month: "short"
    });
    const timelineTitle = state.lang === "sv" ? "Måncykelns 8 faser" : "8 Phases of the Lunar Cycle";
    const nowLabel = state.lang === "sv" ? "Nu" : "Now";

    const timelineHtml = PHASE_ORDER.map((item) => {
      const isCurrent = item.key === moon.phaseKey;
      const pName = phases[item.key]?.name?.[state.lang] || item.key;
      return `
        <div class="relative rounded-xl p-2.5 flex flex-col items-center text-center gap-1.5 transition ${
          isCurrent
            ? "bg-yellow-400/15 border border-yellow-400/75 shadow-[0_0_16px_rgba(250,204,21,0.22)]"
            : "bg-plum-950/75 border border-gold-500/20 opacity-80"
        }">
          ${isCurrent ? `
            <span class="absolute -top-2 px-1.5 py-0.5 rounded-full bg-yellow-400 text-plum-950 text-[9px] font-bold uppercase tracking-wider">
              ${nowLabel}
            </span>
          ` : ""}
          ${getMoonPhaseIconSVG(item.key, "w-8 h-8")}
          <span class="font-display text-[10px] leading-tight ${isCurrent ? "text-yellow-300 font-semibold" : "text-purple-200/80"}">
            ${pName}
          </span>
        </div>
      `;
    }).join("");

    return `
      <section class="space-y-5">
        <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>

        <!-- Huvudkort med ornaterad SVG-måne -->
        <div class="gold-card rounded-2xl p-5 sm:p-7 space-y-5">
          <div class="flex flex-col sm:flex-row items-center gap-6">
            <div class="flex flex-col items-center shrink-0">
              ${getMoonOrbSVG(moon.phaseRatio, moon.illumination)}
              <span class="mt-2 text-xs uppercase tracking-widest text-yellow-300 font-semibold">
                ${moon.illumination}% • ${moon.isWaxing ? tr.waxing : tr.waning}
              </span>
            </div>

            <div class="flex-1 text-center sm:text-left space-y-3 w-full">
              <div class="flex items-center justify-center sm:justify-start gap-2.5">
                ${getMoonPhaseIconSVG(moon.phaseKey, "w-7 h-7")}
                <h3 class="font-display text-2xl font-semibold text-gold-300">
                  ${phaseData.name[state.lang]}
                </h3>
              </div>

              <div class="flex flex-wrap justify-center sm:justify-start gap-2 text-xs">
                <span class="px-2.5 py-1 rounded-full bg-plum-950/90 border border-gold-500/30 text-purple-200">
                  ${tr.illumination}: <strong class="text-yellow-300">${moon.illumination}%</strong>
                </span>
                <span class="px-2.5 py-1 rounded-full bg-plum-950/90 border border-gold-500/30 text-purple-200">
                  ${tr.cycleDay}: <strong class="text-yellow-300">${moon.cycleDay} / 29.5</strong>
                </span>
              </div>

              <!-- Nedräkning till nästa månfas -->
              <div class="p-3.5 rounded-xl bg-plum-950/85 border border-gold-500/35 space-y-1.5">
                <div class="flex items-center justify-between text-[11px] uppercase tracking-wider text-gold-400">
                  <span>${tr.nextPhase}</span>
                  <span>${nextDateStr}</span>
                </div>
                <div class="flex items-center justify-between gap-2 pt-0.5">
                  <span class="flex items-center gap-2 font-display text-sm sm:text-base text-purple-50">
                    ${getMoonPhaseIconSVG(moon.nextPhaseKey, "w-5 h-5")}
                    <span>${nextPhaseData.name[state.lang]}</span>
                  </span>
                  <span class="font-display text-sm sm:text-base font-semibold text-yellow-300">
                    ${formatDuration(moon.nextPhaseDur)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Snabbräknare: Nästa Fullmåne & Nästa Nymåne -->
          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="p-3 rounded-xl bg-plum-950/75 border border-gold-500/25 flex flex-col items-center gap-1">
              <div class="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-purple-200/85">
                ${getMoonPhaseIconSVG("full_moon", "w-4 h-4")}
                <span>${tr.nextFullMoon}</span>
              </div>
              <span class="font-display text-sm sm:text-base font-semibold text-yellow-300">
                ${formatDuration(moon.nextFullDur)}
              </span>
            </div>
            <div class="p-3 rounded-xl bg-plum-950/75 border border-gold-500/25 flex flex-col items-center gap-1">
              <div class="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-purple-200/85">
                ${getMoonPhaseIconSVG("new_moon", "w-4 h-4")}
                <span>${tr.nextNewMoon}</span>
              </div>
              <span class="font-display text-sm sm:text-base font-semibold text-yellow-300">
                ${formatDuration(moon.nextNewDur)}
              </span>
            </div>
          </div>

          <!-- Ritualfokus -->
          <div class="pt-4 border-t border-gold-500/20 text-left">
            <h4 class="font-display text-xs uppercase tracking-widest text-gold-400 mb-1.5">${tr.ritualTip}</h4>
            <p class="text-sm text-purple-100/85 leading-relaxed">${phaseData.focus[state.lang]}</p>
          </div>
        </div>

        <!-- Månkalendertidslinje: Alla 8 faser -->
        <div class="gold-card rounded-2xl p-4 sm:p-5 space-y-3.5">
          <div class="flex items-center justify-between">
            <h3 class="font-display text-sm uppercase tracking-widest text-gold-300">${timelineTitle}</h3>
            <span class="text-[11px] text-purple-300/70">29.5 ${tr.daysShort}</span>
          </div>
          <div class="grid grid-cols-4 sm:grid-cols-8 gap-2 pt-1">
            ${timelineHtml}
          </div>
        </div>
      </section>
    `;
  }

  // --- VY: GUIDER & UTFÖRLIG NUMEROLOGI ---
  function renderNumerologyResult(profile) {
    const tr = t().guides;
    const numData = window.COSMIC_DATA?.numerology || {};
    const lp = numData[profile.lifePath];
    const bd = numData[profile.birthday];
    const py = numData[profile.personalYear];

    if (!lp) return "";

    return `
      <div class="space-y-4 pt-3">
        <div class="p-4 sm:p-5 rounded-2xl bg-plum-950/80 border border-gold-500/40 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <div>
              <span class="text-[11px] uppercase tracking-widest text-gold-400">${tr.lifePathTitle}</span>
              <h3 class="font-display text-lg sm:text-xl font-semibold text-gold-300">
                ${profile.lifePath} – ${lp.title[state.lang]}
              </h3>
            </div>
            <div class="w-11 h-11 rounded-full bg-gold-500/15 border border-gold-400/50 flex items-center justify-center font-display text-xl font-bold text-gold-300 shrink-0">
              ${profile.lifePath}
            </div>
          </div>

          <p class="text-xs uppercase tracking-wider text-purple-300/85">${lp.keywords[state.lang]}</p>
          <p class="text-sm text-purple-100/90 leading-relaxed">${lp.overview[state.lang]}</p>

          <div class="grid sm:grid-cols-2 gap-2.5 pt-1 text-xs">
            <div class="p-3 rounded-xl bg-plum-900/70 border border-gold-500/20">
              <span class="block text-gold-400 font-semibold uppercase tracking-wider mb-1">${tr.strengths}</span>
              <p class="text-purple-100/85 leading-relaxed">${lp.strengths[state.lang]}</p>
            </div>
            <div class="p-3 rounded-xl bg-plum-900/70 border border-gold-500/20">
              <span class="block text-purple-300 font-semibold uppercase tracking-wider mb-1">${tr.challenges}</span>
              <p class="text-purple-100/85 leading-relaxed">${lp.challenges[state.lang]}</p>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gold-500/20 text-xs">
            <span class="text-purple-200/80">
              <strong class="text-gold-300">${tr.tarotLink}:</strong> ${lp.tarot[state.lang]}
            </span>
          </div>
          <p class="text-xs italic text-gold-300/90 pt-0.5">✦ ${tr.advice}: ${lp.advice[state.lang]}</p>
        </div>

        <div class="grid sm:grid-cols-2 gap-3">
          ${bd ? `
            <div class="p-4 rounded-xl bg-plum-950/70 border border-gold-500/25 space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-[11px] uppercase tracking-wider text-gold-400">${tr.birthdayTitle}</span>
                <span class="font-display font-bold text-gold-300 text-base">${profile.birthday}</span>
              </div>
              <h4 class="font-display text-sm text-purple-50">${bd.title[state.lang]}</h4>
              <p class="text-xs text-purple-200/80 leading-relaxed">${bd.overview[state.lang]}</p>
            </div>
          ` : ""}
          ${py ? `
            <div class="p-4 rounded-xl bg-plum-950/70 border border-gold-500/25 space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-[11px] uppercase tracking-wider text-gold-400">${tr.personalYearTitle} (${profile.currentYear})</span>
                <span class="font-display font-bold text-gold-300 text-base">${profile.personalYear}</span>
              </div>
              <h4 class="font-display text-sm text-purple-50">${py.title[state.lang]}</h4>
              <p class="text-xs text-purple-200/80 leading-relaxed">${py.advice[state.lang]}</p>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  function renderGuidesView() {
    const tr = t().guides;
    const sub = state.activeGuideSubtab;
    const crystals = window.CRYSTALS_DATA || [];
    const rituals = window.RITUALS_DATA || [];

    let bodyHtml = "";
    if (sub === "crystals") {
      bodyHtml = crystals.map((c) => `
        <div class="gold-card rounded-2xl p-4 space-y-1.5">
          <h3 class="font-display text-base font-semibold text-gold-300">${c.name[state.lang]}</h3>
          <p class="text-[11px] uppercase tracking-wider text-purple-300/80">${c.keywords[state.lang]}</p>
          <p class="text-sm text-purple-100/85 pt-1 leading-relaxed">${c.description[state.lang]}</p>
        </div>
      `).join("");
    } else if (sub === "rituals") {
      bodyHtml = rituals.map((r) => `
        <div class="gold-card rounded-2xl p-4 space-y-2">
          <div class="flex flex-wrap justify-between items-center gap-2">
            <h3 class="font-display text-base font-semibold text-gold-300">${r.title[state.lang]}</h3>
            <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300">${r.moonPhase[state.lang]}</span>
          </div>
          <p class="text-sm text-purple-100/85 leading-relaxed">${r.steps[state.lang]}</p>
        </div>
      `).join("");
    } else {
      bodyHtml = `
        <div class="gold-card rounded-2xl p-5 space-y-3.5">
          <label class="block text-sm text-purple-100">${tr.birthDateLabel}</label>
          <div class="flex flex-wrap gap-2.5">
            <input id="birth-date-input" type="date" class="flex-1 min-w-[160px] bg-plum-950 border border-gold-500/35 rounded-lg px-3 py-2 text-sm text-purple-50 focus:outline-none focus:border-gold-400" />
            <button id="calc-lifepath-btn" class="gold-btn px-4 py-2 rounded-lg text-sm">${tr.calcBtn}</button>
          </div>
          <div id="lifepath-output"></div>
        </div>
      `;
    }

    return `
      <section class="space-y-5">
        <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>
        <div class="flex gap-2 border-b border-gold-500/20 pb-3">
          ${["crystals", "rituals", "numerology"].map((key) => `
            <button data-subtab="${key}" class="px-3.5 py-1.5 rounded-lg text-xs font-medium transition ${
              sub === key
                ? "gold-btn"
                : "bg-plum-900/80 text-purple-200/75 border border-gold-500/25 hover:text-gold-300"
            }">
              ${tr[key]}
            </button>
          `).join("")}
        </div>
        <div class="space-y-3.5">${bodyHtml}</div>
      </section>
    `;
  }

  // --- BACKUP MODAL ---
  function openBackupModal() {
    const tr = t().backupModal;
    const modal = document.createElement("div");
    modal.id = "backup-modal";
    modal.className = "fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50";
    modal.innerHTML = `
      <div class="gold-card rounded-2xl max-w-sm w-full p-5 space-y-4">
        <h3 class="font-display text-lg font-semibold text-gold-300">${tr.title}</h3>
        <p class="text-sm text-purple-200/80">${tr.desc}</p>
        <div class="space-y-2.5">
          <button id="export-json-btn" class="gold-btn w-full py-2.5 rounded-lg text-sm">${tr.exportBtn}</button>
          <label class="block w-full py-2.5 rounded-lg bg-plum-900 hover:bg-plum-800 text-center text-sm text-gold-300 cursor-pointer border border-gold-500/35 transition">
            ${tr.importBtn}
            <input id="import-json-input" type="file" accept=".json" class="hidden" />
          </label>
        </div>
        <button id="close-backup-modal" class="w-full py-1.5 text-xs text-purple-300/60 hover:text-gold-300">${tr.close}</button>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("close-backup-modal").onclick = () => modal.remove();
    document.getElementById("export-json-btn").onclick = () => {
      const blob = new Blob([JSON.stringify(state.entries, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `tarotdagboken-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    };
    document.getElementById("import-json-input").onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!Array.isArray(parsed)) throw new Error();
          state.entries = parsed;
          saveEntries();
          alert(tr.importSuccess);
          modal.remove();
          render();
        } catch {
          alert(tr.importError);
        }
      };
      reader.readAsText(file);
    };
  }

  // --- KORTDRAGNING & RENDERING ---
  function drawRandom(count) {
    const deck = [...getDeck()];
    state.currentDraw = [];
    for (let i = 0; i < count && deck.length; i++) {
      const idx = Math.floor(Math.random() * deck.length);
      const [card] = deck.splice(idx, 1);
      state.currentDraw.push({ card, reversed: Math.random() < 0.3, flipped: false });
    }
    render();
  }

  function bindDeckInspectors() {
    document.querySelectorAll("[data-inspect-card]").forEach((btn) => {
      btn.onclick = () => openCardDetailModal(btn.dataset.inspectCard);
    });
  }

  function render() {
    updateStaticUI();
    const container = document.getElementById("app-content");

    if (state.activeTab === "draw") container.innerHTML = renderDrawView();
    else if (state.activeTab === "journal") container.innerHTML = renderJournalView();
    else if (state.activeTab === "deck") container.innerHTML = renderDeckView();
    else if (state.activeTab === "moon") container.innerHTML = renderMoonView();
    else if (state.activeTab === "guides") container.innerHTML = renderGuidesView();

    bindDynamicEvents();
  }

  function bindDynamicEvents() {
    const draw1 = document.getElementById("draw-1-btn");
    const draw3 = document.getElementById("draw-3-btn");
    const flipAll = document.getElementById("flip-all-btn");

    if (draw1) draw1.onclick = () => drawRandom(1);
    if (draw3) draw3.onclick = () => drawRandom(3);
    if (flipAll) {
      flipAll.onclick = () => {
        state.currentDraw.forEach((_, idx) => {
          setTimeout(() => flipCardDOM(idx, true), idx * 140);
        });
      };
    }

    document.querySelectorAll("[data-flip-card]").forEach((el) => {
      el.onclick = () => flipCardDOM(Number(el.dataset.flipCard));
    });

    const manualAdd = document.getElementById("manual-add-btn");
    if (manualAdd) {
      manualAdd.onclick = () => {
        const id = document.getElementById("manual-card-select").value;
        const reversed = document.getElementById("manual-reversed").checked;
        const card = getDeck().find((c) => c.id === id);
        if (card) {
          state.currentDraw.push({ card, reversed, flipped: true });
          render();
        }
      };
    }

    document.querySelectorAll("[data-remove-card]").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        state.currentDraw.splice(Number(btn.dataset.removeCard), 1);
        render();
      };
    });

    const saveForm = document.getElementById("save-reading-form");
    if (saveForm) {
      saveForm.onsubmit = (e) => {
        e.preventDefault();
        state.entries.unshift({
          id: Date.now().toString(),
          date: new Date().toISOString(),
          question: document.getElementById("reading-question").value.trim(),
          notes: document.getElementById("reading-notes").value.trim(),
          cards: state.currentDraw.map((item) => ({
            id: item.card.id,
            name: item.card.name[state.lang],
            reversed: item.reversed
          }))
        });
        saveEntries();
        state.currentDraw = [];
        alert(t().draw.savedMsg);
        state.activeTab = "journal";
        render();
      };
    }

    document.querySelectorAll("[data-delete-entry]").forEach((btn) => {
      btn.onclick = () => {
        if (!confirm(t().journal.deleteConfirm)) return;
        state.entries = state.entries.filter((e) => e.id !== btn.dataset.deleteEntry);
        saveEntries();
        render();
      };
    });

    const deckSearch = document.getElementById("deck-search-input");
    if (deckSearch) {
      deckSearch.oninput = (e) => {
        state.deckSearch = e.target.value;
        const grid = document.getElementById("deck-grid");
        if (grid) {
          grid.innerHTML = renderDeckGridItems();
          bindDeckInspectors();
        }
      };
    }
    document.querySelectorAll("[data-deck-filter]").forEach((btn) => {
      btn.onclick = () => {
        state.deckFilter = btn.dataset.deckFilter;
        render();
      };
    });
    bindDeckInspectors();

    document.querySelectorAll("[data-subtab]").forEach((btn) => {
      btn.onclick = () => {
        state.activeGuideSubtab = btn.dataset.subtab;
        render();
      };
    });

    const calcBtn = document.getElementById("calc-lifepath-btn");
    if (calcBtn) {
      calcBtn.onclick = () => {
        const val = document.getElementById("birth-date-input").value;
        const profile = calculateNumerologyProfile(val);
        const out = document.getElementById("lifepath-output");
        if (!profile || !out) return;
        out.innerHTML = renderNumerologyResult(profile);
      };
    }
  }

  document.getElementById("lang-toggle").onclick = () => {
    state.lang = state.lang === "sv" ? "en" : "sv";
    localStorage.setItem(LANG_KEY, state.lang);
    render();
  };

  document.getElementById("backup-btn").onclick = openBackupModal;

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.onclick = () => {
      state.activeTab = btn.dataset.tab;
      render();
    };
  });

  render();
})();
