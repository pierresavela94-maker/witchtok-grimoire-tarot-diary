// ==========================================
// 44 CRYSTALS, 10 SPELLS & 5 MOON RITUALS (BILINGUAL EN & SV)
// ==========================================

const MOON_RITUALS_DATA = [
    {
        phase: { en: "Dark Moon (1–2 days before New Moon)", sv: "Mörkermåne (1–2 dagar före Nymåne)" },
        title: { en: "Smoke Cleansing & Shadow Release", sv: "Rökelse-rening & släppa det gamla" },
        badge: { en: "Cleansing & Rest", sv: "Rening & Vila" },
        need: { en: "You need: Cleansing herbs/incense (rosemary, cedar, palo santo, or mugwort), a fireproof dish, and a black or white candle.", sv: "Du behöver: Renande örter/rökelse (rosmarin, cederträ, palo santo eller gråbo), eldfast fat och ett svart eller vitt ljus." },
        steps: {
            en: [
                "Crack open a window so stagnant energy has a clear exit path.",
                "Light your candle and incense. Walk calmly counter-clockwise through your space, wafting smoke around corners, doorways, and your tarot deck.",
                "Affirm quietly: <em>\"I release what no longer serves me and make space for stillness and renewal.\"</em>",
                "Finish with a warm cup of herbal tea and screen-free rest."
            ],
            sv: [
                "Öppna ett fönster på glänt så att gammal energi kan lämna rummet.",
                "Tänd ljuset och rökelsen. Gå lugnt motsols genom rummet och vifta röken mot hörn, dörröppningar och din tarotlek.",
                "Säg tyst för dig själv: <em>\"Jag släpper taget om det som inte längre tjänar mig och ger plats åt stillhet och förnyelse.\"</em>",
                "Avsluta med en varm kopp örtte och skärmfri vila."
            ]
        }
    },
    {
        phase: { en: "New Moon (0% illuminated)", sv: "Nymåne (0 % belyst)" },
        title: { en: "Intention Letter & Seed Planting", sv: "Intentionsbrev & så nya frön" },
        badge: { en: "New Beginnings", sv: "Nystart" },
        need: { en: "You need: Paper, pen, a candle, and a new-beginnings crystal (such as Moonstone, Clear Quartz, or Green Aventurine).", sv: "Du behöver: Papper, penna, ett ljus och en nystartskristall (t.ex. Månsten, Bergkristall eller Grön Aventurin)." },
        steps: {
            en: [
                "Light a candle and take three slow, grounding breaths.",
                "Write down 1–3 clear intentions in the present tense as if they are already unfolding (e.g., <em>\"I welcome clarity, abundance, and peace into my daily life\"</em>).",
                "Fold the paper toward you, place your crystal on top, and keep it on your altar or nightstand until the Full Moon.",
                "Pull a tarot card to see what energy will support your intentions this lunar cycle."
            ],
            sv: [
                "Tänd ett ljus och ta tre djupa, jordande andetag.",
                "Skriv ner 1–3 tydliga intentioner i nutid som om de redan händer (t.ex. <em>\"Jag välkomnar klarhet, överflöd och lugn i min vardag\"</em>).",
                "Vik pappret mot dig, lägg kristallen ovanpå och låt det ligga på ditt altare eller nattduksbord fram till Fullmånen.",
                "Dra ett tarotkort för att se vilken energi som stöttar dina intentioner denna måncykel."
            ]
        }
    },
    {
        phase: { en: "Waxing Moon (Between New & Full Moon)", sv: "Tilltagande måne (Mellan Ny- och Fullmåne)" },
        title: { en: "Momentum & Action Focus Ritual", sv: "Drivkraft & handlingsfokus" },
        badge: { en: "Building Power", sv: "Uppbyggnad" },
        need: { en: "You need: An energizing crystal (Citrine, Carnelian, or Tiger's Eye) and your journal.", sv: "Du behöver: En energigivande kristall (Citrin, Karneol eller Tigeröga) och din dagbok." },
        steps: {
            en: [
                "Hold the crystal in your dominant hand and close your eyes for a minute.",
                "Visualize warm golden light filling your body with confidence, creativity, and momentum.",
                "Write down <strong>one concrete action step</strong> you will take today toward your New Moon intention—and carry the crystal in your pocket."
            ],
            sv: [
                "Håll kristallen i din dominanta hand och blunda en minut.",
                "Visualisera ett varmt gyllene ljus som fyller kroppen med självförtroende, kreativitet och driv.",
                "Skriv ner <strong>ett konkret steg</strong> du tar idag mot din nymåneintention – och bär kristallen i fickan."
            ]
        }
    },
    {
        phase: { en: "Full Moon (100% illuminated)", sv: "Fullmåne (100 % belyst)" },
        title: { en: "Moon Water, Crystal Charging & Release", sv: "Månvatten, kristalladdning & släppa taget" },
        badge: { en: "Peak & Magic", sv: "Kulmen & Magi" },
        need: { en: "You need: Your crystals, a sealed glass jar of water, paper, and a fireproof bowl.", sv: "Du behöver: Dina kristaller, en glasburk med vatten och lock, papper samt en eldfast skål." },
        steps: {
            en: [
                "<strong>Charge Crystals & Moon Water:</strong> Place your crystals and a sealed glass jar of water on a windowsill overnight to absorb lunar light. Use Moon Water to water plants, add to a bath, or anoint tools.",
                "<strong>Release What Weighs You Down:</strong> Write down worries, self-doubt, or old habits on paper. Thank them for their lessons and safely burn the paper in a fireproof bowl (or tear it into tiny pieces and discard).",
                "<strong>Full Moon Spread:</strong> Do a 3-card spread in the <em>Reading</em> tab to uncover what the Full Moon is illuminating for you."
            ],
            sv: [
                "<strong>Ladda kristaller & månvatten:</strong> Ställ dina kristaller och en glasburk med vatten på fönsterbrädan över natten. Använd månvattnet till växter, i badet eller för att smörja ljus och verktyg.",
                "<strong>Släpp det som tynger dig:</strong> Skriv ner oro, självtvivel eller gamla vanor på ett papper. Tacka dem för lärdomen och bränn pappret säkert i en eldfast skål (eller riv det i små bitar och släng).",
                "<strong>Fullmåneläggning:</strong> Gör en 3-kortsläggning under fliken <em>Läggning</em> för att se vad fullmånen lyser upp för dig."
            ]
        }
    },
    {
        phase: { en: "Waning Moon (Between Full & New Moon)", sv: "Avtagande måne (Mellan Full- och Nymåne)" },
        title: { en: "Purifying Salt Bath & Gratitude", sv: "Renande saltbad & tacksamhet" },
        badge: { en: "Rest & Banishing", sv: "Vila & Avslut" },
        need: { en: "You need: Sea salt or Epsom salt, optional dried lavender or rosemary, and a calming stone (Amethyst or Lepidolite) beside the tub.", sv: "Du behöver: Havssalt eller epsomsalt, gärna torkad lavendel eller rosmarin, samt en lugnande sten (Ametist eller Lepidolit) bredvid badkaret." },
        steps: {
            en: [
                "Add a generous handful of sea salt to a warm bath or foot soak basin.",
                "As you soak, visualize the salt water drawing out fatigue, stress, and lingering energy from your aura.",
                "Afterward, write down three things from the past lunar cycle you feel deeply grateful for."
            ],
            sv: [
                "Häll en rejäl näve havssalt i ett varmt bad eller fotbad.",
                "Medan du badar, föreställ dig hur saltvattnet drar ut trötthet, stress och tung energi ur din aura.",
                "Skriv efteråt ner tre saker från den gångna måncykeln som du känner djup tacksamhet för."
            ]
        }
    }
];

