import { ZODIAC_SIGNS } from "../data/cosmic-data.js";

function norm360(deg) {
  return ((deg % 360) + 360) % 360;
}

export function calculateBirthChart(dateStr, timeStr, cityObj) {
  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;
  const [year, month, day] = dateStr.split("-").map(Number);
  const [hh, mm] = (timeStr || "12:00").split(":").map(Number);

  const tz = cityObj?.tz ?? 1;
  const lat = cityObj?.lat ?? 59.33;
  const lon = cityObj?.lon ?? 18.07;

  const utcMs = Date.UTC(year, month - 1, day, hh - tz, mm, 0);
  const JD = utcMs / 86400000 + 2440587.5;
  const D = JD - 2451545.0;

  // Sol
  const gSun = norm360(357.529 + 0.98560028 * D) * DEG;
  const qSun = norm360(280.459 + 0.98564736 * D);
  const sunLon = norm360(qSun + 1.915 * Math.sin(gSun) + 0.020 * Math.sin(2 * gSun));

  // Måne
  const lMoon = norm360(218.316 + 13.176396 * D);
  const mMoon = norm360(134.963 + 13.064993 * D) * DEG;
  const moonLon = norm360(lMoon + 6.289 * Math.sin(mMoon));

  // Ascendent (Rising) baserad på lokal stjärntid + födelseortens koordinater
  const gmst = norm360(280.46061837 + 360.98564736629 * D);
  const lstRad = norm360(gmst + lon) * DEG;
  const eps = 23.4393 * DEG;
  const latRad = lat * DEG;
  const ascRad = Math.atan2(
    Math.cos(lstRad),
    -(Math.sin(lstRad) * Math.cos(eps) + Math.tan(latRad) * Math.sin(eps))
  );
  const risingLon = norm360(ascRad * RAD);

  // Geocentriska planeter (Merkurius, Venus, Mars)
  const helioPos = (a, L0, n, e, w) => {
    const M = norm360(L0 + n * D - w) * DEG;
    const L = norm360(L0 + n * D + (2 * e * RAD) * Math.sin(M)) * DEG;
    const r = a * (1 - e * Math.cos(M));
    return { x: r * Math.cos(L), y: r * Math.sin(L) };
  };

  const earth = helioPos(1.000, 100.464, 0.9856076686, 0.0167, 102.937);
  const geoLon = (planet) => norm360(Math.atan2(planet.y - earth.y, planet.x - earth.x) * RAD);

  const mercuryLon = geoLon(helioPos(0.387, 252.251, 4.09233445, 0.2056, 77.456));
  const venusLon = geoLon(helioPos(0.723, 181.979, 1.60213034, 0.0068, 131.564));
  const marsLon = geoLon(helioPos(1.524, 355.433, 0.52403295, 0.0934, 336.060));

  const toSign = (deg) => ({
    sign: ZODIAC_SIGNS[Math.floor(norm360(deg) / 30) % 12],
    degree: Math.floor(norm360(deg) % 30)
  });

  return {
    sun: toSign(sunLon),
    moon: toSign(moonLon),
    rising: toSign(risingLon),
    mercury: toSign(mercuryLon),
    venus: toSign(venusLon),
    mars: toSign(marsLon)
  };
}

