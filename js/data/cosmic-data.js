export const MOON_PHASES = {
  new_moon: {
    name: { sv: "Nymåne", en: "New Moon" },
    focus: {
      sv: "Stillhet, nystart och att så frön. Perfekt för att sätta intentioner och dra kort om nya vägar.",
      en: "Stillness, fresh starts, and planting seeds. Ideal for setting intentions and drawing cards for new paths."
    }
  },
  waxing_crescent: {
    name: { sv: "Tilltagande skära", en: "Waxing Crescent" },
    focus: {
      sv: "Första steget och nyfikenhet. Ge dina nymåne-intentioner en liten, konkret handling idag.",
      en: "First steps and curiosity. Back up your New Moon intentions with one small, concrete action today."
    }
  },
  first_quarter: {
    name: { sv: "Första kvarteret", en: "First Quarter" },
    focus: {
      sv: "Beslutsamhet och motstånd. Ett bra läge att se över hinder och välja hur du tar dig förbi dem.",
      en: "Determination and resistance. A good checkpoint to look at obstacles and decide how to move past them."
    }
  },
  waxing_gibbous: {
    name: { sv: "Tilltagande halvmåne", en: "Waxing Gibbous" },
    focus: {
      sv: "Finjustering och tålamod. Putsa på detaljerna och lita på att arbetet börjar mogna.",
      en: "Refinement and patience. Polish the details and trust that your efforts are ripening."
    }
  },
  full_moon: {
    name: { sv: "Fullmåne", en: "Full Moon" },
    focus: {
      sv: "Kulmen, klarhet och frigörelse. Fira det som vuxit fram och släpp taget om det som är färdigt.",
      en: "Culmination, clarity, and release. Celebrate what has grown and let go of what has run its course."
    }
  },
  waning_gibbous: {
    name: { sv: "Avtagande halvmåne", en: "Waning Gibbous" },
    focus: {
      sv: "Tacksamhet och reflektion. Dela med dig av lärdomar och känn in vad den senaste tiden gett dig.",
      en: "Gratitude and reflection. Share lessons learned and absorb what recent experiences have taught you."
    }
  },
  last_quarter: {
    name: { sv: "Sista kvarteret", en: "Last Quarter" },
    focus: {
      sv: "Rensning och förlåtelse. Skala bort det som tar onödig energi inför nästa cykel.",
      en: "Clearing and forgiveness. Trim away whatever drains unnecessary energy before the next cycle."
    }
  },
  waning_crescent: {
    name: { sv: "Avtagande skära", en: "Waning Crescent" },
    focus: {
      sv: "Vila, drömmar och återhämtning. Sänk tempot och ge plats för tystnad innan nymånen.",
      en: "Rest, dreams, and recovery. Slow down and make room for quiet before the New Moon."
    }
  }
};

export const CITIES = [
  { name: "Eskilstuna, Sverige", lat: 59.3712, lon: 16.5098, tz: 1 },
  { name: "Stockholm, Sverige", lat: 59.3293, lon: 18.0686, tz: 1 },
  { name: "Göteborg, Sverige", lat: 57.7089, lon: 11.9746, tz: 1 },
  { name: "Malmö, Sverige", lat: 55.6050, lon: 13.0038, tz: 1 },
  { name: "Uppsala, Sverige", lat: 59.8586, lon: 17.6389, tz: 1 },
  { name: "Nyköping, Sverige", lat: 58.7528, lon: 17.0092, tz: 1 },
  { name: "Västerås, Sverige", lat: 59.6099, lon: 16.5448, tz: 1 },
  { name: "Örebro, Sverige", lat: 59.2753, lon: 15.2134, tz: 1 },
  { name: "Linköping, Sverige", lat: 58.4108, lon: 15.6214, tz: 1 },
  { name: "Umeå, Sverige", lat: 63.8258, lon: 20.2630, tz: 1 },
  { name: "Luleå, Sverige", lat: 65.5848, lon: 22.1567, tz: 1 },
  { name: "Oslo, Norge", lat: 59.9139, lon: 10.7522, tz: 1 },
  { name: "Köpenhamn, Danmark", lat: 55.6761, lon: 12.5683, tz: 1 },
  { name: "Helsingfors, Finland", lat: 60.1699, lon: 24.9384, tz: 2 },
  { name: "London, UK", lat: 51.5072, lon: -0.1276, tz: 0 },
  { name: "Berlin, Tyskland", lat: 52.5200, lon: 13.4050, tz: 1 },
  { name: "New York, USA", lat: 40.7128, lon: -74.0060, tz: -5 },
  { name: "Los Angeles, USA", lat: 34.0522, lon: -118.2437, tz: -8 },
  { name: "Tokyo, Japan", lat: 35.6762, lon: 139.6503, tz: 9 }
];