const CRYSTAL_GUIDE = [
    { name: "Amethyst", nameSv: "Ametist", category: "Calm & Sleep", colors: ["Purple"], colorHex: "#a855f7", chakra: "Crown & Third Eye", waterSafe: true,
      keywords: "Serenity, restful sleep, intuition, stress relief", keywordsSv: "Lugn, god sömn, intuition, stresslindring",
      purpose: "One of the most beloved stones for inner peace, spiritual protection, and restful sleep. Quiets racing thoughts at night and deepens intuition during tarot readings.",
      purposeSv: "En av de mest älskade stenarna för inre frid, andligt skydd och djup sömn. Lugnar snurrande tankar på kvällen och fördjupar intuitionen vid tarotläggning.",
      cleanse: "Smoke (rosemary/palo santo), Selenite plate, or brief cool water rinse.", cleanseSv: "Rökelse (rosmarin/palo santo), Selenitplatta eller kort sköljning i svalt vatten.",
      charge: "Moonlight (avoid direct sunlight as purple fades).", chargeSv: "Månljus (undvik direkt solljus då den lila färgen bleks)." },
    { name: "Rose Quartz", nameSv: "Rosenkvarts", category: "Love & Heart", colors: ["Pink"], colorHex: "#f472b6", chakra: "Heart Chakra", waterSafe: true,
      keywords: "Unconditional love, self-love, warmth, emotional healing", keywordsSv: "Villkorslös kärlek, självkärlek, värme, känslomässig läkning",
      purpose: "The stone of the heart. Softens emotional armor, invites self-love, compassion, and harmony in relationships. Keep on your nightstand or wear near the heart.",
      purposeSv: "Hjärtats sten. Mjukar upp känslomässiga murar, bjuder in självkärlek, medkänsla och harmoni i relationer. Ha på nattduksbordet eller nära hjärtat.",
      cleanse: "Cool running water, smoke, or Selenite.", cleanseSv: "Svalt rinnande vatten, rökelse eller Selenit.",
      charge: "Moonlight or on Clear Quartz (avoid harsh sunlight).", chargeSv: "Månljus eller på Bergkristall (undvik starkt solljus)." },
    { name: "Black Tourmaline", nameSv: "Svart Turmalin", category: "Protection & Grounding", colors: ["Black & Grey"], colorHex: "#334155", chakra: "Root Chakra", waterSafe: false,
      keywords: "Psychic protection, grounding, energetic shield, safety", keywordsSv: "Energiskydd, jordning, trygghet, sköld",
      purpose: "The ultimate protective stone that absorbs and transmutes dense energy and stress. Place near your front door or workspace to anchor a safe atmosphere.",
      purposeSv: "Den ultimata skyddsstenen som absorberar och omvandlar tung energi och stress. Placera vid ytterdörren eller skrivbordet för att skapa en trygg atmosfär.",
      cleanse: "Smoke, sound (singing bowl), or Selenite. Avoid water as it can fracture.", cleanseSv: "Rökelse, ljud (klangskål) eller Selenit. Undvik vatten då den kan spricka.",
      charge: "Earth contact (potted plant/soil) or moonlight.", chargeSv: "Jordkontakt (krukväxt/jord) eller månljus." },
    { name: "Clear Quartz", nameSv: "Bergkristall", category: "Intuition & Clarity", colors: ["White & Clear"], colorHex: "#f8fafc", chakra: "All Chakras (Crown)", waterSafe: true,
      keywords: "Clarity, amplification, focus, pure light", keywordsSv: "Klarhet, förstärkning, fokus, rent ljus",
      purpose: "Known as the 'Master Healer.' Clears mental fog, sharpens focus, and amplifies the energy of any crystal, spell, or intention you pair it with.",
      purposeSv: "Kallas 'Mästerhealern'. Skingrar mental dimma, skärper fokus och förstärker energin hos alla kristaller, spells eller intentioner du kombinerar den med.",
      cleanse: "Water, smoke, sound, or Selenite—very durable.", cleanseSv: "Vatten, rökelse, ljud eller Selenit – mycket tålig.",
      charge: "Full moonlight or morning sunlight.", chargeSv: "Fullmåneljus eller morgonsol." },
    { name: "Citrine", nameSv: "Citrin", category: "Energy & Courage", colors: ["Yellow & Orange"], colorHex: "#facc15", chakra: "Solar Plexus", waterSafe: true,
      keywords: "Joy, abundance, confidence, creative vitality", keywordsSv: "Glädje, överflöd, självförtroende, kreativ livskraft",
      purpose: "Carries radiant solar warmth! Uplifts mood, dispels fatigue, and attracts prosperity, creativity, and success in new ventures.",
      purposeSv: "Bär på strålande solvärme! Lyfter humöret, motar bort trötthet och attraherar välstånd, kreativitet och framgång.",
      cleanse: "Smoke, Selenite, or brief water rinse.", cleanseSv: "Rökelse, Selenit eller kort vattensköljning.",
      charge: "Moonlight or gentle morning sun.", chargeSv: "Månljus eller mild morgonsol." },
    { name: "Moonstone", nameSv: "Månsten", category: "Intuition & Clarity", colors: ["White & Clear"], colorHex: "#e2e8f0", chakra: "Third Eye & Sacral", waterSafe: true,
      keywords: "Intuition, new beginnings, lunar cycles, emotional flow", keywordsSv: "Intuition, nystart, måncykler, känslomässigt flöde",
      purpose: "Deeply attuned to lunar phases and inner wisdom. Supports fresh starts, soothes emotional tides, and opens channels for dreams and divination.",
      purposeSv: "Djupt förbunden med månens faser och inre visdom. Stöttar nystarter, lugnar känslovågor och öppnar för drömmar och intuition.",
      cleanse: "Smoke, Selenite, or brief cool water.", cleanseSv: "Rökelse, Selenit eller kort sköljning i svalt vatten.",
      charge: "Full moonlight on a windowsill.", chargeSv: "Fullmåneljus på fönsterbrädan." },
    { name: "Selenite", nameSv: "Selenit", category: "Calm & Sleep", colors: ["White & Clear"], colorHex: "#ffffff", chakra: "Crown Chakra", waterSafe: false,
      keywords: "Purification, angelic peace, high vibration, cleansing", keywordsSv: "Rening, stillhet, hög vibration, klarhet",
      purpose: "Cleanses your aura, living space, and other crystals. Place a wand over your tarot deck or beside your bed for serene stillness.",
      purposeSv: "Renar din aura, ditt hem och andra kristaller. Lägg en stav över din tarotlek eller vid sängen för djup stillhet.",
      cleanse: "Self-cleansing; smoke works well if desired. NEVER water (it dissolves!).", cleanseSv: "Självrenande; rökelse går bra. ALDRIG vatten (den löses upp!).",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Green Aventurine", nameSv: "Grön Aventurin", category: "Love & Heart", colors: ["Green"], colorHex: "#34d399", chakra: "Heart Chakra", waterSafe: true,
      keywords: "Luck, opportunity, optimism, heart healing", keywordsSv: "Tur, möjligheter, optimism, hjärtläkning",
      purpose: "Known as the 'Stone of Opportunity.' Attracts good fortune, optimism, and courage to embrace new paths while soothing the heart.",
      purposeSv: "Kallas 'Möjligheternas sten'. Attraherar tur, optimism och mod att våga ta nya vägar samtidigt som den lugnar hjärtat.",
      cleanse: "Cool water, smoke, or Selenite.", cleanseSv: "Svalt vatten, rökelse eller Selenit.",
      charge: "Moonlight or among houseplants.", chargeSv: "Månljus eller bland gröna växter." },
    { name: "Tiger's Eye", nameSv: "Tigeröga", category: "Energy & Courage", colors: ["Yellow & Orange", "Red & Brown"], colorHex: "#d97706", chakra: "Solar Plexus & Root", waterSafe: true,
      keywords: "Courage, focus, willpower, grounded confidence", keywordsSv: "Mod, fokus, viljekraft, jordat självförtroende",
      purpose: "Inspires courage, mental focus, and grounded action when facing big decisions or challenges. Helps you stand firmly in your personal power.",
      purposeSv: "Ger mod, mentalt fokus och handlingskraft inför stora beslut eller utmaningar. Hjälper dig stå stadigt i din personliga kraft.",
      cleanse: "Smoke, Selenite, or brief water rinse.", cleanseSv: "Rökelse, Selenit eller kort vattensköljning.",
      charge: "Sunlight or moonlight.", chargeSv: "Solljus eller månljus." },
    { name: "Labradorite", nameSv: "Labradorit", category: "Intuition & Clarity", colors: ["Black & Grey", "Blue"], colorHex: "#38bdf8", chakra: "Third Eye & Throat", waterSafe: false,
      keywords: "Magic, transformation, aura protection, psychic gifts", keywordsSv: "Magi, transformation, auraskydd, intuition",
      purpose: "The stone of magic and transformation! Its iridescent flash awakens psychic intuition, shields your aura from energy leaks, and guides you through change.",
      purposeSv: "Magins och transformationens sten! Dess skimmer väcker intuitionen, skyddar din aura mot energiläckage och guidar genom förändring.",
      cleanse: "Smoke, sound, or Selenite (avoid prolonged soaking).", cleanseSv: "Rökelse, ljud eller Selenit (undvik att lägga den i blöt).",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Smoky Quartz", nameSv: "Rökkvarts", category: "Protection & Grounding", colors: ["Red & Brown", "Black & Grey"], colorHex: "#78716c", chakra: "Root Chakra", waterSafe: true,
      keywords: "Grounding, releasing anxiety, calm presence", keywordsSv: "Jordning, släppa oro, lugn närvaro",
      purpose: "Anchors you back into your body when your mind spins too fast. Dissolves stress, fear, and heavy thoughts into calm, grounded presence.",
      purposeSv: "Ankrar dig tillbaka i kroppen när tankarna snurrar för fort. Löser upp stress, oro och tunga tankar till lugn närvaro.",
      cleanse: "Water, smoke, or Selenite.", cleanseSv: "Vatten, rökelse eller Selenit.",
      charge: "Earth contact or moonlight.", chargeSv: "Jordkontakt eller månljus." },
    { name: "Carnelian", nameSv: "Karneol", category: "Energy & Courage", colors: ["Yellow & Orange", "Red & Brown"], colorHex: "#f97316", chakra: "Sacral Chakra", waterSafe: true,
      keywords: "Creativity, passion, vitality, bold action", keywordsSv: "Kreativitet, passion, livskraft, handlingskraft",
      purpose: "A fiery, motivating stone that sparks creativity, passion, sensual vitality, and confidence to take bold steps forward.",
      purposeSv: "En eldig och motiverande sten som tänder kreativitet, passion, livsglädje och självförtroende att våga ta steget.",
      cleanse: "Cool water, smoke, or Selenite.", cleanseSv: "Svalt vatten, rökelse eller Selenit.",
      charge: "Sunlight or moonlight.", chargeSv: "Solljus eller månljus." },
    { name: "Moldavite", nameSv: "Moldavit", category: "Intuition & Clarity", colors: ["Green"], colorHex: "#15803d", chakra: "Heart & Third Eye", waterSafe: true,
      keywords: "Rapid transformation, spiritual awakening, synchronicity", keywordsSv: "Snabb transformation, andligt uppvaknande, synkronicitet",
      purpose: "A rare extraterrestrial tektite formed by a meteorite impact. Famous on WitchTok for accelerating spiritual growth, clearing stagnation, and triggering major life shifts.",
      purposeSv: "En sällsynt tektit bildad vid ett meteoritnedslag. Känd på WitchTok för att påskynda andlig utveckling, lösa upp stagnation och starta stora livsförändringar.",
      cleanse: "Smoke, Selenite, or sound.", cleanseSv: "Rökelse, Selenit eller ljud.",
      charge: "Moonlight (pair with Smoky Quartz or Black Tourmaline to stay grounded).", chargeSv: "Månljus (kombinera gärna med Rökkvarts eller Svart Turmalin för att behålla jordningen)." },
    { name: "Malachite", nameSv: "Malakit", category: "Love & Heart", colors: ["Green"], colorHex: "#059669", chakra: "Heart & Solar Plexus", waterSafe: false,
      keywords: "Deep transformation, heart courage, shadow protection", keywordsSv: "Djup transformation, hjärtats mod, skuggarbete",
      purpose: "A powerful stone of transformation that draws out old emotional patterns, protects the heart, and encourages bold personal growth.",
      purposeSv: "En kraftfull transformationssten som drar fram gamla känslomönster, skyddar hjärtat och uppmuntrar modig personlig utveckling.",
      cleanse: "Smoke, sound, or Selenite. NEVER water (contains copper and is toxic/damaged when wet).", cleanseSv: "Rökelse, ljud eller Selenit. ALDRIG vatten (innehåller koppar och skadas/avger ämnen i vatten).",
      charge: "Moonlight or Clear Quartz.", chargeSv: "Månljus eller Bergkristall." },
    { name: "Lepidolite", nameSv: "Lepidolit", category: "Calm & Sleep", colors: ["Purple"], colorHex: "#c084fc", chakra: "Heart & Crown", waterSafe: false,
      keywords: "Deep peace, anxiety relief, emotional balance", keywordsSv: "Djup frid, oro-lindring, känslomässig balans",
      purpose: "Naturally rich in lithium, making it an extraordinarily gentle, soothing stone for stress, overwhelm, and restless nights.",
      purposeSv: "Naturligt rik på litium, vilket gör den till en ovanligt mjuk och rogivande sten vid stress, oro och sömnlösa nätter.",
      cleanse: "Smoke or Selenite. NEVER water as it flakes and dissolves.", cleanseSv: "Rökelse eller Selenit. ALDRIG vatten då den flagnar och löses upp.",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Rhodonite", nameSv: "Rodonit", category: "Love & Heart", colors: ["Pink", "Black & Grey"], colorHex: "#fb7185", chakra: "Heart Chakra", waterSafe: true,
      keywords: "Forgiveness, emotional balance, compassion", keywordsSv: "Förlåtelse, känslomässig balans, medkänsla",
      purpose: "Unites pink heart energy with black grounding veins. Helps heal past heartache, release resentment, and nurture self-compassion.",
      purposeSv: "Förenar rosa hjärtenergi med svarta jordande ådror. Hjälper till att läka hjärtesorg, släppa gammalt groll och stärka självmedkänslan.",
      cleanse: "Smoke, Selenite, or brief water rinse.", cleanseSv: "Rökelse, Selenit eller kort vattensköljning.",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Lapis Lazuli", nameSv: "Lapis Lazuli", category: "Intuition & Clarity", colors: ["Blue"], colorHex: "#2563eb", chakra: "Throat & Third Eye", waterSafe: false,
      keywords: "Truth, ancient wisdom, authentic expression", keywordsSv: "Sanning, uråldrig visdom, autentiskt uttryck",
      purpose: "The royal stone of wisdom and truth. Empowers honest self-expression, deepens self-awareness, and enhances spiritual insight.",
      purposeSv: "Visdomens och sanningens kungliga sten. Stärker ärligt självuttryck, fördjupar självinsikten och skärper den andliga klarsynen.",
      cleanse: "Smoke, sound, or Selenite (avoid water due to pyrite flecks).", cleanseSv: "Rökelse, ljud eller Selenit (undvik vatten p.g.a. inslag av pyrit).",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Black Obsidian", nameSv: "Svart Obsidian", category: "Protection & Grounding", colors: ["Black & Grey"], colorHex: "#1e293b", chakra: "Root Chakra", waterSafe: true,
      keywords: "Shadow work, psychic mirror, fierce protection", keywordsSv: "Skuggarbete, själens spegel, starkt skydd",
      purpose: "Natural volcanic glass that acts as a mirror for the subconscious and a fierce shield against negativity. Ideal for deep shadow work.",
      purposeSv: "Naturligt vulkaniskt glas som fungerar som en spegel för det undermedvetna och en stark sköld mot negativitet. Perfekt för skuggarbete.",
      cleanse: "Running water, smoke, or Selenite.", cleanseSv: "Rinnande vatten, rökelse eller Selenit.",
      charge: "Moonlight or earth contact.", chargeSv: "Månljus eller jordkontakt." },
    { name: "Rainbow Fluorite", nameSv: "Regnbågsfluorit", category: "Intuition & Clarity", colors: ["Purple", "Green", "Blue"], colorHex: "#2dd4bf", chakra: "Third Eye & Heart", waterSafe: false,
      keywords: "Focus, mental order, study, aura cleansing", keywordsSv: "Fokus, mental ordning, studier, aurarening",
      purpose: "Known as the 'Genius Stone' for clearing mental clutter, sharpening concentration, and helping you discern patterns clearly.",
      purposeSv: "Kallas 'Genistenen' för sin förmåga att rensa mentalt brus, skärpa koncentrationen och hjälpa dig se tydliga mönster.",
      cleanse: "Smoke or Selenite (avoid prolonged water or salt).", cleanseSv: "Rökelse eller Selenit (undvik långvarigt vatten och salt).",
      charge: "Moonlight (fades in bright sunlight).", chargeSv: "Månljus (bleks i starkt solljus)." },
    { name: "Aquamarine", nameSv: "Akvamarin", category: "Calm & Sleep", colors: ["Blue"], colorHex: "#7dd3fc", chakra: "Throat Chakra", waterSafe: true,
      keywords: "Ocean calm, gentle courage, emotional flow", keywordsSv: "Havslugn, mjukt mod, känslomässigt flöde",
      purpose: "Carries the cooling serenity of ocean waves. Calms anxiety, encourages emotional flow, and helps you speak your truth with grace.",
      purposeSv: "Bär på havsvågornas svalkande stillhet. Lugnar oro, främjar känslomässigt flöde och hjälper dig tala din sanning med värme.",
      cleanse: "Cool water, smoke, or Selenite.", cleanseSv: "Svalt vatten, rökelse eller Selenit.",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Sodalite", nameSv: "Sodalit", category: "Intuition & Clarity", colors: ["Blue", "White & Clear"], colorHex: "#3b82f6", chakra: "Throat & Third Eye", waterSafe: true,
      keywords: "Logic meets intuition, calm mind, truth", keywordsSv: "Logik möter intuition, lugnt sinne, sanning",
      purpose: "Bridges rational thought with intuition. Ideal when feeling mentally overwhelmed and seeking calm objectivity and clear communication.",
      purposeSv: "Förenar logiskt tänkande med intuition. Perfekt när huvudet känns fullt och du söker lugn klarhet och tydlig kommunikation.",
      cleanse: "Smoke, Selenite, or brief water rinse.", cleanseSv: "Rökelse, Selenit eller kort vattensköljning.",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Celestite", nameSv: "Celestin", category: "Calm & Sleep", colors: ["Blue", "White & Clear"], colorHex: "#bae6fd", chakra: "Crown & Throat", waterSafe: false,
      keywords: "Celestial peace, dreamwork, stillness", keywordsSv: "Himmelsk frid, drömarbete, stillhet",
      purpose: "A soft, peaceful crystal that brings tranquil energy into the bedroom, quiets worry, and invites lucid, comforting dreams.",
      purposeSv: "En mjuk och fridfull kristall som skapar lugn i sovrummet, dämpar oro och bjuder in till trygga, klara drömmar.",
      cleanse: "Smoke or sound. NEVER water or direct sunlight (fragile and fades easily).", cleanseSv: "Rökelse eller ljud. ALDRIG vatten eller direkt solljus (mycket skör och bleks lätt).",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Angelite", nameSv: "Angelit", category: "Calm & Sleep", colors: ["Blue"], colorHex: "#93c5fd", chakra: "Throat, Third Eye & Crown", waterSafe: false,
      keywords: "Serenity, spirit guides, gentle comfort", keywordsSv: "Stillhet, andliga guider, mjuk tröst",
      purpose: "A powdery sky-blue stone that fosters deep calm, softens grief, and supports connection with spirit guides and higher intuition.",
      purposeSv: "En pudrigt himmelsblå sten som skapar djupt lugn, lindrar sorg och stöttar kontakten med guider och högre intuition.",
      cleanse: "Smoke or Selenite. NEVER water (turns into gypsum when wet).", cleanseSv: "Rökelse eller Selenit. ALDRIG vatten (omvandlas till gips i kontakt med vatten).",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Moss Agate", nameSv: "Mossagat", category: "Love & Heart", colors: ["Green", "White & Clear"], colorHex: "#10b981", chakra: "Heart Chakra", waterSafe: true,
      keywords: "Nature connection, steady growth, abundance", keywordsSv: "Naturkontakt, stadig tillväxt, överflöd",
      purpose: "Like a quiet walk through an ancient forest. Grounds the heart, eases stress, and supports steady, sustainable growth in life and finances.",
      purposeSv: "Som en stilla promenad i en urgammal skog. Jordar hjärtat, lindrar stress och stöttar långsiktig tillväxt i livet och ekonomin.",
      cleanse: "Cool water, smoke, or Selenite.", cleanseSv: "Svalt vatten, rökelse eller Selenit.",
      charge: "Earth contact among plants or moonlight.", chargeSv: "Jordkontakt bland växter eller månljus." },
    { name: "Red Jasper", nameSv: "Röd Jaspis", category: "Protection & Grounding", colors: ["Red & Brown"], colorHex: "#b91c1c", chakra: "Root Chakra", waterSafe: true,
      keywords: "Endurance, stability, life force, grounding", keywordsSv: "Uthållighet, stabilitet, livskraft, jordning",
      purpose: "A warm, stabilizing stone of physical and emotional endurance, grounded safety, and courage to stand firm during storms.",
      purposeSv: "En varm, stabiliserande sten för fysisk och känslomässig uthållighet, trygghet och mod att stå stadigt i stormar.",
      cleanse: "Water, smoke, or Selenite.", cleanseSv: "Vatten, rökelse eller Selenit.",
      charge: "Earth contact or sunlight.", chargeSv: "Jordkontakt eller solljus." },
    { name: "Hematite", nameSv: "Hematit (Blodsten)", category: "Protection & Grounding", colors: ["Black & Grey"], colorHex: "#64748b", chakra: "Root Chakra", waterSafe: false,
      keywords: "Heavy grounding, boundaries, mental focus", keywordsSv: "Tung jordning, tydliga gränser, mentalt fokus",
      purpose: "Dense, metallic stone that pulls scattered energy down into the earth, reinforces healthy boundaries, and sharpens focus.",
      purposeSv: "Tung, metallisk sten som drar ner splittrad energi i jorden, stärker hälsosamma gränser och skärper fokus.",
      cleanse: "Smoke or Selenite. Avoid water as its iron content can rust.", cleanseSv: "Rökelse eller Selenit. Undvik vatten då järninnehållet kan rosta.",
      charge: "Earth contact or Clear Quartz.", chargeSv: "Jordkontakt eller Bergkristall." },
    { name: "Pyrite", nameSv: "Pyrit (Kattguld)", category: "Energy & Courage", colors: ["Yellow & Orange", "Black & Grey"], colorHex: "#eab308", chakra: "Solar Plexus", waterSafe: false,
      keywords: "Prosperity, willpower, energetic shield, confidence", keywordsSv: "Välstånd, viljekraft, energisköld, självförtroende",
      purpose: "Known as 'Fool's Gold,' carrying bold, sparkling energy of action, confidence, and wealth attraction. Shields against lethargy.",
      purposeSv: "Bär på en gnistrande energi av handlingskraft, självförtroende och attraktion av välstånd. Skyddar mot trötthet och passivitet.",
      cleanse: "Smoke, sound, or Selenite. NEVER water (contains iron/sulfur).", cleanseSv: "Rökelse, ljud eller Selenit. ALDRIG vatten (innehåller järn och svavel).",
      charge: "Sunlight or Clear Quartz.", chargeSv: "Solljus eller Bergkristall." },
    { name: "Sunstone", nameSv: "Solsten", category: "Energy & Courage", colors: ["Yellow & Orange"], colorHex: "#fb923c", chakra: "Solar Plexus & Sacral", waterSafe: true,
      keywords: "Warmth, optimism, joy, personal empowerment", keywordsSv: "Värme, optimism, glädje, egenkraft",
      purpose: "Infuses your spirit with summer sunshine and optimism. Lifts heavy moods, sparks playfulness, and reminds you of your inner radiance.",
      purposeSv: "Fyller sinnet med sommarsol och optimism. Lyfter tunga tankar, väcker lekfullhet och påminner om din inre glöd.",
      cleanse: "Smoke, Selenite, or brief water rinse.", cleanseSv: "Rökelse, Selenit eller kort vattensköljning.",
      charge: "Sunlight.", chargeSv: "Solljus." },
    { name: "Amber", nameSv: "Bärnsten", category: "Calm & Sleep", colors: ["Yellow & Orange", "Red & Brown"], colorHex: "#f59e0b", chakra: "Solar Plexus & Sacral", waterSafe: true,
      keywords: "Warm healing, ancient wisdom, comfort, relief", keywordsSv: "Varm läkning, uråldrig visdom, tröst, lindring",
      purpose: "Fossilized tree resin that feels warm and light in the hand. Absorbs heavy moods and radiates gentle, comforting peace.",
      purposeSv: "Fossiliserad kåda som känns varm och lätt i handen. Absorberar tung energi och utstrålar mjuk, tröstande frid.",
      cleanse: "Smoke or brief lukewarm water rinse (avoid soap/chemicals).", cleanseSv: "Rökelse eller kort sköljning i ljummet vatten (undvik tvål/kemikalier).",
      charge: "Soft morning sunlight or moonlight.", chargeSv: "Mild morgonsol eller månljus." },
    { name: "Garnet", nameSv: "Granat", category: "Energy & Courage", colors: ["Red & Brown"], colorHex: "#881337", chakra: "Root & Heart", waterSafe: true,
      keywords: "Passion, vitality, devotion, grounded courage", keywordsSv: "Passion, livskraft, hängivenhet, mod",
      purpose: "A deep crimson gem that awakens life force, passion, and courage. Anchors you in your body while igniting devotion.",
      purposeSv: "Djupröd ädelsten som väcker livskraft, passion och mod. Ankrar dig i kroppen och tänder glöd.",
      cleanse: "Water, smoke, or Selenite.", cleanseSv: "Vatten, rökelse eller Selenit.",
      charge: "Moonlight or earth contact.", chargeSv: "Månljus eller jordkontakt." },
    { name: "Rhodochrosite", nameSv: "Rodokrosit", category: "Love & Heart", colors: ["Pink", "White & Clear"], colorHex: "#f43f5e", chakra: "Heart & Solar Plexus", waterSafe: false,
      keywords: "Self-compassion, inner child healing, joy", keywordsSv: "Självmedkänsla, läka det inre barnet, glädje",
      purpose: "Swirled pink stone that nurtures inner child healing, encourages self-kindness, and invites spontaneous joy.",
      purposeSv: "Marmorerad rosa sten som vårdar det inre barnet, uppmuntrar vänlighet mot dig själv och bjuder in spontan glädje.",
      cleanse: "Smoke or Selenite (avoid water and salt as it is soft).", cleanseSv: "Rökelse eller Selenit (undvik vatten och salt då den är mjuk).",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Kunzite", nameSv: "Kunzit", category: "Love & Heart", colors: ["Pink", "Purple"], colorHex: "#f0abfc", chakra: "Heart Chakra", waterSafe: false,
      keywords: "Heart peace, gentleness, loving presence", keywordsSv: "Hjärtfrid, mjukhet, kärleksfull närvaro",
      purpose: "Luminous pink-lilac crystal with a tender vibration that melts tension around the heart and invites deep serenity.",
      purposeSv: "Skimrande rosa-lila kristall med en mjuk vibration som smälter spänningar runt hjärtat och skapar stillhet.",
      cleanse: "Smoke or Selenite (avoid water and direct sunlight).", cleanseSv: "Rökelse eller Selenit (undvik vatten och direkt solljus).",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Charoite", nameSv: "Charoit", category: "Intuition & Clarity", colors: ["Purple", "Black & Grey"], colorHex: "#7e22ce", chakra: "Crown & Third Eye", waterSafe: false,
      keywords: "Soul courage, spiritual insight, transformation", keywordsSv: "Själsligt mod, andlig insikt, transformation",
      purpose: "Swirling violet stone that helps release fear of the unknown and trust your inner compass during major life transitions.",
      purposeSv: "Virvlande violett sten som hjälper dig släppa rädsla för det okända och lita på din inre kompass under stora förändringar.",
      cleanse: "Smoke or Selenite (avoid water).", cleanseSv: "Rökelse eller Selenit (undvik vatten).",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Snowflake Obsidian", nameSv: "Snöflingeobsidian", category: "Protection & Grounding", colors: ["Black & Grey", "White & Clear"], colorHex: "#475569", chakra: "Root Chakra", waterSafe: true,
      keywords: "Balance of light & shadow, stillness, acceptance", keywordsSv: "Balans mellan ljus & skugga, stillhet, acceptans",
      purpose: "A gentler obsidian with white 'snowflakes' reminding you that light always lives within darkness. Brings calm during change.",
      purposeSv: "En mjukare obsidian med vita 'snöflingor' som påminner om att ljuset alltid finns i mörkret. Ger lugn i förändring.",
      cleanse: "Water, smoke, or Selenite.", cleanseSv: "Vatten, rökelse eller Selenit.",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Howlite", nameSv: "Howlit", category: "Calm & Sleep", colors: ["White & Clear", "Black & Grey"], colorHex: "#f1f5f9", chakra: "Crown Chakra", waterSafe: false,
      keywords: "Patience, deep sleep, quieting overthinking", keywordsSv: "Tålamod, djup sömn, stilla övertänkande",
      purpose: "White stone with grey veining—wonderful under your pillow or on your nightstand to calm an overactive mind before sleep.",
      purposeSv: "Vit sten med grå ådring – underbar under kudden eller på nattduksbordet för att stilla ett överaktivt sinne före sömn.",
      cleanse: "Smoke or Selenite (porous stone—avoid soaking in water).", cleanseSv: "Rökelse eller Selenit (porös sten – undvik att blötlägga i vatten).",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Green Jade", nameSv: "Grön Jade", category: "Love & Heart", colors: ["Green"], colorHex: "#16a34a", chakra: "Heart Chakra", waterSafe: true,
      keywords: "Harmony, good fortune, wisdom, lasting prosperity", keywordsSv: "Harmoni, tur, visdom, långsiktigt välstånd",
      purpose: "A timeless talisman for harmony, serene wisdom, and good luck. Supports balanced decisions aligned with your heart.",
      purposeSv: "En tidlös talisman för harmoni, lugn visdom och tur. Stöttar kloka beslut i samklang med hjärtat.",
      cleanse: "Cool water, smoke, or Selenite.", cleanseSv: "Svalt vatten, rökelse eller Selenit.",
      charge: "Moonlight or among green plants.", chargeSv: "Månljus eller bland gröna växter." },
    { name: "Turquoise", nameSv: "Turkos", category: "Protection & Grounding", colors: ["Blue", "Green"], colorHex: "#06b6d4", chakra: "Throat Chakra", waterSafe: false,
      keywords: "Travel protection, truth, healing, calm voice", keywordsSv: "Reseskydd, sanning, läkning, lugn röst",
      purpose: "An ancient protective talisman for safe travels, emotional balance, and speaking with wisdom and kindness.",
      purposeSv: "En uråldrig skyddstalisman för trygga resor, känslomässig balans och att uttrycka sig med visdom och vänlighet.",
      cleanse: "Smoke or Selenite (very porous—keep away from water and oils).", cleanseSv: "Rökelse eller Selenit (mycket porös – håll borta från vatten och oljor).",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Bloodstone", nameSv: "Heliotrop (Blodjaspis)", category: "Protection & Grounding", colors: ["Green", "Red & Brown"], colorHex: "#14532d", chakra: "Root & Heart", waterSafe: true,
      keywords: "Vitality, courage, purification, ancestral strength", keywordsSv: "Livskraft, mod, rening, inre styrka",
      purpose: "Deep green stone flecked with red iron oxide. Revitalizes depleted energy, boosts courage, and grounds the spirit.",
      purposeSv: "Djupt grön sten med röda järnoxidstänk. Fyller på låg energi, stärker modet och jordar sinnet.",
      cleanse: "Water, smoke, or Selenite.", cleanseSv: "Vatten, rökelse eller Selenit.",
      charge: "Earth contact or sunlight.", chargeSv: "Jordkontakt eller solljus." },
    { name: "Chrysocolla", nameSv: "Krysokolla", category: "Calm & Sleep", colors: ["Blue", "Green"], colorHex: "#0d9488", chakra: "Throat & Heart", waterSafe: false,
      keywords: "Goddess energy, peaceful communication, soothing", keywordsSv: "Gudinneenergi, fridfull kommunikation, rogivande",
      purpose: "A tranquil blue-green copper mineral that cools fiery tempers, soothes heartache, and encourages gentle, wise speech.",
      purposeSv: "Ett rogivande blågrönt kopparmineral som kyler heta känslor, lindrar hjärtesorg och uppmuntrar mjuk, vis kommunikation.",
      cleanse: "Smoke or Selenite. NEVER water (copper-based and soft).", cleanseSv: "Rökelse eller Selenit. ALDRIG vatten (kopparbaserad och mjuk).",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Blue Kyanite", nameSv: "Blå Kyanit", category: "Intuition & Clarity", colors: ["Blue"], colorHex: "#1d4ed8", chakra: "Throat & Third Eye", waterSafe: false,
      keywords: "Alignment, psychic clarity, truth, never holds negativity", keywordsSv: "Balansering, klarsyn, sanning, samlar aldrig negativitet",
      purpose: "Aligns all chakras instantly and never retains negative energy. Ideal for meditation, dream recall, and clear communication.",
      purposeSv: "Balanserar alla chakran och samlar aldrig på sig negativ energi. Perfekt vid meditation, drömarbete och tydlig kommunikation.",
      cleanse: "Does not require cleansing! Smoke or sound if desired (avoid water as it is fibrous).", cleanseSv: "Behöver inte renas! Rökelse eller ljud om så önskas (undvik vatten då den är fibrös).",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Amazonite", nameSv: "Amazonit", category: "Calm & Sleep", colors: ["Green", "Blue"], colorHex: "#2dd4bf", chakra: "Heart & Throat", waterSafe: true,
      keywords: "Soothing worry, truth, boundaries, hope", keywordsSv: "Lindrar oro, sanning, gränser, hopp",
      purpose: "Called the 'Stone of Courage and Truth.' Calms anxious thoughts, helps set loving boundaries, and harmonizes head and heart.",
      purposeSv: "Kallas 'Modets och sanningens sten'. Lugnar oroliga tankar, hjälper dig sätta kärleksfulla gränser och förenar huvud och hjärta.",
      cleanse: "Brief cool water rinse, smoke, or Selenite.", cleanseSv: "Kort sköljning i svalt vatten, rökelse eller Selenit.",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Opalite", nameSv: "Opalit", category: "Intuition & Clarity", colors: ["White & Clear", "Blue"], colorHex: "#cbd5e1", chakra: "Third Eye & Crown", waterSafe: true,
      keywords: "Gentle transitions, mood uplift, subtle intuition", keywordsSv: "Mjuka övergångar, humörlyft, subtil intuition",
      purpose: "Man-made opalescent glass cherished for its dreamy glow, soothing mood swings, and easing life transitions.",
      purposeSv: "Skimrande opalescerande glas som älskas för sitt drömska lyster, lugnar humörsvängningar och underlättar övergångar.",
      cleanse: "Water, smoke, or Selenite.", cleanseSv: "Vatten, rökelse eller Selenit.",
      charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Onyx (Black Onyx)", nameSv: "Svart Onyx", category: "Protection & Grounding", colors: ["Black & Grey"], colorHex: "#0f172a", chakra: "Root Chakra", waterSafe: true,
      keywords: "Inner strength, discipline, grief support, shield", keywordsSv: "Inre styrka, disciplin, stöd i sorg, sköld",
      purpose: "Provides steady, quiet strength during grief or high stress, helping you stay centered and focused on your path.",
      purposeSv: "Ger stadig, tyst styrka vid sorg eller hög stress och hjälper dig att hålla dig centrerad på din väg.",
      cleanse: "Water, smoke, or Selenite.", cleanseSv: "Vatten, rökelse eller Selenit.",
      charge: "Moonlight or earth contact.", chargeSv: "Månljus eller jordkontakt." },
    { name: "Pink Opal", nameSv: "Rosa Opal", category: "Love & Heart", colors: ["Pink"], colorHex: "#f9a8d4", chakra: "Heart Chakra", waterSafe: false,
      keywords: "Emotional renewal, gentle heart healing, peace", keywordsSv: "Känslomässig förnyelse, mjuk hjärtläkning, frid",
      purpose: "A soft, opaque pink stone that gently releases old emotional pain and wraps the heart in quiet comfort.",
      purposeSv: "En mjukt rosa sten som varsamt löser upp gammal känslomässig smärta och sveper in hjärtat i stilla tröst.",
      cleanse: "Smoke or Selenite (porous—avoid soaking in water).", cleanseSv: "Rökelse eller Selenit (porös – undvik att lägga den i blöt).",
      charge: "Moonlight.", chargeSv: "Månljus." }
];

