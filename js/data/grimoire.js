export const CANDLE_COLORS = [
  {
    color: "#f8fafc",
    name: { sv: "Vit", en: "White" },
    uses: { sv: "Rening, frid, klarhet, sanning och universell ersättare för alla andra färger.", en: "Cleansing, peace, clarity, truth, and universal substitute for any other color." }
  },
  {
    color: "#1e1b2e",
    name: { sv: "Svart", en: "Black" },
    uses: { sv: "Beskydd, avvärjning, skuggarbete, kapa energiband och absorbera tung energi.", en: "Protection, banishing, shadow work, cord-cutting, and absorbing heavy energy." }
  },
  {
    color: "#d4af37",
    name: { sv: "Guld / Gul", en: "Gold / Yellow" },
    uses: { sv: "Framgång, solkraft, självförtroende, fokus, studier, glädje och överflöd.", en: "Success, solar power, confidence, focus, study, joy, and abundance." }
  },
  {
    color: "#9333ea",
    name: { sv: "Lila", en: "Purple" },
    uses: { sv: "Intuition, spådom/tarot, visdom, andlig kontakt och drömmagi.", en: "Intuition, divination/tarot, wisdom, spiritual connection, and dream work." }
  },
  {
    color: "#16a34a",
    name: { sv: "Grön", en: "Green" },
    uses: { sv: "Ekonomi, tillväxt, tur, läkning, naturkontakt och nya möjligheter.", en: "Prosperity, growth, luck, healing, nature connection, and fresh opportunities." }
  },
  {
    color: "#dc2626",
    name: { sv: "Röd", en: "Red" },
    uses: { sv: "Mod, passion, viljestyrka, vitalitet, handlingskraft och starkt beskydd.", en: "Courage, passion, willpower, vitality, decisive action, and fierce protection." }
  },
  {
    color: "#ec4899",
    name: { sv: "Rosa", en: "Pink" },
    uses: { sv: "Självkärlek, vänskap, medkänsla, harmoni i hemmet och mjuk romans.", en: "Self-love, friendship, compassion, harmony at home, and tender romance." }
  },
  {
    color: "#2563eb",
    name: { sv: "Blå", en: "Blue" },
    uses: { sv: "Lugn, ärlig kommunikation, sömn, känslomässig läkning och tålamod.", en: "Calm, honest communication, sleep, emotional healing, and patience." }
  },
  {
    color: "#ea580c",
    name: { sv: "Orange", en: "Orange" },
    uses: { sv: "Kreativitet, framåtanda, attraktion, nya vägar och att bryta stagnation.", en: "Creativity, momentum, attraction, road-opening, and breaking stagnation." }
  }
];

