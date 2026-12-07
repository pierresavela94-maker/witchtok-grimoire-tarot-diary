import { TAROT_MAJOR } from "../data/tarot-major.js";
import { TAROT_MINOR } from "../data/tarot-minor.js";

export const FULL_DECK = [...TAROT_MAJOR, ...TAROT_MINOR];

export const SPREAD_PRESETS = {
  time: {
    sv: { name: "Dåtid • Nutid • Framtid", labels: ["Dåtid", "Nutid", "Framtid"] },
    en: { name: "Past • Present • Future", labels: ["Past", "Present", "Future"] }
  },
  advice: {
    sv: { name: "Situation • Utmaning • Råd", labels: ["Situation", "Utmaning", "Råd"] },
    en: { name: "Situation • Challenge • Advice", labels: ["Situation", "Challenge", "Advice"] }
  },
  mind: {
    sv: { name: "Tanke • Känsla • Handling", labels: ["Tanke", "Känsla", "Handling"] },
    en: { name: "Mind • Heart • Action", labels: ["Mind", "Heart", "Action"] }
  },
  none: {
    sv: { name: "Fria positioner", labels: [] },
    en: { name: "Free positions", labels: [] }
  }
};

export function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function getPositionLabel(idx, drawLength, spreadPreset, lang = "sv") {
  const isSv = lang === "sv";
  if (drawLength === 3) {
    const label = SPREAD_PRESETS[spreadPreset]?.[lang]?.labels?.[idx];
    if (label) return label;
  }
  return isSv ? `Kort ${idx + 1}` : `Card ${idx + 1}`;
}

export function getSuitLabel(cardId = "", lang = "sv") {
  const isSv = lang === "sv";
  const prefix = cardId.split("-")[0];
  const map = {
    maj: isSv ? "Stora Arkanan" : "Major Arcana",
    wan: isSv ? "Lilla Arkanan • Stavar" : "Minor Arcana • Wands",
    cup: isSv ? "Lilla Arkanan • Bägare" : "Minor Arcana • Cups",
    swo: isSv ? "Lilla Arkanan • Svärd" : "Minor Arcana • Swords",
    pen: isSv ? "Lilla Arkanan • Mynt" : "Minor Arcana • Pentacles"
  };
  return map[prefix] || "Tarot";
}

export function getYesNoLabel(yesNo, lang = "sv") {
  const isSv = lang === "sv";
  if (yesNo === "yes") return isSv ? "Ja" : "Yes";
  if (yesNo === "no") return isSv ? "Nej" : "No";
  return isSv ? "Kanske" : "Maybe";
}

export function inferEntrySpreadType(entry) {
  if (entry.spreadType) return entry.spreadType;
  if (!entry.cards || entry.cards.length <= 1) return "single";
  if (entry.cards.length === 3) {
    const firstPos = (entry.cards[0]?.position || "").toLowerCase();
    if (firstPos === "dåtid" || firstPos === "past") return "time";
    if (firstPos === "situation") return "advice";
    if (firstPos === "tanke" || firstPos === "mind") return "mind";
  }
  return "none";
}

const SUIT_THEMES = {
  wan: {
    sv: "Stavar handlar om drivkraft, passion, kreativitet, vilja och hur du omsätter inspiration i handling.",
    en: "Wands govern drive, passion, creativity, willpower, and how you turn inspiration into action."
  },
  cup: {
    sv: "Bägare speglar känslolivet, relationer, intuition, empati och vad som ger ditt hjärta näring.",
    en: "Cups reflect emotions, relationships, intuition, empathy, and what nourishes your heart."
  },
  swo: {
    sv: "Svärd rör tankar, kommunikation, sanning, klarsyn och hur du hanterar mentala utmaningar och beslut.",
    en: "Swords concern thoughts, communication, truth, clarity, and how you navigate mental challenges and decisions."
  },
  pen: {
    sv: "Mynt står för det praktiska: arbete, ekonomi, hälsa, hem, trygghet och långsiktigt byggande.",
    en: "Pentacles represent the tangible world: work, finances, health, home, stability, and steady growth."
  }
};

