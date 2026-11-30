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

window.addEventListener('DOMContentLoaded', () => {
    try { localStorage.removeItem("min_tarotdagbok_sheets_url_v1"); } catch (e) {}
    setTodayDate();
    loadEntriesFromStorage();
    setLanguage(currentLang);
});
