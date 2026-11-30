// ==========================================
// WITCHTOK GRIMOIRE & TAROT - MAIN APP LOGIC
// ==========================================

let journalEntries = [];
const STORAGE_KEY = "min_tarotdagbok_entries_v1";
const HEMISPHERE_KEY = "witchtok_grimoire_hemisphere_v1";

function getLocalTodayString() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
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
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(journalEntries));
    } catch (e) {}
}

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

function getLocalizedField(field) {
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[currentLang] || field.en || field.sv || "";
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

function showToast(message) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toast-msg');
    if (!toast || !msgEl) return;
    msgEl.textContent = message;
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => { toast.classList.add('translate-y-20', 'opacity-0'); }, 2800);
}

// ==========================================
// MOON PHASE & HEMISPHERE ENGINE
// ==========================================
function getMoonPhaseInfo(dateObj) {
    const synodicMonth = 29.53058867;
    const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
    const currentUtc = Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), 12, 0, 0);
    const age = ((((currentUtc - knownNewMoon) / 86400000) % synodicMonth) + synodicMonth) % synodicMonth;
    const fraction = age / synodicMonth;
    const illumination = Math.round(((1 - Math.cos(2 * Math.PI * fraction)) / 2) * 100);
    const isSv = currentLang === "sv";

    let phaseName = t('phase_new');
    let energy = isSv ? "Nystart & intentioner" : "New beginnings & intention setting";
    let advice = isSv ? "Skriv ner dina intentioner och ta lugna första steg." : "Write clear intentions and take calm first steps.";

    if (age >= 28.0) {
        phaseName = t('phase_dark');
        energy = isSv ? "Stillhet & rening" : "Stillness & cleansing";
        advice = isSv ? "Släpp det som inte längre tjänar dig och vila." : "Release what no longer serves you and rest.";
    } else if (age < 1.2) {
        phaseName = t('phase_new');
    } else if (age < 6.4) {
        phaseName = t('phase_wax_cres');
        energy = isSv ? "Nyfikenhet & första steg" : "Curiosity & first steps";
        advice = isSv ? "Bygg fart mot dina mål i lugn takt." : "Build momentum toward your intentions.";
    } else if (age < 8.4) {
        phaseName = t('phase_first_q');
        energy = isSv ? "Beslutsamhet & fokus" : "Decisive action & focus";
        advice = isSv ? "Välj riktning med tydlighet." : "Choose direction with clarity.";
    } else if (age < 13.8) {
        phaseName = t('phase_wax_gib');
        energy = isSv ? "Tillväxt & tålamod" : "Growth & refinement";
        advice = isSv ? "Finjustera det du påbörjat." : "Refine what is growing.";
    } else if (age < 15.8) {
        phaseName = t('phase_full');
        energy = isSv ? "Kulmen & tacksamhet" : "Peak illumination & release";
        advice = isSv ? "Ladda kristaller och reflektera över det som mognat." : "Charge crystals and reflect on what has ripened.";
    } else if (age < 21.1) {
        phaseName = t('phase_wan_gib');
        energy = isSv ? "Reflektion & tacksamhet" : "Reflection & gratitude";
        advice = isSv ? "Tacka för lärdomarna från cykeln." : "Give thanks for insights from this cycle.";
    } else if (age < 23.1) {
        phaseName = t('phase_last_q');
        energy = isSv ? "Släppa taget & rensa" : "Letting go & clearing";
        advice = isSv ? "Rensa ut gammal energi och gör plats för vila." : "Clear stagnant energy and make space for rest.";
    } else {
        phaseName = t('phase_wan_cres');
        energy = isSv ? "Vila & återhämtning" : "Rest & restoration";
        advice = isSv ? "Sänk tempot inför mörkermånen." : "Slow down before the Dark Moon.";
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

    return `<svg width="${size}" height="${size}" viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg" class="shrink-0"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#1c1638" stroke="#e2b963" stroke-width="1.5" stroke-opacity="0.6"/>${litPath}</svg>`;
}

