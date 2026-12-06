window.COSMIC_DATA = {
  moonPhases: {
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
  },

  // Städer med latitud/longitud (används för Ascendent/Rising & lokal stjärntid)
  cities: [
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
  ],

  // Alla 12 stjärntecken för Sol, Måne, Rising, Merkurius, Venus & Mars
  zodiac: [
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
  ],

  numerology: {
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
  }
};

// Utförliga guider för att hedra och arbeta med gudomar (Deities)
window.DEITIES_DATA = [
  {
    id: "hekate",
    name: { sv: "Hekate", en: "Hecate" },
    pantheon: { sv: "Grekisk", en: "Greek" },
    title: { sv: "Vägskälens & Magins Gudinna", en: "Goddess of Crossroads & Magic" },
    domains: { sv: "Häxkonst • Mörkmåne • Beskydd • Övergångar • Skuggarbete", en: "Witchcraft • Dark Moon • Protection • Thresholds • Shadow Work" },
    overview: {
      sv: "Hekate håller facklorna som lyser upp mörkret när du står vid livets vägskäl. Hon är beskyddare av hemmet, intuitionen och alla som söker sanning bortom rädsla.",
      en: "Hecate carries twin torches illuminating the dark at life's crossroads. She protects the home, intuition, and all who seek truth beyond fear."
    },
    symbols: { sv: "Nycklar, facklor, svarta hundar, ugglor, vägskäl (trevägskorsningar), orm och månskära.", en: "Keys, torches, black dogs, owls, three-way crossroads, serpents, and crescent moons." },
    offerings: { sv: "Rött vin, honung, vitlök, mörkt bröd, oliver, ägg eller mörk choklad. Handling: donera till eller hjälpa hemlösa hundar.", en: "Red wine, honey, garlic, dark bread, olives, eggs, or dark chocolate. Devotional act: helping or donating to shelter dogs." },
    altar: { sv: "Svarta, lila eller röda ljus, gamla nycklar, obsidian, månsten, svart turmalin, lavendel, mugwort (gråbo) och myrra.", en: "Black, purple, or red candles, vintage keys, obsidian, moonstone, black tourmaline, lavender, mugwort, and myrrh." },
    worship: {
      sv: "Tänd ett ljus under nymåne/mörkmåne (Deipnon) och tacka för vägledning. Sätt ut en liten offergåva vid altaret eller ta en kvällspromenad där du medvetet lyssnar efter tecken. Arbeta ärligt med ditt skuggarbete och håll tydliga gränser.",
      en: "Light a candle on the Dark Moon (Deipnon) and give thanks for guidance. Leave a small offering on your altar or take an evening walk listening for signs. Practice honest shadow work and honor strong boundaries."
    },
    bestTime: { sv: "Mörkmåne / Nymåne (Deipnon), skymning och natt.", en: "Dark Moon / New Moon (Deipnon), dusk, and night." }
  },
  {
    id: "freja",
    name: { sv: "Freja", en: "Freyja" },
    pantheon: { sv: "Nordisk", en: "Norse" },
    title: { sv: "Kärlekens, Sejdens & Styrkans Gudinna", en: "Goddess of Love, Seidr & Strength" },
    domains: { sv: "Självkärlek • Sejd/Spådom • Skönhet • Mod • Överflöd", en: "Self-Love • Seidr/Divination • Beauty • Courage • Abundance" },
    overview: {
      sv: "Freja är både mjuk och obevekligt stark – mästare i sejd (nordisk magi och spådom), älskare av skönhet och ledare över hälften av de fallna i Folkvang.",
      en: "Freyja is both tender and fiercely sovereign—master of seidr (Norse magic and divination), lover of beauty, and ruler of Folkvangr."
    },
    symbols: { sv: "Katter, falkfjädrar, bärnsten, guld (Brisingamen), rosor och vildsvin.", en: "Cats, falcon feathers, amber, gold (Brisingamen), roses, and boars." },
    offerings: { sv: "Mjöd, rött vin, jordgubbar, honung, mörk choklad, rosenblad och guldiga smycken. Handling: ta hand om katter och unna dig skönhet utan skuld.", en: "Mead, red wine, strawberries, honey, dark chocolate, rose petals, and gold jewelry. Devotional act: caring for cats and unapologetic self-care." },
    altar: { sv: "Guld, rosa eller gröna ljus, bärnsten, rosenkvarts, smaragd, citrin, kattfigurer och färska blommor.", en: "Gold, pink, or green candles, amber, rose quartz, emerald, citrine, cat figurines, and fresh flowers." },
    worship: {
      sv: "Bär dina finaste smycken eller parfym i hennes ära på fredagar (Frejas dag). Dra tarotkort eller runor med ett tänt ljus och bjud in hennes klarsyn. Öva på att äga ditt eget värde.",
      en: "Wear your favorite jewelry or scent in her honor on Fridays (Freyja's day). Read tarot or runes by candlelight inviting her clarity. Practice owning your worth."
    },
    bestTime: { sv: "Fredagar och fullmåne.", en: "Fridays and Full Moon." }
  },
  {
    id: "oden",
    name: { sv: "Oden", en: "Odin" },
    pantheon: { sv: "Nordisk", en: "Norse" },
    title: { sv: "Allfadern & Visdomssökaren", en: "Allfather & Seeker of Wisdom" },
    domains: { sv: "Visdom • Runor • Poesi • Strategi • Transformation", en: "Wisdom • Runes • Poetry • Strategy • Transformation" },
    overview: {
      sv: "Oden är den outtröttlige sökaren som offrade sitt öga för djupare kunskap. Han uppskattar nyfikenhet, disciplin, studieflit och modet att möta svåra sanningar.",
      en: "Odin is the relentless seeker who sacrificed an eye for deeper wisdom. He respects curiosity, discipline, dedicated study, and facing hard truths."
    },
    symbols: { sv: "Korpar (Hugin & Munin), vargar, spjutet Gungner, runor, askträd och vandringsstav.", en: "Ravens (Huginn & Muninn), wolves, the spear Gungnir, runes, ash trees, and traveler's staff." },
    offerings: { sv: "Mjöd, mörkt öl, gott rött vin, starkt kaffe, dikter eller egna anteckningar från studier. Handling: lär dig något svårt och fördjupa ditt hantverk.", en: "Mead, dark ale, rich red wine, strong coffee, poems, or study notes. Devotional act: mastering a difficult skill." },
    altar: { sv: "Mörkblå, grå eller svarta ljus, korpfjädrar, runstenar, labradorit, lapis lazuli, rökkvarts och en anteckningsbok.", en: "Dark blue, grey, or black candles, raven feathers, rune sets, labradorite, lapis lazuli, smoky quartz, and a journal." },
    worship: {
      sv: "Tillängna dina studiepass, skrivstunder eller din morgonkaffe till Hugin (tanke) och Munin (minne) på onsdagar (Odens dag). Studera runor och våga ifrågasätta dina gamla antaganden.",
      en: "Dedicate your study sessions, writing, or morning coffee to Huginn (thought) and Muninn (memory) on Wednesdays (Odin's day). Study runes and question old assumptions."
    },
    bestTime: { sv: "Onsdagar, blåsiga kvällar och skymning.", en: "Wednesdays, windy evenings, and twilight." }
  },
  {
    id: "lilith",
    name: { sv: "Lilith", en: "Lilith" },
    pantheon: { sv: "Mesopotamisk / Folklore", en: "Mesopotamian / Folklore" },
    title: { sv: "Nattens & Självständighetens Drottning", en: "Queen of the Night & Sovereignty" },
    domains: { sv: "Självständighet • Gränser • Skuggarbete • Inre eld • Frihet", en: "Independence • Boundaries • Shadow Work • Inner Fire • Freedom" },
    overview: {
      sv: "Lilith vägrade underkasta sig och står som symbol för kompromisslös självrespekt, vild frihet och att omfamna de delar av sig själv som omvärlden försökt tysta.",
      en: "Lilith refused submission and stands as a symbol of uncompromising self-respect, fierce freedom, and reclaiming parts of yourself the world tried to silence."
    },
    symbols: { sv: "Ugglor, ormar, svarta månen, granatäpple, vingar och röda rosor.", en: "Owls, serpents, Black Moon, pomegranate, wings, and red roses." },
    offerings: { sv: "Rött vin, granatäpple, mörk choklad, kanel, drakblodsrökelse. Handling: säg tydligt nej när dina gränser testas.", en: "Red wine, pomegranate, dark chocolate, cinnamon, dragon's blood incense. Devotional act: saying a firm no when your boundaries are crossed." },
    altar: { sv: "Svarta och djupröda ljus, svart obsidian, granat, karneol, orm- eller ugglesymboler och spegel.", en: "Black and deep red candles, black obsidian, garnet, carnelian, serpent or owl imagery, and a mirror." },
    worship: {
      sv: "Skriv skuggdagbok i skenet av ett rött eller svart ljus. Öva på att tala din sanning högt utan ursäkter och fira din egen kraft och integritet.",
      en: "Write shadow-work journal entries by red or black candlelight. Practice speaking your truth aloud without apology and honor your personal sovereignty."
    },
    bestTime: { sv: "Nymåne / Mörkmåne, sen natt och lördagar.", en: "New / Dark Moon, late night, and Saturdays." }
  },
  {
    id: "afrodite",
    name: { sv: "Afrodite", en: "Aphrodite" },
    pantheon: { sv: "Grekisk", en: "Greek" },
    title: { sv: "Skönhetens, Kärlekens & Havets Gudinna", en: "Goddess of Beauty, Love & the Sea" },
    domains: { sv: "Kärlek • Självkänsla • Estetik • Glädje • Sensualitet", en: "Love • Self-Worth • Aesthetics • Pleasure • Sensuality" },
    overview: {
      sv: "Född ur havsskummet bär Afrodite både mjuk romans och stark livsaptit. Att arbeta med henne handlar i grunden om att lära sig älska sig själv och njuta av livet.",
      en: "Born from sea foam, Aphrodite carries both tender romance and fierce zest for life. Working with her starts with loving yourself and savoring beauty."
    },
    symbols: { sv: "Snäckskal, pärlor, speglar, duvor, rosor, äpplen och koppar.", en: "Seashells, pearls, mirrors, doves, roses, apples, and copper." },
    offerings: { sv: "Rosente, honung, färska frukter (äpple, persika, bär), sött vin, rosenolja och vackra dikter.", en: "Rose tea, honey, fresh fruit (apples, peaches, berries), sweet wine, rose oil, and love poetry." },
    altar: { sv: "Rosa, vita eller guldiga ljus, snäckor, rosenkvarts, pärlor, en vacker spegel och torkade rosenblad.", en: "Pink, white, or gold candles, seashells, rose quartz, pearls, an ornate mirror, and dried rose petals." },
    worship: {
      sv: "Gör hudvård, bad eller din morgonrutin till en medveten glamor-ritual. Säg en ärlig komplimang till dig själv i spegeln och omge dig med konst och musik som får dig att känna dig levande.",
      en: "Turn skincare, bathing, or getting dressed into a mindful glamour ritual. Give yourself an honest compliment in the mirror and surround yourself with beauty."
    },
    bestTime: { sv: "Fredagar, gryning och fullmåne.", en: "Fridays, dawn, and Full Moon." }
  },
  {
    id: "apollon",
    name: { sv: "Apollon", en: "Apollo" },
    pantheon: { sv: "Grekisk", en: "Greek" },
    title: { sv: "Ljusets, Musikens & Profetians Gud", en: "God of Light, Music & Prophecy" },
    domains: { sv: "Kreativitet • Musik • Spådom • Sanning • Läkning", en: "Creativity • Music • Divination • Truth • Healing" },
    overview: {
      sv: "Apollon är solens, konstens och oraklets beskyddare. Han för med sig klarhet, kreativ gnista, ärlighet och värme under mörka perioder.",
      en: "Apollo is the patron of the sun, arts, and oracles. He brings clarity, creative fire, honesty, and warmth during darker seasons."
    },
    symbols: { sv: "Solen, lyra, lagerblad, pilbåge, svan, korp och guld.", en: "Sun, lyre, bay laurel, bow, swan, raven, and gold." },
    offerings: { sv: "Lagerblad, apelsin, honung, solrosor, örtte eller att spela/sjunga din favoritmusik som gåva.", en: "Bay leaves, oranges, honey, sunflowers, herbal tea, or playing/singing music as a devotional act." },
    altar: { sv: "Gula, guldiga eller vita ljus, citrin, tigeröga, solsten, lagerblad och musikinstrument eller låttexter.", en: "Yellow, gold, or white candles, citrine, tiger's eye, sunstone, bay leaves, and musical items." },
    worship: {
      sv: "Öppna gardinerna på morgonen och hälsa solljuset. Skapa en spellista tillägnad honom, skriv poesi eller använd tarot för att söka rak och tydlig sanning.",
      en: "Open your curtains in the morning to greet the light. Create a devotional playlist, write poetry, or use tarot to seek clear, direct truth."
    },
    bestTime: { sv: "Söndagar, soluppgång och mitt på dagen.", en: "Sundays, sunrise, and noon." }
  },
  {
    id: "artemis",
    name: { sv: "Artemis", en: "Artemis" },
    pantheon: { sv: "Grekisk", en: "Greek" },
    title: { sv: "Vildmarkens, Månens & Beskyddets Gudinna", en: "Goddess of Wilderness, Moon & Protection" },
    domains: { sv: "Natur • Oberoende • Fokus • Beskydd • Månen", en: "Nature • Independence • Focus • Protection • Moon" },
    overview: {
      sv: "Artemis vandrar fritt genom skogarna under månskenet. Hon beskyddar vilda djur, barn och alla som vill bevara sin integritet och sitt skarpa fokus.",
      en: "Artemis roams freely through moonlit forests. She protects wild creatures, children, and all who guard their independence and sharp focus."
    },
    symbols: { sv: "Pil och båge, hjort, månskära, björn, silver och cypressträd.", en: "Bow and arrow, deer, crescent moon, bear, silver, and cypress." },
    offerings: { sv: "Källvatten, honungskakor, bär, nötter och grönt te. Handling: plocka skräp i skogen eller stötta djurskydd.", en: "Spring water, honey cakes, berries, nuts, and green tea. Devotional act: cleaning litter in nature or supporting wildlife." },
    altar: { sv: "Silver, vita eller skogsgröna ljus, månsten, grön aventurin, kottar, fjädrar och månsymboler.", en: "Silver, white, or forest green candles, moonstone, green aventurine, pinecones, feathers, and lunar symbols." },
    worship: {
      sv: "Gå ut i skogen utan hörlurar och var helt närvarande i naturen. Sätt tydliga mål (sikta pilen) och arbeta med månkalendern.",
      en: "Walk in the woods without headphones and stay fully present with nature. Set clear targets (aim the arrow) and work with the lunar calendar."
    },
    bestTime: { sv: "Måndagar, nymåne och månbelysta kvällar.", en: "Mondays, New Moon, and moonlit nights." }
  },
  {
    id: "loke",
    name: { sv: "Loke", en: "Loki" },
    pantheon: { sv: "Nordisk", en: "Norse" },
    title: { sv: "Förändringens, Eldens & Listens Gud", en: "God of Change, Fire & Wit" },
    domains: { sv: "Förvandling • Humor • Utanförskap • Kreativa genvägar • Sanning", en: "Transformation • Humor • Resilience • Cleverness • Truth" },
    overview: {
      sv: "Loke är katalysatorn som skakar om när saker stagnerat. Han påminner om att skratta mitt i kaoset, tänka utanför boxen och acceptera sina mindre perfekta sidor.",
      en: "Loki is the catalyst who shakes things up when life stagnates. He reminds you to laugh amid chaos, think outside the box, and embrace your imperfect edges."
    },
    symbols: { sv: "Räv, spindlar, ormar, eld, tärningar och skiftande former.", en: "Fox, spiders, serpents, fire, dice, and shapeshifting." },
    offerings: { sv: "Kanelbullar, sötsaker, kryddig dryck (kanel/ingefära), starkt kaffe eller whiskey. Handling: våga skratta åt dig själv och bryt en trist rutin.", en: "Cinnamon treats, sweets, spiced drinks, strong coffee, or whiskey. Devotional act: laughing at yourself and breaking stale routines." },
    altar: { sv: "Gröna, orangea eller röda ljus, karneol, röd jaspis, kanelstänger, tärningar och udda små fynd.", en: "Green, orange, or red candles, carnelian, red jasper, cinnamon sticks, dice, and quirky curiosities." },
    worship: {
      sv: "Prata avslappnat och ärligt – Loke uppskattar äkthet framför stela ceremonier. Be om hjälp när du behöver kreativa lösningar eller mod att förändra något som kört fast.",
      en: "Speak casually and honestly—Loki prefers authenticity over stiff formality. Call on him when you need clever solutions or courage to disrupt stagnation."
    },
    bestTime: { sv: "Lördagar, när som helst vid förändring eller skymning.", en: "Saturdays, or anytime during sudden shifts." }
  },
  {
    id: "anubis",
    name: { sv: "Anubis", en: "Anubis" },
    pantheon: { sv: "Egyptisk", en: "Egyptian" },
    title: { sv: "Övergångarnas & Sanningens Beskyddare", en: "Guardian of Thresholds & Truth" },
    domains: { sv: "Beskydd • Förfäder • Sorgbearbetning • Sanning • Balans", en: "Protection • Ancestors • Grief Work • Truth • Balance" },
    overview: {
      sv: "Anubis väger hjärtat mot sanningens fjäder och leder själar tryggt genom mörker och stora livsövergångar. Hans energi är lugn, värdig, tystlåten och djupt beskyddande.",
      en: "Anubis weighs the heart against the feather of truth and guides souls safely through darkness and major transitions. His presence is calm, dignified, and protective."
    },
    symbols: { sv: "Schakal, vågskål, ankh, fjäder, svart och guld.", en: "Jackal, scales, ankh, feather, black and gold." },
    offerings: { sv: "Kallt vatten, mörkt bröd, mörk choklad, rökelse (myrra/frankincense) och svart kaffe.", en: "Cool water, dark bread, dark chocolate, myrrh or frankincense, and black coffee." },
    altar: { sv: "Svarta och guldiga ljus, svart obsidian, onyx, lapis lazuli, fjädrar och foton/minnen av förfäder.", en: "Black and gold candles, black obsidian, onyx, lapis lazuli, feathers, and ancestor keepsakes." },
    worship: {
      sv: "Sitt i stillhet med ett tänt ljus och reflektera över vad som tynger ditt hjärta. Visa respekt för dina förfäder och lev med ärlighet och integritet.",
      en: "Sit in quiet candlelight reflecting on what weighs on your heart. Honor your ancestors and strive to live with honesty and integrity."
    },
    bestTime: { sv: "Avtagande måne, natt och stilla kvällar.", en: "Waning Moon, night, and quiet evenings." }
  },
  {
    id: "isis",
    name: { sv: "Isis (Aset)", en: "Isis (Aset)" },
    pantheon: { sv: "Egyptisk", en: "Egyptian" },
    title: { sv: "Magins, Läkningens & Visdomens Drottning", en: "Queen of Magic, Healing & Wisdom" },
    domains: { sv: "Magi • Läkning • Familj • Visdom • Beskydd", en: "Magic • Healing • Family • Wisdom • Protection" },
    overview: {
      sv: "Isis är känd som 'Stor i magi' – en mäktig helare, beskyddare av hem och barn, samt mästare över ordets och ritualens kraft.",
      en: "Known as 'Great of Magic,' Isis is a powerful healer, protector of home and children, and master of sacred words and ritual."
    },
    symbols: { sv: "Utbredda vingar, ankh, tyet-knuten, solskiva med horn och lotusblomma.", en: "Outstretched wings, ankh, Tyet knot, solar disk with horns, and lotus." },
    offerings: { sv: "Mjölk, honung, färskt vatten, bröd, dadlar, vin och frankincense.", en: "Milk, honey, fresh water, bread, dates, wine, and frankincense." },
    altar: { sv: "Guld, blå och vita ljus, lapis lazuli, bergkristall, karneol och en liten skål rent vatten.", en: "Gold, blue, and white candles, lapis lazuli, clear quartz, carnelian, and a small bowl of clean water." },
    worship: {
      sv: "Tala dina intentioner högt – i egyptisk tradition bär uttalade ord (Heka) skaparkraft. Hedra henne genom att vårda ditt hem och lära dig nya läkande eller magiska färdigheter.",
      en: "Speak your intentions aloud—in Egyptian tradition spoken words (Heka) hold creative power. Honor her by tending your home and studying healing or magical arts."
    },
    bestTime: { sv: "Fullmåne, gryning och torsdagar.", en: "Full Moon, dawn, and Thursdays." }
  },
  {
    id: "morrigan",
    name: { sv: "The Morrígan", en: "The Morrígan" },
    pantheon: { sv: "Keltisk", en: "Celtic" },
    title: { sv: "Ödets, Suveränitetens & Förvandlingens Drottning", en: "Queen of Fate, Sovereignty & Transformation" },
    domains: { sv: "Suveränitet • Mod • Spådom • Beskydd • Inre styrka", en: "Sovereignty • Courage • Prophecy • Protection • Inner Strength" },
    overview: {
      sv: "The Morrígan utmanar dig att stå rakryggad i din egen makt. Hon arbetar rakt och tydligt – hon hjälper dig rensa bort rädsla och äga ditt öde.",
      en: "The Morrígan challenges you to stand tall in your own power. Direct and uncompromising, she helps burn away fear and claim your destiny."
    },
    symbols: { sv: "Kråkor, korpar, svärd, mörk skog, dimma och rött/svart.", en: "Crows, ravens, swords, mist, and red/black." },
    offerings: { sv: "Rött vin, mörkt öl, äpplen, björnbär, kanel. Handling: stå upp för dig själv eller någon som inte kan försvara sig.", en: "Red wine, dark stout, apples, blackberries, cinnamon. Devotional act: standing up for yourself or someone vulnerable." },
    altar: { sv: "Svarta och djupröda ljus, järn/nycklar, svart turmalin, röd jaspis, obsidian och kråkfjädrar.", en: "Black and deep red candles, iron pieces, black tourmaline, red jasper, obsidian, and crow feathers." },
    worship: {
      sv: "Ge bara löften du faktiskt tänker hålla. Gör modiga val, studera spådom och visa respekt för kråkfåglar i din vardag.",
      en: "Only make promises you intend to keep. Choose courage over comfort, study divination, and show respect to corvids in daily life."
    },
    bestTime: { sv: "Tisdagar, stormiga kvällar och Samhain (hösten).", en: "Tuesdays, stormy nights, and Samhain (autumn)." }
  },
  {
    id: "brigid",
    name: { sv: "Brigid", en: "Brigid" },
    pantheon: { sv: "Keltisk", en: "Celtic" },
    title: { sv: "Hemsidans, Eldens, Poesins & Hantverkets Gudinna", en: "Goddess of Hearth, Fire, Poetry & Craft" },
    domains: { sv: "Hantverk • Läkning • Poesi • Hem • Inspiration", en: "Craft • Healing • Poetry • Hearth • Inspiration" },
    overview: {
      sv: "Brigid är den heliga eldens väktare – beskyddare av smeder, skapare, helare och det varma hemmet. Hon skänker både praktisk skaparkraft och stilla läkning.",
      en: "Brigid is keeper of the sacred flame—patron of makers, poets, healers, and the warm hearth. She brings practical creativity alongside gentle healing."
    },
    symbols: { sv: "Levande ljus, Brigids kors, källor, eldhärd, snödroppar och svan.", en: "Candle flame, Brigid's cross, sacred wells, hearth, snowdrops, and swan." },
    offerings: { sv: "Färskt bröd, smör, mjölk, örtte (kamomill/mynta), honung och egengjort hantverk eller dikter.", en: "Fresh bread, butter, milk, herbal tea (chamomile/mint), honey, and handmade crafts or poems." },
    altar: { sv: "Vita, orangea eller gröna ljus, karneol, citrin, bergkristall, örter och en liten skål källvatten.", en: "White, orange, or green candles, carnelian, citrine, clear quartz, herbs, and a bowl of fresh water." },
    worship: {
      sv: "Tänd ett ljus när du lagar mat, bygger, skriver eller skapar något med händerna. Bjud in hennes eld som kreativ gnista i dina vardagsprojekt.",
      en: "Light a candle while cooking, crafting, writing, or building something with your hands. Invite her flame as creative inspiration in daily projects."
    },
    bestTime: { sv: "Gryning, Imbolc (tidig vår) och torsdagar.", en: "Dawn, Imbolc (early spring), and Thursdays." }
  }
];
