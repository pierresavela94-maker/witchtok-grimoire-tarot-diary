// ==========================================
// MAIN APPLICATION CONTROLLER (WITCHTOK GRIMOIRE)
// ==========================================

let journalEntries = [];
const STORAGE_KEY = "min_tarotdagbok_entries_v1";
const HEMISPHERE_KEY = "witchtok_grimoire_hemisphere_v1";

const SPREAD_CONFIGS = {
    single: {
        id: "single",
        titleKey: "spread_single_title",
        headingKey: "heading_single",
        slots: [{ labelKey: "slot_single_label", subtitleKey: "slot_single_sub" }]
    },
    timeline: {
        id: "timeline",
        titleKey: "spread_timeline_title",
        headingKey: "heading_three",
        slots: [
            { labelKey: "slot_past_label", subtitleKey: "slot_past_sub" },
            { labelKey: "slot_present_label", subtitleKey: "slot_present_sub" },
            { labelKey: "slot_future_label", subtitleKey: "slot_future_sub" }
        ]
    },
    crossroads: {
        id: "crossroads",
        titleKey: "spread_crossroads_title",
        headingKey: "heading_three",
        slots: [
            { labelKey: "slot_behind_label", subtitleKey: "slot_behind_sub" },
            { labelKey: "slot_now_label", subtitleKey: "slot_now_sub" },
            { labelKey: "slot_key_label", subtitleKey: "slot_key_sub" }
        ]
    }
};

let currentState = {
    spreadType: "single",
    drawMode: "manual",
    slots: [
        { cardId: "", isReversed: false, search: "", extraCards: [] },
        { cardId: "", isReversed: false, search: "", extraCards: [] },
        { cardId: "", isReversed: false, search: "", extraCards: [] }
    ],
    isUnlocked: false
};

let activeHistoryFilter = "all";
let activeCrystalCategory = "All";
let activeCrystalColor = "All";
let activeSpellCategory = "All";
let activeDeityPantheon = "All";
let activeCosmicSubTab = "chart";
let activeZodiacElement = "All";
let currentHemisphere = "north";

try {
    const savedHemi = localStorage.getItem(HEMISPHERE_KEY);
    if (savedHemi === "south" || savedHemi === "north") currentHemisphere = savedHemi;
} catch (e) {}

function getLocalizedSpreadConfig(type) {
    const base = SPREAD_CONFIGS[type] || SPREAD_CONFIGS.single;
    return {
        id: base.id,
        title: t(base.titleKey),
        heading: t(base.headingKey),
        slots: base.slots.map(s => ({ label: t(s.labelKey), subtitle: t(s.subtitleKey) }))
    };
}

function setLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    try { localStorage.setItem(LANGUAGE_KEY, lang); } catch (e) {}

    const select = document.getElementById('language-select');
    if (select) select.value = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key) el.textContent = t(key);
    });

    const userNotesEl = document.getElementById('user-notes');
    if (userNotesEl) userNotesEl.placeholder = t('step2_ph');
    const afterNotesEl = document.getElementById('after-notes');
    if (afterNotesEl) afterNotesEl.placeholder = t('reflection_ph');
    const citySearchEl = document.getElementById('cosmic-city-search');
    if (citySearchEl) citySearchEl.placeholder = t('cosmic_birthcity_ph');
    const crystalSearchEl = document.getElementById('crystal-search');
    if (crystalSearchEl) crystalSearchEl.placeholder = t('crystal_search_ph');
    const spellSearchEl = document.getElementById('spell-search');
    if (spellSearchEl) spellSearchEl.placeholder = t('spell_search_ph');
    const deitySearchEl = document.getElementById('deity-search');
    if (deitySearchEl) deitySearchEl.placeholder = t('deity_search_ph');

    updateHeaderLunarSubtitle();
    updateStep1Heading();
    renderSpreadSlots();
    if (currentState.isUnlocked) renderUnlockedMeanings();
    renderHistory();
    renderMoonView();
    renderMoonRituals();
    initCosmicView();
    renderCrystalCareAndFilters();
    renderCrystals();
    renderSpellsSectionUI();
    renderSpells();
    renderDeitiesSectionUI();
    renderDeities();
    renderSettingsSection();

    const activeTab = ['today', 'history', 'moon', 'cosmic', 'crystals', 'spells', 'deities', 'settings']
        .find(v => !document.getElementById(`view-${v}`)?.classList.contains('hidden')) || 'today';
    const mobileLabel = document.getElementById('mobile-current-tab-label');
    if (mobileLabel) mobileLabel.textContent = t(`nav_${activeTab}`);
}

// ==========================================
// HEADER LUNAR SUBTITLE & MENU
// ==========================================

function updateHeaderLunarSubtitle() {
    const dot = document.getElementById('sync-dot');
    const label = document.getElementById('sync-text');
    if (!dot || !label) return;
    const info = getMoonPhaseInfo(new Date());
    label.textContent = `${info.phaseName} • ${info.illumination}%`;
    dot.className = "inline-flex items-center justify-center shrink-0";
    dot.innerHTML = renderMoonSvg(info.fraction, 15, currentHemisphere);
}

function toggleMobileMenu(forceState) {
    const nav = document.getElementById('main-nav');
    const btn = document.getElementById('mobile-menu-btn');
    const openIcon = document.getElementById('icon-menu-open');
    const closeIcon = document.getElementById('icon-menu-close');
    if (!nav) return;

    const isCurrentlyHidden = nav.classList.contains('hidden');
    const shouldOpen = typeof forceState === 'boolean' ? forceState : isCurrentlyHidden;

    if (shouldOpen) {
        nav.classList.remove('hidden');
        nav.classList.add('grid', 'grid-cols-1');
        if (btn) btn.setAttribute('aria-expanded', 'true');
        if (openIcon) openIcon.classList.add('hidden');
        if (closeIcon) closeIcon.classList.remove('hidden');
    } else {
        nav.classList.add('hidden');
        nav.classList.remove('grid', 'grid-cols-1');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        if (openIcon) openIcon.classList.remove('hidden');
        if (closeIcon) closeIcon.classList.add('hidden');
    }
}

function switchTab(tab) {
    const views = ['today', 'history', 'moon', 'cosmic', 'crystals', 'spells', 'deities', 'settings'];
    views.forEach(v => {
        const el = document.getElementById(`view-${v}`);
        if (el) el.classList.add('hidden');
    });

    const baseClass = "px-3 py-2.5 md:px-1.5 md:py-1.5 rounded-lg text-xs sm:text-sm font-medium text-slate-400 hover:text-slate-200 transition-all flex items-center justify-start md:justify-center gap-2 md:gap-1";
    const activeClass = "px-3 py-2.5 md:px-1.5 md:py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all bg-mystic-700 text-mystic-goldLight shadow flex items-center justify-start md:justify-center gap-2 md:gap-1";

    views.forEach(v => {
        const btn = document.getElementById(`tab-${v}`);
        if (btn) btn.className = v === tab ? activeClass : baseClass;
    });

    const mobileLabel = document.getElementById('mobile-current-tab-label');
    if (mobileLabel) mobileLabel.textContent = t(`nav_${tab}`);

    toggleMobileMenu(false);

    const activeView = document.getElementById(`view-${tab}`);
    if (activeView) activeView.classList.remove('hidden');

    if (tab === 'history') renderHistory();
    else if (tab === 'moon') { renderMoonView(); renderMoonRituals(); }
    else if (tab === 'cosmic') initCosmicView();
    else if (tab === 'crystals') { renderCrystalCareAndFilters(); renderCrystals(); }
    else if (tab === 'spells') { renderSpellsSectionUI(); renderSpells(); }
    else if (tab === 'deities') { renderDeitiesSectionUI(); renderDeities(); }
    else if (tab === 'settings') renderSettingsSection();
}

// ==========================================
// DATE & STORAGE HELPERS
// ==========================================

function getLocalTodayString() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function normalizeDateString(val) {
    if (!val) return getLocalTodayString();
    const str = String(val).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
    const parsed = new Date(str);
    if (!isNaN(parsed.getTime())) {
        return `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, '0')}-${String(parsed.getDate()).padStart(2, '0')}`;
    }
    return str;
}

function setTodayDate() {
    const dateInput = document.getElementById('entry-date');
    if (dateInput) dateInput.value = getLocalTodayString();
}

function loadEntriesFromStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) journalEntries = parsed;
        }
    } catch (e) {}
}

function persistEntriesToStorage() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(journalEntries)); } catch (e) {}
}

// ==========================================
// TAROT READING LOGIC
// ==========================================

function updateStep1Heading() {
    const cfg = getLocalizedSpreadConfig(currentState.spreadType);
    const headingEl = document.getElementById('step-1-heading');
    if (headingEl) headingEl.textContent = cfg.heading;
    const autoLabel = document.getElementById('auto-draw-all-label');
    if (autoLabel) autoLabel.textContent = cfg.slots.length === 1 ? t('btn_shuffle_one') : t('btn_shuffle_three');
}

function setDrawMode(mode) {
    currentState.drawMode = mode === 'auto' ? 'auto' : 'manual';
    const btnManual = document.getElementById('mode-btn-manual');
    const btnAuto = document.getElementById('mode-btn-auto');
    const toolbar = document.getElementById('auto-draw-toolbar');

    if (btnManual && btnAuto) {
        btnManual.className = currentState.drawMode === 'manual'
            ? "px-3 py-1.5 rounded-lg text-xs font-medium transition bg-mystic-700 text-mystic-goldLight shadow flex items-center justify-center gap-1.5"
            : "px-3 py-1.5 rounded-lg text-xs font-medium transition text-slate-400 hover:text-slate-200 flex items-center justify-center gap-1.5";
        btnAuto.className = currentState.drawMode === 'auto'
            ? "px-3 py-1.5 rounded-lg text-xs font-medium transition bg-mystic-700 text-mystic-goldLight shadow flex items-center justify-center gap-1.5"
            : "px-3 py-1.5 rounded-lg text-xs font-medium transition text-slate-400 hover:text-slate-200 flex items-center justify-center gap-1.5";
    }
    if (toolbar) toolbar.classList.toggle('hidden', currentState.drawMode !== 'auto');
    updateStep1Heading();
    renderSpreadSlots();
}

function getUsedCardIds(excludeSlotIdx = -1, excludeExtraIdx = -1) {
    const cfg = getLocalizedSpreadConfig(currentState.spreadType);
    const used = new Set();
    cfg.slots.forEach((_, idx) => {
        const s = currentState.slots[idx];
        if (s.cardId && !(idx === excludeSlotIdx && excludeExtraIdx === -1)) used.add(s.cardId);
        if (Array.isArray(s.extraCards)) {
            s.extraCards.forEach((ex, exIdx) => {
                if (ex.cardId && !(idx === excludeSlotIdx && exIdx === excludeExtraIdx)) used.add(ex.cardId);
            });
        }
    });
    return used;
}

function pickRandomCardFromDeck(usedSet) {
    const available = TAROT_DECK.filter(c => !usedSet.has(c.id));
    const pool = available.length > 0 ? available : TAROT_DECK;
    const randomCard = pool[Math.floor(Math.random() * pool.length)];
    return { cardId: randomCard.id, isReversed: Math.random() < 0.30 };
}

function autoDrawAllSlots() {
    const cfg = getLocalizedSpreadConfig(currentState.spreadType);
    const used = new Set();
    cfg.slots.forEach((_, idx) => {
        const drawn = pickRandomCardFromDeck(used);
        used.add(drawn.cardId);
        currentState.slots[idx].cardId = drawn.cardId;
        currentState.slots[idx].isReversed = drawn.isReversed;
        currentState.slots[idx].search = "";
        if (cfg.slots.length > 1 && Array.isArray(currentState.slots[idx].extraCards)) {
            currentState.slots[idx].extraCards.forEach(ex => {
                const exDrawn = pickRandomCardFromDeck(used);
                used.add(exDrawn.cardId);
                ex.cardId = exDrawn.cardId;
                ex.isReversed = exDrawn.isReversed;
                ex.search = "";
            });
        }
    });
    currentState.isUnlocked = false;
    renderSpreadSlots();
    evaluateSpreadCompletion();
    showToast(cfg.slots.length === 1 ? t('toast_card_drawn') : t('toast_cards_drawn'));
}

function autoDrawSingleSlot(slotIdx) {
    const used = getUsedCardIds(slotIdx, -1);
    const drawn = pickRandomCardFromDeck(used);
    currentState.slots[slotIdx].cardId = drawn.cardId;
    currentState.slots[slotIdx].isReversed = drawn.isReversed;
    currentState.slots[slotIdx].search = "";
    currentState.isUnlocked = false;
    renderSpreadSlots();
    evaluateSpreadCompletion();
}

function autoDrawExtraCard(slotIdx, extraIdx) {
    const used = getUsedCardIds(slotIdx, extraIdx);
    const drawn = pickRandomCardFromDeck(used);
    const ex = currentState.slots[slotIdx].extraCards[extraIdx];
    ex.cardId = drawn.cardId;
    ex.isReversed = drawn.isReversed;
    ex.search = "";
    currentState.isUnlocked = false;
    renderSpreadSlots();
    evaluateSpreadCompletion();
}

function setSpreadType(type) {
    currentState.spreadType = type;
    currentState.isUnlocked = false;
    ['single', 'timeline', 'crossroads'].forEach(sp => {
        const btn = document.getElementById(`spread-btn-${sp}`);
        if (!btn) return;
        if (sp === type) {
            btn.className = "p-3 rounded-xl bg-mystic-700 border border-mystic-gold/60 text-left transition shadow";
            btn.querySelector('div').className = "flex items-center gap-2 text-mystic-goldLight font-serif font-semibold text-sm";
            btn.querySelector('p').className = "text-[11px] text-slate-300 mt-1";
        } else {
            btn.className = "p-3 rounded-xl bg-mystic-950 border border-mystic-700 hover:border-mystic-600 text-left transition";
            btn.querySelector('div').className = "flex items-center gap-2 text-slate-200 font-serif font-semibold text-sm";
            btn.querySelector('p').className = "text-[11px] text-slate-400 mt-1";
        }
    });
    updateStep1Heading();
    renderSpreadSlots();
    evaluateSpreadCompletion();
}