function updateHeaderLunarSubtitle() {
    const dot = document.getElementById('sync-dot');
    const label = document.getElementById('sync-text');
    if (!dot || !label) return;
    const info = getMoonPhaseInfo(new Date());
    label.textContent = `${info.phaseName} • ${info.illumination}%`;
    dot.innerHTML = renderMoonSvg(info.fraction, 15, currentHemisphere);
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
        northBtn.className = currentHemisphere === "north" ? "px-3 py-1.5 rounded-lg text-xs font-medium transition bg-mystic-700 text-mystic-goldLight shadow" : "px-3 py-1.5 rounded-lg text-xs font-medium transition text-slate-400 hover:text-slate-200";
        southBtn.className = currentHemisphere === "south" ? "px-3 py-1.5 rounded-lg text-xs font-medium transition bg-mystic-700 text-mystic-goldLight shadow" : "px-3 py-1.5 rounded-lg text-xs font-medium transition text-slate-400 hover:text-slate-200";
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

    const fmtDays = (days) => days === 0 ? escapeHtml(t('tonight_label')) : `${escapeHtml(t('in_days_prefix'))} ${days} ${escapeHtml(t('days_word'))}`;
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
                <ol class="text-xs sm:text-sm text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">${stepsArr.map(st => `<li>${st}</li>`).join('')}</ol>
            </article>
        `;
    }).join('');
}

// ==========================================
// NAVIGATION & LANGUAGE SWITCHER
// ==========================================
function toggleMobileMenu(forceState) {
    const nav = document.getElementById('main-nav');
    const btn = document.getElementById('mobile-menu-btn');
    const openIcon = document.getElementById('icon-menu-open');
    const closeIcon = document.getElementById('icon-menu-close');
    if (!nav) return;

    const isHidden = nav.classList.contains('hidden');
    const shouldOpen = typeof forceState === 'boolean' ? forceState : isHidden;

    nav.classList.toggle('hidden', !shouldOpen);
    nav.classList.toggle('grid', shouldOpen);
    nav.classList.toggle('grid-cols-1', shouldOpen);
    if (btn) btn.setAttribute('aria-expanded', String(shouldOpen));
    if (openIcon) openIcon.classList.toggle('hidden', shouldOpen);
    if (closeIcon) closeIcon.classList.toggle('hidden', !shouldOpen);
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

    try {
        if (tab === 'history') renderHistory();
        else if (tab === 'moon') { renderMoonView(); renderMoonRituals(); }
        else if (tab === 'cosmic') initCosmicView();
        else if (tab === 'crystals') { renderCrystalCareAndFilters(); renderCrystals(); }
        else if (tab === 'spells') { renderSpellsSectionUI(); renderSpells(); }
        else if (tab === 'deities') { renderDeitiesSectionUI(); renderDeities(); }
        else if (tab === 'settings') renderSettingsSection();
    } catch (e) {
        console.error("Tab render error:", e);
    }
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

    const placeholders = [
        ['user-notes', 'step2_ph'],
        ['after-notes', 'reflection_ph'],
        ['cosmic-city-search', 'cosmic_birthcity_ph'],
        ['crystal-search', 'crystal_search_ph'],
        ['spell-search', 'spell_search_ph'],
        ['deity-search', 'deity_search_ph']
    ];
    placeholders.forEach(([id, key]) => {
        const el = document.getElementById(id);
        if (el) el.placeholder = t(key);
    });

    const safeCall = (fn) => { try { fn(); } catch (err) { console.error(err); } };
    safeCall(updateHeaderLunarSubtitle);
    safeCall(updateStep1Heading);
    safeCall(renderSpreadSlots);
    if (currentState.isUnlocked) safeCall(renderUnlockedMeanings);
    safeCall(renderHistory);
    safeCall(renderMoonView);
    safeCall(renderMoonRituals);
    safeCall(initCosmicView);
    safeCall(renderCrystalCareAndFilters);
    safeCall(renderCrystals);
    safeCall(renderSpellsSectionUI);
    safeCall(renderSpells);
    safeCall(renderDeitiesSectionUI);
    safeCall(renderDeities);
    safeCall(renderSettingsSection);

    const activeTab = ['today', 'history', 'moon', 'cosmic', 'crystals', 'spells', 'deities', 'settings']
        .find(v => !document.getElementById(`view-${v}`)?.classList.contains('hidden')) || 'today';
    const mobileLabel = document.getElementById('mobile-current-tab-label');
    if (mobileLabel) mobileLabel.textContent = t(`nav_${activeTab}`);
}

// ==========================================
// TAROT READING & JOURNAL LOGIC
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
        btnManual.className = currentState.drawMode === 'manual' ? "px-3 py-1.5 rounded-lg text-xs font-medium transition bg-mystic-700 text-mystic-goldLight shadow" : "px-3 py-1.5 rounded-lg text-xs font-medium transition text-slate-400 hover:text-slate-200";
        btnAuto.className = currentState.drawMode === 'auto' ? "px-3 py-1.5 rounded-lg text-xs font-medium transition bg-mystic-700 text-mystic-goldLight shadow" : "px-3 py-1.5 rounded-lg text-xs font-medium transition text-slate-400 hover:text-slate-200";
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
    const drawn = pickRandomCardFromDeck(getUsedCardIds(slotIdx, -1));
    currentState.slots[slotIdx].cardId = drawn.cardId;
    currentState.slots[slotIdx].isReversed = drawn.isReversed;
    currentState.slots[slotIdx].search = "";
    currentState.isUnlocked = false;
    renderSpreadSlots();
    evaluateSpreadCompletion();
}

function autoDrawExtraCard(slotIdx, extraIdx) {
    const drawn = pickRandomCardFromDeck(getUsedCardIds(slotIdx, extraIdx));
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
        btn.className = sp === type ? "p-3 rounded-xl bg-mystic-700 border border-mystic-gold/60 text-left transition shadow" : "p-3 rounded-xl bg-mystic-950 border border-mystic-700 hover:border-mystic-600 text-left transition";
    });
    updateStep1Heading();
    renderSpreadSlots();
    evaluateSpreadCompletion();
}

function filterDeckByQuery(query) {
    const q = (query || "").toLowerCase().trim();
    return TAROT_DECK.filter(card => {
        const loc = getLocalizedCard(card);
        return loc.displayName.toLowerCase().includes(q) || loc.name.toLowerCase().includes(q) || loc.displayArcana.toLowerCase().includes(q) || loc.displayKeywords.toLowerCase().includes(q);
    });
}

function renderSpreadSlots() {
    const container = document.getElementById('spread-slots-container');
    if (!container || typeof TAROT_DECK === "undefined") return;
    const cfg = getLocalizedSpreadConfig(currentState.spreadType);
    const isThreeCardSpread = cfg.slots.length > 1;
    const isAutoMode = currentState.drawMode === 'auto';

    container.innerHTML = cfg.slots.map((slotCfg, idx) => {
        const slotState = currentState.slots[idx];
        if (!Array.isArray(slotState.extraCards)) slotState.extraCards = [];
        const filtered = filterDeckByQuery(slotState.search);
        const optionsHtml = [`<option value="">-- ${escapeHtml(t('select_card_opt'))} (${filtered.length}) --</option>`]
            .concat(filtered.map(c => `<option value="${c.id}" ${c.id === slotState.cardId ? 'selected' : ''}>${escapeHtml(getLocalizedCard(c).displayName)}</option>`)).join('');
        const selectedCard = getLocalizedCard(TAROT_DECK.find(c => c.id === slotState.cardId));

        const selectorControlsHtml = isAutoMode ? `
            <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <button type="button" onclick="autoDrawSingleSlot(${idx})" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-mystic-800 hover:bg-mystic-700 border border-mystic-gold/50 text-xs font-medium text-mystic-goldLight transition">
                    <span>${selectedCard ? escapeHtml(t('btn_redraw_card')) : escapeHtml(t('btn_draw_random'))}</span>
                </button>
                ${!selectedCard ? `<span class="text-[11px] text-slate-500 italic">${escapeHtml(t('no_card_yet'))}</span>` : ''}
            </div>
        ` : `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input type="text" value="${escapeHtml(slotState.search)}" placeholder="${escapeHtml(t('search_card_ph'))}" oninput="filterSlotCards(${idx}, this.value)" class="w-full bg-mystic-950 border border-mystic-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-mystic-gold">
                <select id="slot-select-${idx}" onchange="selectSlotCard(${idx}, this.value)" class="w-full bg-mystic-950 border border-mystic-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-mystic-gold">${optionsHtml}</select>
            </div>
        `;

        const bannerHtml = selectedCard ? `
            <div class="mt-3 p-3.5 rounded-xl bg-gradient-to-r from-mystic-800 to-mystic-950 border border-mystic-gold/40 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div class="flex items-center gap-3.5">
                    <div id="slot-card-icon-${idx}" class="w-11 h-14 rounded-lg bg-mystic-950 border border-mystic-gold flex items-center justify-center text-mystic-gold transition-transform duration-500 shrink-0" style="transform: ${slotState.isReversed ? 'rotate(180deg)' : 'rotate(0deg)'};">${getCardSvg(selectedCard.id)}</div>
                    <div>
                        <span class="text-[11px] uppercase tracking-widest text-mystic-gold">${escapeHtml(selectedCard.displayArcana)}</span>
                        <h4 class="font-serif text-base sm:text-lg font-bold text-white">${escapeHtml(selectedCard.displayName)}</h4>
                    </div>
                </div>
                <div class="flex items-center gap-1.5 bg-mystic-950 p-1 rounded-xl border border-mystic-700">
                    <button type="button" id="slot-btn-up-${idx}" onclick="setSlotOrientation(${idx}, false)" class="px-2.5 py-1 rounded-lg text-xs font-medium transition ${!slotState.isReversed ? 'bg-mystic-700 text-mystic-goldLight' : 'text-slate-400 hover:text-slate-200'}">${escapeHtml(t('upright_label'))}</button>
                    <button type="button" id="slot-btn-rev-${idx}" onclick="setSlotOrientation(${idx}, true)" class="px-2.5 py-1 rounded-lg text-xs font-medium transition ${slotState.isReversed ? 'bg-mystic-700 text-mystic-goldLight' : 'text-slate-400 hover:text-slate-200'}">${escapeHtml(t('reversed_label'))}</button>
                </div>
            </div>
        ` : '';

        const extrasHtml = isThreeCardSpread ? slotState.extraCards.map((extra, extraIdx) => {
            const exFiltered = filterDeckByQuery(extra.search);
            const exOptions = [`<option value="">-- ${escapeHtml(t('select_card_opt'))} (${exFiltered.length}) --</option>`]
                .concat(exFiltered.map(c => `<option value="${c.id}" ${c.id === extra.cardId ? 'selected' : ''}>${escapeHtml(getLocalizedCard(c).displayName)}</option>`)).join('');
            const exCard = getLocalizedCard(TAROT_DECK.find(c => c.id === extra.cardId));

            const exControlsHtml = isAutoMode
                ? `<button type="button" onclick="autoDrawExtraCard(${idx}, ${extraIdx})" class="px-3 py-1.5 rounded-xl bg-mystic-800 hover:bg-mystic-700 border border-mystic-gold/40 text-xs font-medium text-mystic-goldLight transition">${exCard ? escapeHtml(t('btn_redraw_card')) : escapeHtml(t('btn_draw_random'))}</button>`
                : `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2"><input type="text" value="${escapeHtml(extra.search)}" placeholder="${escapeHtml(t('search_card_ph'))}" oninput="filterExtraCard(${idx}, ${extraIdx}, this.value)" class="w-full bg-mystic-950 border border-mystic-700 rounded-xl px-3 py-2 text-xs text-slate-200"><select id="extra-select-${idx}-${extraIdx}" onchange="selectExtraCard(${idx}, ${extraIdx}, this.value)" class="w-full bg-mystic-950 border border-mystic-700 rounded-xl px-3 py-2 text-xs text-slate-200">${exOptions}</select></div>`;

            const exBanner = exCard ? `
                <div class="mt-2.5 p-3 rounded-xl bg-mystic-950 border border-mystic-gold/30 flex items-center justify-between gap-2">
                    <span class="font-serif text-sm font-bold text-white">${escapeHtml(exCard.displayName)}</span>
                    <button type="button" onclick="setExtraCardOrientation(${idx}, ${extraIdx}, ${!extra.isReversed})" class="px-2.5 py-1 rounded-lg text-xs bg-mystic-800 text-mystic-goldLight">${extra.isReversed ? escapeHtml(t('reversed_label')) : escapeHtml(t('upright_label'))}</button>
                </div>
            ` : '';

            return `<div class="ml-3 pl-3 border-l-2 border-mystic-gold/40 pt-2 space-y-2"><div class="flex items-center justify-between"><span class="text-[11px] text-mystic-gold font-semibold">${escapeHtml(t('clarifier_word'))} ${extraIdx + 1}</span><button type="button" onclick="removeExtraCard(${idx}, ${extraIdx})" class="text-[11px] text-slate-400 hover:text-rose-400">${escapeHtml(t('remove_word'))}</button></div>${exControlsHtml}${exBanner}</div>`;
        }).join('') : '';

        const addExtraBtnHtml = isThreeCardSpread ? `<button type="button" onclick="addExtraCard(${idx})" class="px-3 py-1.5 rounded-xl bg-mystic-900 hover:bg-mystic-800 border border-dashed border-mystic-600 text-xs font-medium text-mystic-goldLight transition">+ ${escapeHtml(t('add_clarifier'))}</button>` : '';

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
    select.innerHTML = `<option value="">-- ${escapeHtml(t('select_card_opt'))} (${filtered.length}) --</option>` + filtered.map(c => `<option value="${c.id}">${escapeHtml(getLocalizedCard(c).displayName)}</option>`).join('');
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
    renderSpreadSlots();
    if (currentState.isUnlocked) renderUnlockedMeanings();
}