export function getPlacementDescription(planetKey, signObj, lang = "sv") {
  if (!signObj) return "";
  const isSv = lang === "sv";
  const sName = signObj.name[lang];
  const elem = signObj.element[lang].toLowerCase();
  const ruler = signObj.ruler[lang];
  const traits = signObj.traits[lang];
  const love = signObj.love[lang];
  const drive = signObj.drive[lang];

  const elementStyleSv = {
    eld: "Med eld-elementet uttrycks detta med värme, direkt energi och stark inre gnista.",
    jord: "Jord-elementet gör att energin landar stadigt i praktisk verklighet, tålamod och lojalitet.",
    luft: "Luft-elementet färgar placeringen med nyfikenhet, skärpa och ett behov av mental stimulans.",
    vatten: "Vatten-elementet ger stort djup, stark intuition och en känslomässig resonans under ytan."
  };
  const elementStyleEn = {
    fire: "Through the Fire element, this expresses itself with warmth, directness, and bold initiative.",
    earth: "The Earth element grounds this energy in steady action, patience, and lasting loyalty.",
    air: "The Air element infuses this placement with curiosity, mental clarity, and a love of ideas.",
    water: "The Water element brings deep intuition, emotional nuance, and strong undercurrents."
  };

  const elemNote = isSv ? (elementStyleSv[elem] || "") : (elementStyleEn[elem] || "");

  if (planetKey === "sun") {
    return isSv
      ? `Solen i ${sName} visar din grundläggande identitet, din livskraft och vad som får dig att känna dig mest levande. Du bär en kärna som är ${traits.toLowerCase()} ${elemNote} Styrd av ${ruler} växer du som mest när du vågar stå stadigt i just den här energin.`
      : `Sun in ${sName} reflects your core identity, vitality, and what makes you feel most alive. At your center you are ${traits.toLowerCase()} ${elemNote} Ruled by ${ruler}, you thrive when leaning fully into this energy.`;
  }
  if (planetKey === "moon") {
    return isSv
      ? `Månen i ${sName} avslöjar hur du känner på djupet, vad du behöver för att känna dig trygg och hur du reagerar instinktivt. Ditt inre känsloliv präglas av en energi som är ${traits.toLowerCase()} ${elemNote} När livet blir stressigt laddar du bäst genom att hedra just dessa behov.`
      : `Moon in ${sName} reveals your emotional landscape, what brings you safety, and how you react instinctively. Your inner world is ${traits.toLowerCase()} ${elemNote} During stressful times, honoring these emotional needs restores your balance.`;
  }
  if (planetKey === "rising") {
    return isSv
      ? `Ascendenten (Rising) i ${sName} är det första intryck du ger omvärlden och den lins du möter nya situationer genom. Utåt uppfattas du ofta som ${traits.toLowerCase()} ${elemNote} Eftersom ${ruler} styr din ascendent spelar dess tema en extra viktig roll i din livsresa.`
      : `Ascendant (Rising) in ${sName} shapes your first impression and the lens through which you meet new experiences. Others often experience you as ${traits.toLowerCase()} ${elemNote} With ${ruler} ruling your chart, its themes play a key role in your path.`;
  }
  if (planetKey === "mercury") {
    return isSv
      ? `Merkurius i ${sName} styr hur du tänker, bearbetar information, löser problem och kommunicerar med andra. Ditt sätt att resonera och uttrycka dig är ${traits.toLowerCase()} ${elemNote} Du trivs i samtal som matchar det här tempot.`
      : `Mercury in ${sName} governs how you think, process information, solve problems, and communicate. Your mental style is ${traits.toLowerCase()} ${elemNote} You thrive in conversations that match this rhythm.`;
  }
  if (planetKey === "venus") {
    return isSv
      ? `Venus i ${sName} visar hur du älskar, vad du dras till och hur du skapar närhet och skönhet i livet. I relationer söker och ger du: ${love.toLowerCase()} ${elemNote} Det här märks även i din smak, estetik och vad du värdesätter mest i vardagen.`
      : `Venus in ${sName} shows how you love, what attracts you, and how you cultivate closeness and beauty. In relationships you value: ${love.toLowerCase()} ${elemNote} This also shapes your aesthetic taste and what brings you genuine pleasure.`;
  }
  if (planetKey === "mars") {
    return isSv
      ? `Mars i ${sName} beskriver din drivkraft, hur du tar dig an mål, hanterar konflikter och kanaliserar din passion. Ditt sätt att agera kännetecknas av: ${drive.toLowerCase()} ${elemNote} När du riktar den här kraften medvetet blir du svårstoppad.`
      : `Mars in ${sName} describes your drive, how you pursue goals, handle conflict, and channel passion. Your action style is marked by: ${drive.toLowerCase()} ${elemNote} When directed with intention, this energy becomes a major asset.`;
  }

  return `${traits} ${elemNote}`;
}
