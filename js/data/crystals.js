export const CRYSTAL_CARE_GUIDE = {
  ethicsNote: {
    sv: "Etik & öppna praktiker: Välj gärna öppna örter som rosmarin, ceder, en, lavendel, kanel eller gråbo för rökelse. Vit salvia (Salvia apiana) och Palo Santo är kopplade till stängda urfolkstraditioner och ofta överexploaterade.",
    en: "Ethics & Open Practices: Consider open-practice herbs like rosemary, cedar, juniper, lavender, cinnamon, or mugwort for smoke cleansing. White sage (Salvia apiana) and Palo Santo are tied to closed Indigenous traditions and often overharvested."
  },
  cleansing: [
    {
      title: { sv: "Rökelse (Rosmarin, Ceder, Lavendel, Gråbo)", en: "Smoke Cleansing (Rosemary, Cedar, Lavender, Mugwort)" },
      desc: {
        sv: "För kristallen långsamt genom röken i 20–30 sekunder med intentionen att gammal, stagnerad energi lämnar stenen. Säker metod för alla kristaller.",
        en: "Pass the crystal slowly through smoke for 20–30 seconds with the intention to clear stagnant energy. Safe for every crystal."
      }
    },
    {
      title: { sv: "Selenitplatta eller Selenitstav", en: "Selenite Plate or Wand" },
      desc: {
        sv: "Lägg dina kristaller ovanpå eller intill en bit selenit i minst 4–6 timmar (eller över natten). Selenit tömmer och neutraliserar andra stenar utan att själv behöva renas.",
        en: "Rest your crystals on or beside selenite for 4–6 hours (or overnight). Selenite clears other stones without needing cleansing itself."
      }
    },
    {
      title: { sv: "Ljud (Klangskål, klocka eller stämgaffel)", en: "Sound (Singing Bowl, Bell, or Tuning Fork)" },
      desc: {
        sv: "Ljudvibrationer bryter upp tung energi på djupet. Perfekt om du vill rena många kristaller eller ett helt altare samtidigt.",
        en: "Sound vibrations break up stagnant energy deeply. Ideal for cleansing multiple crystals or an entire altar at once."
      }
    },
    {
      title: { sv: "Rinnande vatten (Endast Mohs ≥ 6 & ej metall/porös)", en: "Running Water (Mohs ≥ 6 & non-porous/non-metallic only)" },
      desc: {
        sv: "Skölj under kallt rinnande vatten i 30 sekunder. Undvik vatten på porösa, mjuka eller metallhaltiga stenar som Selenit, Malakit, Pyrit, Fluorit, Kyanit, Celestit och Lapis Lazuli.",
        en: "Rinse under cool running water for 30 seconds. Avoid water on porous, soft, or metallic stones like Selenite, Malachite, Pyrite, Fluorite, Kyanite, Celestite, and Lapis Lazuli."
      }
    },
    {
      title: { sv: "Torrt brunt ris eller jordning", en: "Dry Brown Rice or Earth" },
      desc: {
        sv: "Lägg stenen i en skål med torrt brunt ris (eller på jord i en blomkruka) över natten för att dra ut tung energi. Släng riset efteråt.",
        en: "Place the stone in a bowl of dry brown rice (or potted soil) overnight to absorb heavy energy. Discard the rice afterward."
      }
    }
  ],
  charging: [
    {
      title: { sv: "Fullmåne- och nymåneljus", en: "Full Moon & New Moon Light" },
      desc: {
        sv: "Placera kristallerna på fönsterbrädan över natten. Fullmåne ger maximal kraft och klarhet; nymåne passar för nya intentioner. Säkert för alla stenar.",
        en: "Place crystals on a windowsill overnight. Full Moon brings peak power and clarity; New Moon suits fresh intentions. Safe for all stones."
      }
    },
    {
      title: { sv: "Solljus (Obs – många kvartsstenar bleks)", en: "Sunlight (Note: many quartz stones fade)" },
      desc: {
        sv: "15–30 minuter i mjukt morgonljus laddar eldiga stenar som Karneol och Tigeröga. Undvik direkt sol för Ametist, Rosenkvarts, Fluorit, Citrin och Rökkvarts då färgen bleks.",
        en: "15–30 minutes of gentle morning sun charges fiery stones like Carnelian and Tiger's Eye. Avoid direct sun for Amethyst, Rose Quartz, Fluorite, Citrine, and Smoky Quartz as colors fade."
      }
    },
    {
      title: { sv: "Bergkristallkluster", en: "Clear Quartz Cluster" },
      desc: {
        sv: "Lägg stenen på ett större kluster av bergkristall i ett par timmar för att förstärka och väcka dess naturliga vibration.",
        en: "Rest your stone on a larger Clear Quartz cluster for a few hours to amplify and recharge its natural vibration."
      }
    },
    {
      title: { sv: "Intention & Andetag", en: "Intention & Breath" },
      desc: {
        sv: "Håll den renade kristallen mellan handflatorna, blunda, ta tre lugna andetag och formulera tydligt vad du vill att stenen ska stötta dig med.",
        en: "Hold the cleansed crystal between your palms, close your eyes, take three slow breaths, and clearly state what you want the stone to support."
      }
    }
  ]
};