function addExtraCard(slotIdx) {
    if (!Array.isArray(currentState.slots[slotIdx].extraCards)) currentState.slots[slotIdx].extraCards = [];
    const drawn = currentState.drawMode === 'auto' ? pickRandomCardFromDeck(getUsedCardIds(-1, -1)) : { cardId: "", isReversed: false };
    currentState.slots[slotIdx].extraCards.push({ ...drawn, search: "" });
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
    if (select) {
        select.innerHTML = `<option value="">-- ${escapeHtml(t('select_card_opt'))} --</option>` + filtered.map(c => `<option value="${c.id}">${escapeHtml(getLocalizedCard(c).displayName)}</option>`).join('');
    }
}

function selectExtraCard(slotIdx, extraIdx, cardId) {
    currentState.slots[slotIdx].extraCards[extraIdx].cardId = cardId;
    currentState.isUnlocked = false;
    renderSpreadSlots();
    evaluateSpreadCompletion();
}

function setExtraCardOrientation(slotIdx, extraIdx, reversed) {
    currentState.slots[slotIdx].extraCards[extraIdx].isReversed = reversed;
    renderSpreadSlots();
    if (currentState.isUnlocked) renderUnlockedMeanings();
}

function evaluateSpreadCompletion() {
    const cfg = getLocalizedSpreadConfig(currentState.spreadType);
    const activeSlots = currentState.slots.slice(0, cfg.slots.length);
    const allSelected = activeSlots.every(s => Boolean(s.cardId) && (!(cfg.slots.length > 1) || (s.extraCards || []).every(ex => Boolean(ex.cardId))));

    const step2 = document.getElementById('step-2-container');
    const step3 = document.getElementById('step-3-container');
    document.getElementById('meaning-locked')?.classList.remove('hidden');
    document.getElementById('meaning-unlocked')?.classList.add('hidden');
    const saveBtn = document.getElementById('btn-save');
    if (saveBtn) saveBtn.disabled = true;

    step2?.classList.toggle('opacity-50', !allSelected);
    step2?.classList.toggle('pointer-events-none', !allSelected);
    step3?.classList.toggle('opacity-50', !allSelected);
    step3?.classList.toggle('pointer-events-none', !allSelected);
    if (allSelected) checkUnlockButton();
}

function checkUnlockButton() {
    const notes = (document.getElementById('user-notes')?.value || "").trim();
    const btn = document.getElementById('btn-reveal');
    if (btn) btn.disabled = notes.length === 0;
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

    container.innerHTML = cardsToRender.map(item => `
        <div class="p-4 sm:p-5 rounded-xl bg-mystic-950 border ${item.isExtra ? 'border-mystic-gold/30 ml-3' : 'border-mystic-gold/50'} space-y-2.5">
            ${item.label ? `<span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(item.label)}</span>` : ''}
            <div class="flex items-center justify-between gap-2">
                <h4 class="font-serif text-base font-bold text-white">${escapeHtml(item.card.displayName)}</h4>
                <span class="text-xs px-2 py-0.5 rounded-full bg-mystic-800 text-mystic-goldLight">${item.isReversed ? escapeHtml(t('reversed_label')) : escapeHtml(t('upright_label'))}</span>
            </div>
            <p class="text-xs font-medium text-mystic-goldLight">${escapeHtml(t('keywords_label'))}: ${escapeHtml(item.card.displayKeywords)}</p>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${escapeHtml(item.isReversed ? item.card.displayReversed : item.card.displayUpright)}</p>
        </div>
    `).join('');
}

function revealMeaning() {
    currentState.isUnlocked = true;
    renderUnlockedMeanings();
    document.getElementById('meaning-locked')?.classList.add('hidden');
    document.getElementById('meaning-unlocked')?.classList.remove('hidden');
    const saveBtn = document.getElementById('btn-save');
    if (saveBtn) saveBtn.disabled = false;
}

