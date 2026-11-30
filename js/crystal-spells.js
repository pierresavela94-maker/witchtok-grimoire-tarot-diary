const MOON_RITUALS_DATA = [
    {
        phase: { en: "Dark Moon (1–2 days before New Moon)", sv: "Mörkermåne (1–2 dagar före Nymåne)" },
        title: { en: "Smoke Cleansing & Shadow Release", sv: "Rökelse-rening & släppa det gamla" },
        badge: { en: "Cleansing & Rest", sv: "Rening & Vila" },
        need: { en: "You need: Cleansing herbs/incense (rosemary, cedar, palo santo, or mugwort), a fireproof dish, and a black or white candle.", sv: "Du behöver: Renande örter/rökelse (rosmarin, cederträ, palo santo eller gråbo), eldfast fat och ett svart eller vitt ljus." },
        steps: {
            en: ["Crack open a window so stagnant energy has a clear exit path.", "Light your candle and incense. Walk calmly through your space, wafting smoke around corners and your tarot deck.", "Affirm quietly: \"I release what no longer serves me and make space for stillness and renewal.\""],
            sv: ["Öppna ett fönster på glänt så att gammal energi kan lämna rummet.", "Tänd ljuset och rökelsen. Gå lugnt genom rummet och vifta röken mot hörn och din tarotlek.", "Säg tyst för dig själv: \"Jag släpper taget om det som inte längre tjänar mig och ger plats åt stillhet och förnyelse.\""]
        }
    },
    {
        phase: { en: "New Moon (0% illuminated)", sv: "Nymåne (0 % belyst)" },
        title: { en: "Intention Letter & Seed Planting", sv: "Intentionsbrev & så nya frön" },
        badge: { en: "New Beginnings", sv: "Nystart" },
        need: { en: "You need: Paper, pen, a candle, and a crystal (Moonstone, Clear Quartz, or Green Aventurine).", sv: "Du behöver: Papper, penna, ett ljus och en kristall (Månsten, Bergkristall eller Grön Aventurin)." },
        steps: {
            en: ["Light a candle and take three slow, grounding breaths.", "Write down 1–3 clear intentions in the present tense.", "Fold the paper toward you and place your crystal on top until the Full Moon."],
            sv: ["Tänd ett ljus och ta tre djupa andetag.", "Skriv ner 1–3 tydliga intentioner i nutid.", "Vik pappret mot dig och lägg kristallen ovanpå fram till Fullmånen."]
        }
    },
    {
        phase: { en: "Waxing Moon (Between New & Full Moon)", sv: "Tilltagande måne (Mellan Ny- och Fullmåne)" },
        title: { en: "Momentum & Action Focus Ritual", sv: "Drivkraft & handlingsfokus" },
        badge: { en: "Building Power", sv: "Uppbyggnad" },
        need: { en: "You need: Citrine, Carnelian, or Tiger's Eye and your journal.", sv: "Du behöver: Citrin, Karneol eller Tigeröga och din dagbok." },
        steps: {
            en: ["Hold the crystal in your dominant hand and visualize golden light.", "Write down one concrete action step you will take today toward your New Moon intention."],
            sv: ["Håll kristallen i din dominanta hand och visualisera ett varmt gyllene ljus.", "Skriv ner ett konkret steg du tar idag mot din nymåneintention."]
        }
    },
    {
        phase: { en: "Full Moon (100% illuminated)", sv: "Fullmåne (100 % belyst)" },
        title: { en: "Moon Water, Crystal Charging & Release", sv: "Månvatten, kristalladdning & släppa taget" },
        badge: { en: "Peak & Magic", sv: "Kulmen & Magi" },
        need: { en: "You need: Your crystals, a sealed glass jar of water, paper, and a fireproof bowl.", sv: "Du behöver: Dina kristaller, en glasburk med vatten och lock, papper samt en eldfast skål." },
        steps: {
            en: ["Place your crystals and a sealed glass jar of water on a windowsill overnight.", "Write down worries or old habits on paper and safely burn or tear them up to release."],
            sv: ["Ställ dina kristaller och en glasburk med vatten på fönsterbrädan över natten.", "Skriv ner oro eller gamla vanor på papper och bränn säkert i en eldfast skål eller riv sönder."]
        }
    },
    {
        phase: { en: "Waning Moon (Between Full & New Moon)", sv: "Avtagande måne (Mellan Full- och Nymåne)" },
        title: { en: "Purifying Salt Bath & Gratitude", sv: "Renande saltbad & tacksamhet" },
        badge: { en: "Rest & Banishing", sv: "Vila & Avslut" },
        need: { en: "You need: Sea salt, dried lavender or rosemary, and Amethyst.", sv: "Du behöver: Havssalt, torkad lavendel eller rosmarin och Ametist." },
        steps: {
            en: ["Add sea salt to a warm bath or foot soak to draw out fatigue.", "Write down three things from the past lunar cycle you feel grateful for."],
            sv: ["Häll havssalt i ett varmt bad eller fotbad för att dra ut trötthet och stress.", "Skriv ner tre saker från den gångna måncykeln som du är tacksam för."]
        }
    }
];

