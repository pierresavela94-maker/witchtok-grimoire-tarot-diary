import { store, deleteEntry } from "../core/store.js";
import { TRANSLATIONS } from "../core/i18n.js";
import {
  FULL_DECK,
  SPREAD_PRESETS,
  escapeHtml,
  getSuitLabel,
  inferEntrySpreadType,
  getDetailedCardInfo
} from "../core/tarot-helpers.js";
import { getCardFrontSVG } from "../engines/card-svg.js";

const TRASH_SVG = `
  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6M14 11v6"/>
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
`;

export function renderJournalView() {
  const tr = TRANSLATIONS[store.lang].journal;
  const trDraw = TRANSLATIONS[store.lang].draw;
  const isSv = store.lang === "sv";

  const journalFilters = [
    { key: "all", label: isSv ? "Alla" : "All" },
    { key: "single", label: isSv ? "Dagens Kort" : "Daily Card" },
    { key: "time", label: SPREAD_PRESETS.time[store.lang].name },
    { key: "advice", label: SPREAD_PRESETS.advice[store.lang].name },
    { key: "mind", label: SPREAD_PRESETS.mind[store.lang].name }
  ];

  const filteredEntries = store.entries.filter((entry) => {
    if (store.journalFilter === "all") return true;
    return inferEntrySpreadType(entry) === store.journalFilter;
  });

  const listHtml = filteredEntries.length
    ? filteredEntries.map((entry) => {
        const isoDate = new Date(entry.date).toISOString().slice(0, 10);
        const cards = entry.cards || [];
        const isSingle = cards.length === 1;
        const spreadType = inferEntrySpreadType(entry);
        const spreadName = spreadType === "single"
          ? (isSv ? "Dagens Kort" : "Daily Card")
          : (SPREAD_PRESETS[spreadType]?.[store.lang]?.name || (isSv ? "Läggning" : "Spread"));

        if (isSingle) {
          const c = cards[0];
          const deckCard = FULL_DECK.find((d) => d.id === c.id);
          const displayName = deckCard ? deckCard.name[store.lang] : c.name;
          const svg = deckCard ? getCardFrontSVG(deckCard.id, displayName) : "";
          const info = deckCard ? getDetailedCardInfo(deckCard, c.reversed, store.lang) : null;
          const orientLabel = c.reversed ? trDraw.reversed : trDraw.upright;
          const badgeClass = c.reversed
            ? "bg-rose-500/15 border-rose-400/35 text-rose-300"
            : "bg-emerald-500/15 border-emerald-400/35 text-emerald-300";
          const userInterpretation = [c.intuition, entry.notes].filter(Boolean).join("\n\n");

          return `
            <article class="gold-card rounded-2xl p-4 sm:p-5 space-y-4">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-start gap-3.5 min-w-0">
                  <div class="w-12 sm:w-14 aspect-[2/3] rounded-lg overflow-hidden bg-plum-950 border border-gold-500/45 shrink-0 p-0.5">
                    <div class="w-full h-full ${c.reversed ? "rotate-180" : ""}">${svg}</div>
                  </div>
                  <div class="min-w-0 space-y-1">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="text-xs text-purple-300/80 font-mono">${isoDate}</span>
                      <span class="text-[10px] font-medium px-2 py-0.5 rounded-full border ${badgeClass}">${orientLabel}</span>
                    </div>
                    <h3 class="font-display text-base sm:text-lg font-semibold uppercase tracking-wide text-purple-50 truncate">${escapeHtml(displayName)}</h3>
                    <p class="text-xs text-gold-400">${getSuitLabel(c.id, store.lang)}</p>
                  </div>
                </div>
                <button data-delete-entry="${entry.id}" title="${tr.delete}" class="p-1.5 rounded-lg text-purple-300/45 hover:text-red-400 hover:bg-plum-950/60 transition shrink-0">${TRASH_SVG}</button>
              </div>
              ${entry.question ? `<div class="space-y-1"><span class="block text-[10px] uppercase tracking-widest text-purple-300/65 font-semibold">${isSv ? "Fråga / Intention" : "Question / Intention"}</span><p class="text-sm text-purple-100 font-medium">${escapeHtml(entry.question)}</p></div>` : ""}
              ${userInterpretation ? `<div class="space-y-1"><span class="block text-[10px] uppercase tracking-widest text-purple-300/65 font-semibold">${isSv ? "Din egen tolkning" : "Your Own Interpretation"}</span><p class="text-sm text-purple-50/95 whitespace-pre-line leading-relaxed">${escapeHtml(userInterpretation)}</p></div>` : ""}
              ${info ? `
                <div class="rounded-xl bg-obsidian/80 border border-gold-500/20 p-3.5 sm:p-4 space-y-1.5">
                  <h4 class="text-[11px] uppercase tracking-wider font-semibold text-gold-400">${isSv ? `Kortets betydelse (${orientLabel.toUpperCase()})` : `Card Meaning (${orientLabel.toUpperCase()})`}</h4>
                  <p class="text-xs sm:text-sm font-medium text-gold-300/95 leading-relaxed">${info.core}</p>
                  <p class="text-xs text-purple-200/80 leading-relaxed pt-0.5">${info.deeper}</p>
                </div>
              ` : ""}
            </article>
          `;
        }

        const multiCardsHtml = cards.map((c) => {
          const deckCard = FULL_DECK.find((d) => d.id === c.id);
          const displayName = deckCard ? deckCard.name[store.lang] : c.name;
          const svg = deckCard ? getCardFrontSVG(deckCard.id, displayName) : "";
          const info = deckCard ? getDetailedCardInfo(deckCard, c.reversed, store.lang) : null;
          const orientLabel = c.reversed ? trDraw.reversed : trDraw.upright;
          const badgeClass = c.reversed
            ? "bg-rose-500/15 border-rose-400/35 text-rose-300"
            : "bg-emerald-500/15 border-emerald-400/35 text-emerald-300";

          return `
            <div class="rounded-xl bg-obsidian/75 border border-gold-500/20 p-3 space-y-2">
              <div class="flex items-center gap-3">
                <div class="w-10 aspect-[2/3] rounded-md overflow-hidden bg-plum-950 border border-gold-500/40 shrink-0 p-0.5">
                  <div class="w-full h-full ${c.reversed ? "rotate-180" : ""}">${svg}</div>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-center gap-1.5">
                    ${c.position ? `<span class="text-[10px] font-display uppercase tracking-wider text-yellow-300 font-semibold">${escapeHtml(c.position)}</span>` : ""}
                    <span class="text-[9px] px-1.5 py-0.5 rounded-full border ${badgeClass}">${orientLabel}</span>
                  </div>
                  <h4 class="font-display text-sm font-semibold uppercase text-purple-50 truncate">${escapeHtml(displayName)}</h4>
                  <p class="text-[11px] text-gold-400/90">${getSuitLabel(c.id, store.lang)}</p>
                </div>
              </div>
              ${c.intuition ? `<p class="text-xs text-purple-100/90 italic border-l-2 border-yellow-400/50 pl-2.5">"${escapeHtml(c.intuition)}"</p>` : ""}
              ${info ? `<p class="text-xs text-purple-200/80 leading-relaxed">${info.core}</p>` : ""}
            </div>
          `;
        }).join("");

        return `
          <article class="gold-card rounded-2xl p-4 sm:p-5 space-y-4">
            <div class="flex items-start justify-between gap-2">
              <div class="space-y-0.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-xs text-purple-300/80 font-mono">${isoDate}</span>
                  <span class="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300">${escapeHtml(spreadName)}</span>
                </div>
                ${entry.question ? `<h3 class="font-display text-base font-semibold text-purple-50 pt-0.5">${escapeHtml(entry.question)}</h3>` : ""}
              </div>
              <button data-delete-entry="${entry.id}" title="${tr.delete}" class="p-1.5 rounded-lg text-purple-300/45 hover:text-red-400 hover:bg-plum-950/60 transition shrink-0">${TRASH_SVG}</button>
            </div>
            <div class="space-y-2.5">${multiCardsHtml}</div>
            ${entry.notes ? `<div class="space-y-1 pt-1"><span class="block text-[10px] uppercase tracking-widest text-purple-300/65 font-semibold">${isSv ? "Din egen tolkning" : "Your Own Interpretation"}</span><p class="text-sm text-purple-50/95 whitespace-pre-line leading-relaxed">${escapeHtml(entry.notes)}</p></div>` : ""}
          </article>
        `;
      }).join("")
    : `<div class="gold-card rounded-2xl p-8 text-center text-sm text-purple-200/70">${tr.empty}</div>`;

  return `
    <section class="space-y-5">
      <div class="space-y-1.5">
        <h2 class="font-display text-xl sm:text-2xl font-semibold uppercase tracking-wide text-gold-300">${tr.title}</h2>
        <p class="text-xs sm:text-sm text-purple-200/75 leading-relaxed">${tr.subtitle}</p>
      </div>
      <div class="flex flex-wrap gap-2">
        ${journalFilters.map((f) => `
          <button data-journal-filter="${f.key}" class="px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
            store.journalFilter === f.key ? "gold-btn" : "bg-plum-950/85 text-purple-200/80 border border-gold-500/25 hover:border-gold-400/60 hover:text-gold-300"
          }">${f.label}</button>
        `).join("")}
      </div>
      <div class="space-y-4">${listHtml}</div>
    </section>
  `;
}

export function bindJournalEvents(rerender) {
  document.querySelectorAll("[data-journal-filter]").forEach((btn) => {
    btn.onclick = () => {
      store.journalFilter = btn.dataset.journalFilter;
      rerender();
    };
  });

  document.querySelectorAll("[data-delete-entry]").forEach((btn) => {
    btn.onclick = () => {
      if (!confirm(TRANSLATIONS[store.lang].journal.deleteConfirm)) return;
      deleteEntry(btn.dataset.deleteEntry);
      rerender();
    };
  });
}