function filterDeckByQuery(query) {
    const q = (query || "").toLowerCase().trim();
    return TAROT_DECK.filter(card => {
        const loc = getLocalizedCard(card);
        return loc.displayName.toLowerCase().includes(q) ||
               loc.name.toLowerCase().includes(q) ||
               loc.displayArcana.toLowerCase().includes(q) ||
               loc.displayKeywords.toLowerCase().includes(q);
    });
}

function renderSpreadSlots() {
    const container = document.getElementById('spread-slots-container');
    if (!container) return;
    const cfg = getLocalizedSpreadConfig(currentState.spreadType);
    const isThreeCardSpread = cfg.slots.length > 1;
    const isAutoMode = currentState.drawMode === 'auto';

    container.innerHTML = cfg.slots.map((slotCfg, idx) => {
        const slotState = currentState.slots[idx];
        if (!Array.isArray(slotState.extraCards)) slotState.extraCards = [];
        const filtered = filterDeckByQuery(slotState.search);

        const optionsHtml = [`<option value="">-- ${escapeHtml(t('select_card_opt'))} (${filtered.length}) --</option>`]
            .concat(filtered.map(c => {
                const loc = getLocalizedCard(c);
                return `<option value="${c.id}" ${c.id === slotState.cardId ? 'selected' : ''}>${escapeHtml(loc.displayName)}</option>`;
            })).join('');

        const rawCard = TAROT_DECK.find(c => c.id === slotState.cardId);
        const selectedCard = getLocalizedCard(rawCard);

        const selectorControlsHtml = isAutoMode ? `
            <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <button type="button" onclick="autoDrawSingleSlot(${idx})" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-mystic-800 hover:bg-mystic-700 border border-mystic-gold/50 text-xs font-medium text-mystic-goldLight transition">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5 text-mystic-gold"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>
                    <span>${selectedCard ? escapeHtml(t('btn_redraw_card')) : escapeHtml(t('btn_draw_random'))}</span>
                </button>
                ${!selectedCard ? `<span class="text-[11px] text-slate-500 italic">${escapeHtml(t('no_card_yet'))}</span>` : ''}
            </div>
        ` : `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input type="text" value="${escapeHtml(slotState.search)}" placeholder="${escapeHtml(t('search_card_ph'))}" oninput="filterSlotCards(${idx}, this.value)" class="w-full bg-mystic-950 border border-mystic-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-mystic-gold">
                <select id="slot-select-${idx}" onchange="selectSlotCard(${idx}, this.value)" class="w-full bg-mystic-950 border border-mystic-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-mystic-gold">
                    ${optionsHtml}
                </select>
            </div>
        `;

        const bannerHtml = selectedCard ? `
            <div class="mt-3 p-3.5 rounded-xl bg-gradient-to-r from-mystic-800 to-mystic-950 border border-mystic-gold/40 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div class="flex items-center gap-3.5">
                    <div id="slot-card-icon-${idx}" class="w-11 h-14 rounded-lg bg-mystic-950 border border-mystic-gold flex items-center justify-center text-mystic-gold shadow-inner transition-transform duration-500 ease-out shrink-0" style="transform: ${slotState.isReversed ? 'rotate(180deg)' : 'rotate(0deg)'};">
                        ${getCardSvg(selectedCard.id)}
                    </div>
                    <div>
                        <span class="text-[11px] uppercase tracking-widest text-mystic-gold">${escapeHtml(selectedCard.displayArcana)}</span>
                        <h4 class="font-serif text-base sm:text-lg font-bold text-white">${escapeHtml(selectedCard.displayName)}</h4>
                    </div>
                </div>
                <div class="flex items-center gap-1.5 bg-mystic-950 p-1 rounded-xl border border-mystic-700">
                    <button type="button" id="slot-btn-up-${idx}" onclick="setSlotOrientation(${idx}, false)" class="px-2.5 py-1 rounded-lg text-xs font-medium transition ${!slotState.isReversed ? 'bg-mystic-700 text-mystic-goldLight' : 'text-slate-400 hover:text-slate-200'}">
                        ${escapeHtml(t('upright_label'))}
                    </button>
                    <button type="button" id="slot-btn-rev-${idx}" onclick="setSlotOrientation(${idx}, true)" class="px-2.5 py-1 rounded-lg text-xs font-medium transition ${slotState.isReversed ? 'bg-mystic-700 text-mystic-goldLight' : 'text-slate-400 hover:text-slate-200'}">
                        ${escapeHtml(t('reversed_label'))}
                    </button>
                </div>
            </div>
        ` : '';

        const extrasHtml = isThreeCardSpread ? slotState.extraCards.map((extra, extraIdx) => {
            const exFiltered = filterDeckByQuery(extra.search);
            const exOptions = [`<option value="">-- ${escapeHtml(t('select_card_opt'))} (${exFiltered.length}) --</option>`]
                .concat(exFiltered.map(c => {
                    const loc = getLocalizedCard(c);
                    return `<option value="${c.id}" ${c.id === extra.cardId ? 'selected' : ''}>${escapeHtml(loc.displayName)}</option>`;
                })).join('');
            const exCard = getLocalizedCard(TAROT_DECK.find(c => c.id === extra.cardId));

            const exControlsHtml = isAutoMode ? `
                <div class="flex items-center gap-2">
                    <button type="button" onclick="autoDrawExtraCard(${idx}, ${extraIdx})" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-mystic-800 hover:bg-mystic-700 border border-mystic-gold/40 text-xs font-medium text-mystic-goldLight transition">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3 h-3 text-mystic-gold"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>
                        <span>${exCard ? escapeHtml(t('btn_redraw_card')) : escapeHtml(t('btn_draw_random'))}</span>
                    </button>
                </div>
            ` : `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input type="text" value="${escapeHtml(extra.search)}" placeholder="${escapeHtml(t('search_card_ph'))}" oninput="filterExtraCard(${idx}, ${extraIdx}, this.value)" class="w-full bg-mystic-950 border border-mystic-700 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-mystic-gold">
                    <select id="extra-select-${idx}-${extraIdx}" onchange="selectExtraCard(${idx}, ${extraIdx}, this.value)" class="w-full bg-mystic-950 border border-mystic-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-mystic-gold">
                        ${exOptions}
                    </select>
                </div>
            `;

            const exBanner = exCard ? `
                <div class="mt-2.5 p-3 rounded-xl bg-gradient-to-r from-mystic-800/80 to-mystic-950 border border-mystic-gold/30 flex flex-col sm:flex-row items-center justify-between gap-2.5">
                    <div class="flex items-center gap-3">
                        <div id="extra-card-icon-${idx}-${extraIdx}" class="w-9 h-12 rounded-lg bg-mystic-950 border border-mystic-gold/70 flex items-center justify-center text-mystic-gold shrink-0 transition-transform duration-500 ease-out" style="transform: ${extra.isReversed ? 'rotate(180deg)' : 'rotate(0deg)'};">
                            ${getCardSvg(exCard.id, "w-6 h-6")}
                        </div>
                        <div>
                            <span class="text-[10px] uppercase tracking-widest text-mystic-gold">${escapeHtml(exCard.displayArcana)}</span>
                            <h5 class="font-serif text-sm font-bold text-white">${escapeHtml(exCard.displayName)}</h5>
                        </div>
                    </div>
                    <div class="flex items-center gap-1.5 bg-mystic-950 p-1 rounded-xl border border-mystic-700">
                        <button type="button" id="extra-btn-up-${idx}-${extraIdx}" onclick="setExtraCardOrientation(${idx}, ${extraIdx}, false)" class="px-2 py-0.5 rounded-lg text-[11px] font-medium transition ${!extra.isReversed ? 'bg-mystic-700 text-mystic-goldLight' : 'text-slate-400 hover:text-slate-200'}">
                            ${escapeHtml(t('upright_label'))}
                        </button>
                        <button type="button" id="extra-btn-rev-${idx}-${extraIdx}" onclick="setExtraCardOrientation(${idx}, ${extraIdx}, true)" class="px-2 py-0.5 rounded-lg text-[11px] font-medium transition ${extra.isReversed ? 'bg-mystic-700 text-mystic-goldLight' : 'text-slate-400 hover:text-slate-200'}">
                            ${escapeHtml(t('reversed_label'))}
                        </button>
                    </div>
                </div>
            ` : '';

            return `
                <div class="ml-3 pl-3 border-l-2 border-mystic-gold/40 pt-2 space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold">${escapeHtml(t('clarifier_word'))} ${extraIdx + 1} (${escapeHtml(slotCfg.label)})</span>
                        <button type="button" onclick="removeExtraCard(${idx}, ${extraIdx})" class="text-[11px] text-slate-400 hover:text-rose-400 flex items-center gap-1 transition">
                            <span>${escapeHtml(t('remove_word'))}</span>
                        </button>
                    </div>
                    ${exControlsHtml}
                    ${exBanner}
                </div>
            `;
        }).join('') : '';

        const addExtraBtnHtml = isThreeCardSpread ? `
            <div class="pt-1 flex justify-start">
                <button type="button" onclick="addExtraCard(${idx})" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-mystic-900 hover:bg-mystic-800 border border-dashed border-mystic-600 hover:border-mystic-gold/60 text-xs font-medium text-mystic-goldLight transition">
                    <span>+ ${escapeHtml(t('add_clarifier'))}</span>
                </button>
            </div>
        ` : '';

        return `
            <div class="p-4 rounded-xl bg-mystic-950/70 border border-mystic-800 space-y-3">
                <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <span class="font-serif text-sm font-semibold text-mystic-goldLight">${escapeHtml(slotCfg.label)}</span>
                    <span class="text-[11px] text-slate-400">${escapeHtml(slotCfg.subtitle)}</span>
                </div>
                ${selectorControlsHtml}
                ${bannerHtml}
                ${extrasHtml}
                ${addExtraBtnHtml}
            </div>
        `;
    }).join('');
}

function filterSlotCards(slotIdx, searchText) {
    currentState.slots[slotIdx].search = searchText;
    const filtered = filterDeckByQuery(searchText);
    const select = document.getElementById(`slot-select-${slotIdx}`);
    if (!select) return;
    const prev = currentState.slots[slotIdx].cardId;
    select.innerHTML = `<option value="">-- ${escapeHtml(t('select_card_opt'))} (${filtered.length}) --</option>` +
        filtered.map(c => `<option value="${c.id}">${escapeHtml(getLocalizedCard(c).displayName)}</option>`).join('');
    if (filtered.some(c => c.id === prev)) select.value = prev;
    else if (filtered.length === 1) { select.selectedIndex = 1; selectSlotCard(slotIdx, filtered[0].id); }
}

function selectSlotCard(slotIdx, cardId) {
    currentState.slots[slotIdx].cardId = cardId;
    currentState.isUnlocked = false;
    renderSpreadSlots();
    evaluateSpreadCompletion();
}

function setSlotOrientation(slotIdx, reversed) {
    currentState.slots[slotIdx].isReversed = reversed;
    const iconBox = document.getElementById(`slot-card-icon-${slotIdx}`);
    const btnUp = document.getElementById(`slot-btn-up-${slotIdx}`);
    const btnRev = document.getElementById(`slot-btn-rev-${slotIdx}`);
    if (iconBox) iconBox.style.transform = reversed ? 'rotate(180deg)' : 'rotate(0deg)';
    if (btnUp && btnRev) {
        btnUp.className = `px-2.5 py-1 rounded-lg text-xs font-medium transition ${!reversed ? 'bg-mystic-700 text-mystic-goldLight' : 'text-slate-400 hover:text-slate-200'}`;
        btnRev.className = `px-2.5 py-1 rounded-lg text-xs font-medium transition ${reversed ? 'bg-mystic-700 text-mystic-goldLight' : 'text-slate-400 hover:text-slate-200'}`;
    }
    if (currentState.isUnlocked) renderUnlockedMeanings();
}

function addExtraCard(slotIdx) {
    if (!Array.isArray(currentState.slots[slotIdx].extraCards)) currentState.slots[slotIdx].extraCards = [];
    if (currentState.drawMode === 'auto') {
        const drawn = pickRandomCardFromDeck(getUsedCardIds(-1, -1));
        currentState.slots[slotIdx].extraCards.push({ cardId: drawn.cardId, isReversed: drawn.isReversed, search: "" });
    } else {
        currentState.slots[slotIdx].extraCards.push({ cardId: "", isReversed: false, search: "" });
    }
    currentState.isUnlocked = false;
    renderSpreadSlots();
    evaluateSpreadCompletion();
}

function removeExtraCard(slotIdx, extraIdx) {
    currentState.slots[slotIdx].extraCards.splice(extraIdx, 1);
    currentState.isUnlocked = false;
    renderSpreadSlots();
    evaluateSpreadCompletion();
}

function filterExtraCard(slotIdx, extraIdx, searchText) {
    const extra = currentState.slots[slotIdx].extraCards[extraIdx];
    extra.search = searchText;
    const filtered = filterDeckByQuery(searchText);
    const select = document.getElementById(`extra-select-${slotIdx}-${extraIdx}`);
    if (!select) return;
    const prev = extra.cardId;
    select.innerHTML = `<option value="">-- ${escapeHtml(t('select_card_opt'))} (${filtered.length}) --</option>` +
        filtered.map(c => `<option value="${c.id}">${escapeHtml(getLocalizedCard(c).displayName)}</option>`).join('');
    if (filtered.some(c => c.id === prev)) select.value = prev;
    else if (filtered.length === 1) { select.selectedIndex = 1; selectExtraCard(slotIdx, extraIdx, filtered[0].id); }
}

function selectExtraCard(slotIdx, extraIdx, cardId) {
    currentState.slots[slotIdx].extraCards[extraIdx].cardId = cardId;
    currentState.isUnlocked = false;
    renderSpreadSlots();
    evaluateSpreadCompletion();
}