const RANK_NOTES = {
  sv: {
    1: "Ess bär fröet till en ny början och ren, koncentrerad potential inom detta område.",
    2: "Två handlar om balans, möten, partnerskap eller ett vägskäl där du behöver välja riktning.",
    3: "Tre symboliserar första växtkraften, skapande, samarbete och att se något ta form.",
    4: "Fyra står för stabilitet, struktur, trygghet och behovet av en stadig grund.",
    5: "Fem markerar friktion, förändring eller en prövning som skakar om för att skapa utveckling.",
    6: "Sex för med sig harmoni, utbyte, läkning och återvunnen balans efter utmaning.",
    7: "Sju bjuder in till eftertanke, strategi, mod och att pröva sin inre övertygelse.",
    8: "Åtta handlar om rörelse, flit, fokus och att bemästra eller förändra ett mönster.",
    9: "Nio visar mognad nära mållinjen – skörd, styrka eller djup insikt inför sista steget.",
    10: "Tio representerar fullbordan och kulmen på en cykel innan nästa kapitel börjar.",
    11: "Page visar nyfikenhet, lärande, ett nytt budskap eller en lekfull, öppen inställning.",
    12: "Riddare står för fart, engagemang och aktiv rörelse mot ett mål.",
    13: "Drottning speglar inre mognad, närvaro och att förkroppsliga energin med självklarhet.",
    14: "Kung representerar ledarskap, överblick, ansvar och att styra energin utåt i världen."
  },
  en: {
    1: "Aces carry the seed of a new beginning and pure, concentrated potential in this area.",
    2: "Twos focus on balance, partnership, or a crossroads where a choice is needed.",
    3: "Threes symbolize initial growth, creativity, collaboration, and seeing ideas take shape.",
    4: "Fours represent stability, structure, security, and laying a solid foundation.",
    5: "Fives bring friction, change, or a test that shakes things up to spark growth.",
    6: "Sixes bring harmony, exchange, healing, and restored balance after challenge.",
    7: "Sevens invite reflection, strategy, courage, and testing your inner conviction.",
    8: "Eights center on momentum, diligence, focus, and mastering or shifting a pattern.",
    9: "Nines show maturity near the finish line—harvest, resilience, or deep insight.",
    10: "Tens represent completion and the culmination of a cycle before a new chapter begins.",
    11: "Pages signal curiosity, learning, a fresh message, or an open-minded start.",
    12: "Knights embody speed, commitment, and active movement toward a goal.",
    13: "Queens reflect inner mastery, presence, and embodying this energy naturally.",
    14: "Kings represent leadership, perspective, responsibility, and directing energy outward."
  }
};

export function getDetailedCardInfo(card, reversed, lang = "sv") {
  const isSv = lang === "sv";
  const [prefix, numStr] = card.id.split("-");
  const num = parseInt(numStr, 10);
  const core = reversed ? card.reversed[lang] : card.upright[lang];

  const orientationNote = reversed
    ? (isSv
        ? "Eftersom kortet ligger upp-och-ned pekar energin ofta inåt, känns blockerad eller vill uppmärksamma något du håller tillbaka."
        : "Because this card is reversed, its energy often turns inward, feels blocked, or highlights something being resisted.")
    : (isSv
        ? "I rättvänt läge flödar kortets energi öppet och direkt – se det som en tydlig signal om vad som är aktivt runt dig just nu."
        : "Upright, this card's energy flows openly and directly—take it as a clear signal of what is active around you right now.");

  let deeper = "";
  if (card.arcana === "major") {
    deeper = `${card.archetype?.[lang] || ""} ${orientationNote}`.trim();
  } else {
    const suitTheme = SUIT_THEMES[prefix]?.[lang] || "";
    const rankText = RANK_NOTES[lang]?.[num] || "";
    deeper = `${suitTheme} ${rankText} ${orientationNote}`.trim();
  }

  const reflection = reversed
    ? (isSv
        ? "Var i ditt liv märker du motstånd mot just den här energin, och vilket litet steg skulle lätta på trycket?"
        : "Where in your life do you feel resistance to this energy, and what small step would ease the tension?")
    : (isSv
        ? "Hur kan du medvetet använda den här energin under de närmaste dagarna för att komma närmare det du vill?"
        : "How can you consciously work with this energy over the next few days to move closer to what you want?");

  const elementText = `${card.element[lang]} • ${card.astrology[lang]}`;

  return {
    element: elementText,
    yesNo: getYesNoLabel(card.yesNo, lang),
    core,
    deeper,
    reflection
  };
}
