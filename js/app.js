(() => {
  const STORAGE_KEY = "tarotdagboken_entries_v1";
  const LANG_KEY = "tarotdagboken_lang";

  const state = {
    lang: localStorage.getItem(LANG_KEY) || "sv",
    activeTab: "draw",
    activeGuideSubtab: "crystals",
    currentDraw: [], // { card, reversed }
    entries: JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")
  };

  const t = () => window.TRANSLATIONS[state.lang];
  const getDeck = () => window.TAROT_DECK || [];

  // --- Hjälpfunktioner ---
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
      btn.textContent = tr.nav[tab];
      const isActive = tab === state.activeTab;
      btn.classList.toggle("text-purple-300", isActive);
      btn.classList.toggle("font-medium", isActive);
      btn.classList.toggle("text-slate-400", !isActive);
    });
  }

  // Beräknar aktuell månfas baserat på synodisk månad (29.53058867 dagar)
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

  // --- Vyer ---
  function renderDrawView() {
    const tr = t().draw;
    const deck = getDeck();

    if (!deck.length) {
      return `<p class="text-slate-400 text-sm">${tr.emptyDeck}</p>`;
    }

    const optionsHtml = deck
      .map((c) => `<option value="${c.id}">${c.name[state.lang]}</option>`)
      .join("");

    const cardsHtml = state.currentDraw
      .map((item, idx) => {
        const meaning = item.reversed ? item.card.reversed[state.lang] : item.card.upright[state.lang];
        return `
          <div class="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <h3 class="font-semibold text-purple-300">
                ${item.card.name[state.lang]}
                <span class="text-xs px-2 py-0.5 ml-1 rounded bg-slate-800 text-slate-300">
                  ${item.reversed ? tr.reversed : tr.upright}
                </span>
              </h3>
              <button data-remove-card="${idx}" class="text-xs text-slate-400 hover:text-red-400">✕</button>
            </div>
            <p class="text-sm text-slate-300">${meaning}</p>
          </div>
        `;
      })
      .join("");

    return `
      <section class="space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-lg font-semibold text-purple-200">${tr.title}</h2>
          <div class="flex gap-2">
            <button id="draw-1-btn" class="px-3 py-2 text-sm rounded-lg bg-purple-700 hover:bg-purple-600 font-medium">${tr.auto1}</button>
            <button id="draw-3-btn" class="px-3 py-2 text-sm rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700">${tr.auto3}</button>
          </div>
        </div>

        <div class="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-3">
          <label class="block text-xs text-slate-400">${tr.manualLabel}</label>
          <div class="flex flex-wrap gap-2">
            <select id="manual-card-select" class="flex-1 min-w-[180px] bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm">
              ${optionsHtml}
            </select>
            <label class="flex items-center gap-1.5 text-xs text-slate-300 px-2">
              <input type="checkbox" id="manual-reversed" class="accent-purple-500" />
              ${tr.reversed}
            </label>
            <button id="manual-add-btn" class="px-3 py-2 text-sm rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700">
              ${tr.manualAdd}
            </button>
          </div>
        </div>

        <div class="space-y-3">${cardsHtml}</div>

        ${state.currentDraw.length ? `
          <form id="save-reading-form" class="p-4 rounded-xl bg-slate-900 border border-purple-900/50 space-y-3">
            <input id="reading-question" type="text" placeholder="${tr.questionPlaceholder}"
              class="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm" />
            <textarea id="reading-notes" rows="4" placeholder="${tr.notesPlaceholder}"
              class="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm"></textarea>
            <button type="submit" class="w-full py-2.5 rounded-lg bg-purple-700 hover:bg-purple-600 font-medium text-sm">
              ${tr.saveBtn}
            </button>
          </form>
        ` : ""}
      </section>
    `;
  }

  function renderJournalView() {
    const tr = t().journal;
    if (!state.entries.length) {
      return `
        <section class="space-y-4">
          <h2 class="text-lg font-semibold text-purple-200">${tr.title}</h2>
          <p class="text-sm text-slate-400">${tr.empty}</p>
        </section>
      `;
    }

    const listHtml = state.entries
      .map((entry) => {
        const dateLabel = new Date(entry.date).toLocaleDateString(state.lang === "sv" ? "sv-SE" : "en-US", {
          year: "numeric", month: "short", day: "numeric"
        });
        const cardBadges = entry.cards
          .map((c) => `<span class="text-xs px-2 py-0.5 rounded bg-purple-950 border border-purple-800 text-purple-200">${c.name}${c.reversed ? " ↓" : ""}</span>`)
          .join(" ");

        return `
          <article class="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div>
                <span class="text-xs text-slate-400">${dateLabel}</span>
                ${entry.question ? `<h3 class="font-medium text-slate-100">${entry.question}</h3>` : ""}
              </div>
              <button data-delete-entry="${entry.id}" class="text-xs text-slate-500 hover:text-red-400">${tr.delete}</button>
            </div>
            <div class="flex flex-wrap gap-1.5">${cardBadges}</div>
            ${entry.notes ? `<p class="text-sm text-slate-300 whitespace-pre-line pt-1">${entry.notes}</p>` : ""}
          </article>
        `;
      })
      .join("");

    return `
      <section class="space-y-4">
        <h2 class="text-lg font-semibold text-purple-200">${tr.title}</h2>
        <div class="space-y-3">${listHtml}</div>
      </section>
    `;
  }

  function renderMoonView() {
    const tr = t().moon;
    const moon = getMoonInfo();
    const phases = window.COSMIC_DATA?.moonPhases || {};
    const phaseData = phases[moon.phaseKey] || {
      icon: "🌙",
      name: { sv: moon.phaseKey, en: moon.phaseKey },
      focus: { sv: "Lägg till js/deities-cosmic.js för fullständig månguide.", en: "Add js/deities-cosmic.js for full moon guide." }
    };

    return `
      <section class="space-y-6">
        <h2 class="text-lg font-semibold text-purple-200">${tr.title}</h2>
        <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
          <div class="text-6xl">${phaseData.icon}</div>
          <h3 class="text-xl font-semibold text-purple-200">${phaseData.name[state.lang]}</h3>
          <div class="flex justify-center gap-4 text-xs text-slate-400">
            <span>${tr.illumination}: <strong class="text-slate-200">${moon.illumination}%</strong></span>
            <span>${tr.cycleDay}: <strong class="text-slate-200">${moon.cycleDay} / 29.5</strong></span>
          </div>
          <div class="pt-3 border-t border-slate-800 text-left">
            <h4 class="text-xs uppercase tracking-wider text-purple-400 mb-1">${tr.ritualTip}</h4>
            <p class="text-sm text-slate-300">${phaseData.focus[state.lang]}</p>
          </div>
        </div>
      </section>
    `;
  }

  function renderGuidesView() {
    const tr = t().guides;
    const sub = state.activeGuideSubtab;
    const crystals = window.CRYSTALS_DATA || [];
    const rituals = window.RITUALS_DATA || [];

    let bodyHtml = "";
    if (sub === "crystals") {
      bodyHtml = crystals.length
        ? crystals.map((c) => `
            <div class="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <h3 class="font-semibold text-purple-300">${c.name[state.lang]}</h3>
              <p class="text-xs text-slate-400">${c.keywords[state.lang]}</p>
              <p class="text-sm text-slate-300 pt-1">${c.description[state.lang]}</p>
            </div>
          `).join("")
        : `<p class="text-sm text-slate-400">Lägg till js/crystals-spells.js för kristallguiden.</p>`;
    } else if (sub === "rituals") {
      bodyHtml = rituals.length
        ? rituals.map((r) => `
            <div class="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
              <div class="flex justify-between items-center">
                <h3 class="font-semibold text-purple-300">${r.title[state.lang]}</h3>
                <span class="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300">${r.moonPhase[state.lang]}</span>
              </div>
              <p class="text-sm text-slate-300">${r.steps[state.lang]}</p>
            </div>
          `).join("")
        : `<p class="text-sm text-slate-400">Lägg till js/crystals-spells.js för ritualguiden.</p>`;
    } else {
      bodyHtml = `
        <div class="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <label class="block text-sm text-slate-300">${tr.birthDateLabel}</label>
          <div class="flex gap-2">
            <input id="birth-date-input" type="date" class="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm" />
            <button id="calc-lifepath-btn" class="px-4 py-2 rounded-lg bg-purple-700 hover:bg-purple-600 text-sm font-medium">${tr.calcBtn}</button>
          </div>
          <div id="lifepath-output" class="text-sm text-slate-300 pt-2"></div>
        </div>
      `;
    }

    return `
      <section class="space-y-4">
        <h2 class="text-lg font-semibold text-purple-200">${tr.title}</h2>
        <div class="flex gap-2 border-b border-slate-800 pb-2">
          ${["crystals", "rituals", "numerology"].map((key) => `
            <button data-subtab="${key}" class="px-3 py-1.5 rounded-lg text-xs font-medium ${sub === key ? "bg-purple-800 text-white" : "bg-slate-900 text-slate-400 hover:text-slate-200"}">
              ${tr[key]}
            </button>
          `).join("")}
        </div>
        <div class="space-y-3">${bodyHtml}</div>
      </section>
    `;
  }

  // --- Backup-modal ---
  function openBackupModal() {
    const tr = t().backupModal;
    const modal = document.createElement("div");
    modal.id = "backup-modal";
    modal.className = "fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50";
    modal.innerHTML = `
      <div class="bg-slate-900 border border-slate-700 rounded-2xl max-w-sm w-full p-5 space-y-4">
        <h3 class="text-lg font-semibold text-purple-200">${tr.title}</h3>
        <p class="text-sm text-slate-400">${tr.desc}</p>
        <div class="space-y-2">
          <button id="export-json-btn" class="w-full py-2 rounded-lg bg-purple-700 hover:bg-purple-600 text-sm font-medium">${tr.exportBtn}</button>
          <label class="block w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-center text-sm cursor-pointer border border-slate-700">
            ${tr.importBtn}
            <input id="import-json-input" type="file" accept=".json" class="hidden" />
          </label>
        </div>
        <button id="close-backup-modal" class="w-full py-1.5 text-xs text-slate-400 hover:text-slate-200">${tr.close}</button>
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

  // --- Rendera & koppla händelser ---
  function drawRandom(count) {
    const deck = [...getDeck()];
    state.currentDraw = [];
    for (let i = 0; i < count && deck.length; i++) {
      const idx = Math.floor(Math.random() * deck.length);
      const [card] = deck.splice(idx, 1);
      state.currentDraw.push({ card, reversed: Math.random() < 0.3 });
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
    if (draw1) draw1.onclick = () => drawRandom(1);
    if (draw3) draw3.onclick = () => drawRandom(3);

    const manualAdd = document.getElementById("manual-add-btn");
    if (manualAdd) {
      manualAdd.onclick = () => {
        const id = document.getElementById("manual-card-select").value;
        const reversed = document.getElementById("manual-reversed").checked;
        const card = getDeck().find((c) => c.id === id);
        if (card) {
          state.currentDraw.push({ card, reversed });
          render();
        }
      };
    }

    document.querySelectorAll("[data-remove-card]").forEach((btn) => {
      btn.onclick = () => {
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
        out.innerHTML = `<p class="font-semibold text-purple-300">${t().guides.lifePathResult}: ${num}</p><p class="mt-1">${meaning}</p>`;
      };
    }
  }

  // --- Init ---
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
