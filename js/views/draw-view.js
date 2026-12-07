import { store, addEntry } from "../core/store.js";
import { TRANSLATIONS } from "../core/i18n.js";
import {
  FULL_DECK,
  SPREAD_PRESETS,
  escapeHtml,
  getPositionLabel,
  getDetailedCardInfo
} from "../core/tarot-helpers.js";
import { getCardFrontSVG, getCardBackSVG } from "../engines/card-svg.js";

function renderDrawnDetailsHTML() {
  const tr = TRANSLATIONS[store.lang].draw;
  const isSv = store.lang === "sv";
  const flippedItems = store.currentDraw
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => item.flipped);

  if (!store.currentDraw.length) return "";
  if (!flippedItems.length) {
    return `
      <div class="gold-card rounded-2xl p-4 text-center text-xs text-gold-300/85 italic">
        ${isSv ? "Tryck på korten ovan för att vända dem och börja med din egen intuition." : "Tap the cards above to reveal them and start with your own intuition."}
      </div>
    `;
  }

  return flippedItems.map(({ item, idx }) => {
    const cardName = item.card.name[store.lang];
    const info = getDetailedCardInfo(item.card, item.reversed, store.lang);
    const safeIntuition = escapeHtml(item.intuition || "");
    const posLabel = getPositionLabel(idx, store.currentDraw.length, store.spreadPreset, store.lang);

    return `
      <div class="gold-card rounded-2xl p-4 sm:p-5 space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[10px] font-display uppercase tracking-widest text-yellow-300 font-semibold">${posLabel}</span>
              <span class="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300">
                ${item.reversed ? tr.reversed : tr.upright}
              </span>
              <span class="text-[10px] px-2 py-0.5 rounded-full bg-plum-950 border border-gold-500/25 text-purple-200/85">
                ${isSv ? "Ja/Nej" : "Yes/No"}: ${info.yesNo}
              </span>
            </div>
            <h3 class="font-display text-base sm:text-lg font-semibold text-gold-300 mt-0.5">${cardName}</h3>
            <p class="text-[11px] text-purple-300/80">${info.element}</p>
          </div>
          <button data-remove-card="${idx}" class="text-xs text-purple-300/50 hover:text-red-400 px-1.5 py-0.5">✕</button>
        </div>

        ${!item.unlocked ? `
          <div class="p-3.5 rounded-xl bg-plum-950/85 border border-yellow-400/35 space-y-2.5">
            <label class="block text-xs font-medium text-yellow-300">
              ${isSv ? "Steg 1: Vad är din första intuition?" : "Step 1: What is your first intuition?"}
            </label>
            <textarea data-intuition-input="${idx}" rows="2"
              placeholder="${isSv ? "Titta på symbolen – vilken känsla, tanke eller betydelse får du direkt?" : "Look at the symbol—what feeling, thought, or meaning comes to you first?"}"
              class="w-full bg-plum-900/70 border border-gold-500/30 rounded-lg px-3 py-2 text-xs sm:text-sm text-purple-50 placeholder:text-purple-300/45 focus:outline-none focus:border-yellow-400">${safeIntuition}</textarea>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <button data-unlock-card="${idx}" class="gold-btn px-4 py-2 rounded-lg text-xs">
                ${isSv ? "Lås upp förklaring" : "Unlock Meaning"}
              </button>
              <button data-skip-unlock="${idx}" class="text-[11px] text-purple-300/60 hover:text-gold-300 underline">
                ${isSv ? "Visa direkt" : "Reveal anyway"}
              </button>
            </div>
          </div>
        ` : `
          ${item.intuition ? `
            <div class="p-3 rounded-xl bg-yellow-400/10 border border-yellow-400/30 space-y-1">
              <span class="block text-[10px] uppercase tracking-wider text-yellow-300 font-semibold">${isSv ? "Din intuition" : "Your Intuition"}</span>
              <p class="text-xs sm:text-sm text-purple-50 italic leading-relaxed">"${safeIntuition}"</p>
            </div>
          ` : ""}
          <div class="space-y-2.5 text-xs sm:text-sm">
            <div class="p-3 rounded-xl bg-plum-950/80 border border-gold-500/25 space-y-1">
              <span class="block text-[10px] uppercase tracking-wider text-gold-400 font-semibold">${isSv ? "Kärnbetydelse" : "Core Meaning"}</span>
              <p class="text-purple-50 font-medium leading-relaxed">${info.core}</p>
            </div>
            <div class="p-3 rounded-xl bg-plum-950/70 border border-gold-500/20 space-y-1">
              <span class="block text-[10px] uppercase tracking-wider text-gold-400 font-semibold">${isSv ? "Arketyp & fördjupad vägledning" : "Archetype & Deeper Guidance"}</span>
              <p class="text-purple-100/85 leading-relaxed">${info.deeper}</p>
            </div>
            <p class="text-xs italic text-gold-300/90 pt-0.5">✦ ${isSv ? "Reflektion" : "Reflection"}: ${info.reflection}</p>
          </div>
        `}
      </div>
    `;
  }).join("");
}