export const ZODIAC_SIGNS = [
  {
    id: "aries",
    name: { sv: "Väduren", en: "Aries" },
    element: { sv: "Eld", en: "Fire" },
    ruler: { sv: "Mars", en: "Mars" },
    traits: { sv: "Modig, direkt, pionjär och handlingskraftig.", en: "Bold, direct, pioneering, and action-driven." },
    love: { sv: "Passionerande, spontan och rak i kärlek.", en: "Passionate, spontaneous, and straightforward in love." },
    drive: { sv: "Snabb gnista, gillar utmaningar och tävling.", en: "Quick spark, thrives on challenge and momentum." }
  },
  {
    id: "taurus",
    name: { sv: "Oxen", en: "Taurus" },
    element: { sv: "Jord", en: "Earth" },
    ruler: { sv: "Venus", en: "Venus" },
    traits: { sv: "Jordnära, lojal, sensuell och uthållig.", en: "Grounded, loyal, sensual, and steady." },
    love: { sv: "Trygghet, fysisk närhet, värme och trofasthet.", en: "Security, physical affection, warmth, and devotion." },
    drive: { sv: "Metodisk, envis och bygger långsiktigt.", en: "Methodical, persistent, and built for the long haul." }
  },
  {
    id: "gemini",
    name: { sv: "Tvillingarna", en: "Gemini" },
    element: { sv: "Luft", en: "Air" },
    ruler: { sv: "Merkurius", en: "Mercury" },
    traits: { sv: "Nyfiken, kvicktänkt, verbal och mångsidig.", en: "Curious, quick-witted, verbal, and versatile." },
    love: { sv: "Mental kemi, humor, samtal och lekfullhet.", en: "Mental chemistry, humor, conversation, and playfulness." },
    drive: { sv: "Växlar snabbt mellan idéer och lär genom variation.", en: "Moves swiftly between ideas and learns through variety." }
  },
  {
    id: "cancer",
    name: { sv: "Kräftan", en: "Cancer" },
    element: { sv: "Vatten", en: "Water" },
    ruler: { sv: "Månen", en: "Moon" },
    traits: { sv: "Intuitiv, omhändertagande, djup och beskyddande.", en: "Intuitive, nurturing, deep, and protective." },
    love: { sv: "Djup omsorg, hemmakänsla och känslomässig trygghet.", en: "Deep care, devotion, and emotional safety." },
    drive: { sv: "Agerar utifrån magkänsla och skyddar dem man älskar.", en: "Acts from gut instinct and fiercely protects loved ones." }
  },
  {
    id: "leo",
    name: { sv: "Lejonet", en: "Leo" },
    element: { sv: "Eld", en: "Fire" },
    ruler: { sv: "Solen", en: "Sun" },
    traits: { sv: "Varm, kreativ, stolt, generös och uttrycksfull.", en: "Warm, creative, proud, generous, and expressive." },
    love: { sv: "Romantisk, storslagen, lojal och vill bli sedd.", en: "Romantic, big-hearted, loyal, and loves appreciation." },
    drive: { sv: "Drivs av hjärta, stolthet och kreativt skapande.", en: "Driven by heart, pride, and creative expression." }
  },
  {
    id: "virgo",
    name: { sv: "Jungfrun", en: "Virgo" },
    element: { sv: "Jord", en: "Earth" },
    ruler: { sv: "Merkurius", en: "Mercury" },
    traits: { sv: "Analytisk, noggrann, hjälpsam och skarpsynt.", en: "Analytical, detail-oriented, helpful, and perceptive." },
    love: { sv: "Visar kärlek genom omtanke, handling och närvaro.", en: "Shows love through thoughtful acts and reliability." },
    drive: { sv: "Förfinar, löser problem och förbättrar system.", en: "Refines, solves problems, and improves systems." }
  },
  {
    id: "libra",
    name: { sv: "Vågen", en: "Libra" },
    element: { sv: "Luft", en: "Air" },
    ruler: { sv: "Venus", en: "Venus" },
    traits: { sv: "Diplomatisk, estetisk, rättvis och relationsorienterad.", en: "Diplomatic, aesthetic, fair-minded, and relational." },
    love: { sv: "Harmoni, skönhet, partnerskap och ömsesidighet.", en: "Harmony, beauty, partnership, and reciprocity." },
    drive: { sv: "Söker balans och agerar strategiskt med charm.", en: "Seeks balance and acts strategically with grace." }
  },
  {
    id: "scorpio",
    name: { sv: "Skorpionen", en: "Scorpio" },
    element: { sv: "Vatten", en: "Water" },
    ruler: { sv: "Pluto & Mars", en: "Pluto & Mars" },
    traits: { sv: "Intensiv, klarsynt, lojal och transformativ.", en: "Intense, perceptive, loyal, and transformative." },
    love: { sv: "Djup samhörighet, ärlighet och stark magnetisk dragningskraft.", en: "Soul-deep bond, honesty, and magnetic passion." },
    drive: { sv: "Fokuserad, strategisk och ger sig inte förrän målet är nått.", en: "Laser-focused, strategic, and unstoppable once committed." }
  },
  {
    id: "sagittarius",
    name: { sv: "Skytten", en: "Sagittarius" },
    element: { sv: "Eld", en: "Fire" },
    ruler: { sv: "Jupiter", en: "Jupiter" },
    traits: { sv: "Frihetsälskande, filosofisk, ärlig och äventyrlig.", en: "Freedom-loving, philosophical, candid, and adventurous." },
    love: { sv: "Växer tillsammans genom skratt, ärlighet och nya horisonter.", en: "Grows together through laughter, honesty, and exploration." },
    drive: { sv: "Söker mening, vidgade vyer och stora visioner.", en: "Driven by meaning, expansion, and big horizons." }
  },
  {
    id: "capricorn",
    name: { sv: "Stenbocken", en: "Capricorn" },
    element: { sv: "Jord", en: "Earth" },
    ruler: { sv: "Saturnus", en: "Saturn" },
    traits: { sv: "Ambitiös, ansvarstagande, vis och disciplinerad.", en: "Ambitious, responsible, wise, and disciplined." },
    love: { sv: "Långsiktig trofasthet, respekt och stadiga löften.", en: "Long-term commitment, respect, and steady devotion." },
    drive: { sv: "Klättrar målmedvetet med tålamod och struktur.", en: "Climbs steadily with patience, strategy, and structure." }
  },
  {
    id: "aquarius",
    name: { sv: "Vattumannen", en: "Aquarius" },
    element: { sv: "Luft", en: "Air" },
    ruler: { sv: "Uranus & Saturnus", en: "Uranus & Saturn" },
    traits: { sv: "Originell, framåtblickande, självständig och nytänkande.", en: "Original, forward-thinking, independent, and inventive." },
    love: { sv: "Vänskap i grunden, frihet och respekt för unikhet.", en: "Friendship at the core, freedom, and honoring individuality." },
    drive: { sv: "Utmanar normer och skapar smarta, nya lösningar.", en: "Challenges norms and invents clever new paths." }
  },
  {
    id: "pisces",
    name: { sv: "Fiskarna", en: "Pisces" },
    element: { sv: "Vatten", en: "Water" },
    ruler: { sv: "Neptunus & Jupiter", en: "Neptune & Jupiter" },
    traits: { sv: "Drömmande, empatisk, konstnärlig och andligt lyhörd.", en: "Dreamy, empathetic, artistic, and spiritually attuned." },
    love: { sv: "Romantisk, inkännande och gränslöst omtänksam.", en: "Romantic, deeply empathetic, and tender." },
    drive: { sv: "Följer inspiration, flöde och kreativa impulser.", en: "Moves with inspiration, intuition, and creative flow." }
  }
];

