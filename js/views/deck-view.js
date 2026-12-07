import { store } from "../core/store.js";
import { TRANSLATIONS } from "../core/i18n.js";
import { FULL_DECK, escapeHtml, getDetailedCardInfo } from "../core/tarot-helpers.js";
import { getCardFrontSVG } from "../engines/card-svg.js";

function renderDeckGridItems() {
  const tr = TRANSLATIONS[store.lang].deck;
  const query = store.deckSearch.trim().toLowerCase();

  const filtered = FULL_DECK.filter((card) => {
    const matchesSuit = store.deckFilter === "all" || card.id.startsWith(store.deckFilter + "-");
    if (!matchesSuit) return false;
    if (!query) return true;
    const hay = `${card.name.sv} ${card.name.en} ${card.element[store.lang]} ${card.astrology[store.lang]} ${card.upright[store.lang]} ${card.reversed[store.lang]}`.toLowerCase();
    return hay.includes(query);
  });

  if (!filtered.length) {
    return `<p class="col-span-full text-center text-sm text-purple-300/70 py-8">${tr.empty}</p>`;
  }

  return filtered.map((card) => {
    const cardName = card.name[store.lang];
    return `
      <button data-inspect-card="${card.id}" class="group gold-card rounded-xl p-2 flex flex-col items-center gap-1.5 hover:border-gold-400/70 hover:-translate-y-0.5 transition text-center">
        <div class="w-full aspect-[2/3] rounded-lg overflow-hidden bg-plum-950/80 border border-gold-500/25">
          ${getCardFrontSVG(card.id, cardName)}
        </div>
        <span class="font-display text-[11px] text-gold-300 group-hover:text-gold-400 leading-tight line-clamp-1">${cardName}</span>
      </button>
    `;
  }).join("");
}

function openCardDetailModal(cardId) {
  const card = FULL_DECK.find((c) => c.id === cardId);
  if (!card) return;
  const tr = TRANSLATIONS[store.lang].deck;
  const isSv = store.lang === "sv";
  const cardName = card.name[store.lang];
  const upInfo = getDetailedCardInfo(card, false, store.lang);
  const revInfo = getDetailedCardInfo(card, true, store.lang);

  const modal = document.createElement("div");
  modal.className = "fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50";
  modal.innerHTML = `
    <div class="gold-card rounded-2xl max-w-md w-full p-5 space-y-4 max-h-[90vh] overflow-y-auto">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h3 class="font-display text-lg font-semibold text-gold-300">${cardName}</h3>
          <p class="text-[11px] text-purple-300/80">${upInfo.element} • ${isSv ? "Ja/Nej" : "Yes/No"}: ${upInfo.yesNo}</p>
        </div>
        <button id="close-card-modal" class="text-purple-300/60 hover:text-gold-300 text-sm px-1">✕</button>
      </div>
      <div class="w-36 mx-auto aspect-[2/3] rounded-xl overflow-hidden bg-plum-950 border border-gold-500/50 shadow-lg">
        ${getCardFrontSVG(card.id, cardName)}
      </div>
      <div class="space-y-3 text-xs sm:text-sm">
        <div class="p-3 rounded-xl bg-plum-950/80 border border-gold-500/25 space-y-1">
          <h4 class="text-[11px] uppercase tracking-wider text-gold-400 font-semibold">${tr.uprightLabel}</h4>
          <p class="text-purple-50 font-medium leading-relaxed">${upInfo.core}</p>
          <p class="text-purple-100/80 leading-relaxed pt-1">${upInfo.deeper}</p>
        </div>
        <div class="p-3 rounded-xl bg-plum-950/70 border border-gold-500/20 space-y-1">
          <h4 class="text-[11px] uppercase tracking-wider text-purple-300 font-semibold">${tr.reversedLabel}</h4>
          <p class="text-purple-100/90 leading-relaxed">${revInfo.core}</p>
        </div>
        <p class="text-xs italic text-gold-300/90">✦ ${isSv ? "Reflektion" : "Reflection"}: ${upInfo.reflection}</p>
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

function bindInspectors() {
  document.querySelectorAll("[data-inspect-card]").forEach((btn) => {
    btn.onclick = () => openCardDetailModal(btn.dataset.inspectCard);
  });
}

export function renderDeckView() {
  const tr = TRANSLATIONS[store.lang].deck;
  const filters = ["all", "maj", "wan", "cup", "swo", "pen"];

  return `
    <section class="space-y-4">
      <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>
      <input id="deck-search-input" type="search" value="${escapeHtml(store.deckSearch)}" placeholder="${tr.searchPlaceholder}"
        class="w-full bg-plum-950/90 border border-gold-500/35 rounded-xl px-4 py-2.5 text-sm text-purple-50 placeholder:text-purple-300/45 focus:outline-none focus:border-gold-400" />
      <div class="flex flex-wrap gap-1.5">
        ${filters.map((key) => `
          <button data-deck-filter="${key}" class="px-3 py-1.5 rounded-lg text-xs font-medium transition ${ store.deckFilter === key ? "gold-btn" : "bg-plum-900/80 text-purple-200/75 border border-gold-500/25 hover:text-gold-300" }">${tr[key]}</button>
        `).join("")}
      </div>
      <div id="deck-grid" class="grid grid-cols-3 sm:grid-cols-4 gap-3">${renderDeckGridItems()}</div>
    </section>
  `;
}

export function bindDeckEvents(rerender) {
  const search = document.getElementById("deck-search-input");
  if (search) {
    search.oninput = (e) => {
      store.deckSearch = e.target.value;
      const grid = document.getElementById("deck-grid");
      if (grid) {
        grid.innerHTML = renderDeckGridItems();
        bindInspectors();
      }
    };
  }

  document.querySelectorAll("[data-deck-filter]").forEach((btn) => {
    btn.onclick = () => {
      store.deckFilter = btn.dataset.deckFilter;
      rerender();
    };
  });

  bindInspectors();
}