export function renderDrawView() {
  const tr = TRANSLATIONS[store.lang].draw;
  const isSv = store.lang === "sv";

  const optionsHtml = FULL_DECK
    .map((c) => `<option value="${c.id}" class="bg-plum-950">${c.name[store.lang]}</option>`)
    .join("");
  const hasUnflipped = store.currentDraw.some((item) => !item.flipped);
  const flipAllLabel = isSv ? "Vänd alla kort" : "Reveal All Cards";

  const spreadSelectorHtml = store.currentDraw.length === 3 ? `
    <div class="gold-card rounded-xl p-3 space-y-2">
      <span class="block text-[10px] uppercase tracking-widest text-gold-400">
        ${isSv ? "Positioner för 3-kortsläggning (byter kort vid val)" : "3-Card Spread Positions (draws fresh cards)"}
      </span>
      <div class="flex flex-wrap gap-1.5">
        ${Object.entries(SPREAD_PRESETS).map(([key, val]) => `
          <button data-spread-preset="${key}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition ${
            store.spreadPreset === key ? "gold-btn" : "bg-plum-950/80 text-purple-200/80 border border-gold-500/25 hover:text-gold-300"
          }">${val[store.lang].name}</button>
        `).join("")}
      </div>
    </div>
  ` : "";

  const cardsHtml = store.currentDraw.map((item, idx) => {
    const cardName = item.card.name[store.lang];
    const posLabel = getPositionLabel(idx, store.currentDraw.length, store.spreadPreset, store.lang);
    return `
      <div class="flex flex-col items-center gap-1.5">
        ${store.currentDraw.length === 3 ? `<span class="text-[10px] font-display uppercase tracking-wider text-yellow-300/95 text-center">${posLabel}</span>` : ""}
        <div class="tarot-scene w-full max-w-[116px] sm:max-w-[148px] mx-auto">
          <div data-flip-card="${idx}" class="tarot-inner ${item.flipped ? "is-flipped" : ""}">
            <div class="tarot-face tarot-back flex items-center justify-center p-0.5">${getCardBackSVG()}</div>
            <div class="tarot-face tarot-front flex items-center justify-center p-0.5">
              <div class="w-full h-full ${item.reversed ? "rotate-180" : ""}">${getCardFrontSVG(item.card.id, cardName)}</div>
            </div>
          </div>
        </div>
        <span data-card-mini-label="${idx}" class="font-display text-[10px] sm:text-xs text-gold-300 text-center leading-tight line-clamp-1">
          ${item.flipped ? cardName : (isSv ? "Tryck" : "Tap")}
        </span>
      </div>
    `;
  }).join("");

  const gridCols = store.currentDraw.length === 1
    ? "grid-cols-1 max-w-[160px] mx-auto"
    : store.currentDraw.length === 2 ? "grid-cols-2 max-w-[320px] mx-auto" : "grid-cols-3";

  return `
    <section class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>
        <div class="flex flex-wrap gap-2">
          <button id="draw-1-btn" class="gold-btn px-3.5 py-2 text-xs sm:text-sm rounded-lg">${tr.auto1}</button>
          <button id="draw-3-btn" class="px-3.5 py-2 text-xs sm:text-sm rounded-lg bg-plum-900 hover:bg-plum-800 border border-gold-500/40 text-gold-300 font-medium transition">${tr.auto3}</button>
          ${hasUnflipped ? `<button id="flip-all-btn" class="px-3 py-2 text-xs sm:text-sm rounded-lg bg-yellow-400/15 hover:bg-yellow-400/25 border border-yellow-400/50 text-yellow-300 transition">${flipAllLabel}</button>` : ""}
        </div>
      </div>

      <div class="gold-card rounded-2xl p-4 space-y-3">
        <label class="block text-xs uppercase tracking-wider text-gold-300/80">${tr.manualLabel}</label>
        <div class="flex flex-wrap gap-2.5 items-center">
          <select id="manual-card-select" class="flex-1 min-w-[180px] bg-plum-950 border border-gold-500/35 rounded-lg px-3 py-2 text-sm text-purple-50 focus:outline-none focus:border-gold-400">${optionsHtml}</select>
          <label class="flex items-center gap-1.5 text-xs text-purple-200 px-1 cursor-pointer">
            <input type="checkbox" id="manual-reversed" class="accent-gold-500" /> ${tr.reversed}
          </label>
          <button id="manual-add-btn" class="px-3.5 py-2 text-sm rounded-lg bg-plum-800 hover:bg-plum-700 border border-gold-500/40 text-gold-300 font-medium transition">${tr.manualAdd}</button>
        </div>
      </div>

      ${spreadSelectorHtml}
      ${store.currentDraw.length ? `<div class="grid ${gridCols} gap-2.5 sm:gap-4 pt-1">${cardsHtml}</div>` : ""}
      ${store.currentDraw.length ? `<div id="drawn-details-container" class="space-y-3.5">${renderDrawnDetailsHTML()}</div>` : ""}

      ${store.currentDraw.length ? `
        <form id="save-reading-form" class="gold-card rounded-2xl p-5 space-y-3.5">
          <input id="reading-question" type="text" placeholder="${tr.questionPlaceholder}" class="w-full bg-plum-950/90 border border-gold-500/30 rounded-lg px-3.5 py-2.5 text-sm text-purple-50 placeholder:text-purple-300/40 focus:outline-none focus:border-gold-400" />
          <textarea id="reading-notes" rows="4" placeholder="${tr.notesPlaceholder}" class="w-full bg-plum-950/90 border border-gold-500/30 rounded-lg px-3.5 py-2.5 text-sm text-purple-50 placeholder:text-purple-300/40 focus:outline-none focus:border-gold-400"></textarea>
          <button type="submit" class="gold-btn w-full py-2.5 rounded-lg text-sm tracking-wide">${tr.saveBtn}</button>
        </form>
      ` : ""}
    </section>
  `;
}