export const HERBS_DATA = [
  {
    name: { sv: "Rosmarin", en: "Rosemary" },
    element: { sv: "Eld", en: "Fire" },
    uses: { sv: "Rening, beskydd, minne, klarhet och universell ersättare för många andra örter.", en: "Cleansing, protection, memory, clarity, and universal substitute for many herbs." },
    safety: { sv: "Säker som krydda/rökelse; undvik koncentrerad eterisk olja nära småbarn och katter.", en: "Safe culinary/smoke herb; avoid concentrated essential oil around small children and cats." }
  },
  {
    name: { sv: "Lavendel", en: "Lavender" },
    element: { sv: "Luft", en: "Air" },
    uses: { sv: "Lugn, djup sömn, frid, självkärlek och mjuk rening av hemmet.", en: "Calm, restful sleep, peace, self-love, and gentle home cleansing." },
    safety: { sv: "Obs: Eterisk lavendelolja och större mängder växt kan vara skadligt för katter.", en: "Note: Lavender essential oil and large amounts of the plant can be toxic to cats." }
  },
  {
    name: { sv: "Lagerblad", en: "Bay Laurel" },
    element: { sv: "Eld", en: "Fire" },
    uses: { sv: "Manifestation, framgång, visdom och önskningar (skriv intention på bladet och bränn säkert i eldfast skål).", en: "Manifestation, success, wisdom, and wishes (write an intention on a leaf and burn safely in a fireproof bowl)." },
    safety: { sv: "Säkert att bränna med god ventilation; hela blad ska inte sväljas.", en: "Safe to burn with good ventilation; do not swallow whole leaves." }
  },
  {
    name: { sv: "Kanel", en: "Cinnamon" },
    element: { sv: "Eld", en: "Fire" },
    uses: { sv: "Snabbhet, överflöd, värme, beskydd och att ge extra fart åt en intention.", en: "Speed, prosperity, warmth, protection, and accelerating an intention." },
    safety: { sv: "Kan irritera hud/slemhinnor i koncentrerad form; håll borta från husdjurs nosar.", en: "Can irritate skin/airways in concentrated form; keep away from pets' noses." }
  },
  {
    name: { sv: "Gråbo (Mugwort)", en: "Mugwort" },
    element: { sv: "Jord / Luft", en: "Earth / Air" },
    uses: { sv: "Drömmagi, intuition, tarotläsning, astral resor och beskydd under natten.", en: "Dreamwork, intuition, tarot reading, liminal work, and nighttime protection." },
    safety: { sv: "Undvik helt vid graviditet. Allergiker mot gråbo/korgblommiga bör undvika rök och te.", en: "Avoid completely during pregnancy. Those with ragweed/mugwort allergies should avoid smoke and tea." }
  },
  {
    name: { sv: "Basilika", en: "Basil" },
    element: { sv: "Eld", en: "Fire" },
    uses: { sv: "Välstånd, hemfrid, värme, mod och att välkomna god energi i köket.", en: "Prosperity, home harmony, warmth, courage, and welcoming good energy in the kitchen." },
    safety: { sv: "Säker vardagsört i matlagning och på altare.", en: "Safe everyday culinary and altar herb." }
  },
  {
    name: { sv: "Kamomill", en: "Chamomile" },
    element: { sv: "Vatten", en: "Water" },
    uses: { sv: "Lugn, läkning, tur, pengar och att stilla oro innan läggdags.", en: "Peace, healing, luck, prosperity, and easing anxiety before sleep." },
    safety: { sv: "Mild ört; kan ge reaktion hos personer med svår allergi mot korgblommiga växter.", en: "Gentle herb; may trigger reactions in those severely allergic to ragweed/daisies." }
  },
  {
    name: { sv: "Salt (Havssalt / Svart salt)", en: "Salt (Sea Salt / Black Salt)" },
    element: { sv: "Jord", en: "Earth" },
    uses: { sv: "Grundläggande beskydd, gränssättning och rening av utrymmen.", en: "Foundational protection, boundary-setting, and space cleansing." },
    safety: { sv: "Sprid aldrig salt i naturen eller i jorden (dödar växter och mikroliv).", en: "Never pour salt into nature or soil (harms plants and soil life)." }
  }
];

export const WHEEL_OF_THE_YEAR = [
  { date: "31 okt – 1 nov", name: { sv: "Samhain", en: "Samhain" }, theme: { sv: "Förfäder, avslut, spådom och häxans nyår.", en: "Ancestors, endings, divination, and the Witches' New Year." } },
  { date: "20–23 dec", name: { sv: "Yule (Vintersolståndet)", en: "Yule (Winter Solstice)" }, theme: { sv: "Ljusets återkomst, vila, värme och hopp i mörkret.", en: "Return of the light, rest, warmth, and hope in the dark." } },
  { date: "1–2 feb", name: { sv: "Imbolc", en: "Imbolc" }, theme: { sv: "Rening, första gnistan av vår, Brigids eld och nya frön.", en: "Cleansing, first spark of spring, Brigid's flame, and fresh seeds." } },
  { date: "19–22 mar", name: { sv: "Ostara (Vårdagjämningen)", en: "Ostara (Spring Equinox)" }, theme: { sv: "Balans mellan ljus och mörker, nystart och tillväxt.", en: "Balance of light and dark, fresh starts, and growth." } },
  { date: "30 apr – 1 maj", name: { sv: "Beltane", en: "Beltane" }, theme: { sv: "Livskraft, passion, glädje, kreativitet och försommarens eld.", en: "Vitality, passion, joy, creativity, and early summer fire." } },
  { date: "20–22 jun", name: { sv: "Litha (Sommarsolståndet)", en: "Litha (Summer Solstice)" }, theme: { sv: "Årets ljusaste dag, kraft, firande och tacksamhet.", en: "Longest day of the year, peak power, celebration, and gratitude." } },
  { date: "1 aug", name: { sv: "Lughnasadh / Lammas", en: "Lughnasadh / Lammas" }, theme: { sv: "Första skörden, hantverk, bröd och att hedra sitt arbete.", en: "First harvest, craft, bread, and honoring your hard work." } },
  { date: "21–24 sep", name: { sv: "Mabon (Höstdagjämningen)", en: "Mabon (Autumn Equinox)" }, theme: { sv: "Andra skörden, balans, tacksamhet och förberedelse inför mörkret.", en: "Second harvest, balance, gratitude, and preparing for winter." } }
];

