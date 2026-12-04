(() => {
  const STORAGE_KEY = "tarotdagboken_entries_v1";
  const LANG_KEY = "tarotdagboken_lang";

  const state = {
    lang: localStorage.getItem(LANG_KEY) || "sv",
    activeTab: "draw",
    activeGuideSubtab: "crystals",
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
      if (label) label.textContent = tr.nav[tab];

      const isActive = tab === state.activeTab;
      btn.classList.toggle("text-gold-400", isActive);
      btn.classList.toggle("font-semibold", isActive);
      btn.classList.toggle("text-purple-300/60", !isActive);
      btn.classList.toggle("hover:text-gold-300", !isActive);
    });
  }

  function getMoonInfo(date = new Date()) {
    const synodicMonth = 29.53058867;
    const knownNewMoon = new Date(Date.UTC(2000, 0, 6, 18, 14, 0));
    const diffDays = (date.getTime() - knownNewMoon.getTime()) / (1000 * 60 * 60 * 24);
    const cycleDay = ((diffDays % synodicMonth) + synodicMonth) % synodicMonth;
    const phaseRatio = cycleDay / synodicMonth;
    const illumination = Math.round(((1 - Math.cos(phaseRatio * 2 * Math.PI)) / 2) * 100);

    let phaseKey = "new_moon";
    if (phaseRatio < 0.03 || phaseRatio >= 0.97) phaseKey = "new_moon";
    else if (phaseRatio < 0.22) phaseKey = "waxing_crescent";
    else if (phaseRatio < 0.28) phaseKey = "first_quarter";
    else if (phaseRatio < 0.47) phaseKey = "waxing_gibbous";
    else if (phaseRatio < 0.53) phaseKey = "full_moon";
    else if (phaseRatio < 0.72) phaseKey = "waning_gibbous";
    else if (phaseRatio < 0.78) phaseKey = "last_quarter";
    else phaseKey = "waning_crescent";

    return { cycleDay: cycleDay.toFixed(1), illumination, phaseKey };
  }

  function calculateLifePath(dateStr) {
    const digits = dateStr.replace(/\D/g, "").split("").map(Number);
    if (!digits.length) return null;
    let sum = digits.reduce((a, b) => a + b, 0);
    while (sum > 9 && ![11, 22, 33].includes(sum)) {
      sum = String(sum).split("").map(Number).reduce((a, b) => a + b, 0);
    }
    return sum;
  }

  // --- VY: DRA KORT ---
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
    const tapHint = state.lang === "sv" ? "Tryck för att vända" : "Tap to reveal";

    const cardsHtml = state.currentDraw
      .map((item, idx) => {
        const cardName = item.card.name[state.lang];
        const meaning = item.reversed ? item.card.reversed[state.lang] : item.card.upright[state.lang];
        const frontSvg = window.getCardFrontSVG ? window.getCardFrontSVG(item.card.id, cardName) : "";
        const backSvg = window.getCardBackSVG ? window.getCardBackSVG() : "";

        return `
          <div class="flex flex-col items-center space-y-3">
            <div class="tarot-scene w-full max-w-[200px] mx-auto">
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

            <div class="w-full gold-card rounded-xl p-3.5 space-y-1.5 text-center">
              ${item.flipped ? `
                <div class="flex items-center justify-between gap-2">
                  <span class="font-display text-sm font-semibold text-gold-300 truncate">${cardName}</span>
                  <button data-remove-card="${idx}" class="text-xs text-purple-300/50 hover:text-red-400 px-1">✕</button>
                </div>
                <div class="flex justify-start">
                  <span class="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300">
                    ${item.reversed ? tr.reversed : tr.upright}
                  </span>
                </div>
                <p class="text-xs text-purple-100/85 text-left leading-relaxed pt-1">${meaning}</p>
              ` : `
                <div class="flex items-center justify-between">
                  <span class="text-xs text-gold-300/80 italic">${tapHint}</span>
                  <button data-remove-card="${idx}" class="text-xs text-purple-300/50 hover:text-red-400 px-1">✕</button>
                </div>
              `}
            </div>
          </div>
        `;
      })
      .join("");

    const gridCols = state.currentDraw.length === 1
      ? "grid-cols-1 max-w-xs mx-auto"
      : state.currentDraw.length === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-3";

    return `
      <section class="space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>
          <div class="flex flex-wrap gap-2">
            <button id="draw-1-btn" class="gold-btn px-3.5 py-2 text-xs sm:text-sm rounded-lg">${tr.auto1}</button>
            <button id="draw-3-btn" class="px-3.5 py-2 text-xs sm:text-sm rounded-lg bg-plum-900 hover:bg-plum-800 border border-gold-500/40 text-gold-300 font-medium transition">${tr.auto3}</button>
            ${hasUnflipped ? `
              <button id="flip-all-btn" class="px-3 py-2 text-xs sm:text-sm rounded-lg bg-gold-500/15 hover:bg-gold-500/25 border border-gold-500/50 text-gold-300 transition">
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

        ${state.currentDraw.length ? `<div class="grid ${gridCols} gap-5">${cardsHtml}</div>` : ""}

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

  // --- VY: MÅNE ---
  function renderMoonView() {
    const tr = t().moon;
    const moon = getMoonInfo();
    const phases = window.COSMIC_DATA?.moonPhases || {};
    const phaseData = phases[moon.phaseKey] || {
      icon: "🌙",
      name: { sv: moon.phaseKey, en: moon.phaseKey },
      focus: { sv: "", en: "" }
    };

    return `
      <section class="space-y-5">
        <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>
        <div class="gold-card rounded-2xl p-6 sm:p-8 text-center space-y-4">
          <div class="text-6xl drop-shadow-[0_0_20px_rgba(245,223,152,0.35)]">${phaseData.icon}</div>
          <h3 class="font-display text-2xl font-semibold text-gold-300">${phaseData.name[state.lang]}</h3>
          <div class="flex justify-center gap-6 text-xs text-purple-200/80">
            <span>${tr.illumination}: <strong class="text-gold-300">${moon.illumination}%</strong></span>
            <span>${tr.cycleDay}: <strong class="text-gold-300">${moon.cycleDay} / 29.5</strong></span>
          </div>
          <div class="pt-4 border-t border-gold-500/20 text-left">
            <h4 class="font-display text-xs uppercase tracking-widest text-gold-400 mb-1.5">${tr.ritualTip}</h4>
            <p class="text-sm text-purple-100/85 leading-relaxed">${phaseData.focus[state.lang]}</p>
          </div>
        </div>
      </section>
    `;
  }

  // --- VY: GUIDER ---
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
          <div id="lifepath-output" class="text-sm text-purple-100/90 pt-2"></div>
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

  function render() {
    updateStaticUI();
    const container = document.getElementById("app-content");

    if (state.activeTab === "draw") container.innerHTML = renderDrawView();
    else if (state.activeTab === "journal") container.innerHTML = renderJournalView();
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
        state.currentDraw.forEach((c) => (c.flipped = true));
        render();
      };
    }

    document.querySelectorAll("[data-flip-card]").forEach((el) => {
      el.onclick = () => {
        const idx = Number(el.dataset.flipCard);
        state.currentDraw[idx].flipped = !state.currentDraw[idx].flipped;
        render();
      };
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
        const num = calculateLifePath(val);
        const out = document.getElementById("lifepath-output");
        if (!num) return;
        const meaning = window.COSMIC_DATA?.numerology?.[num]?.[state.lang] || "";
        out.innerHTML = `<p class="font-display text-base text-gold-300">${t().guides.lifePathResult}: ${num}</p><p class="mt-1.5 text-purple-100/85">${meaning}</p>`;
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