function saveEntry() {
    const cfg = getLocalizedSpreadConfig(currentState.spreadType);
    const activeSlots = currentState.slots.slice(0, cfg.slots.length);
    const firstCard = getLocalizedCard(TAROT_DECK.find(c => c.id === activeSlots[0].cardId));
    if (!firstCard) return;

    const dateVal = document.getElementById('entry-date')?.value || getLocalTodayString();
    const userNotes = (document.getElementById('user-notes')?.value || "").trim();
    const afterNotes = (document.getElementById('after-notes')?.value || "").trim();

    const cardsDetail = activeSlots.map((slot, idx) => {
        const c = getLocalizedCard(TAROT_DECK.find(item => item.id === slot.cardId));
        return {
            position: cfg.slots[idx].label,
            cardId: c.id,
            cardName: c.displayName,
            isReversed: slot.isReversed,
            meaningText: slot.isReversed ? c.displayReversed : c.displayUpright
        };
    });

    journalEntries.unshift({
        id: Date.now().toString(),
        date: dateVal,
        spreadType: cfg.id,
        spreadTitle: cfg.title,
        cards: cardsDetail,
        cardId: firstCard.id,
        cardName: cfg.id === 'single' ? firstCard.displayName : `${cfg.title}: ${cardsDetail.map(cd => cd.cardName).join(' • ')}`,
        cardArcana: firstCard.displayArcana,
        isReversed: activeSlots[0].isReversed,
        userNotes,
        afterNotes,
        meaningText: cardsDetail.map(cd => `${cd.position}: ${cd.meaningText}`).join('\n\n')
    });

    journalEntries.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    persistEntriesToStorage();
    renderHistory();

    currentState.slots = [
        { cardId: "", isReversed: false, search: "", extraCards: [] },
        { cardId: "", isReversed: false, search: "", extraCards: [] },
        { cardId: "", isReversed: false, search: "", extraCards: [] }
    ];
    currentState.isUnlocked = false;
    if (document.getElementById('user-notes')) document.getElementById('user-notes').value = "";
    if (document.getElementById('after-notes')) document.getElementById('after-notes').value = "";
    setTodayDate();
    renderSpreadSlots();
    evaluateSpreadCompletion();
    showToast(t('toast_saved'));
}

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
        listEl.innerHTML = `<div class="bg-mystic-900/60 border border-dashed border-mystic-700 rounded-2xl p-10 text-center space-y-2"><h3 class="font-serif text-lg font-semibold text-mystic-goldLight">${escapeHtml(t('empty_journal_title'))}</h3><p class="text-sm text-slate-400">${escapeHtml(t('empty_journal_desc'))}</p></div>`;
        return;
    }

    const entries = journalEntries.filter(e => activeHistoryFilter === "all" || (e.spreadType || "single") === activeHistoryFilter);
    if (entries.length === 0) {
        listEl.innerHTML = `<div class="bg-mystic-900/60 border border-dashed border-mystic-700 rounded-2xl p-8 text-center space-y-2"><h3 class="font-serif text-base font-semibold text-mystic-goldLight">${escapeHtml(t('empty_filter_title'))}</h3><p class="text-xs text-slate-400">${escapeHtml(t('empty_filter_desc'))}</p></div>`;
        return;
    }

    listEl.innerHTML = entries.map(entry => `
        <article class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 shadow-lg space-y-3">
            <div class="flex items-start justify-between gap-3 border-b border-mystic-800 pb-3">
                <div>
                    <span class="text-xs text-slate-400">${escapeHtml(entry.date)}</span>
                    <h3 class="font-serif text-lg font-bold text-white">${escapeHtml(entry.cardName)}</h3>
                </div>
                <button type="button" onclick="openDeleteModal('${escapeHtml(entry.id)}')" class="text-slate-500 hover:text-rose-400 px-2 py-1 rounded-lg hover:bg-mystic-800">✕</button>
            </div>
            <p class="text-sm text-slate-200 whitespace-pre-line">${escapeHtml(entry.userNotes)}</p>
            <p class="text-xs text-slate-400 whitespace-pre-line bg-mystic-950 p-3.5 rounded-xl border border-mystic-800">${escapeHtml(entry.meaningText)}</p>
        </article>
    `).join('');
}

// ==========================================
// COSMIC (BIRTH CHART, ZODIAC & NUMEROLOGY)
// ==========================================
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
    if (select && customBox) customBox.classList.toggle('hidden', select.value !== "custom");
}