const CRYSTAL_GUIDE = [
    { name: "Amethyst", nameSv: "Ametist", category: "Calm & Sleep", colors: ["Purple"], colorHex: "#a855f7", waterSafe: true, keywords: "Serenity, restful sleep, intuition", keywordsSv: "Lugn, god sömn, intuition", purpose: "Supports inner peace, restful sleep, and intuitive clarity.", purposeSv: "Stöttar inre frid, djup sömn och intuitiv klarhet.", cleanse: "Smoke, Selenite, or brief cool water.", cleanseSv: "Rökelse, Selenit eller kort svalt vatten.", charge: "Moonlight (avoid harsh sunlight).", chargeSv: "Månljus (undvik direkt solljus)." },
    { name: "Rose Quartz", nameSv: "Rosenkvarts", category: "Love & Heart", colors: ["Pink"], colorHex: "#f472b6", waterSafe: true, keywords: "Self-love, warmth, compassion", keywordsSv: "Självkärlek, värme, medkänsla", purpose: "Invites self-love, warmth, and emotional healing.", purposeSv: "Bjuder in självkärlek, värme och känslomässig läkning.", cleanse: "Cool water, smoke, or Selenite.", cleanseSv: "Svalt vatten, rökelse eller Selenit.", charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Black Tourmaline", nameSv: "Svart Turmalin", category: "Protection & Grounding", colors: ["Black & Grey"], colorHex: "#334155", waterSafe: false, keywords: "Protection, grounding, boundaries", keywordsSv: "Skydd, jordning, tydliga gränser", purpose: "Absorbs dense energy and anchors a safe atmosphere.", purposeSv: "Absorberar tung energi och skapar en trygg atmosfär.", cleanse: "Smoke, sound, or Selenite. Avoid water.", cleanseSv: "Rökelse, ljud eller Selenit. Undvik vatten.", charge: "Earth or moonlight.", chargeSv: "Jord eller månljus." },
    { name: "Clear Quartz", nameSv: "Bergkristall", category: "Intuition & Clarity", colors: ["White & Clear"], colorHex: "#f8fafc", waterSafe: true, keywords: "Clarity, amplification, focus", keywordsSv: "Klarhet, förstärkning, fokus", purpose: "Clears mental fog and amplifies intentions.", purposeSv: "Skingrar mental dimma och förstärker intentioner.", cleanse: "Water, smoke, or Selenite.", cleanseSv: "Vatten, rökelse eller Selenit.", charge: "Moonlight or morning sun.", chargeSv: "Månljus eller morgonsol." },
    { name: "Citrine", nameSv: "Citrin", category: "Energy & Courage", colors: ["Yellow & Orange"], colorHex: "#facc15", waterSafe: true, keywords: "Joy, abundance, confidence", keywordsSv: "Glädje, överflöd, självförtroende", purpose: "Uplifts mood and attracts prosperity and creativity.", purposeSv: "Lyfter humöret och attraherar välstånd och kreativitet.", cleanse: "Smoke, Selenite, or brief water.", cleanseSv: "Rökelse, Selenit eller kort vatten.", charge: "Moonlight or gentle sun.", chargeSv: "Månljus eller mild sol." },
    { name: "Moonstone", nameSv: "Månsten", category: "Intuition & Clarity", colors: ["White & Clear"], colorHex: "#e2e8f0", waterSafe: true, keywords: "Intuition, lunar cycles, new starts", keywordsSv: "Intuition, måncykler, nystart", purpose: "Attuned to lunar phases, dreams, and fresh beginnings.", purposeSv: "Förbunden med månens faser, drömmar och nystart.", cleanse: "Smoke, Selenite, or brief water.", cleanseSv: "Rökelse, Selenit eller kort vatten.", charge: "Full moonlight.", chargeSv: "Fullmåneljus." },
    { name: "Selenite", nameSv: "Selenit", category: "Calm & Sleep", colors: ["White & Clear"], colorHex: "#ffffff", waterSafe: false, keywords: "Purification, peace, cleansing", keywordsSv: "Rening, stillhet, klarhet", purpose: "Cleanses your aura, space, and other crystals.", purposeSv: "Renar din aura, ditt hem och andra kristaller.", cleanse: "Self-cleansing. NEVER water (dissolves!).", cleanseSv: "Självrenande. ALDRIG vatten (löses upp!).", charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Green Aventurine", nameSv: "Grön Aventurin", category: "Love & Heart", colors: ["Green"], colorHex: "#34d399", waterSafe: true, keywords: "Luck, opportunity, optimism", keywordsSv: "Tur, möjligheter, optimism", purpose: "Attracts good fortune, optimism, and heart healing.", purposeSv: "Attraherar tur, optimism och hjärtläkning.", cleanse: "Cool water, smoke, or Selenite.", cleanseSv: "Svalt vatten, rökelse eller Selenit.", charge: "Moonlight or plants.", chargeSv: "Månljus eller växter." },
    { name: "Tiger's Eye", nameSv: "Tigeröga", category: "Energy & Courage", colors: ["Yellow & Orange", "Red & Brown"], colorHex: "#d97706", waterSafe: true, keywords: "Courage, focus, willpower", keywordsSv: "Mod, fokus, viljekraft", purpose: "Inspires courage and grounded confidence.", purposeSv: "Ger mod och jordat självförtroende.", cleanse: "Smoke or Selenite.", cleanseSv: "Rökelse eller Selenit.", charge: "Sunlight or moonlight.", chargeSv: "Solljus eller månljus." },
    { name: "Labradorite", nameSv: "Labradorit", category: "Intuition & Clarity", colors: ["Black & Grey", "Blue"], colorHex: "#38bdf8", waterSafe: false, keywords: "Magic, transformation, aura shield", keywordsSv: "Magi, transformation, auraskydd", purpose: "Awakens intuition and shields your aura during change.", purposeSv: "Väcker intuitionen och skyddar din aura i förändring.", cleanse: "Smoke or Selenite.", cleanseSv: "Rökelse eller Selenit.", charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Smoky Quartz", nameSv: "Rökkvarts", category: "Protection & Grounding", colors: ["Red & Brown", "Black & Grey"], colorHex: "#78716c", waterSafe: true, keywords: "Grounding, releasing anxiety", keywordsSv: "Jordning, släppa oro", purpose: "Dissolves stress and anchors you in the body.", purposeSv: "Löser upp stress och ankrar dig i kroppen.", cleanse: "Water, smoke, or Selenite.", cleanseSv: "Vatten, rökelse eller Selenit.", charge: "Earth or moonlight.", chargeSv: "Jord eller månljus." },
    { name: "Carnelian", nameSv: "Karneol", category: "Energy & Courage", colors: ["Yellow & Orange", "Red & Brown"], colorHex: "#f97316", waterSafe: true, keywords: "Creativity, passion, vitality", keywordsSv: "Kreativitet, passion, livskraft", purpose: "Sparks creativity, passion, and bold action.", purposeSv: "Tänder kreativitet, passion och handlingskraft.", cleanse: "Water, smoke, or Selenite.", cleanseSv: "Vatten, rökelse eller Selenit.", charge: "Sunlight or moonlight.", chargeSv: "Solljus eller månljus." },
    { name: "Moldavite", nameSv: "Moldavit", category: "Intuition & Clarity", colors: ["Green"], colorHex: "#15803d", waterSafe: true, keywords: "Rapid transformation, awakening", keywordsSv: "Snabb transformation, uppvaknande", purpose: "Accelerates spiritual growth and major life shifts.", purposeSv: "Påskyndar andlig utveckling och stora livsförändringar.", cleanse: "Smoke or Selenite.", cleanseSv: "Rökelse eller Selenit.", charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Malachite", nameSv: "Malakit", category: "Love & Heart", colors: ["Green"], colorHex: "#059669", waterSafe: false, keywords: "Transformation, heart courage", keywordsSv: "Transformation, hjärtats mod", purpose: "Draws out old patterns and protects the heart.", purposeSv: "Drar fram gamla mönster och skyddar hjärtat.", cleanse: "Smoke or Selenite. NEVER water.", cleanseSv: "Rökelse eller Selenit. ALDRIG vatten.", charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Lepidolite", nameSv: "Lepidolit", category: "Calm & Sleep", colors: ["Purple"], colorHex: "#c084fc", waterSafe: false, keywords: "Deep peace, anxiety relief", keywordsSv: "Djup frid, lindrar oro", purpose: "Soothing stone for stress and restless nights.", purposeSv: "Rogivande sten vid stress och oroliga nätter.", cleanse: "Smoke or Selenite. NEVER water.", cleanseSv: "Rökelse eller Selenit. ALDRIG vatten.", charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Black Obsidian", nameSv: "Svart Obsidian", category: "Protection & Grounding", colors: ["Black & Grey"], colorHex: "#1e293b", waterSafe: true, keywords: "Shadow work, protection", keywordsSv: "Skuggarbete, starkt skydd", purpose: "Volcanic glass for shadow work and psychic shielding.", purposeSv: "Vulkaniskt glas för skuggarbete och skydd.", cleanse: "Water, smoke, or Selenite.", cleanseSv: "Vatten, rökelse eller Selenit.", charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Lapis Lazuli", nameSv: "Lapis Lazuli", category: "Intuition & Clarity", colors: ["Blue"], colorHex: "#2563eb", waterSafe: false, keywords: "Truth, wisdom, expression", keywordsSv: "Sanning, visdom, uttryck", purpose: "Empowers honest expression and inner wisdom.", purposeSv: "Stärker ärligt uttryck och inre visdom.", cleanse: "Smoke or Selenite. Avoid water.", cleanseSv: "Rökelse eller Selenit. Undvik vatten.", charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Aquamarine", nameSv: "Akvamarin", category: "Calm & Sleep", colors: ["Blue"], colorHex: "#7dd3fc", waterSafe: true, keywords: "Ocean calm, gentle courage", keywordsSv: "Havslugn, mjukt mod", purpose: "Calms anxiety and supports clear communication.", purposeSv: "Lugnar oro och främjar tydlig kommunikation.", cleanse: "Cool water, smoke, or Selenite.", cleanseSv: "Svalt vatten, rökelse eller Selenit.", charge: "Moonlight.", chargeSv: "Månljus." },
    { name: "Moss Agate", nameSv: "Mossagat", category: "Love & Heart", colors: ["Green", "White & Clear"], colorHex: "#10b981", waterSafe: true, keywords: "Nature connection, steady growth", keywordsSv: "Naturkontakt, stadig tillväxt", purpose: "Grounds the heart and supports steady growth.", purposeSv: "Jordar hjärtat och stöttar stadig tillväxt.", cleanse: "Cool water, smoke, or Selenite.", cleanseSv: "Svalt vatten, rökelse eller Selenit.", charge: "Earth or moonlight.", chargeSv: "Jord eller månljus." },
    { name: "Pyrite", nameSv: "Pyrit (Kattguld)", category: "Energy & Courage", colors: ["Yellow & Orange", "Black & Grey"], colorHex: "#eab308", waterSafe: false, keywords: "Prosperity, willpower, shield", keywordsSv: "Välstånd, viljekraft, sköld", purpose: "Carries sparkling energy of action and wealth attraction.", purposeSv: "Bär på gnistrande energi av handlingskraft och välstånd.", cleanse: "Smoke or Selenite. NEVER water.", cleanseSv: "Rökelse eller Selenit. ALDRIG vatten.", charge: "Sunlight.", chargeSv: "Solljus." }
];

const SPELL_GUIDE = [
    {
        title: "Money Jar (Abundance & Prosperity Spell Jar)", titleSv: "Money Jar (Överflöd & Framgångsburk)", category: "Abundance & Money",
        moonTiming: { en: "Waxing Moon or Full Moon", sv: "Tilltagande måne eller Fullmåne" },
        summary: { en: "Crafted to attract financial flow, new opportunities, and steady prosperity.", sv: "Skapad för att attrahera ekonomiskt flöde, nya möjligheter och stadigt välstånd." },
        ingredients: { en: ["Small glass jar", "Rice or sea salt", "Cinnamon & dried basil", "Bay leaf with intention", "Citrine or Green Aventurine", "Clean coins & green/gold candle"], sv: ["Liten glasburk", "Ris eller havssalt", "Kanel & torkad basilika", "Lagerblad med intention", "Citrin eller Grön Aventurin", "Rena mynt & grönt/guldfärgat ljus"] },
        steps: { en: ["Cleanse jar with smoke.", "Layer rice, cinnamon, basil, coins, and crystal inside.", "Write intention on bay leaf and place on top.", "Seal lid with candle wax and shake gently weekly."], sv: ["Rena burken med rökelse.", "Varva ris, kanel, basilika, mynt och kristall i burken.", "Skriv din intention på lagerbladet och lägg överst.", "Försegla locket med stearin och skaka lätt varje vecka."] }
    },
    {
        title: "Witch's Home Protection Jar", titleSv: "Skyddsburk för Hemmet (Protection Jar)", category: "Protection",
        moonTiming: { en: "Dark Moon or Waning Moon", sv: "Mörkermåne eller Avtagande måne" },
        summary: { en: "Creates an energetic ward around your home against heavy energy and stress.", sv: "Skapar ett energimässigt skydd runt ditt hem mot tung energi och stress." },
        ingredients: { en: ["Small glass jar", "Sea salt or Black Salt", "Dried rosemary & crushed eggshell", "Black pepper", "Black Tourmaline or Obsidian"], sv: ["Liten glasburk", "Havssalt eller Black Salt", "Torkad rosmarin & krossat äggskal", "Svartpeppar", "Svart Turmalin eller Obsidian"] },
        steps: { en: ["Fill base with salt and eggshell.", "Add rosemary, black pepper, and protective stone.", "Seal with black or white candle wax and place near your door."], sv: ["Fyll botten med salt och äggskal.", "Tillsätt rosmarin, svartpeppar och skyddskristall.", "Försegla med svart eller vitt stearin och ställ vid ytterdörren."] }
    },
    {
        title: "First-of-the-Month Cinnamon Blowing Ritual", titleSv: "Kanelritualen den 1:a i varje månad", category: "Abundance & Money",
        moonTiming: { en: "1st day of every month", sv: "Den 1:a varje månad" },
        summary: { en: "Invite joy, luck, and prosperity across your front threshold on the 1st of the month.", sv: "Bjud in glädje, tur och välstånd över tröskeln den 1:a i varje månad." },
        ingredients: { en: ["A pinch of ground cinnamon"], sv: ["En nypa malen kanel"] },
        steps: { en: ["Stand at your front door facing inward.", "Hold cinnamon in your palm and set your intention.", "Gently blow the cinnamon inward across your threshold."], sv: ["Ställ dig vid ytterdörren vänd inåt.", "Håll kanel i handflatan och sätt din intention.", "Blås försiktigt in kanelen över tröskeln."] }
    },
    {
        title: "Self-Love & Heart-Warmth Spell Jar", titleSv: "Självkärlek & Hjärtevärme (Self-Love Jar)", category: "Love & Harmony",
        moonTiming: { en: "Full Moon or Fridays", sv: "Fullmåne eller fredagar" },
        summary: { en: "Nurtures self-love, confidence, and gentle emotional healing.", sv: "Vårdar självkärlek, självförtroende och mjuk känslomässig läkning." },
        ingredients: { en: ["Small glass jar", "Sugar or honey", "Dried rose petals & lavender", "Rose Quartz", "Pink or white candle"], sv: ["Liten glasburk", "Socker eller honung", "Torkade rosenblad & lavendel", "Rosenkvarts", "Rosa eller vitt ljus"] },
        steps: { en: ["Layer sugar, rose petals, lavender, and Rose Quartz.", "Add a slip of paper with your name.", "Seal with wax and keep on your nightstand."], sv: ["Varva socker, rosenblad, lavendel och Rosenkvarts.", "Lägg ner en papperslapp med ditt namn.", "Försegla med stearin och ha på nattduksbordet."] }
    },
    {
        title: "Kitchen Witch Harmony Simmer Pot", titleSv: "Kökshäxans Harmonigryta (Simmer Pot)", category: "Cleansing & Peace",
        moonTiming: { en: "Whenever your home feels heavy", sv: "När hemmet känns tungt" },
        summary: { en: "Fills your home with warm aroma, joy, and fresh cleansing energy.", sv: "Fyller hela hemmet med varm doft, glädje och renande energi." },
        ingredients: { en: ["Pot of water", "Sliced orange or lemon", "2 cinnamon sticks & cloves", "Rosemary & bay leaves"], sv: ["Kastrull med vatten", "Skivad apelsin eller citron", "2 kanelstänger & kryddnejlika", "Rosmarin & lagerblad"] },
        steps: { en: ["Simmer all ingredients uncovered on low heat (watch water level).", "Stir clockwise while visualizing warmth and peace in every room."], sv: ["Låt allt sjuda utan lock på svag värme (håll koll på vattennivån).", "Rör om medsols medan du visualiserar värme och ro i varje rum."] }
    }
];