export const CRYSTALS_DATA = [
  {
    name: { sv: "Ametist", en: "Amethyst" },
    mohs: "7",
    keywords: { sv: "Intuition • Lugn • Drömmar", en: "Intuition • Calm • Dreams" },
    element: { sv: "Luft & Vatten", en: "Air & Water" },
    chakra: { sv: "Tredje ögat & Krona", en: "Third Eye & Crown" },
    waterSafe: true,
    sunSafe: false,
    toxicity: null,
    description: {
      sv: "Stöttar stillhet, klara drömmar, stresslindring och djupare fokus vid tarotläggningar och meditation.",
      en: "Supports stillness, lucid dreams, stress relief, and deeper focus during tarot readings and meditation."
    },
    cleanse: { sv: "Rökelse, selenit, ljud eller kort sköljning i kallt vatten.", en: "Smoke, selenite, sound, or a brief rinse in cool water." },
    charge: { sv: "Månljus eller bergkristallkluster. Undvik stark sol som bleker den lila färgen.", en: "Moonlight or Clear Quartz cluster. Avoid direct sunlight as it fades the purple." }
  },
  {
    name: { sv: "Bergkristall", en: "Clear Quartz" },
    mohs: "7",
    keywords: { sv: "Klarhet • Förstärkning • Fokus", en: "Clarity • Amplification • Focus" },
    element: { sv: "Alla element", en: "All Elements" },
    chakra: { sv: "Alla chakran (Krona)", en: "All Chakras (Crown)" },
    waterSafe: true,
    sunSafe: true,
    toxicity: null,
    description: {
      sv: "En universell förstärkare som renar energi, skärper intentioner och höjer kraften hos andra kristaller.",
      en: "A master amplifier that clears energy, sharpens intentions, and boosts nearby crystals."
    },
    cleanse: { sv: "Vatten, rökelse, ljud eller selenit.", en: "Water, smoke, sound, or selenite." },
    charge: { sv: "Månljus eller kort morgonsol (lämna inte klotformad kvarts i direkt sol p.g.a. brandrisk).", en: "Moonlight or brief morning sun (avoid leaving quartz spheres in direct sun due to fire risk)." }
  },
  {
    name: { sv: "Selenit (Satängspat)", en: "Selenite (Satin Spar)" },
    mohs: "2",
    keywords: { sv: "Rening • Frid • Hög vibration", en: "Cleansing • Peace • High Vibration" },
    element: { sv: "Luft", en: "Air" },
    chakra: { sv: "Krona", en: "Crown" },
    waterSafe: false,
    sunSafe: true,
    toxicity: { sv: "Löses upp i vatten (gipsmineral) och kan splittras i vassa fibrer.", en: "Dissolves in water (gypsum mineral) and can splinter into fine fibers." },
    description: {
      sv: "Används för att tömma och rena tarotkort, altare och andra kristaller. Skapar en ren och fridfull atmosfär.",
      en: "Used to clear tarot decks, altars, and other crystals. Creates a clean, peaceful atmosphere."
    },
    cleanse: { sv: "Självrenande, eller fräscha upp med ljud/rökelse. Lägg aldrig i vatten.", en: "Self-cleansing, or refresh with sound/smoke. Never submerge in water." },
    charge: { sv: "Fullmåneljus vid fönstret.", en: "Full Moon light on a windowsill." }
  },
  {
    name: { sv: "Labradorit", en: "Labradorite" },
    mohs: "6–6.5",
    keywords: { sv: "Magi • Transformation • Skydd", en: "Magic • Transformation • Protection" },
    element: { sv: "Vatten & Luft", en: "Water & Air" },
    chakra: { sv: "Tredje ögat & Hals", en: "Third Eye & Throat" },
    waterSafe: false,
    sunSafe: true,
    toxicity: null,
    description: {
      sv: "Häxans och sökarens sten. Väcker intuition och fantasi under förändringsperioder och skyddar mot energiläckage.",
      en: "The mystic's stone. Awakens intuition and imagination during transitions while shielding against energy drain."
    },
    cleanse: { sv: "Rökelse, selenit eller ljud. Undvik långvarig kontakt med vatten.", en: "Smoke, selenite, or sound. Avoid prolonged water exposure." },
    charge: { sv: "Månljus (särskilt fullmåne) eller intention.", en: "Moonlight (especially Full Moon) or intention." }
  },
  {
    name: { sv: "Rosenkvarts", en: "Rose Quartz" },
    mohs: "7",
    keywords: { sv: "Självkärlek • Empati • Läkning", en: "Self-Love • Empathy • Healing" },
    element: { sv: "Vatten", en: "Water" },
    chakra: { sv: "Hjärta", en: "Heart" },
    waterSafe: true,
    sunSafe: false,
    toxicity: null,
    description: {
      sv: "Mjuk, hjärtöppnande sten som läker gammal sorg och påminner om vänlighet mot både dig själv och dina nära.",
      en: "Gentle, heart-opening stone that soothes old grief and invites compassion toward yourself and loved ones."
    },
    cleanse: { sv: "Svalt vatten, rökelse eller selenit.", en: "Cool water, smoke, or selenite." },
    charge: { sv: "Månljus eller bredvid bergkristall. Undvik stark sol då den rosa färgen bleknar.", en: "Moonlight or beside Clear Quartz. Avoid direct sun as the pink fades." }
  },
  {
    name: { sv: "Svart Turmalin", en: "Black Tourmaline" },
    mohs: "7–7.5",
    keywords: { sv: "Skydd • Jordning • Gränser", en: "Protection • Grounding • Boundaries" },
    element: { sv: "Jord", en: "Earth" },
    chakra: { sv: "Rot", en: "Root" },
    waterSafe: false,
    sunSafe: true,
    toxicity: null,
    description: {
      sv: "Kraftfull beskyddare som suger upp tung omgivningsenergi, stress och oro. Perfekt vid ytterdörren eller på skrivbordet.",
      en: "Powerful protector that absorbs heavy external energy, stress, and anxiety. Ideal by the front door or desk."
    },
    cleanse: { sv: "Töm ofta! Rökelse, selenit, ljud eller brunt ris. Undvik vatten på rå, skör turmalin.", en: "Cleanse often! Smoke, selenite, sound, or dry brown rice. Avoid water on raw pieces." },
    charge: { sv: "Jordning (vila på jord/sten) eller nymåne/mörkmåne.", en: "Grounding (resting on earth/stone) or New/Dark Moon." }
  },
  {
    name: { sv: "Svart Obsidian", en: "Black Obsidian" },
    mohs: "5–5.5",
    keywords: { sv: "Skuggarbete • Sanning • Sköld", en: "Shadow Work • Truth • Shield" },
    element: { sv: "Eld & Jord", en: "Fire & Earth" },
    chakra: { sv: "Rot", en: "Root" },
    waterSafe: true,
    sunSafe: true,
    toxicity: null,
    description: {
      sv: "Vulkaniskt glas som fungerar som en ärlig spegel vid skuggarbete. Hjälper dig kapa energiband som inte längre tjänar dig.",
      en: "Volcanic glass acting as an honest mirror for shadow work. Helps cut energetic cords that no longer serve you."
    },
    cleanse: { sv: "Rinnande kallt vatten, rökelse eller selenit (behöver tömmas regelbundet).", en: "Cool running water, smoke, or selenite (empty regularly)." },
    charge: { sv: "Nymåne, fullmåne eller jordning i naturen.", en: "New Moon, Full Moon, or grounding outdoors." }
  },
  {
    name: { sv: "Månsten", en: "Moonstone" },
    mohs: "6–6.5",
    keywords: { sv: "Cykler • Intuition • Nystart", en: "Cycles • Intuition • New Beginnings" },
    element: { sv: "Vatten", en: "Water" },
    chakra: { sv: "Tredje ögat & Sakral", en: "Third Eye & Sacral" },
    waterSafe: false,
    sunSafe: false,
    toxicity: null,
    description: {
      sv: "Djupt kopplad till månens faser och känslomässig balans. Öppnar för drömmar, synkronicitet och mjuk förändring.",
      en: "Deeply linked to lunar cycles and emotional balance. Opens you to dreams, synchronicity, and gentle change."
    },
    cleanse: { sv: "Rökelse, ljud eller selenit. Undvik vatten och salt.", en: "Smoke, sound, or selenite. Avoid water and salt." },
    charge: { sv: "Fullmåneljus vid fönstret är bäst för månsten.", en: "Full Moon light on a windowsill is ideal for Moonstone." }
  },
  {
    name: { sv: "Citrin", en: "Citrine" },
    mohs: "7",
    keywords: { sv: "Glädje • Överflöd • Självförtroende", en: "Joy • Abundance • Confidence" },
    element: { sv: "Eld", en: "Fire" },
    chakra: { sv: "Solarplexus", en: "Solar Plexus" },
    waterSafe: true,
    sunSafe: false,
    toxicity: null,
    description: {
      sv: "Solig, framåtdrivande energi för manifestation, kreativitet, ekonomi och optimism. (Obs: mycket citrin i handeln är värmebehandlad ametist.)",
      en: "Sunny, motivating energy for manifestation, creativity, prosperity, and optimism. (Note: much retail citrine is heat-treated amethyst.)"
    },
    cleanse: { sv: "Ljud, rökelse eller kort sköljning i vatten.", en: "Sound, smoke, or a quick water rinse." },
    charge: { sv: "Kort mjuk morgonsol (15 min) eller intention. Undvik lång stark sol.", en: "Brief soft morning sun (15 min) or intention. Avoid prolonged harsh sun." }
  },
  {
    name: { sv: "Tigeröga", en: "Tiger's Eye" },
    mohs: "6.5–7",
    keywords: { sv: "Mod • Fokus • Jordad vilja", en: "Courage • Focus • Grounded Will" },
    element: { sv: "Eld & Jord", en: "Fire & Earth" },
    chakra: { sv: "Solarplexus & Rot", en: "Solar Plexus & Root" },
    waterSafe: true,
    sunSafe: true,
    toxicity: null,
    description: {
      sv: "Ger stadga, självförtroende och skärpa inför svåra val, intervjuer eller när du behöver hålla huvudet kallt.",
      en: "Provides steadiness, confidence, and sharp focus for tough choices, interviews, or staying composed."
    },
    cleanse: { sv: "Rökelse, selenit eller snabbt under rinnande vatten.", en: "Smoke, selenite, or a quick rinse under running water." },
    charge: { sv: "Morgonsol eller jordning på sten/jord.", en: "Morning sunlight or resting on earth/stone." }
  },
  {
    name: { sv: "Karneol", en: "Carnelian" },
    mohs: "6.5–7",
    keywords: { sv: "Passion • Skaparkraft • Vitalitet", en: "Passion • Creativity • Vitality" },
    element: { sv: "Eld", en: "Fire" },
    chakra: { sv: "Sakral", en: "Sacral" },
    waterSafe: true,
    sunSafe: true,
    toxicity: null,
    description: {
      sv: "Tänder livsgnistan, modet och skaparlusten. Perfekt när du känner dig fast, trött eller vill bryta prokrastinering.",
      en: "Ignites vitality, courage, and creative fire. Ideal when feeling stuck, tired, or breaking procrastination."
    },
    cleanse: { sv: "Vatten, rökelse eller ljud.", en: "Water, smoke, or sound." },
    charge: { sv: "Solljus (20–30 min) eller vid ett tänt ljus.", en: "Sunlight (20–30 min) or beside a lit candle." }
  },
  {
    name: { sv: "Grön Aventurin", en: "Green Aventurine" },
    mohs: "6.5–7",
    keywords: { sv: "Tur • Tillväxt • Möjligheter", en: "Luck • Growth • Opportunity" },
    element: { sv: "Jord", en: "Earth" },
    chakra: { sv: "Hjärta", en: "Heart" },
    waterSafe: true,
    sunSafe: false,
    toxicity: null,
    description: {
      sv: "Känd som lyckans och nystartens sten. Stöttar ekonomisk tillväxt, optimism och mod att säga ja till nya chanser.",
      en: "Known as the stone of opportunity. Supports financial growth, optimism, and saying yes to fresh doors."
    },
    cleanse: { sv: "Svalt vatten, rökelse eller selenit.", en: "Cool water, smoke, or selenite." },
    charge: { sv: "Månljus eller nära friska gröna växter.", en: "Moonlight or resting near healthy houseplants." }
  },
  {
    name: { sv: "Lapis Lazuli", en: "Lapis Lazuli" },
    mohs: "5–5.5",
    keywords: { sv: "Visdom • Sanning • Kommunikation", en: "Wisdom • Truth • Communication" },
    element: { sv: "Luft & Vatten", en: "Air & Water" },
    chakra: { sv: "Hals & Tredje ögat", en: "Throat & Third Eye" },
    waterSafe: false,
    sunSafe: false,
    toxicity: { sv: "Innehåller pyrit och svavel – ej för vatten eller kristallvatten.", en: "Contains pyrite and sulfur—not safe for water or crystal elixirs." },
    description: {
      sv: "En uråldrig kunglig sten för intellektuell skärpa, ärligt självuttryck och djupare studier av tarot och mytologi.",
      en: "An ancient royal stone for intellectual clarity, honest self-expression, and deeper study of tarot and myth."
    },
    cleanse: { sv: "Rökelse, ljud eller selenit. Undvik vatten.", en: "Smoke, sound, or selenite. Avoid water." },
    charge: { sv: "Månljus (särskilt under stjärnklar himmel).", en: "Moonlight (especially under a starry sky)." }
  },
  {
    name: { sv: "Fluorit", en: "Fluorite" },
    mohs: "4",
    keywords: { sv: "Ordning • Studiefokus • Mental rening", en: "Order • Study Focus • Mental Clarity" },
    element: { sv: "Luft", en: "Air" },
    chakra: { sv: "Tredje ögat & Hjärta", en: "Third Eye & Heart" },
    waterSafe: false,
    sunSafe: false,
    toxicity: { sv: "Mjuk och fluorhaltig – ej för direkt vattenkontakt eller elixirs.", en: "Soft and fluorine-bearing—not safe for water soaking or elixirs." },
    description: {
      sv: "Rensar mental dimma och skapar struktur i spretiga tankar. Utmärkt vid plugg, problemlösning och fokus.",
      en: "Clears mental fog and brings order to scattered thoughts. Excellent for studying, problem-solving, and focus."
    },
    cleanse: { sv: "Rökelse, selenit eller ljud. Undvik vatten och salt.", en: "Smoke, selenite, or sound. Avoid water and salt." },
    charge: { sv: "Månljus eller på bergkristall. Undvik solljus (bleks snabbt).", en: "Moonlight or on Clear Quartz. Avoid sunlight (fades quickly)." }
  },
  {
    name: { sv: "Malakit", en: "Malachite" },
    mohs: "3.5–4",
    keywords: { sv: "Förvandling • Mod • Gränssättning", en: "Transformation • Courage • Boundaries" },
    element: { sv: "Jord", en: "Earth" },
    chakra: { sv: "Hjärta", en: "Heart" },
    waterSafe: false,
    sunSafe: false,
    toxicity: { sv: "Kopparhaltig – kan avge giftiga ämnen i vatten eller som damm. Tvätta händerna efter rå malakit.", en: "Copper-based—toxic in water or as dust. Wash hands after handling raw malachite." },
    description: {
      sv: "Intensiv förvandlingssten som drar fram gamla mönster så de kan brytas. Stark beskyddare för resenärer.",
      en: "Intense transformation stone that surfaces old patterns so they can be broken. Strong traveler's protector."
    },
    cleanse: { sv: "Selenit, rökelse eller ljud. Aldrig vatten.", en: "Selenite, smoke, or sound. Never water." },
    charge: { sv: "Månljus eller bergkristallkluster.", en: "Moonlight or a Clear Quartz cluster." }
  },
  {
    name: { sv: "Rökkvarts", en: "Smoky Quartz" },
    mohs: "7",
    keywords: { sv: "Avstressning • Jordning • Släppa taget", en: "De-stress • Grounding • Release" },
    element: { sv: "Jord", en: "Earth" },
    chakra: { sv: "Rot", en: "Root" },
    waterSafe: true,
    sunSafe: false,
    toxicity: null,
    description: {
      sv: "Omvandlar oro, överstimulering och negativa tankespiraler till lugn, jordad närvaro.",
      en: "Transmutes anxiety, overstimulation, and negative loops into calm, grounded presence."
    },
    cleanse: { sv: "Rinnande vatten, rökelse eller jordning.", en: "Running water, smoke, or earth grounding." },
    charge: { sv: "Månljus eller direkt mot mark/sten.", en: "Moonlight or resting directly on earth/stone." }
  },
  {
    name: { sv: "Pyrit", en: "Pyrite" },
    mohs: "6–6.5",
    keywords: { sv: "Välstånd • Viljestyrka • Sköld", en: "Prosperity • Willpower • Shield" },
    element: { sv: "Eld & Jord", en: "Fire & Earth" },
    chakra: { sv: "Solarplexus", en: "Solar Plexus" },
    waterSafe: false,
    sunSafe: true,
    toxicity: { sv: "Järnsulfid – rostar i vatten och kan bilda svavelsyra. Håll helt torr.", en: "Iron sulfide—rusts in water and can form sulfuric acid. Keep completely dry." },
    description: {
      sv: "Metallisk kraftsten som lockar handlingskraft, självtillit och ekonomiskt driv samtidigt som den avvisar tvivel.",
      en: "Metallic powerhouse attracting decisive action, confidence, and financial momentum while blocking doubt."
    },
    cleanse: { sv: "Rökelse, ljud eller selenit. Aldrig vatten.", en: "Smoke, sound, or selenite. Never water." },
    charge: { sv: "Kort morgonsol eller på altaret med intention.", en: "Brief morning sun or altar intention." }
  },
  {
    name: { sv: "Röd Jaspis", en: "Red Jasper" },
    mohs: "6.5–7",
    keywords: { sv: "Uthållighet • Stabilitet • Kroppskraft", en: "Endurance • Stability • Vitality" },
    element: { sv: "Jord & Eld", en: "Earth & Fire" },
    chakra: { sv: "Rot", en: "Root" },
    waterSafe: true,
    sunSafe: true,
    toxicity: null,
    description: {
      sv: "En trygg vardagssten som ger långsiktig uthållighet, mod och kroppslig närvaro när livet kräver stadga.",
      en: "A steady everyday stone supporting endurance, courage, and physical presence when life calls for stamina."
    },
    cleanse: { sv: "Vatten, rökelse eller jord.", en: "Water, smoke, or earth." },
    charge: { sv: "Solljus, månljus eller jordning i naturen.", en: "Sunlight, moonlight, or grounding outdoors." }
  },
  {
    name: { sv: "Mossagat", en: "Moss Agate" },
    mohs: "6.5–7",
    keywords: { sv: "Natur • Tillväxt • Ny balans", en: "Nature • Growth • Renewal" },
    element: { sv: "Jord", en: "Earth" },
    chakra: { sv: "Hjärta", en: "Heart" },
    waterSafe: true,
    sunSafe: true,
    toxicity: null,
    description: {
      sv: "Trädgårdsmästarens sten som förankrar dig i naturens lugna rytm. Utmärkt för långsiktig tillväxt och återhämtning.",
      en: "The gardener's stone anchoring you in nature's steady rhythm. Excellent for slow growth and emotional renewal."
    },
    cleanse: { sv: "Svalt vatten, rökelse eller i jord.", en: "Cool water, smoke, or potted soil." },
    charge: { sv: "Månljus eller bland växter.", en: "Moonlight or beside houseplants." }
  },
  {
    name: { sv: "Blå Kyanit", en: "Blue Kyanite" },
    mohs: "4.5–7",
    keywords: { sv: "Sanning • Kommunikation • Flöde", en: "Truth • Communication • Alignment" },
    element: { sv: "Luft", en: "Air" },
    chakra: { sv: "Hals & Tredje ögat", en: "Throat & Third Eye" },
    waterSafe: false,
    sunSafe: true,
    toxicity: null,
    description: {
      sv: "Håller enligt tradition inte kvar negativ energi. Hjälper dig tala ärligt, lugnt och med skarp intuition.",
      en: "Traditionally said not to hold stagnant energy. Helps you speak honestly, calmly, and with clear intuition."
    },
    cleanse: { sv: "Behöver sällan renas; använd ljud eller rökelse. Undvik vatten (skör längs fibrerna).", en: "Rarely needs cleansing; use sound or smoke. Avoid water (fragile along grain)." },
    charge: { sv: "Månljus eller medveten andning.", en: "Moonlight or mindful breath." }
  }
];