function setCosmicSubTab(sub) {
    activeCosmicSubTab = sub;
    ['chart', 'signs', 'numerology'].forEach(id => {
        const panel = document.getElementById(`cosmic-panel-${id}`);
        const btn = document.getElementById(`cosmic-sub-btn-${id}`);
        if (panel) panel.classList.toggle('hidden', id !== sub);
        if (btn) btn.className = id === sub ? "py-2.5 px-2 rounded-xl text-xs sm:text-sm font-medium transition bg-mystic-700 text-mystic-goldLight shadow text-center" : "py-2.5 px-2 rounded-xl text-xs sm:text-sm font-medium transition text-slate-400 hover:text-slate-200 text-center";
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
        { id: "Fire", label: isSv ? "Eld" : "Fire" },
        { id: "Earth", label: isSv ? "Jord" : "Earth" },
        { id: "Air", label: isSv ? "Luft" : "Air" },
        { id: "Water", label: isSv ? "Vatten" : "Water" }
    ];
    box.innerHTML = items.map(it => `<button type="button" onclick="setZodiacElementFilter('${it.id}')" class="px-3 py-1 rounded-full text-xs font-medium ${activeZodiacElement === it.id ? 'bg-mystic-700 text-mystic-goldLight border border-mystic-gold/40' : 'bg-mystic-950 text-slate-400 border border-mystic-700 hover:text-slate-200'}">${escapeHtml(it.label)}</button>`).join('');
}

function initCosmicView() {
    const citySelect = document.getElementById('cosmic-birthcity');
    if (citySelect && citySelect.options.length === 0 && typeof BIRTH_CITIES !== "undefined") {
        citySelect.innerHTML = BIRTH_CITIES.map(c => `<option value="${c.id}" ${c.id === 'stockholm' ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('');
    }
    const planetSelect = document.getElementById('combo-planet-select');
    const isSv = currentLang === "sv";
    const planetOptions = [
        { val: "sun", label: isSv ? "Solen" : "Sun" },
        { val: "moon", label: isSv ? "Månen" : "Moon" },
        { val: "rising", label: isSv ? "Ascendent" : "Rising" },
        { val: "mercury", label: isSv ? "Merkurius" : "Mercury" },
        { val: "venus", label: "Venus" },
        { val: "mars", label: "Mars" }
    ];
    if (planetSelect) {
        const prevP = planetSelect.value || 'venus';
        planetSelect.innerHTML = planetOptions.map(po => `<option value="${po.val}" ${po.val === prevP ? 'selected' : ''}>${escapeHtml(po.label)}</option>`).join('');
    }
    const signSelect = document.getElementById('combo-sign-select');
    if (signSelect && typeof ZODIAC_SIGNS !== "undefined") {
        const prevS = signSelect.value || 'scorpio';
        signSelect.innerHTML = ZODIAC_SIGNS.map(s => `<option value="${s.id}" ${s.id === prevS ? 'selected' : ''}>${s.symbol} ${escapeHtml(getLocalizedField(s.name))}</option>`).join('');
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
    const utcMs = Date.UTC(y, m - 1, d, (hh || 12), (mm || 0), 0) - ((Number(coords.tz) || 0) * 3600000);
    const n = (utcMs / 86400000 + 2440587.5) - 2451545.0;

    const L_sun = (280.460 + 0.9856474 * n) % 360;
    const g_sun = ((357.528 + 0.9856003 * n) % 360) * Math.PI / 180;
    const sunLon = L_sun + 1.915 * Math.sin(g_sun) + 0.020 * Math.sin(2 * g_sun);

    const L_moon = (218.316 + 13.176396 * n) % 360;
    const M_moon = ((134.963 + 13.064993 * n) % 360) * Math.PI / 180;
    const moonLon = L_moon + 6.289 * Math.sin(M_moon) - 1.274 * Math.sin(M_moon - 2 * g_sun);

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
    if (cityId === "custom") {
        coords = {
            lat: parseFloat(document.getElementById('custom-lat')?.value) || 0,
            lon: parseFloat(document.getElementById('custom-lon')?.value) || 0,
            tz: parseFloat(document.getElementById('custom-tz')?.value) || 0
        };
    }

    const p = computeAstronomicalPlacements(dateVal, timeVal, coords);
    const isSv = currentLang === "sv";
    const elementMapSv = { Fire: "Eld", Earth: "Jord", Air: "Luft", Water: "Vatten" };
    const rows = [
        { role: isSv ? "Solen" : "Sun", sign: p.sun, text: getLocalizedField(p.sun.planets.sun) },
        { role: isSv ? "Månen" : "Moon", sign: p.moon, text: getLocalizedField(p.moon.planets.moon) },
        { role: isSv ? "Ascendent" : "Rising", sign: p.rising, text: getLocalizedField(p.rising.planets.rising) },
        { role: isSv ? "Merkurius" : "Mercury", sign: p.mercury, text: getLocalizedField(p.mercury.planets.mercury) },
        { role: "Venus", sign: p.venus, text: getLocalizedField(p.venus.planets.venus) },
        { role: "Mars", sign: p.mars, text: getLocalizedField(p.mars.planets.mars) }
    ];

    resultsEl.classList.remove('hidden');
    resultsEl.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${rows.map(r => `
        <div class="p-4 rounded-xl bg-mystic-950 border border-mystic-800 space-y-1">
            <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold">${escapeHtml(isSv ? (elementMapSv[r.sign.element] || r.sign.element) : r.sign.element)}</span>
            <h4 class="font-serif text-base font-bold text-white">${escapeHtml(r.role)} ${escapeHtml(t('planet_in_label'))} ${escapeHtml(getLocalizedField(r.sign.name))} ${r.sign.symbol}</h4>
            <p class="text-xs text-slate-300">${escapeHtml(r.text)}</p>
        </div>
    `).join('')}</div>`;
}

function renderPlanetInSignCombo() {
    const pSel = document.getElementById('combo-planet-select');
    const sSel = document.getElementById('combo-sign-select');
    const box = document.getElementById('combo-result-box');
    if (!pSel || !sSel || !box || typeof ZODIAC_SIGNS === "undefined") return;
    const planetKey = pSel.value || 'venus';
    const sign = ZODIAC_SIGNS.find(s => s.id === (sSel.value || 'scorpio')) || ZODIAC_SIGNS[7];
    const isSv = currentLang === "sv";
    const labels = {
        sun: isSv ? "Solen" : "Sun",
        moon: isSv ? "Månen" : "Moon",
        rising: isSv ? "Ascendent" : "Rising",
        mercury: isSv ? "Merkurius" : "Mercury",
        venus: "Venus",
        mars: "Mars"
    };
    box.innerHTML = `<h4 class="font-serif text-lg font-bold text-mystic-goldLight">${escapeHtml(labels[planetKey])} ${escapeHtml(t('planet_in_label'))} ${escapeHtml(getLocalizedField(sign.name))} ${sign.symbol}</h4><p class="text-xs sm:text-sm text-slate-200">${escapeHtml(getLocalizedField(sign.planets[planetKey]))}</p>`;
}

function renderZodiacSigns() {
    const listEl = document.getElementById('zodiac-signs-list');
    if (!listEl || typeof ZODIAC_SIGNS === "undefined") return;
    const isSv = currentLang === "sv";
    const elementMapSv = { Fire: "Eld", Earth: "Jord", Air: "Luft", Water: "Vatten" };
    const filtered = ZODIAC_SIGNS.filter(s => activeZodiacElement === 'All' || s.element === activeZodiacElement);
    listEl.innerHTML = filtered.map(s => `
        <article class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 shadow-lg space-y-2">
            <div class="flex items-center justify-between gap-2 border-b border-mystic-800 pb-2.5">
                <h3 class="font-serif text-lg font-bold text-white">${s.symbol} ${escapeHtml(getLocalizedField(s.name))}</h3>
                <span class="text-xs px-2.5 py-0.5 rounded-full bg-mystic-950 text-mystic-goldLight border border-mystic-700">${escapeHtml(isSv ? (elementMapSv[s.element] || s.element) : s.element)} • ${escapeHtml(getLocalizedField(s.dates))}</span>
            </div>
            <p class="text-xs font-medium text-mystic-goldLight">${escapeHtml(getLocalizedField(s.keywords))}</p>
            <p class="text-xs sm:text-sm text-slate-300">${escapeHtml(getLocalizedField(s.overview))}</p>
        </article>
    `).join('');
}

function reduceNumerologyNumber(num) {
    let n = Math.abs(parseInt(num, 10));
    while (n > 9 && n !== 11 && n !== 22 && n !== 33) {
        n = String(n).split('').reduce((sum, d) => sum + parseInt(d, 10), 0);
    }
    return n;
}

function calculateNumerology() {
    const dateVal = document.getElementById('num-birthdate')?.value;
    const resEl = document.getElementById('num-results');
    if (!dateVal || !resEl) { showToast(t('toast_select_birthdate')); return; }

    const [y, m, d] = dateVal.split('-').map(Number);
    const lp = reduceNumerologyNumber(`${y}${String(m).padStart(2, '0')}${String(d).padStart(2, '0')}`.split('').reduce((a, b) => a + parseInt(b, 10), 0));
    const bd = reduceNumerologyNumber(d);
    const py = reduceNumerologyNumber(`${new Date().getFullYear()}${String(m).padStart(2, '0')}${String(d).padStart(2, '0')}`.split('').reduce((a, b) => a + parseInt(b, 10), 0));
    const lpInfo = LIFE_PATH_NUMBERS.find(x => Number(x.num) === lp) || LIFE_PATH_NUMBERS[0];

    resEl.classList.remove('hidden');
    resEl.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="p-4 rounded-xl bg-mystic-950 border border-mystic-gold/50">
                <span class="text-[11px] text-mystic-gold font-semibold block">${escapeHtml(t('lifepath_label'))}</span>
                <div class="font-serif text-3xl font-bold text-white">${lp}</div>
                <p class="text-xs text-slate-300 mt-1">${escapeHtml(getLocalizedField(lpInfo.title))}</p>
            </div>
            <div class="p-4 rounded-xl bg-mystic-950 border border-mystic-800">
                <span class="text-[11px] text-mystic-gold font-semibold block">${escapeHtml(t('birthday_num_label'))}</span>
                <div class="font-serif text-3xl font-bold text-white">${bd}</div>
            </div>
            <div class="p-4 rounded-xl bg-mystic-950 border border-mystic-800">
                <span class="text-[11px] text-mystic-gold font-semibold block">${escapeHtml(t('personal_year_label'))}</span>
                <div class="font-serif text-3xl font-bold text-white">${py}</div>
            </div>
        </div>
    `;
}

function renderNumerologyGuides() {
    const lpList = document.getElementById('numerology-numbers-list');
    const angelList = document.getElementById('angel-numbers-list');
    if (lpList && typeof LIFE_PATH_NUMBERS !== "undefined") {
        lpList.innerHTML = LIFE_PATH_NUMBERS.map(item => `
            <div class="p-4 rounded-2xl bg-mystic-900 border border-mystic-700/60 space-y-1">
                <h4 class="font-serif text-sm font-bold text-mystic-goldLight">${escapeHtml(item.num)} • ${escapeHtml(getLocalizedField(item.title))}</h4>
                <p class="text-xs text-slate-300">${escapeHtml(getLocalizedField(item.desc))}</p>
            </div>
        `).join('');
    }
    if (angelList && typeof ANGEL_NUMBERS !== "undefined") {
        angelList.innerHTML = ANGEL_NUMBERS.map(item => `
            <div class="p-4 rounded-2xl bg-mystic-900 border border-mystic-700/60 flex items-center gap-3">
                <span class="px-2.5 py-1 rounded-lg bg-mystic-950 border border-mystic-gold/50 font-serif font-bold text-mystic-gold text-sm">${escapeHtml(item.num)}</span>
                <p class="text-xs text-slate-300">${escapeHtml(getLocalizedField(item.meaning))}</p>
            </div>
        `).join('');
    }
}

// ==========================================
// CRYSTALS, SPELLS, DEITIES & LOCAL BACKUP
// ==========================================
function renderCrystalCareAndFilters() {
    const careBox = document.getElementById('crystal-care-cards');
    const filterBox = document.getElementById('crystal-filters');
    const colorBox = document.getElementById('crystal-color-filters');
    const isSv = currentLang === "sv";

    if (careBox) {
        careBox.innerHTML = `
            <div class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 space-y-2 shadow-xl">
                <h3 class="font-serif text-base font-semibold text-mystic-goldLight">${escapeHtml(t('crystal_cleanse_label'))}</h3>
                <p class="text-xs text-slate-300">${isSv ? "Rena med rökelse, Selenit eller ljud. Kontrollera alltid vattensäkerheten för varje sten." : "Cleanse with smoke, Selenite, or sound. Always check water safety for each stone."}</p>
            </div>
            <div class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 space-y-2 shadow-xl">
                <h3 class="font-serif text-base font-semibold text-mystic-goldLight">${escapeHtml(t('crystal_charge_label'))}</h3>
                <p class="text-xs text-slate-300">${isSv ? "Ladda i månljus över natten eller sätt en tydlig intention." : "Charge in moonlight overnight or set a clear intention."}</p>
            </div>
        `;
    }

    if (filterBox) {
        const cats = [
            { id: "All", label: isSv ? "Alla" : "All" },
            { id: "Calm & Sleep", label: isSv ? "Lugn & Sömn" : "Calm & Sleep" },
            { id: "Love & Heart", label: isSv ? "Kärlek & Hjärta" : "Love & Heart" },
            { id: "Protection & Grounding", label: isSv ? "Skydd & Jordning" : "Protection & Grounding" },
            { id: "Energy & Courage", label: isSv ? "Energi & Mod" : "Energy & Courage" },
            { id: "Intuition & Clarity", label: isSv ? "Intuition & Klarhet" : "Intuition & Clarity" }
        ];
        filterBox.innerHTML = cats.map(c => `<button type="button" onclick="setCrystalFilter('${c.id}')" class="px-3 py-1 rounded-full text-xs font-medium ${activeCrystalCategory === c.id ? 'bg-mystic-700 text-mystic-goldLight border border-mystic-gold/40' : 'bg-mystic-950 text-slate-400 border border-mystic-700 hover:text-slate-200'}">${escapeHtml(c.label)}</button>`).join('');
    }

    if (colorBox) {
        const cols = [
            { id: "All", label: isSv ? "Alla färger" : "All colors" },
            { id: "Purple", label: isSv ? "Lila" : "Purple" },
            { id: "Pink", label: isSv ? "Rosa" : "Pink" },
            { id: "Black & Grey", label: isSv ? "Svart/Grå" : "Black/Grey" },
            { id: "White & Clear", label: isSv ? "Vit/Klar" : "White/Clear" },
            { id: "Green", label: isSv ? "Grön" : "Green" },
            { id: "Blue", label: isSv ? "Blå" : "Blue" },
            { id: "Yellow & Orange", label: isSv ? "Gul/Orange" : "Yellow/Orange" },
            { id: "Red & Brown", label: isSv ? "Röd/Brun" : "Red/Brown" }
        ];
        colorBox.innerHTML = cols.map(c => `<button type="button" onclick="setCrystalColorFilter('${c.id}')" class="px-2.5 py-1 rounded-full text-xs font-medium ${activeCrystalColor === c.id ? 'bg-mystic-700 text-mystic-goldLight border border-mystic-gold/40' : 'bg-mystic-950 text-slate-400 border border-mystic-700 hover:text-slate-200'}">${escapeHtml(c.label)}</button>`).join('');
    }
}

function setCrystalFilter(cat) { activeCrystalCategory = cat; renderCrystalCareAndFilters(); renderCrystals(); }
function setCrystalColorFilter(col) { activeCrystalColor = col; renderCrystalCareAndFilters(); renderCrystals(); }

function renderCrystals() {
    const listEl = document.getElementById('crystals-list');
    if (!listEl || typeof CRYSTAL_GUIDE === "undefined") return;
    const query = (document.getElementById('crystal-search')?.value || "").toLowerCase().trim();
    const isSv = currentLang === "sv";

    const filtered = CRYSTAL_GUIDE.filter(cr => {
        const okCat = activeCrystalCategory === "All" || cr.category === activeCrystalCategory;
        const okCol = activeCrystalColor === "All" || (cr.colors || []).includes(activeCrystalColor);
        const okQ = !query || [cr.name, cr.nameSv, cr.keywords, cr.keywordsSv, cr.purpose, cr.purposeSv].filter(Boolean).some(s => String(s).toLowerCase().includes(query));
        return okCat && okCol && okQ;
    });

    if (filtered.length === 0) {
        listEl.innerHTML = `<div class="bg-mystic-900/60 border border-dashed border-mystic-700 rounded-2xl p-8 text-center"><h3 class="font-serif text-base font-semibold text-mystic-goldLight">${escapeHtml(t('crystal_empty_title'))}</h3><p class="text-xs text-slate-400 mt-1">${escapeHtml(t('crystal_empty_desc'))}</p></div>`;
        return;
    }

    listEl.innerHTML = filtered.map(cr => `
        <article class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 shadow-lg space-y-2.5">
            <div class="flex items-center justify-between gap-2 border-b border-mystic-800 pb-2.5">
                <div class="flex items-center gap-2.5">
                    <span class="w-4 h-4 rounded-full border border-white/20 shrink-0" style="background:${cr.colorHex}"></span>
                    <h3 class="font-serif text-lg font-bold text-white">${escapeHtml(isSv ? cr.nameSv : cr.name)}</h3>
                </div>
                <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-mystic-950 ${cr.waterSafe ? 'text-sky-300 border border-sky-500/30' : 'text-rose-300 border border-rose-500/30'}">${cr.waterSafe ? escapeHtml(t('water_safe_yes')) : escapeHtml(t('water_safe_no'))}</span>
            </div>
            <p class="text-xs font-medium text-mystic-goldLight">${escapeHtml(isSv ? cr.keywordsSv : cr.keywords)}</p>
            <p class="text-xs sm:text-sm text-slate-300">${escapeHtml(isSv ? cr.purposeSv : cr.purpose)}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-mystic-800/80 text-xs text-slate-400">
                <div><strong class="text-mystic-gold">${escapeHtml(t('crystal_cleanse_label'))}:</strong> ${escapeHtml(isSv ? cr.cleanseSv : cr.cleanse)}</div>
                <div><strong class="text-mystic-gold">${escapeHtml(t('crystal_charge_label'))}:</strong> ${escapeHtml(isSv ? cr.chargeSv : cr.charge)}</div>
            </div>
        </article>
    `).join('');
}

function renderSpellsSectionUI() {
    const box = document.getElementById('spells-foundations-box');
    const filterBox = document.getElementById('spell-filters');
    const isSv = currentLang === "sv";
    if (box) {
        box.innerHTML = `<h3 class="font-serif text-base font-semibold text-mystic-goldLight">${isSv ? "Grunderna i praktisk magi" : "Foundations of Practical Spellwork"}</h3><p class="text-xs text-slate-300">${isSv ? "Rena verktyg, sätt en tydlig intention och håll alltid god säkerhet vid levande ljus och rökelse." : "Cleanse tools, set a clear intention, and stay mindful of fire and smoke safety."}</p>`;
    }
    if (filterBox) {
        const cats = [
            { id: "All", label: isSv ? "Alla" : "All" },
            { id: "Abundance & Money", label: isSv ? "Överflöd & Pengar" : "Abundance & Money" },
            { id: "Protection", label: isSv ? "Skydd" : "Protection" },
            { id: "Love & Harmony", label: isSv ? "Kärlek & Harmoni" : "Love & Harmony" },
            { id: "Cleansing & Peace", label: isSv ? "Rening & Lugn" : "Cleansing & Peace" },
            { id: "Intuition & Clarity", label: isSv ? "Intuition & Klarhet" : "Intuition & Clarity" }
        ];
        filterBox.innerHTML = cats.map(c => `<button type="button" onclick="setSpellFilter('${c.id}')" class="px-3 py-1 rounded-full text-xs font-medium ${activeSpellCategory === c.id ? 'bg-mystic-700 text-mystic-goldLight border border-mystic-gold/40' : 'bg-mystic-950 text-slate-400 border border-mystic-700 hover:text-slate-200'}">${escapeHtml(c.label)}</button>`).join('');
    }
}

function setSpellFilter(cat) { activeSpellCategory = cat; renderSpellsSectionUI(); renderSpells(); }

function renderSpells() {
    const listEl = document.getElementById('spells-list');
    if (!listEl || typeof SPELL_GUIDE === "undefined") return;
    const query = (document.getElementById('spell-search')?.value || "").toLowerCase().trim();
    const isSv = currentLang === "sv";

    const filtered = SPELL_GUIDE.filter(sp => {
        const okCat = activeSpellCategory === "All" || sp.category === activeSpellCategory;
        const okQ = !query || [sp.title, sp.titleSv, getLocalizedField(sp.summary)].filter(Boolean).some(s => String(s).toLowerCase().includes(query));
        return okCat && okQ;
    });

    if (filtered.length === 0) {
        listEl.innerHTML = `<div class="bg-mystic-900/60 border border-dashed border-mystic-700 rounded-2xl p-8 text-center"><h3 class="font-serif text-base font-semibold text-mystic-goldLight">${escapeHtml(t('spell_empty_title'))}</h3><p class="text-xs text-slate-400 mt-1">${escapeHtml(t('spell_empty_desc'))}</p></div>`;
        return;
    }

    listEl.innerHTML = filtered.map(sp => {
        const ingArr = Array.isArray(sp.ingredients?.[currentLang]) ? sp.ingredients[currentLang] : (sp.ingredients?.en || []);
        const stepsArr = Array.isArray(sp.steps?.[currentLang]) ? sp.steps[currentLang] : (sp.steps?.en || []);
        return `
            <article class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 shadow-lg space-y-3">
                <div class="flex items-start justify-between gap-2 border-b border-mystic-800 pb-2.5">
                    <h3 class="font-serif text-lg font-bold text-white">${escapeHtml(isSv ? sp.titleSv : sp.title)}</h3>
                    <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-mystic-950 text-mystic-goldLight border border-mystic-700 shrink-0">${escapeHtml(getLocalizedField(sp.moonTiming))}</span>
                </div>
                <p class="text-xs sm:text-sm text-slate-300">${escapeHtml(getLocalizedField(sp.summary))}</p>
                <div class="p-3.5 rounded-xl bg-mystic-950 border border-mystic-800 space-y-1.5">
                    <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block">${escapeHtml(t('spell_need_label'))}</span>
                    <ul class="text-xs text-slate-300 list-disc list-inside space-y-1">${ingArr.map(i => `<li>${escapeHtml(i)}</li>`).join('')}</ul>
                </div>
                <div>
                    <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block mb-1.5">${escapeHtml(t('spell_steps_label'))}</span>
                    <ol class="text-xs sm:text-sm text-slate-300 list-decimal list-inside space-y-1.5 leading-relaxed">${stepsArr.map(st => `<li>${st}</li>`).join('')}</ol>
                </div>
            </article>
        `;
    }).join('');
}

function getDeitySvg(deityId) {
    const icons = {
        hekate: `<circle cx="15" cy="7" r="3.5"/><path d="M12.5 9.5L5 17v3h3v-2h2v-2h2"/>`,
        persephone: `<circle cx="12" cy="14" r="6"/><path d="M9.5 8.5L10.5 6l1.5 2 1.5-2 1 2.5"/>`,
        freyja: `<path d="M18 4c-5 1-10 6-12 14"/><circle cx="16.5" cy="16.5" r="2.5"/>`,
        morrigan: `<path d="M20 4c-7 2-12 7-15 16"/><path d="M9 12l4-2"/>`,
        brigid: `<path d="M12 3c3.5 4 5.5 7 5.5 10.5a5.5 5.5 0 0 1-11 0C6.5 10 8.5 7 12 3z"/>`,
        aphrodite: `<path d="M5 17c0-6 3.5-10 7-10s7 4 7 10"/><path d="M4 17h16"/>`,
        apollo: `<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>`,
        artemis: `<path d="M16 4a8 8 0 1 0 0 16 6.5 6.5 0 0 1 0-16z"/>`,
        dionysus: `<circle cx="12" cy="10" r="2"/><circle cx="9.5" cy="13.5" r="2"/><circle cx="14.5" cy="13.5" r="2"/><circle cx="12" cy="17" r="2"/>`,
        odin: `<path d="M12 3v18"/><path d="M12 7l5-4"/><path d="M12 12l5-4"/>`,
        loki: `<path d="M7 12c0-2.5 2.5-3.5 5 0s5 2.5 5 0-2.5-3.5-5 0-5 2.5-5 0z"/>`,
        bastet: `<path d="M7 10l-1-5 4 3h4l4-3-1 5a6 6 0 0 1-10 0z"/>`,
        anubis: `<path d="M12 4v16"/><path d="M6 8h12"/>`,
        isis: `<path d="M5 8c3 0 5 2 7 5 2-3 4-5 7-5v8c-3 0-5-1-7-3-2 2-4 3-7 3V8z"/>`,
        lilith: `<path d="M16 4a8 8 0 1 0 0 16 6.5 6.5 0 0 1 0-16z"/><path d="M12 16v5"/><path d="M9.5 18.5h5"/>`
    };
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-6 h-6 text-mystic-gold">${icons[deityId] || `<polygon points="12,3 14.5,9 21,9.5 16,14 17.5,20.5 12,17 6.5,20.5 8,14 3,9.5 9.5,9"/>`}</svg>`;
}

function renderDeitiesSectionUI() {
    const box = document.getElementById('deities-foundations-box');
    const filterBox = document.getElementById('deity-filters');
    const isSv = currentLang === "sv";
    if (box) {
        box.innerHTML = `<h3 class="font-serif text-base font-semibold text-mystic-goldLight">${isSv ? "Grunderna i att arbeta med gudomar" : "Foundations of Deity Work"}</h3><p class="text-xs text-slate-300">${isSv ? "Börja med respekt, läsning av källor och enkel gästfrihet." : "Start with respect, study of traditions, and simple hospitality."}</p>`;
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

function setDeityFilter(pan) { activeDeityPantheon = pan; renderDeitiesSectionUI(); renderDeities(); }

function toggleDeityDetails(deityId) {
    const bodyEl = document.getElementById(`deity-body-${deityId}`);
    const btnEl = document.getElementById(`deity-toggle-btn-${deityId}`);
    if (!bodyEl || !btnEl) return;
    const isHidden = bodyEl.classList.contains('hidden');
    bodyEl.classList.toggle('hidden', !isHidden);
    btnEl.textContent = isHidden ? t('deity_hide_btn') : t('deity_open_btn');
}

function renderDeities() {
    const listEl = document.getElementById('deities-list');
    if (!listEl || typeof DEITIES_GUIDE === "undefined") return;
    const query = (document.getElementById('deity-search')?.value || "").toLowerCase().trim();
    const filtered = DEITIES_GUIDE.filter(d => {
        const okPan = activeDeityPantheon === "All" || d.pantheon === activeDeityPantheon;
        const okQ = !query || [d.name, d.pantheon, getLocalizedField(d.title), getLocalizedField(d.domains)].some(s => String(s).toLowerCase().includes(query));
        return okPan && okQ;
    });

    if (filtered.length === 0) {
        listEl.innerHTML = `<div class="bg-mystic-900/60 border border-dashed border-mystic-700 rounded-2xl p-8 text-center"><h3 class="font-serif text-base font-semibold text-mystic-goldLight">${escapeHtml(t('deity_empty_title'))}</h3><p class="text-xs text-slate-400 mt-1">${escapeHtml(t('deity_empty_desc'))}</p></div>`;
        return;
    }

    listEl.innerHTML = filtered.map(d => {
        const startArr = Array.isArray(d.howToStart?.[currentLang]) ? d.howToStart[currentLang] : (d.howToStart?.en || []);
        const epithetsArr = Array.isArray(d.epithets) ? d.epithets : [];
        return `
            <article class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 shadow-xl space-y-3">
                <div class="flex items-start justify-between gap-3">
                    <div class="flex items-start gap-3">
                        <div class="w-11 h-11 rounded-xl bg-mystic-950 border border-mystic-gold/40 flex items-center justify-center shrink-0">${getDeitySvg(d.id)}</div>
                        <div>
                            <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold">${escapeHtml(d.pantheon)}</span>
                            <h3 class="font-serif text-xl font-bold text-white">${escapeHtml(d.name)}</h3>
                            <p class="text-xs sm:text-sm text-mystic-goldLight">${escapeHtml(getLocalizedField(d.title))}</p>
                        </div>
                    </div>
                    <button type="button" id="deity-toggle-btn-${d.id}" onclick="toggleDeityDetails('${d.id}')" class="px-3.5 py-2 rounded-xl bg-mystic-800 hover:bg-mystic-700 border border-mystic-600 text-xs font-medium text-mystic-goldLight shrink-0">${escapeHtml(t('deity_open_btn'))}</button>
                </div>
                <p class="text-xs text-slate-400"><strong class="text-slate-200">${escapeHtml(t('deity_domains_label'))}:</strong> ${escapeHtml(getLocalizedField(d.domains))}</p>
                <div id="deity-body-${d.id}" class="hidden pt-3 border-t border-mystic-800 space-y-3 text-xs sm:text-sm text-slate-300">
                    <div>
                        <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block mb-1">${escapeHtml(t('deity_history_label'))}</span>
                        <p class="leading-relaxed">${escapeHtml(getLocalizedField(d.history))}</p>
                    </div>
                    ${epithetsArr.length > 0 ? `
                    <div>
                        <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block mb-1.5">${escapeHtml(t('deity_epithets_label'))}</span>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            ${epithetsArr.map(ep => `<div class="p-2.5 rounded-xl bg-mystic-950 border border-mystic-800"><strong class="text-mystic-goldLight block text-xs">${escapeHtml(ep.name)}</strong><span class="text-xs text-slate-400">${escapeHtml(getLocalizedField(ep.desc))}</span></div>`).join('')}
                        </div>
                    </div>` : ''}
                    <div>
                        <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block mb-1">${escapeHtml(t('deity_start_label'))}</span>
                        <ol class="list-decimal list-inside space-y-1 leading-relaxed">${startArr.map(st => `<li>${escapeHtml(st)}</li>`).join('')}</ol>
                    </div>
                    ${d.altarAndOfferings ? `
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3.5 rounded-xl bg-mystic-950 border border-mystic-800 text-xs">
                        <div><strong class="text-mystic-gold">${escapeHtml(t('deity_candles_label'))}:</strong> ${escapeHtml(getLocalizedField(d.altarAndOfferings.candles))}</div>
                        <div><strong class="text-mystic-gold">${escapeHtml(t('deity_crystals_label'))}:</strong> ${escapeHtml(getLocalizedField(d.altarAndOfferings.crystals))}</div>
                        <div><strong class="text-mystic-gold">${escapeHtml(t('deity_herbs_label'))}:</strong> ${escapeHtml(getLocalizedField(d.altarAndOfferings.herbs))}</div>
                        <div><strong class="text-mystic-gold">${escapeHtml(t('deity_offerings_label'))}:</strong> ${escapeHtml(getLocalizedField(d.altarAndOfferings.offerings))}</div>
                    </div>` : ''}
                    <div class="p-3.5 rounded-xl bg-mystic-950 border border-mystic-gold/40">
                        <span class="text-[11px] uppercase tracking-wider text-mystic-gold font-semibold block mb-1">${escapeHtml(t('deity_prayer_label'))}</span>
                        <p class="italic text-mystic-goldLight">"${escapeHtml(getLocalizedField(d.prayer))}"</p>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function renderSettingsSection() {
    const container = document.getElementById('settings-content');
    if (!container) return;
    const isSv = currentLang === "sv";
    container.innerHTML = `
        <div class="bg-mystic-900 border border-mystic-700/60 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
            <div>
                <h3 class="font-serif text-base font-semibold text-mystic-goldLight">${isSv ? "Lokal säkerhetskopia" : "Local Backup File"}</h3>
                <p class="text-xs text-slate-400 mt-0.5">${isSv ? "All data sparas lokalt på din enhet." : "All data is stored locally on your device."}</p>
            </div>
            <div class="flex gap-2 w-full sm:w-auto">
                <button type="button" onclick="exportJournal()" class="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-mystic-800 hover:bg-mystic-700 border border-mystic-600 text-xs font-medium text-slate-200">${isSv ? "Ladda ner" : "Download"}</button>
                <label class="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-mystic-800 hover:bg-mystic-700 border border-mystic-600 text-xs font-medium text-slate-200 text-center cursor-pointer">${isSv ? "Återställ" : "Restore"}<input type="file" accept=".json" onchange="importJournal(event)" class="hidden"></label>
            </div>
        </div>
    `;
}

let entryToDelete = null;
function openDeleteModal(id) {
    entryToDelete = id;
    const modal = document.getElementById('delete-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    const confirmBtn = document.getElementById('confirm-delete-btn');
    if (confirmBtn) confirmBtn.onclick = () => { deleteEntry(entryToDelete); closeDeleteModal(); };
}
function closeDeleteModal() {
    entryToDelete = null;
    const modal = document.getElementById('delete-modal');
    if (!modal) return;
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
    const a = document.createElement('a');
    a.href = dataStr;
    a.download = `witchtok-grimoire-backup-${getLocalTodayString()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast(t('toast_backup_dl'));
}

function importJournal(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const imported = JSON.parse(e.target.result);
            const list = Array.isArray(imported) ? imported : [];
            list.forEach(item => {
                const id = item.id || Date.now().toString() + Math.random().toString(36).slice(2, 6);
                if (!journalEntries.some(ex => ex.id === id)) journalEntries.push({ ...item, id });
            });
            journalEntries.sort((a, b) => String(b.date).localeCompare(String(a.date)));
            persistEntriesToStorage();
            renderHistory();
            showToast(t('toast_backup_dl'));
        } catch (err) {
            showToast(t('toast_backup_err'));
        }
    };
    reader.readAsText(file);
    event.target.value = "";
}

window.addEventListener('DOMContentLoaded', () => {
    setTodayDate();
    loadEntriesFromStorage();
    setLanguage(currentLang);
});
