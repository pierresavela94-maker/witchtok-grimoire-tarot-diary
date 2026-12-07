export const PHASE_ORDER = [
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

export function formatDuration(dur, trMoon) {
  if (dur.days > 0) return `${dur.days} ${trMoon.daysShort} ${dur.hours} ${trMoon.hoursShort}`;
  return `${dur.hours} ${trMoon.hoursShort} ${dur.minutes} ${trMoon.minsShort}`;
}

export function getMoonInfo(date = new Date()) {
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

function buildMoonLitPath(cx, cy, r, phaseRatio) {
  const p = ((phaseRatio % 1) + 1) % 1;
  if (p < 0.015 || p > 0.985) return "";
  if (p > 0.485 && p < 0.515) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;
  }
  const cosVal = Math.cos(p * 2 * Math.PI);
  const rx = Math.max(0.1, Math.abs(cosVal) * r);
  const isWaxing = p < 0.5;
  const outerSweep = isWaxing ? 1 : 0;
  const innerSweep = isWaxing ? (cosVal > 0 ? 0 : 1) : (cosVal < 0 ? 0 : 1);
  return `M ${cx} ${cy - r} A ${r} ${r} 0 0 ${outerSweep} ${cx} ${cy + r} A ${rx.toFixed(2)} ${r} 0 0 ${innerSweep} ${cx} ${cy - r} Z`;
}

export function getMoonOrbSVG(phaseRatio, illumination) {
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
      <circle cx="90" cy="90" r="82" fill="url(#moonHaloGrad)"/>
      <circle cx="90" cy="90" r="76" fill="none" stroke="url(#moonRingGrad)" stroke-width="0.9" opacity="0.55"/>
      <circle cx="90" cy="90" r="68" fill="none" stroke="#d4af37" stroke-width="0.7" stroke-dasharray="2.5 4" opacity="0.5"/>
      <path d="M90 8v10 M90 162v10 M8 90h10 M162 90h10" stroke="#e6c365" stroke-width="1.2" stroke-linecap="round" opacity="0.75"/>
      <polygon points="32,32 34,37 39,39 34,41 32,46 30,41 25,39 30,37" fill="#f5df98" opacity="0.8"/>
      <polygon points="148,32 150,37 155,39 150,41 148,46 146,41 141,39 146,37" fill="#f5df98" opacity="0.8"/>
      <circle cx="34" cy="146" r="1.8" fill="#fde047" opacity="0.75"/>
      <circle cx="146" cy="146" r="1.8" fill="#fde047" opacity="0.75"/>
      <circle cx="90" cy="90" r="50" fill="#120821" stroke="url(#moonRingGrad)" stroke-width="1.8"/>
      ${litPath ? `<path d="${litPath}" fill="url(#moonLitGrad)"/>` : ""}
      <circle cx="90" cy="90" r="46" fill="none" stroke="#f5df98" stroke-width="0.5" opacity="0.35"/>
      <circle cx="74" cy="74" r="7" fill="none" stroke="#b38b22" stroke-width="0.7" opacity="0.35"/>
      <circle cx="106" cy="82" r="4.5" fill="none" stroke="#b38b22" stroke-width="0.7" opacity="0.32"/>
      <circle cx="84" cy="108" r="5.5" fill="none" stroke="#b38b22" stroke-width="0.7" opacity="0.32"/>
      <circle cx="102" cy="106" r="2.5" fill="none" stroke="#b38b22" stroke-width="0.7" opacity="0.3"/>
      <circle cx="90" cy="90" r="50" fill="none" stroke="url(#moonRingGrad)" stroke-width="1.8"/>
    </svg>
  `;
}

export function getMoonPhaseIconSVG(phaseKey, sizeClass = "w-6 h-6") {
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
