import { store } from "../core/store.js";
import { TRANSLATIONS } from "../core/i18n.js";
import { MOON_PHASES } from "../data/cosmic-data.js";
import {
  PHASE_ORDER,
  getMoonInfo,
  formatDuration,
  getMoonOrbSVG,
  getMoonPhaseIconSVG
} from "../engines/moon-engine.js";

export function renderMoonView() {
  const tr = TRANSLATIONS[store.lang].moon;
  const moon = getMoonInfo();
  const phaseData = MOON_PHASES[moon.phaseKey] || { name: { sv: moon.phaseKey, en: moon.phaseKey }, focus: { sv: "", en: "" } };
  const nextPhaseData = MOON_PHASES[moon.nextPhaseKey] || { name: { sv: moon.nextPhaseKey, en: moon.nextPhaseKey } };

  const locale = store.lang === "sv" ? "sv-SE" : "en-US";
  const nextDateStr = moon.nextPhaseDate.toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short" });
  const timelineTitle = store.lang === "sv" ? "Måncykelns 8 faser" : "8 Phases of the Lunar Cycle";
  const nowLabel = store.lang === "sv" ? "Nu" : "Now";

  const timelineHtml = PHASE_ORDER.map((item) => {
    const isCurrent = item.key === moon.phaseKey;
    const pName = MOON_PHASES[item.key]?.name?.[store.lang] || item.key;
    return `
      <div class="relative rounded-xl p-2.5 flex flex-col items-center text-center gap-1.5 transition ${
        isCurrent
          ? "bg-yellow-400/15 border border-yellow-400/75 shadow-[0_0_16px_rgba(250,204,21,0.22)]"
          : "bg-plum-950/75 border border-gold-500/20 opacity-80"
      }">
        ${isCurrent ? `<span class="absolute -top-2 px-1.5 py-0.5 rounded-full bg-yellow-400 text-plum-950 text-[9px] font-bold uppercase tracking-wider">${nowLabel}</span>` : ""}
        ${getMoonPhaseIconSVG(item.key, "w-8 h-8")}
        <span class="font-display text-[10px] leading-tight ${isCurrent ? "text-yellow-300 font-semibold" : "text-purple-200/80"}">${pName}</span>
      </div>
    `;
  }).join("");

  return `
    <section class="space-y-5">
      <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>
      <div class="gold-card rounded-2xl p-5 sm:p-7 space-y-5">
        <div class="flex flex-col sm:flex-row items-center gap-6">
          <div class="flex flex-col items-center shrink-0">
            ${getMoonOrbSVG(moon.phaseRatio, moon.illumination)}
            <span class="mt-2 text-xs uppercase tracking-widest text-yellow-300 font-semibold">
              ${moon.illumination}% •${moon.isWaxing ? tr.waxing : tr.waning}
            </span>
          </div>
          <div class="flex-1 text-center sm:text-left space-y-3 w-full">
            <div class="flex items-center justify-center sm:justify-start gap-2.5">
              ${getMoonPhaseIconSVG(moon.phaseKey, "w-7 h-7")}
              <h3 class="font-display text-2xl font-semibold text-gold-300">${phaseData.name[store.lang]}</h3>
            </div>
            <div class="flex flex-wrap justify-center sm:justify-start gap-2 text-xs">
              <span class="px-2.5 py-1 rounded-full bg-plum-950/90 border border-gold-500/30 text-purple-200">
                ${tr.illumination}: <strong class="text-yellow-300">${moon.illumination}%</strong>
              </span>
              <span class="px-2.5 py-1 rounded-full bg-plum-950/90 border border-gold-500/30 text-purple-200">
                ${tr.cycleDay}: <strong class="text-yellow-300">${moon.cycleDay} / 29.5</strong>
              </span>
            </div>
            <div class="p-3.5 rounded-xl bg-plum-950/85 border border-gold-500/35 space-y-1.5">
              <div class="flex items-center justify-between text-[11px] uppercase tracking-wider text-gold-400">
                <span>${tr.nextPhase}</span><span>${nextDateStr}</span>
              </div>
              <div class="flex items-center justify-between gap-2 pt-0.5">
                <span class="flex items-center gap-2 font-display text-sm sm:text-base text-purple-50">
                  ${getMoonPhaseIconSVG(moon.nextPhaseKey, "w-5 h-5")}
                  <span>${nextPhaseData.name[store.lang]}</span>
                </span>
                <span class="font-display text-sm sm:text-base font-semibold text-yellow-300">
                  ${formatDuration(moon.nextPhaseDur, tr)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3 pt-1">
          <div class="p-3 rounded-xl bg-plum-950/75 border border-gold-500/25 flex flex-col items-center gap-1">
            <div class="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-purple-200/85">
              ${getMoonPhaseIconSVG("full_moon", "w-4 h-4")}<span>${tr.nextFullMoon}</span>
            </div>
            <span class="font-display text-sm sm:text-base font-semibold text-yellow-300">
              ${formatDuration(moon.nextFullDur, tr)}
            </span>
          </div>
          <div class="p-3 rounded-xl bg-plum-950/75 border border-gold-500/25 flex flex-col items-center gap-1">
            <div class="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-purple-200/85">
              ${getMoonPhaseIconSVG("new_moon", "w-4 h-4")}<span>${tr.nextNewMoon}</span>
            </div>
            <span class="font-display text-sm sm:text-base font-semibold text-yellow-300">
              ${formatDuration(moon.nextNewDur, tr)}
            </span>
          </div>
        </div>

        <div class="pt-4 border-t border-gold-500/20 text-left">
          <h4 class="font-display text-xs uppercase tracking-widest text-gold-400 mb-1.5">${tr.ritualTip}</h4>
          <p class="text-sm text-purple-100/85 leading-relaxed">${phaseData.focus[store.lang]}</p>
        </div>
      </div>

      <div class="gold-card rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div class="flex items-center justify-between">
          <h3 class="font-display text-sm uppercase tracking-widest text-gold-300">${timelineTitle}</h3>
          <span class="text-[11px] text-purple-300/70">29.5 ${tr.daysShort}</span>
        </div>
        <div class="grid grid-cols-4 sm:grid-cols-8 gap-2 pt-1">${timelineHtml}</div>
      </div>
    </section>
  `;
}

export function bindMoonEvents() {}