function setExtraCardOrientation(slotIdx, extraIdx, reversed) {
    currentState.slots[slotIdx].extraCards[extraIdx].isReversed = reversed;
    const iconBox = document.getElementById(`extra-card-icon-${slotIdx}-${extraIdx}`);
    const btnUp = document.getElementById(`extra-btn-up-${slotIdx}-${extraIdx}`);
    const btnRev = document.getElementById(`extra-btn-rev-${slotIdx}-${extraIdx}`);
    if (iconBox) iconBox.style.transform = reversed ? 'rotate(180deg)' : 'rotate(0deg)';
    if (btnUp && btnRev) {
        btnUp.className = `px-2 py-0.5 rounded-lg text-[11px] font-medium transition ${!reversed ? 'bg-mystic-700 text-mystic-goldLight' : 'text-slate-400 hover:text-slate-200'}`;
        btnRev.className = `px-2 py-0.5 rounded-lg text-[11px] font-medium transition ${reversed ? 'bg-mystic-700 text-mystic-goldLight' : 'text-slate-400 hover:text-slate-200'}`;
    }
    if (currentState.isUnlocked) renderUnlockedMeanings();
}

function evaluateSpreadCompletion() {
    const cfg = getLocalizedSpreadConfig(currentState.spreadType);
    const activeSlots = currentState.slots.slice(0, cfg.slots.length);
    const allSelected = activeSlots.every(s => {
        const mainOk = Boolean(s.cardId);
        const extras = (cfg.slots.length > 1 && Array.isArray(s.extraCards)) ? s.extraCards : [];
        return mainOk && extras.every(ex => Boolean(ex.cardId));
    });

    const step2 = document.getElementById('step-2-container');
    const step3 = document.getElementById('step-3-container');
    document.getElementById('meaning-locked').classList.remove('hidden');
    document.getElementById('meaning-unlocked').classList.add('hidden');
    document.getElementById('btn-save').disabled = true;

    if (!allSelected) {
        step2.classList.add('opacity-50', 'pointer-events-none');
        step3.classList.add('opacity-50', 'pointer-events-none');
    } else {
        step2.classList.remove('opacity-50', 'pointer-events-none');
        step3.classList.remove('opacity-50', 'pointer-events-none');
        checkUnlockButton();
    }
}

function checkUnlockButton() {
    const notes = document.getElementById('user-notes').value.trim();
    document.getElementById('btn-reveal').disabled = notes.length === 0;
}

function renderUnlockedMeanings() {
    const cfg = getLocalizedSpreadConfig(currentState.spreadType);
    const container = document.getElementById('unlocked-cards-meanings');
    if (!container) return;

    const cardsToRender = [];
    cfg.slots.forEach((slotCfg, idx) => {
        const slot = currentState.slots[idx];
        const card = getLocalizedCard(TAROT_DECK.find(c => c.id === slot.cardId));
        if (card) cardsToRender.push({ label: cfg.slots.length > 1 ? slotCfg.label : "", card, isReversed: slot.isReversed, isExtra: false });
        if (cfg.slots.length > 1 && Array.isArray(slot.extraCards)) {
            slot.extraCards.forEach((ex, exIdx) => {
                const exCard = getLocalizedCard(TAROT_DECK.find(c => c.id === ex.cardId));
                if (exCard) cardsToRender.push({ label: `${slotCfg.label} • ${t('clarifier_word')} ${exIdx + 1}`, card: exCard, isReversed: ex.isReversed, isExtra: true });
            });
        }
    });

    container.innerHTML = cardsToRender.map(item => {
        const posHeader = item.label ? `<span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block mb-1">${escapeHtml(item.label)}</span>` : '';
        return `
            <div class="p-4 sm:p-5 rounded-xl bg-mystic-950 border ${item.isExtra ? 'border-mystic-gold/30 ml-3' : 'border-mystic-gold/50'} space-y-3">
                ${posHeader}
                <div class="flex items-center justify-between gap-2">
                    <h4 class="font-serif text-base font-bold text-white">${escapeHtml(item.card.displayName)}</h4>
                    <span class="text-xs px-2 py-0.5 rounded-full ${item.isReversed ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'}">
                        ${item.isReversed ? escapeHtml(t('reversed_label')) : escapeHtml(t('upright_label'))}
                    </span>
                </div>
                <div>
                    <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold">${escapeHtml(t('keywords_label'))}</span>
                    <p class="text-xs sm:text-sm font-medium text-mystic-goldLight mt-0.5">${escapeHtml(item.card.displayKeywords)}</p>
                </div>
                <div class="border-t border-mystic-800 pt-2.5">
                    <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold">${escapeHtml(t('upright_label'))}</span>
                    <p class="text-xs sm:text-sm text-slate-300 mt-0.5 leading-relaxed">${escapeHtml(item.card.displayUpright)}</p>
                </div>
                <div class="border-t border-mystic-800 pt-2.5">
                    <span class="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">${escapeHtml(t('reversed_label'))}</span>
                    <p class="text-xs sm:text-sm text-slate-400 mt-0.5 leading-relaxed">${escapeHtml(item.card.displayReversed)}</p>
                </div>
            </div>
        `;
    }).join('');
}

function revealMeaning() {
    currentState.isUnlocked = true;
    renderUnlockedMeanings();
    document.getElementById('meaning-locked').classList.add('hidden');
    document.getElementById('meaning-unlocked').classList.remove('hidden');
    document.getElementById('btn-save').disabled = false;
}

async function saveEntry() {
    const cfg = getLocalizedSpreadConfig(currentState.spreadType);
    const activeSlots = currentState.slots.slice(0, cfg.slots.length);
    const firstCard = getLocalizedCard(TAROT_DECK.find(c => c.id === activeSlots[0].cardId));
    if (!firstCard) return;

    const dateVal = document.getElementById('entry-date').value || getLocalTodayString();
    const userNotes = document.getElementById('user-notes').value.trim();
    const afterNotes = document.getElementById('after-notes').value.trim();

    const cardsDetail = [];
    cfg.slots.forEach((slotCfg, idx) => {
        const slot = activeSlots[idx];
        const c = getLocalizedCard(TAROT_DECK.find(item => item.id === slot.cardId));
        cardsDetail.push({
            position: slotCfg.label,
            cardId: c.id,
            cardName: c.displayName,
            cardArcana: c.displayArcana,
            isReversed: slot.isReversed,
            keywords: c.displayKeywords,
            meaningText: slot.isReversed ? c.displayReversed : c.displayUpright
        });
        if (cfg.slots.length > 1 && Array.isArray(slot.extraCards)) {
            slot.extraCards.forEach((ex, exIdx) => {
                const exCard = getLocalizedCard(TAROT_DECK.find(item => item.id === ex.cardId));
                if (exCard) {
                    cardsDetail.push({
                        position: `${slotCfg.label} • ${t('clarifier_word')} ${exIdx + 1}`,
                        cardId: exCard.id,
                        cardName: exCard.displayName,
                        cardArcana: exCard.displayArcana,
                        isReversed: ex.isReversed,
                        keywords: exCard.displayKeywords,
                        meaningText: ex.isReversed ? exCard.displayReversed : exCard.displayUpright,
                        isExtra: true
                    });
                }
            });
        }
    });

    const newEntry = {
        id: Date.now().toString(),
        date: dateVal,
        spreadType: cfg.id,
        spreadTitle: cfg.title,
        cards: cardsDetail,
        cardId: firstCard.id,
        cardName: cfg.id === 'single' ? firstCard.displayName : `${cfg.title}: ${cardsDetail.map(cd => cd.cardName).join(' • ')}`,
        cardArcana: cfg.id === 'single' ? firstCard.displayArcana : `${cfg.title} (${cardsDetail.length})`,
        cardSymbol: firstCard.symbol,
        isReversed: activeSlots[0].isReversed,
        userNotes: userNotes,
        afterNotes: afterNotes,
        keywords: cardsDetail.map(cd => cd.keywords).join(' | '),
        meaningText: cfg.id === 'single'
            ? cardsDetail[0].meaningText
            : cardsDetail.map(cd => `${cd.position} (${cd.cardName}): ${cd.meaningText}`).join('\n\n')
    };

    journalEntries.unshift(newEntry);
    journalEntries.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    persistEntriesToStorage();
    renderHistory();

    currentState.slots = [
        { cardId: "", isReversed: false, search: "", extraCards: [] },
        { cardId: "", isReversed: false, search: "", extraCards: [] },
        { cardId: "", isReversed: false, search: "", extraCards: [] }
    ];
    currentState.isUnlocked = false;
    document.getElementById('user-notes').value = "";
    document.getElementById('after-notes').value = "";
    setTodayDate();
    renderSpreadSlots();
    evaluateSpreadCompletion();

    showToast(t('toast_saved'));
}

// ==========================================
// JOURNAL HISTORY
// ==========================================

function setHistoryFilter(filterType) {
    activeHistoryFilter = filterType;
    document.querySelectorAll('.history-filter-btn').forEach(btn => {
        btn.className = btn.getAttribute('data-filter') === filterType
            ? "history-filter-btn px-3 py-1 rounded-full text-xs font-medium bg-mystic-700 text-mystic-goldLight border border-mystic-gold/40"
            : "history-filter-btn px-3 py-1 rounded-full text-xs font-medium bg-mystic-950 text-slate-400 border border-mystic-700 hover:text-slate-200";
    });
    renderHistory();
}

function renderHistory() {
    const countBadge = document.getElementById('entry-count');
    if (countBadge) countBadge.textContent = journalEntries.length;
    const listEl = document.getElementById('entries-list');
    if (!listEl) return;

    if (journalEntries.length === 0) {
        listEl.innerHTML = `
            <div class="bg-mystic-900/60 border border-dashed border-mystic-700 rounded-2xl p-10 text-center space-y-3">
                <h3 class="font-serif text-lg font-semibold text-mystic-goldLight">${escapeHtml(t('empty_journal_title'))}</h3>
                <p class="text-sm text-slate-400 max-w-md mx-auto">${escapeHtml(t('empty_journal_desc'))}</p>
            </div>
        `;
        return;
    }

    const entries = journalEntries.filter(entry => {
        if (activeHistoryFilter === "all") return true;
        let type = entry.spreadType || "single";
        return type === activeHistoryFilter;
    });

    if (entries.length === 0) {
        listEl.innerHTML = `
            <div class="bg-mystic-900/60 border border-dashed border-mystic-700 rounded-2xl p-8 text-center space-y-2">
                <h3 class="font-serif text-base font-semibold text-mystic-goldLight">${escapeHtml(t('empty_filter_title'))}</h3>
                <p class="text-xs text-slate-400">${escapeHtml(t('empty_filter_desc'))}</p>
            </div>
        `;
        return;
    }

    listEl.innerHTML = entries.map(entry => {
        const entryCards = Array.isArray(entry.cards) ? entry.cards : [];
        const isMulti = entryCards.length > 1;
        const afterNotesHtml = entry.afterNotes ? `
            <div class="mt-3 pt-3 border-t border-mystic-800/80">
                <span class="text-xs uppercase tracking-wider text-mystic-gold font-semibold">${escapeHtml(t('reflection_label'))}</span>
                <p class="text-sm text-slate-300 mt-1 whitespace-pre-line leading-relaxed">${escapeHtml(entry.afterNotes)}</p>
            </div>
        ` : '';

        if (isMulti) {
            const cardsGridHtml = entryCards.map(cd => `
                <div class="p-3 rounded-xl bg-mystic-950 border border-mystic-800 flex items-center gap-3">
                    <div class="w-10 h-13 rounded-lg bg-mystic-900 border border-mystic-gold/40 flex items-center justify-center shrink-0" ${cd.isReversed ? 'style="transform: rotate(180deg);"' : ''}>
                        ${getCardSvg(cd.cardId, "w-6 h-6")}
                    </div>
                    <div class="min-w-0">
                        <span class="text-[10px] uppercase tracking-wider text-mystic-gold font-semibold block truncate">${escapeHtml(cd.position)}</span>
                        <h4 class="font-serif text-sm font-bold text-white truncate">${escapeHtml(cd.cardName)}</h4>
                        <span class="text-[11px] ${cd.isReversed ? 'text-amber-300' : 'text-emerald-300'}">${cd.isReversed ? escapeHtml(t('reversed_label')) : escapeHtml(t('upright_label'))}</span>
                    </div>
                </div>
            `).join('');

            return `
                <article class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 sm:p-6 shadow-lg space-y-4">
                    <div class="flex items-start justify-between gap-4 border-b border-mystic-800 pb-3">
                        <div>
                            <span class="text-xs font-medium text-slate-400">${escapeHtml(entry.date)}</span>
                            <h3 class="font-serif text-lg font-bold text-white mt-0.5">${escapeHtml(entry.spreadTitle || '')}</h3>
                        </div>
                        <button onclick="openDeleteModal('${escapeHtml(entry.id)}')" class="text-slate-500 hover:text-rose-400 p-2 rounded-lg hover:bg-mystic-800 transition">✕</button>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">${cardsGridHtml}</div>
                    <div>
                        <span class="text-xs uppercase tracking-wider text-slate-400 font-semibold">${escapeHtml(t('step2_title'))}</span>
                        <p class="text-sm text-slate-200 mt-1 whitespace-pre-line leading-relaxed">${escapeHtml(entry.userNotes)}</p>
                    </div>
                    <div class="p-4 rounded-xl bg-mystic-950/80 border border-mystic-800 space-y-2.5">
                        <span class="text-xs uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('step3_title'))}</span>
                        ${entryCards.map(cd => `<div class="text-xs text-slate-400 leading-relaxed"><strong class="text-slate-200">${escapeHtml(cd.position)} (${escapeHtml(cd.cardName)}):</strong> ${escapeHtml(cd.meaningText)}</div>`).join('')}
                        ${afterNotesHtml}
                    </div>
                </article>
            `;
        }

        return `
            <article class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 sm:p-6 shadow-lg space-y-4">
                <div class="flex items-start justify-between gap-4 border-b border-mystic-800 pb-4">
                    <div class="flex items-center gap-3.5">
                        <div class="w-11 h-14 rounded-lg bg-mystic-950 border border-mystic-gold/50 flex items-center justify-center text-mystic-gold shrink-0" ${entry.isReversed ? 'style="transform: rotate(180deg);"' : ''}>
                            ${getCardSvg(entry.cardId)}
                        </div>
                        <div>
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="text-xs font-medium text-slate-400">${escapeHtml(entry.date)}</span>
                                <span class="text-xs px-2.5 py-0.5 rounded-full ${entry.isReversed ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'}">${entry.isReversed ? escapeHtml(t('reversed_label')) : escapeHtml(t('upright_label'))}</span>
                            </div>
                            <h3 class="font-serif text-lg font-bold text-white mt-0.5">${escapeHtml(entry.cardName)}</h3>
                            <p class="text-xs text-mystic-gold">${escapeHtml(entry.cardArcana)}</p>
                        </div>
                    </div>
                    <button onclick="openDeleteModal('${escapeHtml(entry.id)}')" class="text-slate-500 hover:text-rose-400 p-2 rounded-lg hover:bg-mystic-800 transition">✕</button>
                </div>
                <div>
                    <span class="text-xs uppercase tracking-wider text-slate-400 font-semibold">${escapeHtml(t('step2_title'))}</span>
                    <p class="text-sm text-slate-200 mt-1 whitespace-pre-line leading-relaxed">${escapeHtml(entry.userNotes)}</p>
                </div>
                <div class="p-4 rounded-xl bg-mystic-950/80 border border-mystic-800">
                    <span class="text-xs uppercase tracking-wider text-mystic-gold font-semibold">${escapeHtml(t('step3_title'))}</span>
                    <p class="text-xs text-mystic-goldLight mt-1 mb-1.5 font-medium">${escapeHtml(entry.keywords)}</p>
                    <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">${escapeHtml(entry.meaningText)}</p>
                    ${afterNotesHtml}
                </div>
            </article>
        `;
    }).join('');
}