export function bindDrawEvents(rerender) {
  function drawRandom(count) {
    const deck = [...FULL_DECK];
    store.currentDraw = [];
    for (let i = 0; i < count && deck.length; i++) {
      const idx = Math.floor(Math.random() * deck.length);
      const [card] = deck.splice(idx, 1);
      store.currentDraw.push({ card, reversed: Math.random() < 0.3, flipped: false, intuition: "", unlocked: false });
    }
    rerender();
  }

  function refreshDetails() {
    const container = document.getElementById("drawn-details-container");
    if (!container) return;
    container.innerHTML = renderDrawnDetailsHTML();
    bindDetailEvents();
  }

  function bindDetailEvents() {
    document.querySelectorAll("[data-intuition-input]").forEach((input) => {
      input.oninput = (e) => {
        const idx = Number(input.dataset.intuitionInput);
        if (store.currentDraw[idx]) store.currentDraw[idx].intuition = e.target.value;
      };
    });

    document.querySelectorAll("[data-unlock-card]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.unlockCard);
        const item = store.currentDraw[idx];
        if (!item) return;
        if ((item.intuition || "").trim().length < 2) {
          const input = document.querySelector(`[data-intuition-input="${idx}"]`);
          if (input) { input.focus(); input.classList.add("border-yellow-400"); }
          return;
        }
        item.unlocked = true;
        refreshDetails();
      };
    });

    document.querySelectorAll("[data-skip-unlock]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.skipUnlock);
        if (store.currentDraw[idx]) {
          store.currentDraw[idx].unlocked = true;
          refreshDetails();
        }
      };
    });

    document.querySelectorAll("[data-remove-card]").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        store.currentDraw.splice(Number(btn.dataset.removeCard), 1);
        rerender();
      };
    });
  }

  function flipCardDOM(idx, forceOpen = false) {
    const item = store.currentDraw[idx];
    if (!item || (forceOpen && item.flipped)) return;
    item.flipped = forceOpen ? true : !item.flipped;

    const cardEl = document.querySelector(`[data-flip-card="${idx}"]`);
    const sceneEl = cardEl?.closest(".tarot-scene");
    if (cardEl) cardEl.classList.toggle("is-flipped", item.flipped);
    if (sceneEl) {
      sceneEl.classList.remove("is-animating");
      void sceneEl.offsetWidth;
      sceneEl.classList.add("is-animating");
      setTimeout(() => sceneEl.classList.remove("is-animating"), 760);
    }

    const labelEl = document.querySelector(`[data-card-mini-label="${idx}"]`);
    if (labelEl) {
      labelEl.textContent = item.flipped
        ? item.card.name[store.lang]
        : (store.lang === "sv" ? "Tryck" : "Tap");
    }

    refreshDetails();
    const flipAllBtn = document.getElementById("flip-all-btn");
    if (flipAllBtn && store.currentDraw.every((c) => c.flipped)) flipAllBtn.remove();
  }

  const draw1 = document.getElementById("draw-1-btn");
  const draw3 = document.getElementById("draw-3-btn");
  const flipAll = document.getElementById("flip-all-btn");

  if (draw1) draw1.onclick = () => drawRandom(1);
  if (draw3) draw3.onclick = () => drawRandom(3);
  if (flipAll) {
    flipAll.onclick = () => {
      store.currentDraw.forEach((_, idx) => setTimeout(() => flipCardDOM(idx, true), idx * 140));
    };
  }

  document.querySelectorAll("[data-spread-preset]").forEach((btn) => {
    btn.onclick = () => {
      const nextPreset = btn.dataset.spreadPreset;
      if (store.spreadPreset === nextPreset) return;
      store.spreadPreset = nextPreset;
      drawRandom(3);
    };
  });

  document.querySelectorAll("[data-flip-card]").forEach((el) => {
    el.onclick = () => flipCardDOM(Number(el.dataset.flipCard));
  });

  const manualAdd = document.getElementById("manual-add-btn");
  if (manualAdd) {
    manualAdd.onclick = () => {
      const id = document.getElementById("manual-card-select").value;
      const reversed = document.getElementById("manual-reversed").checked;
      const card = FULL_DECK.find((c) => c.id === id);
      if (card) {
        store.currentDraw.push({ card, reversed, flipped: true, intuition: "", unlocked: false });
        rerender();
      }
    };
  }

  bindDetailEvents();

  const saveForm = document.getElementById("save-reading-form");
  if (saveForm) {
    saveForm.onsubmit = (e) => {
      e.preventDefault();
      const spreadType = store.currentDraw.length === 1
        ? "single"
        : (store.currentDraw.length === 3 ? store.spreadPreset : "none");

      addEntry({
        id: Date.now().toString(),
        date: new Date().toISOString(),
        spreadType,
        question: document.getElementById("reading-question").value.trim(),
        notes: document.getElementById("reading-notes").value.trim(),
        cards: store.currentDraw.map((item, idx) => ({
          id: item.card.id,
          name: item.card.name[store.lang],
          reversed: item.reversed,
          position: store.currentDraw.length === 3 && store.spreadPreset !== "none"
            ? getPositionLabel(idx, 3, store.spreadPreset, store.lang)
            : "",
          intuition: (item.intuition || "").trim()
        }))
      });
      store.currentDraw = [];
      alert(TRANSLATIONS[store.lang].draw.savedMsg);
      store.activeTab = "journal";
      rerender();
    };
  }
}