export const RITUALS_DATA = [
  {
    title: { sv: "Nymåne-intentioner", en: "New Moon Intentions" },
    moonPhase: { sv: "Nymåne", en: "New Moon" },
    steps: {
      sv: "Tänd ett vitt eller lila ljus och ta tre lugna andetag. Skriv ner 1–3 konkreta intentioner för kommande måncykel i nutid. Dra ett tarotkort som visar vilken energi som bäst stöttar dig dit.",
      en: "Light a white or purple candle and take three slow breaths. Write down 1–3 concrete intentions for the upcoming lunar cycle in the present tense. Draw one tarot card to see which energy best supports you."
    }
  },
  {
    title: { sv: "Fullmåne-rensning & släpp", en: "Full Moon Release" },
    moonPhase: { sv: "Fullmåne", en: "Full Moon" },
    steps: {
      sv: "Lägg dina kristaller eller din kortlek vid fönstret i månljuset. Skriv ner vanor, tankar eller oro du vill lämna bakom dig på en papperslapp och riv sönder den (eller bränn säkert i en eldfast skål).",
      en: "Place your crystals or deck on a windowsill under the moonlight. Write habits, thoughts, or worries you want to leave behind on a piece of paper and tear it up (or burn safely in a fireproof bowl)."
    }
  },
  {
    title: { sv: "Rening av tarotlek", en: "Tarot Deck Cleansing" },
    moonPhase: { sv: "Alla faser", en: "Any Phase" },
    steps: {
      sv: "Knacka lätt tre gånger på kortleken för att bryta gammal energi, för leken genom rosmarinrök eller lägg en bit selenit ovanpå över natten. Sortera korten i ordning om leken känns spretig.",
      en: "Tap the deck gently three times to reset lingering energy, pass it through rosemary smoke, or rest selenite on top overnight. Reorder the cards if the deck feels scattered."
    }
  },
  {
    title: { sv: "Första i månaden – Kanelritual", en: "First of the Month – Cinnamon Ritual" },
    moonPhase: { sv: "1:a i månaden", en: "1st of the Month" },
    steps: {
      sv: "Ställ dig vid ytterdörren (öppen inåt), lägg en nypa malen kanel i handflatan och blås in den över tröskeln in i hemmet med intentionen: 'När kanelen blåser in, blåser välstånd och värme in i detta hem.'",
      en: "Stand at your front doorway facing inside, place a pinch of ground cinnamon in your palm, and blow it across the threshold with the intention: 'When this cinnamon blows, prosperity and warmth enter this home.'"
    }
  },
  {
    title: { sv: "Avtagande månens städritual", en: "Waning Moon Reset" },
    moonPhase: { sv: "Avtagande måne", en: "Waning Moon" },
    steps: {
      sv: "Vädra rummet, plocka undan på din läggningsplats och torka av ytan med ljummet vatten. Avsluta med att skriva ner tre saker du är tacksam för innan nästa måncykel börjar.",
      en: "Open a window, clear your reading space, and wipe down the surface with warm water. Close by writing down three things you are grateful for before the next cycle begins."
    }
  }
];