// ==========================================
// SETTINGS & LOCAL BACKUP
// ==========================================

function renderSettingsSection() {
    const container = document.getElementById('settings-content');
    if (!container) return;
    const isSv = currentLang === "sv";

    container.innerHTML = `
        <div class="px-1">
            <h2 class="font-serif text-xl font-semibold text-mystic-goldLight">${isSv ? 'Säkerhetskopia & Återställning' : 'Journal Backup & Restore'}</h2>
            <p class="text-xs text-slate-400 mt-0.5">${isSv ? 'All din data sparas privat och lokalt på din egen enhet. Ladda ner en JSON-kopia när du vill.' : 'All your readings are stored privately on your own device. Download a JSON backup file anytime.'}</p>
        </div>

        <div class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
            <div>
                <h3 class="font-serif text-base font-semibold text-mystic-goldLight">${isSv ? 'Lokal säkerhetskopia' : 'Local Backup File'}</h3>
                <p class="text-xs text-slate-400 mt-0.5">${isSv ? 'Exportera alla dina sparade läggningar som en fil eller återställ från en tidigare kopia.' : 'Export all your saved tarot readings as a backup file or restore from a previous copy.'}</p>
            </div>
            <div class="flex gap-2 w-full sm:w-auto">
                <button onclick="exportJournal()" class="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-mystic-800 hover:bg-mystic-700 border border-mystic-600 text-xs font-medium text-slate-200 transition">
                    <span>${isSv ? 'Ladda ner backup' : 'Download Backup'}</span>
                </button>
                <label class="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-mystic-800 hover:bg-mystic-700 border border-mystic-600 text-xs font-medium text-slate-200 transition text-center cursor-pointer">
                    <span>${isSv ? 'Återställ backup' : 'Restore Backup'}</span>
                    <input type="file" accept=".json" onchange="importJournal(event)" class="hidden">
                </label>
            </div>
        </div>
    `;
}