const SPELL_GUIDE = [
    {
        title: "Money Jar (Abundance & Prosperity Spell Jar)",
        titleSv: "Money Jar (Överflöd & Framgångsburk)",
        category: "Abundance & Money",
        moonTiming: { en: "Waxing Moon or Full Moon", sv: "Tilltagande måne eller Fullmåne" },
        summary: { en: "A classic WitchTok spell jar crafted to attract financial flow, new career opportunities, luck, and steady prosperity.", sv: "En klassisk WitchTok-spell jar som skapas för att attrahera ekonomiskt flöde, nya jobbmöjligheter, tur och stadigt välstånd." },
        ingredients: {
            en: ["A small clean glass jar with a lid", "Rice (foundation for abundance) or sea salt", "Cinnamon (fast momentum & success) and dried basil (prosperity)", "A bay leaf with your intention written on it", "A small crystal: Citrine, Green Aventurine, or Pyrite", "A few clean coins and a green or gold candle to seal"],
            sv: ["En liten ren glasburk med lock", "Ris (grund för överflöd) eller havssalt", "Kanel (snabb fart & framgång) och torkad basilika (välstånd)", "Ett lagerblad med din intention skriven på", "En liten kristall: Citrin, Grön Aventurin eller Pyrit", "Några rena mynt samt ett grönt eller guldfärgat ljus att försegla med"]
        },
        steps: {
            en: ["Cleanse your jar with smoke (rosemary, cedar, or palo santo).", "Layer rice, cinnamon, basil, coins, and your crystal inside the jar while visualizing financial ease and opportunities arriving.", "Write your intention on the bay leaf, fold it toward you, and place it on top.", "Close the lid, light a green or gold candle on top (on a heat-safe dish), and let the wax seal the jar. Gently shake it once a week to wake up the energy."],
            sv: ["Rena burken med rökelse (rosmarin, cederträ eller palo santo).", "Varva ris, kanel, basilika, mynt och kristallen i burken medan du visualiserar ekonomisk trygghet och nya möjligheter.", "Skriv din intention på lagerbladet, vik det mot dig och lägg det överst.", "Stäng locket, tänd ett grönt eller guldfärgat ljus ovanpå (på ett eldfast fat) och låt stearinet försegla locket. Skaka burken lätt en gång i veckan för att väcka energin."]
        }
    },
    {
        title: "Witch's Home Protection Jar",
        titleSv: "Skyddsburk för Hemmet (Protection Jar)",
        category: "Protection",
        moonTiming: { en: "Dark Moon or Waning Moon", sv: "Mörkermåne eller Avtagande måne" },
        summary: { en: "Creates an energetic ward around you and your home that filters out heavy energy, stress, and unwelcome vibes.", sv: "Skapar ett energimässigt skydd runt dig och ditt hem som filtrerar bort tung energi, stress och ovälkomna vibbar." },
        ingredients: {
            en: ["A small glass jar with a lid", "Sea salt or Black Salt (foundational protection)", "Dried rosemary (purification & warding) and crushed eggshell (protective barrier)", "Black pepper or a pinch of chili flakes (banishing negativity)", "A small chip of Black Tourmaline or Black Obsidian", "A black or white candle"],
            sv: ["En liten glasburk med lock", "Havssalt eller Black Salt (grundläggande skydd)", "Torkad rosmarin (rening & beskydd) och krossat äggskal (skyddande skal)", "Svartpeppar eller en nypa chiliflakes (fördriver negativitet)", "En liten bit Svart Turmalin eller Svart Obsidian", "Ett svart eller vitt ljus"]
        },
        steps: {
            en: ["Fill the base of the jar with salt and crushed eggshell while affirming that your home is safe and warded.", "Add rosemary, black pepper, and your protective crystal.", "Seal the lid tightly with melted wax from a black or white candle.", "Place the jar near your front door or on a windowsill."],
            sv: ["Fyll botten av burken med salt och krossat äggskal medan du befäster att ditt hem är tryggt och skyddat.", "Tillsätt rosmarin, svartpeppar och din skyddskristall.", "Försegla locket med smält stearin från ett svart eller vitt ljus.", "Placera burken nära ytterdörren eller på en fönsterbräda."]
        }
    },
    {
        title: "First-of-the-Month Cinnamon Blowing Ritual",
        titleSv: "Kanelritualen den 1:a i varje månad",
        category: "Abundance & Money",
        moonTiming: { en: "1st day of every month", sv: "Den 1:a varje månad" },
        summary: { en: "A beloved folk magic ritual performed on the 1st of each month to invite joy, luck, and prosperity through your front door.", sv: "En älskad folkmagisk ritual den 1:a i varje månad för att bjuda in glädje, tur och välstånd genom ytterdörren." },
        ingredients: {
            en: ["A pinch of ground cinnamon in your palm"],
            sv: ["En nypa malen kanel i handflatan"]
        },
        steps: {
            en: ["Stand just outside your front door (or in the threshold facing inward) on the 1st day of the month.", "Place a small pinch of ground cinnamon in your right palm and focus on what you want to welcome in.", "Speak aloud or silently: <em>'When this cinnamon blows, prosperity enters here; abundance is here to stay.'</em>", "Gently blow the cinnamon inward across your threshold, then rub your hands together before washing them."],
            sv: ["Ställ dig precis utanför ytterdörren (eller i dörröppningen vänd inåt) den 1:a i månaden.", "Lägg en liten nypa malen kanel i höger handflata och fokusera på det du vill välkomna.", "Säg högt eller tyst: <em>'När denna kanel blåser in, kliver välstånd och glädje över tröskeln för att stanna.'</em>", "Blås försiktigt in kanelen över tröskeln och gnugga händerna mot varandra innan du tvättar dem."]
        }
    },
    {
        title: "Homemade Witches' Black Salt",
        titleSv: "Hemmagjort Häxsalt (Black Salt)",
        category: "Protection",
        moonTiming: { en: "Dark Moon or Waning Moon", sv: "Mörkermåne eller Avtagande måne" },
        summary: { en: "A traditional folk magic staple used for casting protective circles, warding thresholds, or adding to protection pouches.", sv: "En klassiker inom folkmagi som används för att skydda trösklar, rita skyddscirklar eller lägga i skyddspåsar." },
        ingredients: {
            en: ["3 parts coarse sea salt", "1 part cooled ash from incense or burned cleansing herbs (e.g., rosemary & bay leaves)", "1 part finely ground black pepper", "A labeled glass jar for storage"],
            sv: ["3 delar grovt havssalt", "1 del helt svalnad aska från rökelse eller brända örter (t.ex. rosmarin & lagerblad)", "1 del finmalen svartpeppar", "En märkt glasburk för förvaring"]
        },
        steps: {
            en: ["Ensure your incense or herb ash is completely cool and extinguished.", "Grind sea salt, ash, and black pepper together in a mortar and pestle or bowl while focusing on strong protection.", "Store in a labeled jar (note: for ritual use only—never for cooking!).", "Sprinkle a tiny pinch along your front threshold or tuck a pinch inside a travel protection pouch."],
            sv: ["Kontrollera att askan från rökelsen eller örterna är helt sval.", "Mortla havssalt, aska och svartpeppar tillsammans medan du fokuserar på starkt beskydd.", "Förvara i en märkt burk (obs: endast för rituellt bruk – inte för matlagning!).", "Strö en pytte-nypa längs tröskeln eller lägg lite i en liten skyddspåse när du reser."]
        }
    },
    {
        title: "Bay Leaf Wish Manifestation",
        titleSv: "Önskemanifestation med Lagerblad",
        category: "Abundance & Money",
        moonTiming: { en: "New Moon or Full Moon", sv: "Nymåne eller Fullmåne" },
        summary: { en: "A fast, potent fire-magic ritual where the bay leaf carries your written intention into the ether.", sv: "En snabb och kraftfull eldritual där lagerbladet bär din skrivna intention ut i universum." },
        ingredients: {
            en: ["1–3 whole dried bay leaves", "A pen or fine marker", "A fireproof bowl or cauldron", "Matches or a candle"],
            sv: ["1–3 hela torkade lagerblad", "En penna", "En eldfast skål eller kittel", "Tändstickor eller ett ljus"]
        },
        steps: {
            en: ["Write a single word or short intention in the present tense on the bay leaf (e.g., 'Peace', 'New Job', or 'Clarity').", "Hold the leaf between your palms for a moment and feel the gratitude of your wish already unfolding.", "Safely light the tip of the bay leaf over your fireproof bowl and let it burn completely to ash (open a window for ventilation).", "Scatter the cooled ash outdoors into the wind or into a potted plant in gratitude."],
            sv: ["Skriv ett enstaka ord eller en kort intention i nutid på lagerbladet (t.ex. 'Lugn', 'Nytt jobb' eller 'Klarhet').", "Håll bladet mellan handflatorna en stund och känn tacksamheten över att din önskan redan uppfylls.", "Tänd försiktigt spetsen av lagerbladet över din eldfasta skål och låt det brinna ner till aska (vädra gärna).", "Sprid den svala askan utomhus i vinden eller i en krukväxt med tacksamhet."]
        }
    },
    {
        title: "Mirror Ward (Return-to-Sender Mirror)",
        titleSv: "Spegelskydd (Return-to-Sender)",
        category: "Protection",
        moonTiming: { en: "Full Moon or Waning Moon", sv: "Fullmåne eller Avtagande måne" },
        summary: { en: "Reflects jealousy, draining energy, and ill wishes back to their source without absorbing them into your own field.", sv: "Reflekterar avundsjuka, dränerande energi och illvilja tillbaka till sin källa utan att du absorberar den." },
        ingredients: {
            en: ["A small pocket mirror", "Cleansing smoke (rosemary or cedar)", "A small piece of Black Tourmaline or Clear Quartz"],
            sv: ["En liten fickspegel", "Renande rökelse (rosmarin eller cederträ)", "En liten bit Svart Turmalin eller Bergkristall"]
        },
        steps: {
            en: ["Cleanse the mirror with smoke and wipe the glass clean.", "Hold the mirror and state: <em>'All that is loving and true may pass; all that is heavy or harmful reflects back to its source in light.'</em>", "Place the mirror on a windowsill facing <strong>outward</strong>, or carry it in your bag facing away from your body."],
            sv: ["Rena spegeln med rökelse och torka glaset rent.", "Håll spegeln och säg: <em>'Allt som är kärleksfullt och sant får passera; allt som är tungt eller skadligt speglas tillbaka till sin källa.'</em>", "Ställ spegeln på en fönsterbräda vänd <strong>utåt</strong>, eller bär den i väskan vänd bort från kroppen."]
        }
    },
    {
        title: "Self-Love & Heart-Warmth Spell Jar",
        titleSv: "Självkärlek & Hjärtevärme (Self-Love Jar)",
        category: "Love & Harmony",
        moonTiming: { en: "Full Moon or Fridays (Venus Day)", sv: "Fullmåne eller fredagar (Venus dag)" },
        summary: { en: "A gentle, nurturing spell jar designed to deepen self-love, confidence, and emotional healing.", sv: "En mjuk och omhändertagande spell jar skapad för att fördjupa självkärlek, självförtroende och känslomässig läkning." },
        ingredients: {
            en: ["A small clean glass jar", "Sugar or honey (sweetness in life)", "Dried rose petals and lavender buds", "A pinch of cinnamon (warmth) and vanilla", "A small chip of Rose Quartz or Rhodonite", "A pink or white candle"],
            sv: ["En liten ren glasburk", "Socker eller honung (sötma i livet)", "Torkade rosenblad och lavendelknoppar", "En nypa kanel (värme) och vanilj", "En liten bit Rosenkvarts eller Rodonit", "Ett rosa eller vitt ljus"]
        },
        steps: {
            en: ["Layer sugar, rose petals, lavender, and Rose Quartz into the jar while naming three things you appreciate about yourself.", "Write your own name on a small slip of paper and tuck it into the center of the jar.", "Close the lid and seal with wax from a pink candle. Keep it on your vanity or nightstand."],
            sv: ["Varva socker, rosenblad, lavendel och Rosenkvarts i burken medan du nämner tre saker du uppskattar hos dig själv.", "Skriv ditt eget namn på en liten papperslapp och stoppa ner i mitten av burken.", "Stäng locket och försegla med stearin från ett rosa ljus. Ha den på nattduksbordet eller sminkbordet."]
        }
    },
    {
        title: "Kitchen Witch Harmony Simmer Pot",
        titleSv: "Kökshäxans Harmonigryta (Simmer Pot)",
        category: "Cleansing & Peace",
        moonTiming: { en: "Whenever your home feels heavy or during Sabbats", sv: "När hemmet känns tungt eller vid sabbater" },
        summary: { en: "Everyday kitchen magic that fills your entire home with cozy aroma, warmth, joy, and fresh energy.", sv: "Vardaglig köksmagi som fyller hela hemmet med ljuvlig doft, värme, glädje och ny energi." },
        ingredients: {
            en: ["A pot filled with water", "Sliced orange or lemon (joy & solar cleansing)", "2 cinnamon sticks and a few whole cloves (warmth & protection)", "A sprig of fresh or dried rosemary (home peace)", "2–3 bay leaves"],
            sv: ["En kastrull fylld med vatten", "Skivad apelsin eller citron (glädje & solrening)", "2 kanelstänger och några hela kryddnejlikor (värme & skydd)", "En kvist färsk eller torkad rosmarin (hemfrid)", "2–3 lagerblad"]
        },
        steps: {
            en: ["Place all ingredients into the pot and cover with water.", "Simmer uncovered on low heat so fragrant steam drifts through your home (keep an eye on the water level so it never boils dry!).", "Stir clockwise three times while visualizing every room filling with warmth, laughter, and peace."],
            sv: ["Lägg alla ingredienser i kastrullen och täck med vatten.", "Låt sjuda utan lock på svag värme så att den väldoftande ångan sprider sig i hemmet (håll koll så vattnet inte kokar torrt!).", "Rör om medsols tre gånger medan du visualiserar hur varje rum fylls av värme, skratt och ro."]
        }
    },
    {
        title: "Prophetic Dream & Restful Sleep Sachet",
        titleSv: "Dröm- & Sömnpåse (Sleep & Dream Sachet)",
        category: "Intuition & Clarity",
        moonTiming: { en: "Full Moon or Waning Moon", sv: "Fullmåne eller Avtagande måne" },
        summary: { en: "A fragrant herbal sachet to tuck beneath your pillow for deep rest, vivid dreams, and heightened intuition.", sv: "En väldoftande örtpåse att lägga under kudden för djup vila, tydliga drömmar och stärkt intuition." },
        ingredients: {
            en: ["A small cotton or organza drawstring pouch", "Dried lavender and chamomile (peaceful sleep)", "A pinch of mugwort (dreamwork & intuition)", "A tumbled Amethyst and Moonstone"],
            sv: ["En liten tyg- eller organzapåse", "Torkad lavendel och kamomill (fridfull sömn)", "En nypa gråbo (drömarbete & intuition)", "En trumlad Ametist och Månsten"]
        },
        steps: {
            en: ["Combine the dried herbs in a bowl and gently crush them between your fingers to awaken their scent.", "Place the herbs along with your Amethyst and Moonstone inside the pouch.", "Tie it closed and place it inside your pillowcase or on your nightstand."],
            sv: ["Blanda de torkade örterna i en skål och krossa dem lätt mellan fingrarna för att väcka doften.", "Lägg örterna tillsammans med din Ametist och Månsten i påsen.", "Knyt ihop och lägg i örngottet eller på nattduksbordet."]
        }
    },
    {
        title: "Single-Candle Intention Spell",
        titleSv: "Enkel Ljusmagi (Candle Spell)",
        category: "Intuition & Clarity",
        moonTiming: { en: "Match candle color to your intention", sv: "Välj ljusfärg efter din intention" },
        summary: { en: "The simplest, most timeless form of witchcraft: dressing and charging a single candle to carry your prayer into flame.", sv: "Den enklaste och mest tidlösa formen av ljusmagi: att ladda ett enda ljus som bär din intention ut genom lågan." },
        ingredients: {
            en: ["One candle (White = all-purpose/cleansing, Green = abundance, Pink = love, Black = protection, Yellow = clarity)", "A toothpick or pin for carving", "A drop of olive oil or essential oil (optional)", "A fireproof candle holder"],
            sv: ["Ett ljus (Vitt = allround/rening, Grönt = överflöd, Rosa = kärlek, Svart = skydd, Gult = klarhet)", "En tandpetare eller nål att rista med", "En droppe olivolja eller eterisk olja (valfritt)", "En eldfast ljusstake"]
        },
        steps: {
            en: ["Carve a single keyword, sigil, or rune into the wax with a toothpick.", "Anoint the candle lightly with oil—stroke upward toward the wick to draw something in, or downward toward the base to banish/release.", "Secure the candle in a fireproof holder, light the wick, and meditate calmly on the flame."],
            sv: ["Rista in ett enstaka nyckelord, en sigill eller en runa i stearinet med en tandpetare.", "Smörj ljuset lätt med olja – stryk uppåt mot veken för att dra till dig något, eller nedåt mot botten för att släppa taget.", "Sätt ljuset stadigt i en eldfast ljusstake, tänd veken och meditera lugnt på lågan."]
        }
    }
];