export const NUMEROLOGY_DATA = {
  1: {
    title: { sv: "Ledaren & Pionjären", en: "The Leader & Pioneer" },
    keywords: { sv: "Självständighet • Initiativ • Mod", en: "Independence • Initiative • Courage" },
    tarot: { sv: "I – Magikern", en: "I – The Magician" },
    overview: {
      sv: "Talet 1 bär skapandets första gnista. Du drivs av att gå din egen väg, ta initiativ och omvandla idéer till konkret verklighet.",
      en: "Number 1 carries the first spark of creation. You are driven to forge your own path, take initiative, and turn ideas into reality."
    },
    strengths: { sv: "Beslutsamhet, originalitet, stark vilja och handlingskraft.", en: "Determination, originality, strong will, and decisive action." },
    challenges: { sv: "Otålighet, envishet eller att vilja bära allt själv utan att be om stöd.", en: "Impatience, stubbornness, or trying to carry everything alone." },
    advice: { sv: "Lita på din riktning, men bjud in andra när resan tjänar på samarbete.", en: "Trust your direction, while welcoming allies when collaboration elevates the journey." }
  },
  2: {
    title: { sv: "Medlaren & Diplomaten", en: "The Mediator & Diplomat" },
    keywords: { sv: "Harmoni • Empati • Samarbete", en: "Harmony • Empathy • Cooperation" },
    tarot: { sv: "II – Översteprästinnan", en: "II – The High Priestess" },
    overview: {
      sv: "Talet 2 representerar balans, lyhördhet och djup mellanmänsklig förståelse. Du läser av stämningar och skapar broar mellan människor.",
      en: "Number 2 represents balance, intuition, and deep interpersonal awareness. You sense subtle shifts and build bridges between people."
    },
    strengths: { sv: "Taktkänsla, lojalitet, stark intuition och förmåga att se flera perspektiv.", en: "Tact, loyalty, strong intuition, and seeing multiple perspectives." },
    challenges: { sv: "Överkänslighet, konflikträdsla eller att sätta andras behov före dina egna.", en: "Oversensitivity, avoiding conflict, or placing others' needs ahead of your own." },
    advice: { sv: "Din mjukhet är en styrka – kombinera den med tydliga personliga gränser.", en: "Your gentleness is a strength—pair it with clear personal boundaries." }
  },
  3: {
    title: { sv: "Skaparen & Kommunikatören", en: "The Creator & Communicator" },
    keywords: { sv: "Kreativitet • Uttryck • Glädje", en: "Creativity • Expression • Joy" },
    tarot: { sv: "III – Kejsarinnan", en: "III – The Empress" },
    overview: {
      sv: "Talet 3 pulserar av fantasi, livslust och uttrycksbehov. Du trivs när du får skapa, berätta, inspirera och ge färg åt tillvaron.",
      en: "Number 3 pulses with imagination, vitality, and expression. You thrive when creating, storytelling, inspiring, and bringing color to life."
    },
    strengths: { sv: "Karisma, humor, idérikedom och förmåga att lyfta stämningen.", en: "Charisma, humor, inventiveness, and lifting the energy around you." },
    challenges: { sv: "Splittrat fokus, många påbörjade projekt och självkritik vid motgång.", en: "Scattered focus, unfinished projects, and self-doubt during setbacks." },
    advice: { sv: "Välj ut dina viktigaste idéer och ge dem struktur så de når hela vägen i mål.", en: "Choose your best ideas and give them structure so they reach completion." }
  },
  4: {
    title: { sv: "Byggaren & Arkitekten", en: "The Builder & Architect" },
    keywords: { sv: "Struktur • Pålitlighet • Hantverk", en: "Structure • Reliability • Craft" },
    tarot: { sv: "IV – Kejsaren", en: "IV – The Emperor" },
    overview: {
      sv: "Talet 4 står för stabil grund, metodiskt arbete och långsiktigt resultat. Du bygger sådant som håller över tid.",
      en: "Number 4 stands for solid foundations, methodical effort, and lasting results. You build things designed to endure."
    },
    strengths: { sv: "Disciplin, praktisk klokhet, uthållighet och hög integritet.", en: "Discipline, practical wisdom, endurance, and strong integrity." },
    challenges: { sv: "Stelhet, motstånd mot snabba förändringar eller att glömma vila.", en: "Rigidity, resistance to sudden change, or forgetting to rest." },
    advice: { sv: "Släpp in lite lekfullhet och flexibilitet i dina rutiner – det gör grunden ännu starkare.", en: "Allow playfulness and flexibility into your routines—it makes the foundation even stronger." }
  },
  5: {
    title: { sv: "Äventyraren & Förändraren", en: "The Adventurer & Catalyst" },
    keywords: { sv: "Frihet • Nyfikenhet • Rörelse", en: "Freedom • Curiosity • Movement" },
    tarot: { sv: "V – Översteprästen", en: "V – The Hierophant" },
    overview: {
      sv: "Talet 5 älskar utveckling, nya horisonter och att lära genom egen erfarenhet. Du anpassar dig snabbt när världen skiftar.",
      en: "Number 5 thrives on growth, new horizons, and learning through direct experience. You adapt quickly when life shifts."
    },
    strengths: { sv: "Mångsidighet, mod, snabbfotat tänkande och smittande energi.", en: "Versatility, courage, quick thinking, and magnetic energy." },
    challenges: { sv: "Rastlöshet, impulsivitet eller svårighet att stanna kvar när det blir vardag.", en: "Restlessness, impulsiveness, or struggling to stay grounded in routine." },
    advice: { sv: "Sann frihet växer bäst när du har några få trygga ankare i vardagen.", en: "True freedom flourishes when paired with a few steady anchors." }
  },
  6: {
    title: { sv: "Vårdaren & Beskyddaren", en: "The Nurturer & Guardian" },
    keywords: { sv: "Omsorg • Ansvar • Hem", en: "Care • Responsibility • Home" },
    tarot: { sv: "VI – De älskande", en: "VI – The Lovers" },
    overview: {
      sv: "Talet 6 är hjärtats och hemmets tal. Du skapar trygghet, skönhet och värme kring dig och tar gärna ansvar för dem du älskar.",
      en: "Number 6 is the number of heart and home. You create warmth, beauty, and safety, naturally stepping up for those you love."
    },
    strengths: { sv: "Värme, pålitlighet, estetiskt sinne och djup medkänsla.", en: "Warmth, dependability, aesthetic sense, and deep compassion." },
    challenges: { sv: "Perfektionism, oro för andra eller att ge bort mer energi än du fyller på.", en: "Perfectionism, worrying over others, or giving more energy than you replenish." },
    advice: { sv: "Kom ihåg att ta emot lika generöst som du ger.", en: "Remember to receive as generously as you give." }
  },
  7: {
    title: { sv: "Sökaren & Filosofen", en: "The Seeker & Mystic" },
    keywords: { sv: "Analys • Intuition • Djup", en: "Analysis • Intuition • Depth" },
    tarot: { sv: "VII – Vagnen", en: "VII – The Chariot" },
    overview: {
      sv: "Talet 7 förenar skarpt intellekt med djup intuition. Du nöjer dig sällan med ytan utan vill förstå hur allt egentligen hänger ihop.",
      en: "Number 7 unites sharp intellect with deep intuition. Rarely satisfied with surface answers, you seek how things truly work beneath."
    },
    strengths: { sv: "Klarsynthet, fokus, självständigt tänkande och andlig nyfikenhet.", en: "Insight, focus, independent thought, and spiritual curiosity." },
    challenges: { sv: "Övertänkande, skepsis eller att dra sig undan för långt i egen tystnad.", en: "Overthinking, skepticism, or retreating too far into solitude." },
    advice: { sv: "Balansera din inre värld med att dela dina insikter med människor du litar på.", en: "Balance solitude by sharing your insights with people you trust." }
  },
  8: {
    title: { sv: "Manifestören & Strategen", en: "The Manifestor & Strategist" },
    keywords: { sv: "Kraft • Överflöd • Ansvar", en: "Power • Abundance • Mastery" },
    tarot: { sv: "VIII – Styrka", en: "VIII – Strength" },
    overview: {
      sv: "Talet 8 handlar om att förena vision med praktisk kraft. Du har förmågan att leda, organisera resurser och nå stora mål.",
      en: "Number 8 merges vision with practical power. You possess the drive to lead, organize resources, and accomplish ambitious goals."
    },
    strengths: { sv: "Uthållighet, affärssinne, auktoritet och förmåga att vända motgång till styrka.", en: "Resilience, strategic clarity, authority, and turning obstacles into strength." },
    challenges: { sv: "Kontrollbehov, arbetsnarkomani eller att mäta självvärde enbart i prestation.", en: "Need for control, overwork, or tying self-worth solely to achievement." },
    advice: { sv: "Låt din drivkraft styras av värderingar och balans, inte bara resultat.", en: "Let your drive be guided by values and balance, not outcomes alone." }
  },
  9: {
    title: { sv: "Humanisten & Visdomsbäraren", en: "The Humanitarian & Sage" },
    keywords: { sv: "Helhet • Medkänsla • Avslut", en: "Wholeness • Compassion • Completion" },
    tarot: { sv: "IX – Eremiten", en: "IX – The Hermit" },
    overview: {
      sv: "Talet 9 rymmer erfarenheten från alla föregående tal. Du har blick för det stora sammanhanget och en naturlig vilja att bidra.",
      en: "Number 9 holds the wisdom of every number before it. You naturally see the bigger picture and feel called to contribute meaningfully."
    },
    strengths: { sv: "Generositet, visdom, kreativ bredd och förmåga att förlåta.", en: "Generosity, wisdom, creative breadth, and capacity to forgive." },
    challenges: { sv: "Svårighet att släppa gamla kapitel eller ta på sig världens tyngd.", en: "Struggling to release old chapters or carrying the weight of the world." },
    advice: { sv: "När du avslutar det som spelat ut sin roll skapar du utrymme för nästa nivå.", en: "Releasing what has run its course clears space for your next evolution." }
  },
  11: {
    title: { sv: "Mästartal 11 – Visionären", en: "Master Number 11 – The Visionary" },
    keywords: { sv: "Intuition • Inspiration • Klarsyn", en: "Intuition • Inspiration • Illumination" },
    tarot: { sv: "XI – Rättvisa / II – Översteprästinnan", en: "XI – Justice / II – High Priestess" },
    overview: {
      sv: "11 är ett kraftfullt mästartal som förstärker intuition, drömmar och kreativ klarsyn. Du fångar ofta upp idéer långt innan andra ser dem.",
      en: "11 is a master number amplifying intuition, dreams, and visionary clarity. You often sense ideas and patterns long before others do."
    },
    strengths: { sv: "Stark magkänsla, inspirerande närvaro och djup känslomässig intelligens.", en: "Keen intuition, inspiring presence, and deep emotional intelligence." },
    challenges: { sv: "Nervös spänning, prestationspress och överstimulering.", en: "Nervous tension, high self-pressure, and sensory overwhelm." },
    advice: { sv: "Jorda dig regelbundet i kroppen och naturen så din intuition förblir lugn och tydlig.", en: "Ground yourself regularly in body and nature so your intuition stays calm and clear." }
  },
  22: {
    title: { sv: "Mästartal 22 – Mästerbyggaren", en: "Master Number 22 – The Master Builder" },
    keywords: { sv: "Stora visioner • Praktik • Genombrott", en: "Grand Vision • Practicality • Mastery" },
    tarot: { sv: "0 – Narren / IV – Kejsaren", en: "0 – The Fool / IV – The Emperor" },
    overview: {
      sv: "22 förenar 11:ans höga visioner med 4:ans praktiska hantverk. Du har potential att bygga stora, hållbara system och projekt.",
      en: "22 unites the lofty vision of 11 with the practical craft of 4. You hold the potential to build enduring systems and impactful projects."
    },
    strengths: { sv: "Strategisk överblick, uthållighet och förmåga att omsätta drömmar i verklighet.", en: "Strategic vision, perseverance, and turning big dreams into tangible reality." },
    challenges: { sv: "Rädsla för att inte räcka till inför egna höga krav.", en: "Fear of falling short under your own ambitious standards." },
    advice: { sv: "Bryt ner stora mål i små, dagliga steg – stora byggverk reses en sten i taget.", en: "Break grand goals into small daily steps—great structures rise one stone at a time." }
  },
  33: {
    title: { sv: "Mästartal 33 – Mästerläraren", en: "Master Number 33 – The Master Teacher" },
    keywords: { sv: "Läkning • Kreativ omsorg • Vägledning", en: "Healing • Creative Care • Guidance" },
    tarot: { sv: "VI – De älskande / III – Kejsarinnan", en: "VI – The Lovers / III – The Empress" },
    overview: {
      sv: "33 kombinerar skaparkraft med djup omtanke. Du lyfter andra genom äkthet, värme och viljan att dela med dig av dina kunskaper.",
      en: "33 blends creative power with profound compassion. You uplift others through authenticity, warmth, and sharing wisdom."
    },
    strengths: { sv: "Omtänksamhet, kreativt ledarskap och stark närvaro.", en: "Compassion, creative leadership, and grounding presence." },
    challenges: { sv: "Att glömma egna behov eller bära ansvar för andras val.", en: "Neglecting personal needs or taking responsibility for others' choices." },
    advice: { sv: "Fyll din egen bägare först – då blir din vägledning både hållbar och äkta.", en: "Fill your own cup first—that keeps your guidance sustainable and authentic." }
  }
};