let entryToDelete = null;
function openDeleteModal(id) {
    entryToDelete = id;
    const modal = document.getElementById('delete-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.getElementById('confirm-delete-btn').onclick = () => { deleteEntry(entryToDelete); closeDeleteModal(); };
}
function closeDeleteModal() {
    entryToDelete = null;
    const modal = document.getElementById('delete-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}
function deleteEntry(id) {
    journalEntries = journalEntries.filter(e => e.id !== id);
    persistEntriesToStorage();
    renderHistory();
    showToast(t('toast_deleted'));
}

function exportJournal() {
    if (journalEntries.length === 0) { showToast(t('toast_no_backup')); return; }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(journalEntries, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `witchtok-grimoire-backup-${getLocalTodayString()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast(t('toast_backup_dl'));
}

function importJournal(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const imported = JSON.parse(e.target.result);
            let count = 0;
            const list = Array.isArray(imported) ? imported : [];
            for (const item of list) {
                const itemId = item.id || Date.now().toString() + Math.random().toString(36).substring(2, 6);
                if (!journalEntries.some(ex => ex.id === itemId)) {
                    journalEntries.push({ ...item, id: itemId });
                    count++;
                }
            }
            journalEntries.sort((a, b) => String(b.date).localeCompare(String(a.date)));
            persistEntriesToStorage();
            renderHistory();
            showToast(`+${count}`);
        } catch (err) {
            showToast(t('toast_backup_err'));
        }
    };
    reader.readAsText(file);
    event.target.value = "";
}

function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = message;
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => { toast.classList.add('translate-y-20', 'opacity-0'); }, 3000);
}

function escapeHtml(unsafe) {
    if (!unsafe) return "";
    return String(unsafe)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// ==========================================
// MOON VIEW, RITUALS, COSMIC, CRYSTALS, SPELLS & DEITIES RENDERERS
// ==========================================

function getLocalizedField(field) {
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[currentLang] || field.en || field.sv || "";
}

function getMoonPhaseInfo(dateObj) {
    const synodicMonth = 29.53058867;
    const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
    const currentUtc = Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), 12, 0, 0);
    const daysSinceNew = (currentUtc - knownNewMoon) / 86400000;
    const age = ((daysSinceNew % synodicMonth) + synodicMonth) % synodicMonth;
    const fraction = age / synodicMonth;
    const illumination = Math.round(((1 - Math.cos(2 * Math.PI * fraction)) / 2) * 100);
    const isSv = currentLang === "sv";

    let phaseName = "";
    let energy = "";
    let advice = "";

    if (age >= 28.0 || age < 1.2) {
        phaseName = age >= 28.0 ? t('phase_dark') : t('phase_new');
        energy = age >= 28.0
            ? (isSv ? "Stillhet, djup rening & vila" : "Stillness, deep cleansing & rest")
            : (isSv ? "Nystart, så frön & sätta intentioner" : "New beginnings, seed planting & intention setting");
        advice = age >= 28.0
            ? (isSv ? "Ett kraftfullt fönster för rökelse-rening, skuggarbete och stilla vila innan en ny måncykel börjar." : "A potent window for smoke cleansing, shadow release, and quiet rest before the new lunar cycle begins.")
            : (isSv ? "Skriv ner dina intentioner och önskningar för den kommande månaden och så frön till nya projekt." : "Write down your intentions and wishes for the coming month and plant seeds for fresh projects.");
    } else if (age < 6.4) {
        phaseName = t('phase_wax_cres');
        energy = isSv ? "Nyfikenhet, hopp & första steg" : "Curiosity, hope & first steps";
        advice = isSv ? "Ta de första små, inspirerade stegen mot dina nymåneintentioner och bygg fart." : "Take the first small, inspired steps toward your New Moon intentions and gather momentum.";
    } else if (age < 8.4) {
        phaseName = t('phase_first_q');
        energy = isSv ? "Beslutsamhet, mod & fokus" : "Decisive action, courage & focus";
        advice = isSv ? "Dags att fatta tydliga beslut, möta motstånd med mod och omsätta intention till handling." : "Time to make bold decisions, overcome resistance, and turn intentions into tangible action.";
    } else if (age < 13.8) {
        phaseName = t('phase_wax_gib');
        energy = isSv ? "Tillväxt, förfining & tålamod" : "Growth, refinement & patience";
        advice = isSv ? "Finjustera dina planer, ladda din energi och lita på att det du sått mognar." : "Fine-tune your plans, recharge your energy, and trust that your efforts are ripening.";
    } else if (age < 15.8) {
        phaseName = t('phase_full');
        energy = isSv ? "Kulmen, intuition & släppa taget" : "Peak illumination, intuition & release";
        advice = isSv ? "Fullmånen lyser upp dolda sanningar. Ladda dina kristaller, gör månvatten och släpp det som inte längre tjänar dig." : "The Full Moon illuminates hidden truths. Charge your crystals, make Moon Water, and release what no longer serves you.";
    } else if (age < 21.1) {
        phaseName = t('phase_wan_gib');
        energy = isSv ? "Tacksamhet, reflektion & insikter" : "Gratitude, reflection & sharing wisdom";
        advice = isSv ? "Stanna upp och känn tacksamhet över det du skördat och ta med dig lärdomarna från cykeln." : "Pause to give thanks for what you have harvested and share insights from this cycle.";
    } else if (age < 23.1) {
        phaseName = t('phase_last_q');
        energy = isSv ? "Släppa taget, förlåtelse & rensa" : "Letting go, forgiveness & clearing clutter";
        advice = isSv ? "Släpp gamla vanor, rensa ut stillastående energi i hemmet och gör plats för vila." : "Release old habits, clear stagnant energy in your space, and make room for rest.";
    } else {
        phaseName = t('phase_wan_cres');
        energy = isSv ? "Djup vila, stillhet & förberedelse" : "Deep rest, surrender & preparation";
        advice = isSv ? "Sänk tempot, lyssna till dina drömmar och låt energin återhämta sig inför mörkermånen." : "Slow down, honor your dreams, and let your energy restore before the Dark Moon.";
    }

    const daysToNewMoon = Math.round((synodicMonth - age) % synodicMonth);
    const daysToDarkMoon = age >= 28.0 ? 0 : Math.max(0, Math.round(28.2 - age));
    let daysToFullMoon = Math.round(14.765 - age);
    if (daysToFullMoon < 0) daysToFullMoon += Math.round(synodicMonth);

    return { age, fraction, illumination, phaseName, energy, advice, daysToNewMoon, daysToDarkMoon, daysToFullMoon };
}

function renderMoonSvg(fraction, size = 84, hemisphere = currentHemisphere) {
    const r = 36;
    const cx = 44;
    const cy = 44;
    const waxing = fraction <= 0.5;
    const k = Math.cos(2 * Math.PI * fraction);
    const rx = Math.abs(k) * r;
    const isSouth = hemisphere === "south";

    let litPath = "";
    if (fraction > 0.48 && fraction < 0.52) {
        litPath = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e2b963"/>`;
    } else if (fraction <= 0.02 || fraction >= 0.98) {
        litPath = "";
    } else if ((waxing && !isSouth) || (!waxing && isSouth)) {
        const sweepTerminator = k > 0 ? 0 : 1;
        litPath = `<path d="M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx} ${r} 0 0 ${sweepTerminator} ${cx} ${cy - r} Z" fill="#e2b963"/>`;
    } else {
        const sweepTerminator = k < 0 ? 0 : 1;
        litPath = `<path d="M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${rx} ${r} 0 0 ${sweepTerminator} ${cx} ${cy - r} Z" fill="#e2b963"/>`;
    }

    return `
        <svg width="${size}" height="${size}" viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg" class="shrink-0 drop-shadow-[0_0_12px_rgba(226,185,99,0.28)]">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#1c1638" stroke="#e2b963" stroke-width="1.5" stroke-opacity="0.6"/>
            ${litPath}
        </svg>
    `;
}

function setHemisphere(hemi) {
    currentHemisphere = hemi === "south" ? "south" : "north";
    try { localStorage.setItem(HEMISPHERE_KEY, currentHemisphere); } catch (e) {}
    updateHeaderLunarSubtitle();
    renderMoonView();
}

function formatFutureDate(daysAhead) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    const localeMap = { en: 'en-US', sv: 'sv-SE', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', pt: 'pt-PT' };
    return d.toLocaleDateString(localeMap[currentLang] || 'en-US', { day: 'numeric', month: 'short' });
}

function renderMoonView() {
    const heroEl = document.getElementById('current-moon-card');
    const upcomingEl = document.getElementById('upcoming-moon-events');
    if (!heroEl || !upcomingEl) return;

    const northBtn = document.getElementById('hemi-btn-north');
    const southBtn = document.getElementById('hemi-btn-south');
    if (northBtn && southBtn) {
        northBtn.className = currentHemisphere === "north"
            ? "px-3 py-1.5 rounded-lg text-xs font-medium transition bg-mystic-700 text-mystic-goldLight shadow"
            : "px-3 py-1.5 rounded-lg text-xs font-medium transition text-slate-400 hover:text-slate-200";
        southBtn.className = currentHemisphere === "south"
            ? "px-3 py-1.5 rounded-lg text-xs font-medium transition bg-mystic-700 text-mystic-goldLight shadow"
            : "px-3 py-1.5 rounded-lg text-xs font-medium transition text-slate-400 hover:text-slate-200";
    }

    const now = new Date();
    const info = getMoonPhaseInfo(now);
    const localeMap = { en: 'en-US', sv: 'sv-SE', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', pt: 'pt-PT' };
    const dateLabel = now.toLocaleDateString(localeMap[currentLang] || 'en-US', { weekday: 'long', day: 'numeric', month: 'long' });
    const hemiBadge = currentHemisphere === "south" ? t('hemi_south') : t('hemi_north');

    heroEl.innerHTML = `
        <div class="flex flex-col sm:flex-row items-center gap-5">
            ${renderMoonSvg(info.fraction, 96, currentHemisphere)}
            <div class="text-center sm:text-left space-y-1.5 flex-1">
                <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <span class="text-xs uppercase tracking-wider text-mystic-gold font-semibold">${escapeHtml(dateLabel)}</span>
                    <span class="text-xs px-2.5 py-0.5 rounded-full bg-mystic-950 text-mystic-goldLight border border-mystic-gold/40">${info.illumination}% ${escapeHtml(t('illuminated_word'))}</span>
                    <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-mystic-950 text-slate-400 border border-mystic-700">${escapeHtml(hemiBadge)}</span>
                </div>
                <h3 class="font-serif text-2xl font-bold text-white">${escapeHtml(info.phaseName)}</h3>
                <p class="text-xs sm:text-sm font-medium text-mystic-goldLight">${escapeHtml(info.energy)}</p>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">${escapeHtml(info.advice)}</p>
            </div>
        </div>
    `;

    const fmtDays = (days) => days === 0
        ? escapeHtml(t('tonight_label'))
        : `${escapeHtml(t('in_days_prefix'))} ${days} ${escapeHtml(t('days_word'))}`;

    upcomingEl.innerHTML = `
        <div class="p-3.5 rounded-xl bg-mystic-950 border border-mystic-800 space-y-1">
            <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('next_full_moon'))}</span>
            <div class="font-serif text-base font-bold text-white">${fmtDays(info.daysToFullMoon)}</div>
            <span class="text-xs text-slate-400">~ ${formatFutureDate(info.daysToFullMoon)}</span>
        </div>
        <div class="p-3.5 rounded-xl bg-mystic-950 border border-mystic-800 space-y-1">
            <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('next_dark_moon'))}</span>
            <div class="font-serif text-base font-bold text-white">${fmtDays(info.daysToDarkMoon)}</div>
            <span class="text-xs text-slate-400">~ ${formatFutureDate(info.daysToDarkMoon)}</span>
        </div>
        <div class="p-3.5 rounded-xl bg-mystic-950 border border-mystic-800 space-y-1">
            <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('next_new_moon'))}</span>
            <div class="font-serif text-base font-bold text-white">${fmtDays(info.daysToNewMoon)}</div>
            <span class="text-xs text-slate-400">~ ${formatFutureDate(info.daysToNewMoon)}</span>
        </div>
    `;
}

function renderMoonRituals() {
    const listEl = document.getElementById('moon-rituals-list');
    if (!listEl || typeof MOON_RITUALS_DATA === "undefined") return;
    listEl.innerHTML = MOON_RITUALS_DATA.map(r => {
        const stepsArr = Array.isArray(r.steps[currentLang]) ? r.steps[currentLang] : (r.steps.en || []);
        return `
            <article class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 shadow-lg space-y-3">
                <div class="flex items-start justify-between gap-3 border-b border-mystic-800 pb-3">
                    <div>
                        <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold">${escapeHtml(getLocalizedField(r.phase))}</span>
                        <h4 class="font-serif text-base sm:text-lg font-bold text-white mt-0.5">${escapeHtml(getLocalizedField(r.title))}</h4>
                    </div>
                    <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-mystic-950 text-slate-300 border border-mystic-700 shrink-0">${escapeHtml(getLocalizedField(r.badge))}</span>
                </div>
                <p class="text-xs text-mystic-goldLight font-medium">${escapeHtml(getLocalizedField(r.need))}</p>
                <ol class="text-xs sm:text-sm text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
                    ${stepsArr.map(st => `<li>${st}</li>`).join('')}
                </ol>
            </article>
        `;
    }).join('');
}

// --- COSMIC (ZODIAC, PLACEMENTS & NUMEROLOGY) ---
function filterBirthCities(searchText) {
    const select = document.getElementById('cosmic-birthcity');
    if (!select || typeof BIRTH_CITIES === "undefined") return;
    const q = (searchText || "").toLowerCase().trim();
    const currentVal = select.value;
    const filtered = BIRTH_CITIES.filter(c => c.id === "custom" || c.name.toLowerCase().includes(q));
    select.innerHTML = filtered.map(c => `<option value="${c.id}" ${c.id === currentVal ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('');
    onBirthCityChange();
}

function onBirthCityChange() {
    const select = document.getElementById('cosmic-birthcity');
    const customBox = document.getElementById('custom-coords-box');
    if (!select || !customBox) return;
    customBox.classList.toggle('hidden', select.value !== "custom");
}

function setCosmicSubTab(sub) {
    activeCosmicSubTab = sub;
    ['chart', 'signs', 'numerology'].forEach(id => {
        const panel = document.getElementById(`cosmic-panel-${id}`);
        const btn = document.getElementById(`cosmic-sub-btn-${id}`);
        if (panel) panel.classList.toggle('hidden', id !== sub);
        if (btn) {
            btn.className = id === sub
                ? "py-2.5 px-2 rounded-xl text-xs sm:text-sm font-medium transition bg-mystic-700 text-mystic-goldLight shadow text-center"
                : "py-2.5 px-2 rounded-xl text-xs sm:text-sm font-medium transition text-slate-400 hover:text-slate-200 text-center";
        }
    });
}

function setZodiacElementFilter(el) {
    activeZodiacElement = el;
    renderZodiacElementFilters();
    renderZodiacSigns();
}

function renderZodiacElementFilters() {
    const box = document.getElementById('zodiac-element-filters');
    if (!box) return;
    const isSv = currentLang === "sv";
    const items = [
        { id: "All", label: isSv ? "Alla element" : "All Elements" },
        { id: "Fire", label: isSv ? "Eld (Väduren, Lejonet, Skytten)" : "Fire (Aries, Leo, Sag)" },
        { id: "Earth", label: isSv ? "Jord (Oxen, Jungfrun, Stenbocken)" : "Earth (Taurus, Virgo, Cap)" },
        { id: "Air", label: isSv ? "Luft (Tvillingarna, Vågen, Vattumannen)" : "Air (Gemini, Libra, Aqua)" },
        { id: "Water", label: isSv ? "Vatten (Kräftan, Skorpionen, Fiskarna)" : "Water (Cancer, Scorpio, Pisces)" }
    ];
    box.innerHTML = items.map(it => `
        <button type="button" onclick="setZodiacElementFilter('${it.id}')" class="px-3 py-1 rounded-full text-xs font-medium ${activeZodiacElement === it.id ? 'bg-mystic-700 text-mystic-goldLight border border-mystic-gold/40' : 'bg-mystic-950 text-slate-400 border border-mystic-700 hover:text-slate-200'}">${escapeHtml(it.label)}</button>
    `).join('');
}

function initCosmicView() {
    if (typeof ZODIAC_SIGNS === "undefined") return;
    const citySelect = document.getElementById('cosmic-birthcity');
    if (citySelect && citySelect.options.length === 0 && typeof BIRTH_CITIES !== "undefined") {
        citySelect.innerHTML = BIRTH_CITIES.map(c => `<option value="${c.id}" ${c.id === 'stockholm' ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('');
    }
    const planetSelect = document.getElementById('combo-planet-select');
    const isSv = currentLang === "sv";
    const planetOptions = [
        { val: "sun", label: isSv ? "Solen (Kärnidentitet & Självbild)" : "Sun (Core Identity & Ego)" },
        { val: "moon", label: isSv ? "Månen (Känslor, Inre Värld & Intuition)" : "Moon (Emotions, Inner World & Intuition)" },
        { val: "rising", label: isSv ? "Ascendent / Rising (Utstrålning & Första Intryck)" : "Rising / Ascendant (Aura & First Impression)" },
        { val: "mercury", label: isSv ? "Merkurius (Tankar, Kommunikation & Humor)" : "Mercury (Mind, Communication & Wit)" },
        { val: "venus", label: isSv ? "Venus (Kärlek, Skönhet, Attraktion & Värden)" : "Venus (Love, Beauty, Attraction & Values)" },
        { val: "mars", label: isSv ? "Mars (Passion, Drivkraft, Vilja & Konflikt)" : "Mars (Passion, Drive, Desire & Conflict)" }
    ];
    if (planetSelect) {
        const prevP = planetSelect.value || 'venus';
        planetSelect.innerHTML = planetOptions.map(po => `<option value="${po.val}" ${po.val === prevP ? 'selected' : ''}>${escapeHtml(po.label)}</option>`).join('');
    }

    const signSelect = document.getElementById('combo-sign-select');
    if (signSelect) {
        const prevS = signSelect.value || 'scorpio';
        signSelect.innerHTML = ZODIAC_SIGNS.map(s => `<option value="${s.id}" ${s.id === prevS ? 'selected' : ''}>${s.symbol} ${escapeHtml(getLocalizedField(s.name))} (${s.element})</option>`).join('');
    }

    renderZodiacElementFilters();
    renderPlanetInSignCombo();
    renderZodiacSigns();
    renderNumerologyGuides();
}

function getSignFromLongitude(deg) {
    const normalized = ((deg % 360) + 360) % 360;
    return ZODIAC_SIGNS[Math.floor(normalized / 30)];
}

function computeAstronomicalPlacements(dateStr, timeStr, coords) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const [hh, mm] = (timeStr || "12:00").split(':').map(Number);
    const tzOffsetHours = Number(coords.tz) || 0;
    const utcMs = Date.UTC(y, m - 1, d, (hh || 12), (mm || 0), 0) - (tzOffsetHours * 3600000);
    const jd = utcMs / 86400000 + 2440587.5;
    const n = jd - 2451545.0;

    const L_sun = (280.460 + 0.9856474 * n) % 360;
    const g_sun = ((357.528 + 0.9856003 * n) % 360) * Math.PI / 180;
    const sunLon = L_sun + 1.915 * Math.sin(g_sun) + 0.020 * Math.sin(2 * g_sun);

    const L_moon = (218.316 + 13.176396 * n) % 360;
    const M_moon = ((134.963 + 13.064993 * n) % 360) * Math.PI / 180;
    const moonLon = L_moon + 6.289 * Math.sin(M_moon) - 1.274 * Math.sin(M_moon - 2 * g_sun) + 0.658 * Math.sin(2 * g_sun);

    const L_merc = ((252.251 + 4.09233445 * n) % 360) * Math.PI / 180;
    const mercLon = Math.atan2(0.3871 * Math.sin(L_merc) - Math.sin(sunLon * Math.PI / 180), 0.3871 * Math.cos(L_merc) - Math.cos(sunLon * Math.PI / 180)) * 180 / Math.PI;

    const L_ven = ((181.979 + 1.60213034 * n) % 360) * Math.PI / 180;
    const venLon = Math.atan2(0.7233 * Math.sin(L_ven) - Math.sin(sunLon * Math.PI / 180), 0.7233 * Math.cos(L_ven) - Math.cos(sunLon * Math.PI / 180)) * 180 / Math.PI;

    const L_mar = ((355.433 + 0.52402068 * n) % 360) * Math.PI / 180;
    const marLon = Math.atan2(1.5237 * Math.sin(L_mar) - Math.sin(sunLon * Math.PI / 180), 1.5237 * Math.cos(L_mar) - Math.cos(sunLon * Math.PI / 180)) * 180 / Math.PI;

    const gmst = (18.697374558 + 24.06570982441908 * n) % 24;
    const lstDeg = ((gmst * 15) + (Number(coords.lon) || 0) + 360) % 360;
    const eps = 23.439 * Math.PI / 180;
    const lat = (Number(coords.lat) || 0) * Math.PI / 180;
    const ramc = lstDeg * Math.PI / 180;
    const risingLon = Math.atan2(Math.cos(ramc), -Math.sin(ramc) * Math.cos(eps) - Math.tan(lat) * Math.sin(eps)) * 180 / Math.PI;

    return {
        sun: getSignFromLongitude(sunLon),
        moon: getSignFromLongitude(moonLon),
        rising: getSignFromLongitude(risingLon),
        mercury: getSignFromLongitude(mercLon),
        venus: getSignFromLongitude(venLon),
        mars: getSignFromLongitude(marLon)
    };
}

function calculateCosmicProfile() {
    const dateVal = document.getElementById('cosmic-birthdate')?.value;
    const timeVal = document.getElementById('cosmic-birthtime')?.value || "12:00";
    const cityId = document.getElementById('cosmic-birthcity')?.value || "stockholm";
    const resultsEl = document.getElementById('cosmic-chart-results');
    if (!dateVal || !resultsEl) { showToast(t('toast_select_birthdate')); return; }

    let coords = BIRTH_CITIES.find(c => c.id === cityId) || BIRTH_CITIES[0];
    let locationLabel = coords.name;
    if (cityId === "custom") {
        const cLat = parseFloat(document.getElementById('custom-lat')?.value) || 0;
        const cLon = parseFloat(document.getElementById('custom-lon')?.value) || 0;
        const cTz = parseFloat(document.getElementById('custom-tz')?.value) || 0;
        coords = { lat: cLat, lon: cLon, tz: cTz };
        locationLabel = `${cLat.toFixed(2)}°, ${cLon.toFixed(2)}° (UTC${cTz >= 0 ? '+' : ''}${cTz})`;
    }

    const p = computeAstronomicalPlacements(dateVal, timeVal, coords);
    const inWord = t('planet_in_label');
    const isSv = currentLang === "sv";
    const items = [
        { role: isSv ? "Solen" : "Sun", subtitle: isSv ? "Kärnidentitet" : "Core Identity", sign: p.sun, text: getLocalizedField(p.sun.planets.sun) },
        { role: isSv ? "Månen" : "Moon", subtitle: isSv ? "Känslor & Inre" : "Emotions & Inner Self", sign: p.moon, text: getLocalizedField(p.moon.planets.moon) },
        { role: isSv ? "Ascendent" : "Rising", subtitle: isSv ? "Utstrålning" : "Aura & First Impression", sign: p.rising, text: getLocalizedField(p.rising.planets.rising) },
        { role: isSv ? "Merkurius" : "Mercury", subtitle: isSv ? "Tankar & Ord" : "Mind & Communication", sign: p.mercury, text: getLocalizedField(p.mercury.planets.mercury) },
        { role: "Venus", subtitle: isSv ? "Kärlek & Värden" : "Love, Beauty & Attraction", sign: p.venus, text: getLocalizedField(p.venus.planets.venus) },
        { role: "Mars", subtitle: isSv ? "Drivkraft & Vilja" : "Passion, Drive & Action", sign: p.mars, text: getLocalizedField(p.mars.planets.mars) }
    ];

    resultsEl.classList.remove('hidden');
    resultsEl.innerHTML = `
        <div class="text-xs text-slate-400 flex flex-wrap items-center justify-between gap-2 pb-1">
            <span>${isSv ? 'Plats' : 'Location'}: <strong class="text-mystic-goldLight">${escapeHtml(locationLabel)}</strong> • ${escapeHtml(timeVal)}</span>
            <span class="text-[11px] text-slate-500">Tropical Zodiac</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${items.map(it => `
                <div class="p-4 rounded-xl bg-mystic-950 border border-mystic-800 space-y-1.5">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold">${escapeHtml(it.role)} • ${escapeHtml(it.subtitle)}</span>
                        <span class="text-xs px-2 py-0.5 rounded-full bg-mystic-900 text-mystic-goldLight border border-mystic-gold/30">${escapeHtml(it.sign.element)}</span>
                    </div>
                    <h4 class="font-serif text-base font-bold text-white">${escapeHtml(it.role)} ${escapeHtml(inWord)} ${escapeHtml(getLocalizedField(it.sign.name))} ${it.sign.symbol}</h4>
                    <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(it.text)}</p>
                </div>
            `).join('')}
        </div>
    `;
}

function renderPlanetInSignCombo() {
    const planetSelect = document.getElementById('combo-planet-select');
    const signSelect = document.getElementById('combo-sign-select');
    const resultBox = document.getElementById('combo-result-box');
    if (!planetSelect || !signSelect || !resultBox || typeof ZODIAC_SIGNS === "undefined") return;

    const planetKey = planetSelect.value || 'venus';
    const sign = ZODIAC_SIGNS.find(s => s.id === (signSelect.value || 'scorpio')) || ZODIAC_SIGNS[7];
    const isSv = currentLang === "sv";
    const planetLabels = {
        sun: isSv ? "Solen" : "Sun",
        moon: isSv ? "Månen" : "Moon",
        rising: isSv ? "Ascendent (Rising)" : "Rising (Ascendant)",
        mercury: isSv ? "Merkurius" : "Mercury",
        venus: "Venus",
        mars: "Mars"
    };

    resultBox.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="font-serif text-lg font-bold text-mystic-goldLight">${escapeHtml(planetLabels[planetKey])} ${escapeHtml(t('planet_in_label'))} ${escapeHtml(getLocalizedField(sign.name))} ${sign.symbol}</h4>
            <span class="text-xs px-2.5 py-0.5 rounded-full bg-mystic-900 text-slate-300 border border-mystic-700">${escapeHtml(sign.element)} • ${escapeHtml(getLocalizedField(sign.modality))} • ${escapeHtml(t('ruler_label'))}: ${escapeHtml(sign.ruler)}</span>
        </div>
        <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">${escapeHtml(getLocalizedField(sign.planets[planetKey]))}</p>
        <p class="text-xs text-slate-400 pt-1"><strong class="text-mystic-gold">${escapeHtml(t('keywords_label'))}:</strong> ${escapeHtml(getLocalizedField(sign.keywords))}</p>
    `;
}

function renderZodiacSigns() {
    const listEl = document.getElementById('zodiac-signs-list');
    if (!listEl || typeof ZODIAC_SIGNS === "undefined") return;
    const filtered = ZODIAC_SIGNS.filter(s => activeZodiacElement === 'All' || s.element === activeZodiacElement);
    listEl.innerHTML = filtered.map(s => `
        <article class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 shadow-lg space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-mystic-800 pb-3">
                <div class="flex items-center gap-3">
                    <span class="w-10 h-10 rounded-xl bg-mystic-950 border border-mystic-gold/40 flex items-center justify-center text-xl text-mystic-gold font-serif">${s.symbol}</span>
                    <div>
                        <h3 class="font-serif text-lg font-bold text-white">${escapeHtml(getLocalizedField(s.name))}</h3>
                        <p class="text-xs text-mystic-gold">${escapeHtml(getLocalizedField(s.dates))} • ${escapeHtml(t('ruler_label'))}: ${escapeHtml(s.ruler)}</p>
                    </div>
                </div>
                <span class="self-start sm:self-center text-xs px-2.5 py-0.5 rounded-full bg-mystic-950 text-mystic-goldLight border border-mystic-700">${escapeHtml(s.element)} • ${escapeHtml(getLocalizedField(s.modality))}</span>
            </div>
            <p class="text-xs font-medium text-mystic-goldLight">${escapeHtml(getLocalizedField(s.keywords))}</p>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${escapeHtml(getLocalizedField(s.overview))}</p>
            <p class="text-xs text-slate-400"><strong class="text-rose-300">${escapeHtml(t('shadow_label'))}:</strong> ${escapeHtml(getLocalizedField(s.shadow))}</p>
        </article>
    `).join('');
}

function reduceNumerologyNumber(num) {
    let n = Math.abs(parseInt(num, 10));
    while (n > 9 && n !== 11 && n !== 22 && n !== 33) {
        n = String(n).split('').reduce((sum, digit) => sum + parseInt(digit, 10), 0);
    }
    return n;
}

function calculateNumerology() {
    const dateVal = document.getElementById('num-birthdate')?.value;
    const resultsEl = document.getElementById('num-results');
    if (!dateVal || !resultsEl) { showToast(t('toast_select_birthdate')); return; }

    const [y, m, d] = dateVal.split('-').map(Number);
    const allDigitsSum = `${y}${String(m).padStart(2, '0')}${String(d).padStart(2, '0')}`.split('').reduce((acc, ch) => acc + parseInt(ch, 10), 0);
    const lifePath = reduceNumerologyNumber(allDigitsSum);
    const birthdayNum = reduceNumerologyNumber(d);
    const currentYear = new Date().getFullYear();
    const yearSum = `${currentYear}${String(m).padStart(2, '0')}${String(d).padStart(2, '0')}`.split('').reduce((acc, ch) => acc + parseInt(ch, 10), 0);
    const personalYear = reduceNumerologyNumber(yearSum);

    const lpInfo = LIFE_PATH_NUMBERS.find(item => Number(item.num) === lifePath) || LIFE_PATH_NUMBERS[0];
    const bdInfo = LIFE_PATH_NUMBERS.find(item => Number(item.num) === birthdayNum) || LIFE_PATH_NUMBERS[0];
    const pyInfo = LIFE_PATH_NUMBERS.find(item => Number(item.num) === personalYear) || LIFE_PATH_NUMBERS[0];

    resultsEl.classList.remove('hidden');
    resultsEl.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="p-4 rounded-xl bg-mystic-950 border border-mystic-gold/50 space-y-1">
                <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('lifepath_label'))}</span>
                <div class="font-serif text-3xl font-bold text-white">${lifePath}</div>
                <p class="text-xs font-semibold text-mystic-goldLight">${escapeHtml(getLocalizedField(lpInfo.title))}</p>
                <p class="text-xs text-slate-300 leading-relaxed pt-1">${escapeHtml(getLocalizedField(lpInfo.desc))}</p>
            </div>
            <div class="p-4 rounded-xl bg-mystic-950 border border-mystic-800 space-y-1">
                <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('birthday_num_label'))}</span>
                <div class="font-serif text-3xl font-bold text-white">${birthdayNum}</div>
                <p class="text-xs font-semibold text-mystic-goldLight">${escapeHtml(getLocalizedField(bdInfo.title))}</p>
                <p class="text-xs text-slate-300 leading-relaxed pt-1">${escapeHtml(t('natural_gift_prefix'))} ${escapeHtml(getLocalizedField(bdInfo.keywords))}.</p>
            </div>
            <div class="p-4 rounded-xl bg-mystic-950 border border-mystic-800 space-y-1">
                <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('personal_year_label'))} (${currentYear})</span>
                <div class="font-serif text-3xl font-bold text-white">${personalYear}</div>
                <p class="text-xs font-semibold text-mystic-goldLight">${escapeHtml(getLocalizedField(pyInfo.title))}</p>
                <p class="text-xs text-slate-300 leading-relaxed pt-1">${escapeHtml(t('yearly_theme_prefix'))} ${escapeHtml(getLocalizedField(pyInfo.keywords))}.</p>
            </div>
        </div>
    `;
}

function renderNumerologyGuides() {
    const lpList = document.getElementById('numerology-numbers-list');
    const angelList = document.getElementById('angel-numbers-list');
    if (lpList && typeof LIFE_PATH_NUMBERS !== "undefined") {
        lpList.innerHTML = LIFE_PATH_NUMBERS.map(item => `
            <div class="p-4 rounded-2xl bg-mystic-900 border border-mystic-700/60 space-y-1.5 shadow">
                <div class="flex items-center gap-2.5">
                    <span class="w-8 h-8 rounded-lg bg-mystic-950 border border-mystic-gold/50 flex items-center justify-center font-serif font-bold text-mystic-gold text-sm shrink-0">${item.num}</span>
                    <h4 class="font-serif text-sm font-bold text-white">${escapeHtml(getLocalizedField(item.title))}</h4>
                </div>
                <p class="text-[11px] text-mystic-goldLight font-medium">${escapeHtml(getLocalizedField(item.keywords))}</p>
                <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(getLocalizedField(item.desc))}</p>
            </div>
        `).join('');
    }
    if (angelList && typeof ANGEL_NUMBERS !== "undefined") {
        angelList.innerHTML = ANGEL_NUMBERS.map(item => `
            <div class="p-4 rounded-2xl bg-mystic-900 border border-mystic-700/60 flex items-start gap-3 shadow">
                <span class="px-2.5 py-1 rounded-lg bg-mystic-950 border border-mystic-gold/50 font-serif font-bold text-mystic-gold text-sm shrink-0">${item.num}</span>
                <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(getLocalizedField(item.meaning))}</p>
            </div>
        `).join('');
    }
}

// --- CRYSTALS ---
function renderCrystalCareAndFilters() {
    const careCards = document.getElementById('crystal-care-cards');
    const catBox = document.getElementById('crystal-filters');
    const colorBox = document.getElementById('crystal-color-filters');
    const isSv = currentLang === "sv";

    if (careCards) {
        careCards.innerHTML = isSv ? `
            <div class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 space-y-2.5 shadow-xl">
                <h3 class="font-serif text-base font-semibold text-mystic-goldLight">Så renar du kristaller</h3>
                <ul class="text-xs text-slate-300 space-y-2 leading-relaxed">
                    <li><strong class="text-mystic-gold">Rökelse (Rosmarin / Ceder / Palo Santo):</strong> För kristallen genom röken i ca 30 sekunder.</li>
                    <li><strong class="text-mystic-gold">Selenit eller Bergkristall:</strong> Lägg stenarna på en seleniteplatta över natten.</li>
                    <li><strong class="text-mystic-gold">Ljud (Klangskål / Klocka):</strong> Skonsamt för känsliga kristaller.</li>
                    <li><strong class="text-rose-300">Vattenvarning:</strong> Många stenar (t.ex. Selenit, Malakit, Pyrit, Lepidolit, Angelit) tål INTE vatten!</li>
                </ul>
            </div>
            <div class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 space-y-2.5 shadow-xl">
                <h3 class="font-serif text-base font-semibold text-mystic-goldLight">Så laddar du kristaller</h3>
                <ul class="text-xs text-slate-300 space-y-2 leading-relaxed">
                    <li><strong class="text-mystic-gold">Månljus (Fullmåne):</strong> Lägg kristallerna i ett fönster över natten. Säkert för alla kristaller.</li>
                    <li><strong class="text-mystic-gold">Solljus:</strong> Ger varm, aktiv energi – var försiktig med lila/rosa stenar som bleks i sol.</li>
                    <li><strong class="text-mystic-gold">Jordkontakt:</strong> Lägg jordande stenar i en krukväxt eller utomhusjord.</li>
                    <li><strong class="text-mystic-gold">Intention:</strong> Håll kristallen i händerna och fokusera på din intention.</li>
                </ul>
            </div>
        ` : `
            <div class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 space-y-2.5 shadow-xl">
                <h3 class="font-serif text-base font-semibold text-mystic-goldLight">How to Cleanse Crystals</h3>
                <ul class="text-xs text-slate-300 space-y-2 leading-relaxed">
                    <li><strong class="text-mystic-gold">Smoke (Rosemary / Palo Santo / Cedar):</strong> Pass your crystal through cleansing smoke for ~30 seconds.</li>
                    <li><strong class="text-mystic-gold">Selenite or Clear Quartz:</strong> Rest stones on a Selenite plate overnight.</li>
                    <li><strong class="text-mystic-gold">Sound (Singing Bowl / Bell):</strong> Gentle on delicate crystals.</li>
                    <li><strong class="text-rose-300">Water Warning:</strong> Many crystals (Selenite, Malachite, Pyrite, Lepidolite, Angelite) dissolve or rust in water!</li>
                </ul>
            </div>
            <div class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 space-y-2.5 shadow-xl">
                <h3 class="font-serif text-base font-semibold text-mystic-goldLight">How to Charge Crystals</h3>
                <ul class="text-xs text-slate-300 space-y-2 leading-relaxed">
                    <li><strong class="text-mystic-gold">Moonlight (Full Moon):</strong> Place crystals on a windowsill overnight. Safe for all crystals.</li>
                    <li><strong class="text-mystic-gold">Sunlight:</strong> Offers active energy—keep brief for purple/pink stones that fade.</li>
                    <li><strong class="text-mystic-gold">Earth Contact:</strong> Rest grounding stones in soil or a potted plant.</li>
                    <li><strong class="text-mystic-gold">Intention:</strong> Hold the crystal and focus on your clear intention.</li>
                </ul>
            </div>
        `;
    }

    if (catBox) {
        const cats = [
            { id: "All", label: isSv ? "Alla" : "All" },
            { id: "Calm & Sleep", label: isSv ? "Lugn & Sömn" : "Calm & Sleep" },
            { id: "Love & Heart", label: isSv ? "Kärlek & Hjärta" : "Love & Heart" },
            { id: "Protection & Grounding", label: isSv ? "Skydd & Jordning" : "Protection & Grounding" },
            { id: "Energy & Courage", label: isSv ? "Energi & Mod" : "Energy & Courage" },
            { id: "Intuition & Clarity", label: isSv ? "Intuition & Klarhet" : "Intuition & Clarity" }
        ];
        catBox.innerHTML = cats.map(c => `<button type="button" onclick="setCrystalFilter('${c.id}')" class="px-3 py-1 rounded-full text-xs font-medium ${activeCrystalCategory === c.id ? 'bg-mystic-700 text-mystic-goldLight border border-mystic-gold/40' : 'bg-mystic-950 text-slate-400 border border-mystic-700 hover:text-slate-200'}">${escapeHtml(c.label)}</button>`).join('');
    }

    if (colorBox) {
        const colors = [
            { id: "All", label: isSv ? "Alla färger" : "All colors", dot: "" },
            { id: "Purple", label: isSv ? "Lila" : "Purple", dot: "bg-purple-500" },
            { id: "Pink", label: isSv ? "Rosa" : "Pink", dot: "bg-pink-400" },
            { id: "Blue", label: isSv ? "Blå" : "Blue", dot: "bg-sky-400" },
            { id: "Green", label: isSv ? "Grön" : "Green", dot: "bg-emerald-400" },
            { id: "Yellow & Orange", label: isSv ? "Gul/Orange" : "Yellow/Orange", dot: "bg-amber-400" },
            { id: "Red & Brown", label: isSv ? "Röd/Brun" : "Red/Brown", dot: "bg-red-600" },
            { id: "Black & Grey", label: isSv ? "Svart/Grå" : "Black/Grey", dot: "bg-slate-500" },
            { id: "White & Clear", label: isSv ? "Vit/Klar" : "White/Clear", dot: "bg-slate-100" }
        ];
        colorBox.innerHTML = `<span class="text-[11px] uppercase tracking-wider text-slate-400 mr-1">${isSv ? 'Färg:' : 'Color:'}</span>` + colors.map(col => `
            <button type="button" onclick="setCrystalColorFilter('${col.id}')" class="px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${activeCrystalColor === col.id ? 'bg-mystic-700 text-mystic-goldLight border border-mystic-gold/40' : 'bg-mystic-950 text-slate-400 border border-mystic-700 hover:text-slate-200'}">
                ${col.dot ? `<span class="w-2.5 h-2.5 rounded-full ${col.dot}"></span>` : ''}<span>${escapeHtml(col.label)}</span>
            </button>
        `).join('');
    }
}

function setCrystalFilter(category) { activeCrystalCategory = category; renderCrystalCareAndFilters(); renderCrystals(); }
function setCrystalColorFilter(color) { activeCrystalColor = color; renderCrystalCareAndFilters(); renderCrystals(); }

function renderCrystals() {
    const listEl = document.getElementById('crystals-list');
    if (!listEl || typeof CRYSTAL_GUIDE === "undefined") return;
    const query = (document.getElementById('crystal-search')?.value || "").toLowerCase().trim();
    const isSv = currentLang === "sv";

    const filtered = CRYSTAL_GUIDE.filter(cr => {
        const matchesCat = activeCrystalCategory === "All" || cr.category === activeCrystalCategory;
        const matchesColor = activeCrystalColor === "All" || (Array.isArray(cr.colors) && cr.colors.includes(activeCrystalColor));
        const matchesQuery = !query || [cr.name, cr.nameSv, cr.category, cr.keywords, cr.keywordsSv, cr.purpose, cr.purposeSv, cr.chakra].filter(Boolean).some(s => s.toLowerCase().includes(query));
        return matchesCat && matchesColor && matchesQuery;
    });

    if (filtered.length === 0) {
        listEl.innerHTML = `<div class="bg-mystic-900/60 border border-dashed border-mystic-700 rounded-2xl p-8 text-center space-y-2"><h3 class="font-serif text-base font-semibold text-mystic-goldLight">${escapeHtml(t('crystal_empty_title'))}</h3><p class="text-xs text-slate-400">${escapeHtml(t('crystal_empty_desc'))}</p></div>`;
        return;
    }

    listEl.innerHTML = filtered.map(cr => {
        const displayName = isSv && cr.nameSv ? cr.nameSv : cr.name;
        const displayKw = isSv && cr.keywordsSv ? cr.keywordsSv : cr.keywords;
        const displayPurpose = isSv && cr.purposeSv ? cr.purposeSv : cr.purpose;
        const displayCleanse = isSv && cr.cleanseSv ? cr.cleanseSv : cr.cleanse;
        const displayCharge = isSv && cr.chargeSv ? cr.chargeSv : cr.charge;
        const waterBadge = cr.waterSafe
            ? `<span class="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/30">${escapeHtml(t('water_safe_yes'))}</span>`
            : `<span class="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/30">${escapeHtml(t('water_safe_no'))}</span>`;

        return `
            <article class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 shadow-lg space-y-3">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-mystic-800 pb-3">
                    <div class="flex items-center gap-3">
                        <span class="w-4 h-4 rounded-full shrink-0 border border-white/20 shadow" style="background-color: ${cr.colorHex};"></span>
                        <div>
                            <h3 class="font-serif text-lg font-bold text-white">${escapeHtml(displayName)}</h3>
                            <p class="text-xs text-mystic-gold">${escapeHtml(cr.category)} • ${escapeHtml(cr.chakra)}</p>
                        </div>
                    </div>
                    <div class="self-start sm:self-center">${waterBadge}</div>
                </div>
                <div><span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold">${escapeHtml(t('keywords_label'))}</span><p class="text-xs font-medium text-mystic-goldLight mt-0.5">${escapeHtml(displayKw)}</p></div>
                <div><span class="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">${escapeHtml(t('crystal_props_label'))}</span><p class="text-xs sm:text-sm text-slate-300 mt-0.5 leading-relaxed">${escapeHtml(displayPurpose)}</p></div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    <div class="p-3 rounded-xl bg-mystic-950/80 border border-mystic-800"><span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('crystal_cleanse_label'))}</span><p class="text-xs text-slate-300 mt-0.5 leading-relaxed">${escapeHtml(displayCleanse)}</p></div>
                    <div class="p-3 rounded-xl bg-mystic-950/80 border border-mystic-800"><span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('crystal_charge_label'))}</span><p class="text-xs text-slate-300 mt-0.5 leading-relaxed">${escapeHtml(displayCharge)}</p></div>
                </div>
            </article>
        `;
    }).join('');
}

// --- SPELLS ---
function renderSpellsSectionUI() {
    const box = document.getElementById('spells-foundations-box');
    const filterBox = document.getElementById('spell-filters');
    const isSv = currentLang === "sv";

    if (box) {
        box.innerHTML = isSv ? `
            <h3 class="font-serif text-base font-semibold text-mystic-goldLight">Grunderna i praktisk magi</h3>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div class="p-3 rounded-xl bg-mystic-950 border border-mystic-800"><span class="font-semibold text-mystic-gold block mb-0.5">1. Rena & Jorda dig</span><p class="text-slate-300 leading-relaxed">Rena burkar, ljus och stenar före ritualen och landa med tre lugna andetag.</p></div>
                <div class="p-3 rounded-xl bg-mystic-950 border border-mystic-800"><span class="font-semibold text-mystic-gold block mb-0.5">2. Intentionen driver verket</span><p class="text-slate-300 leading-relaxed">Örter, salter och kristaller fokuserar din avsikt och ditt fokus.</p></div>
                <div class="p-3 rounded-xl bg-mystic-950 border border-mystic-800"><span class="font-semibold text-mystic-gold block mb-0.5">3. Brandsäkerhet först</span><p class="text-slate-300 leading-relaxed">Lämna aldrig brinnande ljus eller rökelse utan uppsikt och använd eldfast underlag.</p></div>
            </div>
        ` : `
            <h3 class="font-serif text-base font-semibold text-mystic-goldLight">Foundations of Practical Spellwork</h3>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div class="p-3 rounded-xl bg-mystic-950 border border-mystic-800"><span class="font-semibold text-mystic-gold block mb-0.5">1. Cleanse & Ground</span><p class="text-slate-300 leading-relaxed">Cleanse jars, candles, and crystals before starting, and center yourself with three slow breaths.</p></div>
                <div class="p-3 rounded-xl bg-mystic-950 border border-mystic-800"><span class="font-semibold text-mystic-gold block mb-0.5">2. Intention Powers the Craft</span><p class="text-slate-300 leading-relaxed">Herbs, salts, and stones are correspondences that focus your mind and intention.</p></div>
                <div class="p-3 rounded-xl bg-mystic-950 border border-mystic-800"><span class="font-semibold text-mystic-gold block mb-0.5">3. Fire Safety First</span><p class="text-slate-300 leading-relaxed">Never leave burning candles or smoldering herbs unattended, and always use a heat-resistant dish.</p></div>
            </div>
        `;
    }

    if (filterBox) {
        const cats = [
            { id: "All", label: isSv ? "Alla" : "All" },
            { id: "Protection", label: isSv ? "Skydd" : "Protection" },
            { id: "Abundance & Money", label: isSv ? "Överflöd & Pengar" : "Abundance & Money" },
            { id: "Love & Harmony", label: isSv ? "Kärlek & Harmoni" : "Love & Harmony" },
            { id: "Cleansing & Peace", label: isSv ? "Rening & Lugn" : "Cleansing & Peace" },
            { id: "Intuition & Clarity", label: isSv ? "Intuition & Klarhet" : "Intuition & Clarity" }
        ];
        filterBox.innerHTML = cats.map(c => `<button type="button" onclick="setSpellFilter('${c.id}')" class="px-3 py-1 rounded-full text-xs font-medium ${activeSpellCategory === c.id ? 'bg-mystic-700 text-mystic-goldLight border border-mystic-gold/40' : 'bg-mystic-950 text-slate-400 border border-mystic-700 hover:text-slate-200'}">${escapeHtml(c.label)}</button>`).join('');
    }
}

function setSpellFilter(category) { activeSpellCategory = category; renderSpellsSectionUI(); renderSpells(); }

function renderSpells() {
    const listEl = document.getElementById('spells-list');
    if (!listEl || typeof SPELL_GUIDE === "undefined") return;
    const query = (document.getElementById('spell-search')?.value || "").toLowerCase().trim();
    const isSv = currentLang === "sv";

    const filtered = SPELL_GUIDE.filter(sp => {
        const matchesCat = activeSpellCategory === "All" || sp.category === activeSpellCategory;
        const ingArr = Array.isArray(sp.ingredients[currentLang]) ? sp.ingredients[currentLang] : (sp.ingredients.en || []);
        const stepArr = Array.isArray(sp.steps[currentLang]) ? sp.steps[currentLang] : (sp.steps.en || []);
        const matchesQuery = !query || [sp.title, sp.titleSv, sp.category, getLocalizedField(sp.summary), ...ingArr, ...stepArr].filter(Boolean).some(s => String(s).toLowerCase().includes(query));
        return matchesCat && matchesQuery;
    });

    if (filtered.length === 0) {
        listEl.innerHTML = `<div class="bg-mystic-900/60 border border-dashed border-mystic-700 rounded-2xl p-8 text-center space-y-2"><h3 class="font-serif text-base font-semibold text-mystic-goldLight">${escapeHtml(t('spell_empty_title'))}</h3><p class="text-xs text-slate-400">${escapeHtml(t('spell_empty_desc'))}</p></div>`;
        return;
    }

    listEl.innerHTML = filtered.map(sp => {
        const displayTitle = isSv && sp.titleSv ? sp.titleSv : sp.title;
        const ingArr = Array.isArray(sp.ingredients[currentLang]) ? sp.ingredients[currentLang] : (sp.ingredients.en || []);
        const stepArr = Array.isArray(sp.steps[currentLang]) ? sp.steps[currentLang] : (sp.steps.en || []);

        return `
            <article class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 sm:p-6 shadow-lg space-y-4">
                <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-mystic-800 pb-3">
                    <div>
                        <div class="flex flex-wrap items-center gap-2 mb-1">
                            <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold">${escapeHtml(sp.category)}</span>
                            <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-mystic-950 text-slate-300 border border-mystic-700">${escapeHtml(getLocalizedField(sp.moonTiming))}</span>
                        </div>
                        <h3 class="font-serif text-lg font-bold text-white">${escapeHtml(displayTitle)}</h3>
                    </div>
                </div>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${escapeHtml(getLocalizedField(sp.summary))}</p>
                <div class="p-3.5 rounded-xl bg-mystic-950/80 border border-mystic-800 space-y-1.5">
                    <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('spell_need_label'))}</span>
                    <ul class="text-xs sm:text-sm text-slate-300 space-y-1 list-disc list-inside leading-relaxed">${ingArr.map(i => `<li>${escapeHtml(i)}</li>`).join('')}</ul>
                </div>
                <div class="space-y-1.5">
                    <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('spell_steps_label'))}</span>
                    <ol class="text-xs sm:text-sm text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">${stepArr.map(st => `<li>${st}</li>`).join('')}</ol>
                </div>
            </article>
        `;
    }).join('');
}

// --- DEITIES ---
function getDeitySvg(deityId) {
    const wrap = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-mystic-gold">${inner}</svg>`;
    const icons = {
        hekate: `<circle cx="15" cy="7" r="3.5"/><path d="M12.5 9.5L5 17v3h3v-2h2v-2h2"/><path d="M6 4c1.2 1.5 1.2 3 0 4.5C4.8 7 4.8 5.5 6 4z"/>`,
        persephone: `<circle cx="12" cy="14" r="6"/><path d="M9.5 8.5L10.5 6l1.5 2 1.5-2 1 2.5"/><circle cx="10.5" cy="13.5" r="0.8" fill="currentColor"/><circle cx="13.5" cy="13.5" r="0.8" fill="currentColor"/><circle cx="12" cy="16" r="0.8" fill="currentColor"/>`,
        freyja: `<path d="M18 4c-5 1-10 6-12 14"/><path d="M6 18l-2 2"/><path d="M10 11c2 0 4 1 5 2"/><path d="M8 14c2 0 4 1 5 2"/><circle cx="16.5" cy="16.5" r="2.5"/>`,
        morrigan: `<path d="M2 12c3-4 6-4 10 0 4-4 7-4 10 0"/><path d="M12 12l-2 5h4l-2-5z"/><circle cx="12" cy="9.5" r="1.2" fill="currentColor"/>`,
        brigid: `<path d="M12 3c3.5 4 5.5 7 5.5 10.5a5.5 5.5 0 0 1-11 0C6.5 10 8.5 7 12 3z"/><path d="M12 11v5M9.5 13.5h5"/>`,
        aphrodite: `<path d="M4 15c0-5 3.5-9 8-9s8 4 8 9"/><path d="M4 15l4 4h8l4-4"/><path d="M12 6v13M8.5 7.5l2.5 11.5M15.5 7.5l-2.5 11.5"/>`,
        apollo: `<path d="M7 5c-1.5 3-1 9 2 12h6c3-3 3.5-9 2-12"/><path d="M6 17h12"/><path d="M10 6v11M12 5v12M14 6v11"/><circle cx="12" cy="3" r="1" fill="currentColor"/>`,
        artemis: `<path d="M14 4a8 8 0 1 0 0 16 6.2 6.2 0 0 1 0-16z"/><path d="M9 12h11"/><polyline points="17 9 20 12 17 15"/>`,
        dionysus: `<path d="M12 3c2 0 3.5 1.5 3.5 3"/><circle cx="10" cy="10" r="2"/><circle cx="14" cy="10" r="2"/><circle cx="8.5" cy="13.5" r="2"/><circle cx="12" cy="13.5" r="2"/><circle cx="15.5" cy="13.5" r="2"/><circle cx="10.5" cy="17" r="2"/><circle cx="13.5" cy="17" r="2"/><circle cx="12" cy="20" r="1.5"/>`,
        odin: `<polygon points="12,3 6,13 18,13"/><polygon points="9,8 3,18 15,18"/><polygon points="15,8 9,18 21,18"/>`,
        loki: `<path d="M8 19c-2-2-2-5 1-7s4-4 2-7"/><path d="M16 19c2-2 2-5-1-7s-4-4-2-7"/><circle cx="10.5" cy="4.5" r="1" fill="currentColor"/><circle cx="13.5" cy="4.5" r="1" fill="currentColor"/>`,
        bastet: `<path d="M8 9L7 4l3.5 2.5h3L17 4l-1 5"/><path d="M7.5 9c-1 2-1 5 .5 7.5L9 20h6l1-3.5c1.5-2.5 1.5-5.5.5-7.5"/><circle cx="10.2" cy="11.5" r="0.8" fill="currentColor"/><circle cx="13.8" cy="11.5" r="0.8" fill="currentColor"/>`,
        anubis: `<path d="M12 4v16"/><path d="M6 8h12"/><path d="M6 8l-2 4h4l-2-4z"/><path d="M18 8l-2 4h4l-2-4z"/><path d="M9 20h6"/>`,
        isis: `<path d="M8 4c0 3 2 4.5 4 4.5S16 7 16 4"/><circle cx="12" cy="5.5" r="1.8"/><path d="M12 8.5v12"/><path d="M8.5 12h7"/><path d="M9.5 12l-1.5 6M14.5 12l1.5 6"/>`,
        lilith: `<path d="M14.5 4a5.5 5.5 0 1 0 0 10 4.3 4.3 0 0 1 0-10z"/><path d="M12 14v7"/><path d="M9 17.5h6"/>`
    };
    return wrap(icons[deityId] || `<polygon points="12,3 14.5,9 21,9.5 16,14 17.5,20.5 12,17 6.5,20.5 8,14 3,9.5 9.5,9"/>`);
}

function renderDeitiesSectionUI() {
    const box = document.getElementById('deities-foundations-box');
    const filterBox = document.getElementById('deity-filters');
    const isSv = currentLang === "sv";

    if (box) {
        box.innerHTML = isSv ? `
            <h3 class="font-serif text-base font-semibold text-mystic-goldLight">Att börja arbeta med gudomar – Tre grundprinciper</h3>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div class="p-3 rounded-xl bg-mystic-950 border border-mystic-800"><span class="font-semibold text-mystic-gold block mb-0.5">1. Du behöver inte vänta på "tecken"</span><p class="text-slate-300 leading-relaxed">Respekt, inläsning och uppriktighet räcker för att börja hedra en gudom du dras till.</p></div>
                <div class="p-3 rounded-xl bg-mystic-950 border border-mystic-800"><span class="font-semibold text-mystic-gold block mb-0.5">2. Ömsesidighet (Kharis)</span><p class="text-slate-300 leading-relaxed">Bygg relationen genom gästfrihet – friskt vatten, ljus och tacksamhet.</p></div>
                <div class="p-3 rounded-xl bg-mystic-950 border border-mystic-800"><span class="font-semibold text-mystic-gold block mb-0.5">3. Myter är symboliska berättelser</span><p class="text-slate-300 leading-relaxed">Läs historiska källor och skydda alltid vilda djur och husdjur vid utomhusoffer.</p></div>
            </div>
        ` : `
            <h3 class="font-serif text-base font-semibold text-mystic-goldLight">Starting Deity Work — Three Core Principles</h3>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div class="p-3 rounded-xl bg-mystic-950 border border-mystic-800"><span class="font-semibold text-mystic-gold block mb-0.5">1. You Don't Need to Wait for "Signs"</span><p class="text-slate-300 leading-relaxed">Respect, research, and sincerity are all that is required to honor a deity you feel drawn to.</p></div>
                <div class="p-3 rounded-xl bg-mystic-950 border border-mystic-800"><span class="font-semibold text-mystic-gold block mb-0.5">2. Reciprocity (Kharis)</span><p class="text-slate-300 leading-relaxed">Build relationships through hospitality—offering clean water, light, or gratitude.</p></div>
                <div class="p-3 rounded-xl bg-mystic-950 border border-mystic-800"><span class="font-semibold text-mystic-gold block mb-0.5">3. Separate Myth from Literalism</span><p class="text-slate-300 leading-relaxed">Myths are symbolic stories; study historical sources and protect wildlife when leaving offerings.</p></div>
            </div>
        `;
    }

    if (filterBox) {
        const pans = [
            { id: "All", label: isSv ? "Alla" : "All" },
            { id: "Greek", label: isSv ? "Grekisk" : "Greek" },
            { id: "Norse", label: isSv ? "Nordisk" : "Norse" },
            { id: "Celtic", label: isSv ? "Keltisk" : "Celtic" },
            { id: "Egyptian", label: isSv ? "Egyptisk" : "Egyptian" },
            { id: "Mesopotamian", label: isSv ? "Mesopotamisk" : "Mesopotamian" }
        ];
        filterBox.innerHTML = pans.map(p => `<button type="button" onclick="setDeityFilter('${p.id}')" class="px-3 py-1 rounded-full text-xs font-medium ${activeDeityPantheon === p.id ? 'bg-mystic-700 text-mystic-goldLight border border-mystic-gold/40' : 'bg-mystic-950 text-slate-400 border border-mystic-700 hover:text-slate-200'}">${escapeHtml(p.label)}</button>`).join('');
    }
}

function setDeityFilter(pantheon) { activeDeityPantheon = pantheon; renderDeitiesSectionUI(); renderDeities(); }

function toggleDeityDetails(deityId) {
    const bodyEl = document.getElementById(`deity-body-${deityId}`);
    const btnEl = document.getElementById(`deity-toggle-btn-${deityId}`);
    if (!bodyEl || !btnEl) return;
    const isHidden = bodyEl.classList.contains('hidden');
    bodyEl.classList.toggle('hidden', !isHidden);
    btnEl.innerHTML = isHidden
        ? `<span>${escapeHtml(t('deity_hide_btn'))}</span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><polyline points="18 15 12 9 6 15"/></svg>`
        : `<span>${escapeHtml(t('deity_open_btn'))}</span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><polyline points="6 9 12 15 18 9"/></svg>`;
}

function renderDeities() {
    const listEl = document.getElementById('deities-list');
    if (!listEl || typeof DEITIES_GUIDE === "undefined") return;
    const query = (document.getElementById('deity-search')?.value || "").toLowerCase().trim();
    const isSv = currentLang === "sv";

    const filtered = DEITIES_GUIDE.filter(d => {
        const matchesPan = activeDeityPantheon === "All" || d.pantheon === activeDeityPantheon;
        const matchesQuery = !query || [d.name, d.pantheon, getLocalizedField(d.title), getLocalizedField(d.domains), getLocalizedField(d.history), getLocalizedField(d.altarAndOfferings.offerings)].some(s => String(s).toLowerCase().includes(query));
        return matchesPan && matchesQuery;
    });

    if (filtered.length === 0) {
        listEl.innerHTML = `<div class="bg-mystic-900/60 border border-dashed border-mystic-700 rounded-2xl p-8 text-center space-y-2"><h3 class="font-serif text-base font-semibold text-mystic-goldLight">${escapeHtml(t('deity_empty_title'))}</h3><p class="text-xs text-slate-400">${escapeHtml(t('deity_empty_desc'))}</p></div>`;
        return;
    }

    listEl.innerHTML = filtered.map(d => {
        const epithetsHtml = d.epithets.map(ep => `
            <div class="p-3 rounded-xl bg-mystic-950/90 border border-mystic-800">
                <span class="font-serif text-xs sm:text-sm font-semibold text-mystic-goldLight block">${escapeHtml(ep.name)}</span>
                <p class="text-xs text-slate-400 mt-0.5 leading-relaxed">${escapeHtml(getLocalizedField(ep.desc))}</p>
            </div>
        `).join('');
        const startArr = Array.isArray(d.howToStart[currentLang]) ? d.howToStart[currentLang] : (d.howToStart.en || []);
        const panLabel = isSv ? `${d.pantheon} (${t('nav_deities')})` : `${d.pantheon} Pantheon`;

        return `
            <article class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
                <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div class="flex items-start gap-3.5">
                        <div class="w-11 h-11 rounded-xl bg-mystic-950 border border-mystic-gold/40 flex items-center justify-center shrink-0 mt-0.5 shadow-inner">${getDeitySvg(d.id)}</div>
                        <div class="space-y-1">
                            <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold">${escapeHtml(panLabel)}</span>
                            <h3 class="font-serif text-xl font-bold text-white">${escapeHtml(d.name)}</h3>
                            <p class="text-xs sm:text-sm font-medium text-mystic-goldLight">${escapeHtml(getLocalizedField(d.title))}</p>
                            <p class="text-xs text-slate-400 pt-0.5"><strong class="text-slate-300">${escapeHtml(t('deity_domains_label'))}:</strong> ${escapeHtml(getLocalizedField(d.domains))}</p>
                        </div>
                    </div>
                    <button type="button" id="deity-toggle-btn-${d.id}" onclick="toggleDeityDetails('${d.id}')" class="self-start shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-mystic-800 hover:bg-mystic-700 border border-mystic-600 text-xs font-medium text-mystic-goldLight transition">
                        <span>${escapeHtml(t('deity_open_btn'))}</span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><polyline points="6 9 12 15 18 9"/></svg>
                    </button>
                </div>
                <div id="deity-body-${d.id}" class="hidden pt-4 border-t border-mystic-800 space-y-4">
                    <div class="space-y-1"><span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('deity_history_label'))}</span><p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${escapeHtml(getLocalizedField(d.history))}</p></div>
                    <div class="space-y-2"><span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('deity_epithets_label'))}</span><div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${epithetsHtml}</div></div>
                    <div class="p-4 rounded-xl bg-mystic-950/80 border border-mystic-800 space-y-2"><span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('deity_start_label'))} ${escapeHtml(d.name)}</span><ol class="text-xs sm:text-sm text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">${startArr.map(st => `<li>${escapeHtml(st)}</li>`).join('')}</ol></div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div class="p-3.5 rounded-xl bg-mystic-950 border border-mystic-800 space-y-1"><span class="uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('deity_candles_label'))}</span><p class="text-slate-300 leading-relaxed">${escapeHtml(getLocalizedField(d.altarAndOfferings.candles))}</p></div>
                        <div class="p-3.5 rounded-xl bg-mystic-950 border border-mystic-800 space-y-1"><span class="uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('deity_crystals_label'))}</span><p class="text-slate-300 leading-relaxed">${escapeHtml(getLocalizedField(d.altarAndOfferings.crystals))}</p></div>
                        <div class="p-3.5 rounded-xl bg-mystic-950 border border-mystic-800 space-y-1"><span class="uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('deity_herbs_label'))}</span><p class="text-slate-300 leading-relaxed">${escapeHtml(getLocalizedField(d.altarAndOfferings.herbs))}</p></div>
                        <div class="p-3.5 rounded-xl bg-mystic-950 border border-mystic-800 space-y-1"><span class="uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('deity_offerings_label'))}</span><p class="text-slate-300 leading-relaxed">${escapeHtml(getLocalizedField(d.altarAndOfferings.offerings))}</p></div>
                    </div>
                    <div class="p-4 rounded-xl bg-mystic-950 border border-mystic-gold/30 space-y-1"><span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('deity_prayer_label'))}</span><p class="text-xs sm:text-sm text-slate-300 italic leading-relaxed">"${escapeHtml(getLocalizedField(d.prayer))}"</p></div>
                </div>
            </article>
        `;
    }).join('');
}

window.addEventListener('DOMContentLoaded', () => {
    try { localStorage.removeItem("min_tarotdagbok_sheets_url_v1"); } catch (e) {}
    setTodayDate();
    loadEntriesFromStorage();
    setLanguage(currentLang);
});
