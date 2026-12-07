const maj = (
  id,
  svName,
  enName,
  svElement,
  enElement,
  svAstro,
  enAstro,
  yesNo,
  svUp,
  enUp,
  svRev,
  enRev,
  svArch,
  enArch
) => ({
  id,
  arcana: "major",
  name: { sv: svName, en: enName },
  element: { sv: svElement, en: enElement },
  astrology: { sv: svAstro, en: enAstro },
  yesNo,
  upright: { sv: svUp, en: enUp },
  reversed: { sv: svRev, en: enRev },
  archetype: { sv: svArch, en: enArch }
});

export const TAROT_MAJOR = [
  maj(
    "maj-00", "Narren", "The Fool", "Luft", "Air", "Uranus", "Uranus", "yes",
    "Ny början, spontanitet, tillit till resan och frihet.",
    "New beginnings, spontaneity, trust in the journey, and freedom.",
    "Oförsiktighet, rädsla för att ta steget eller brist på planering.",
    "Recklessness, fear of taking the leap, or lack of planning.",
    "Narren är den eviga nybörjaren och vandraren som kliver ut mot det okända med lätt packning. Arketypen påminner om att nya kapitel kräver nyfikenhet, tillit och modet att släppa behovet av att ha alla svar i förväg.",
    "The Fool is the eternal beginner and wanderer stepping into the unknown with an open heart. This archetype reminds you that new chapters call for curiosity, trust, and the courage to move forward without having every answer."
  ),
  maj(
    "maj-01", "Magikern", "The Magician", "Luft", "Air", "Merkurius", "Mercury", "yes",
    "Manifestation, viljestyrka, kreativitet och att ha alla verktyg.",
    "Manifestation, willpower, creativity, and having all the tools.",
    "Manipulation, outnyttjad potential eller brist på fokus.",
    "Manipulation, untapped potential, or lack of focus.",
    "Magikern är skaparen och brobyggaren mellan tanke och verklighet. Arketypen visar att du redan har verktygen, kunskapen och viljestyrkan som krävs – nyckeln nu är fokuserad handling och tydlig intention.",
    "The Magician is the creator and bridge between thought and reality. This archetype shows you already possess the tools, skill, and willpower needed—the key now is focused action and clear intention."
  ),
  maj(
    "maj-02", "Översteprästinnan", "The High Priestess", "Vatten", "Water", "Månen", "Moon", "maybe",
    "Intuition, inre visdom, mystik och det undermedvetna.",
    "Intuition, inner wisdom, mystery, and the subconscious.",
    "Hemligheter, att ignorera magkänslan eller ytlighet.",
    "Secrets, ignoring gut feelings, or superficiality.",
    "Översteprästinnan vaktar tröskeln till det undermedvetna, drömmar och tyst vetande. Hennes arketyp uppmanar dig att sakta ner, lyssna bortom bruset och lita på de subtila signaler som logiken ännu inte kan förklara.",
    "The High Priestess guards the threshold of the subconscious, dreams, and quiet knowing. Her archetype invites you to slow down, listen beneath the noise, and trust subtle insights before logic catches up."
  ),
  maj(
    "maj-03", "Kejsarinnan", "The Empress", "Jord", "Earth", "Venus", "Venus", "yes",
    "Överflöd, skaparkraft, omsorg, natur och sensualitet.",
    "Abundance, creativity, nurturing, nature, and sensuality.",
    "Kreativ blockering, överbeskyddande eller att glömma sig själv.",
    "Creative block, overprotectiveness, or neglecting self-care.",
    "Kejsarinnan förkroppsligar fruktbarhet, skaparkraft, sensualitet och jordnära omsorg. Arketypen bjuder in dig att nära dina projekt, din kropp och dina relationer med värme och tålamod så att de får blomma ut naturligt.",
    "The Empress embodies abundance, creativity, sensuality, and grounded nurturing. This archetype invites you to tend to your projects, body, and relationships with warmth so they can flourish naturally."
  ),
  maj(
    "maj-04", "Kejsaren", "The Emperor", "Eld", "Fire", "Väduren", "Aries", "yes",
    "Struktur, auktoritet, stabilitet och tydliga gränser.",
    "Structure, authority, stability, and clear boundaries.",
    "Kontrollbehov, stelhet eller brist på disciplin.",
    "Excessive control, rigidity, or lack of discipline.",
    "Kejsaren står för ordning, struktur, beskydd och moget ledarskap. Arketypen handlar om att ta ansvar för ditt eget rike, sätta tydliga gränser och bygga stadiga ramar som ger långsiktig trygghet.",
    "The Emperor represents order, structure, protection, and steady leadership. This archetype calls you to take ownership of your domain, set clear boundaries, and build frameworks that support long-term stability."
  ),
  maj(
    "maj-05", "Översteprästen", "The Hierophant", "Jord", "Earth", "Oxen", "Taurus", "maybe",
    "Tradition, vägledning, lärande och gemensamma värderingar.",
    "Tradition, guidance, learning, and shared values.",
    "Att bryta normer, dogmatism eller att gå sin egen väg.",
    "Breaking norms, dogmatism, or forging your own path.",
    "Översteprästen är läraren, vägledaren och bäraren av tradition och gemensamma värderingar. Arketypen pekar på djupare lärande, mentorskap eller att utforska vilka principer och övertygelser du faktiskt vill leva efter.",
    "The Hierophant is the teacher, guide, and keeper of tradition and shared wisdom. This archetype points toward deeper study, mentorship, or examining which core values and principles truly anchor your life."
  ),
  maj(
    "maj-06", "De älskande", "The Lovers", "Luft", "Air", "Tvillingarna", "Gemini", "yes",
    "Kärlek, harmoni, djup samhörighet och viktiga värderingsval.",
    "Love, harmony, deep connection, and meaningful value choices.",
    "Obalans, tvekan inför ett val eller konflikt i relationer.",
    "Disharmony, hesitation over a choice, or relationship conflict.",
    "De älskande handlar inte bara om romantik utan om djup samklang och hjärtats val. Arketypen ställer dig inför vad du verkligen värdesätter och uppmanar dig att välja äkthet framför bekvämlighet.",
    "The Lovers speaks not only of romance, but of deep alignment and heartfelt choice. This archetype asks what you truly value and encourages choosing authenticity over convenience."
  ),
  maj(
    "maj-07", "Vagnen", "The Chariot", "Vatten", "Water", "Kräftan", "Cancer", "yes",
    "Framåtanda, målmedvetenhet, seger och självkontroll.",
    "Momentum, determination, victory, and self-control.",
    "Brist på riktning, motstånd eller att tappa kontrollen.",
    "Lack of direction, resistance, or losing control.",
    "Vagnen är krigaren och segraren som håller ihop motstridiga krafter med fast hand. Arketypen visar att framgång nu kommer genom riktning, självdisciplin och modet att styra kursen även när det skakar.",
    "The Chariot is the driver and victor uniting opposing forces with a steady hand. This archetype shows that progress comes through clear direction, self-discipline, and steering confidently through turbulence."
  ),
  maj(
    "maj-08", "Styrka", "Strength", "Eld", "Fire", "Lejonet", "Leo", "yes",
    "Inre mod, tålamod, medkänsla och mjuk uthållighet.",
    "Inner courage, patience, compassion, and gentle resilience.",
    "Självtvivel, låg energi eller svårighet att tygla impulser.",
    "Self-doubt, low energy, or difficulty taming impulses.",
    "Styrka representerar det stilla modet som tämjer råa impulser med värme snarare än tvång. Arketypen påminner om att din största kraft ligger i tålamod, medkänsla och förmågan att stå stadigt i stormen.",
    "Strength represents quiet courage that tames raw impulses through compassion rather than force. This archetype reminds you that your deepest power lies in patience, heart, and steady presence."
  ),
  maj(
    "maj-09", "Eremiten", "The Hermit", "Jord", "Earth", "Jungfrun", "Virgo", "maybe",
    "Självrannsakan, stillhet, inre sökande och visdom.",
    "Introspection, solitude, inner searching, and wisdom.",
    "Isolering, ensamhet eller att dra sig undan för mycket.",
    "Isolation, loneliness, or withdrawing too far.",
    "Eremiten är den vise sökaren som drar sig undan världens brus för att finna sitt eget inre ljus. Arketypen visar att svaren du letar efter inte finns utifrån just nu, utan i stillhet, reflektion och ärlig självrannsakan.",
    "The Hermit is the wise seeker stepping back from outer noise to find an inner lantern. This archetype signals that the answers you need lie within solitude, reflection, and honest self-inquiry."
  ),
  maj(
    "maj-10", "Ödets hjul", "Wheel of Fortune", "Eld", "Fire", "Jupiter", "Jupiter", "yes",
    "Vändpunkt, cykler, tur och oväntad förändring.",
    "Turning point, cycles, luck, and unexpected change.",
    "Motgång, motstånd mot förändring eller tillfälliga hinder.",
    "Setbacks, resisting change, or temporary obstacles.",
    "Ödets hjul symboliserar livets ständiga cykler, vändpunkter och skiften bortom vår direkta kontroll. Arketypen påminner om att inget tillstånd varar för evigt – konsten är att följa med i rörelsen och fånga medvinden.",
    "The Wheel of Fortune symbolizes life's turning cycles, fate, and shifts beyond direct control. This archetype reminds you that nothing stays fixed forever—wisdom lies in adapting and catching the momentum."
  ),
  maj(
    "maj-11", "Rättvisa", "Justice", "Luft", "Air", "Vågen", "Libra", "maybe",
    "Balans, sanning, ansvar och rättvisa beslut.",
    "Balance, truth, accountability, and fair decisions.",
    "Obalans, undvikande av ansvar eller partiskhet.",
    "Unfairness, avoiding accountability, or bias.",
    "Rättvisa är sanningens vågskål där handling och konsekvens möts i full klarhet. Arketypen ber dig vara helt ärlig mot dig själv, väga fakta objektivt och fatta beslut som håller i längden.",
    "Justice is the scale of truth where cause and effect meet in full clarity. This archetype asks for complete honesty, objective weighing of facts, and decisions rooted in integrity."
  ),
  maj(
    "maj-12", "Den hängde", "The Hanged Man", "Vatten", "Water", "Neptunus", "Neptune", "maybe",
    "Nytt perspektiv, paus, acceptans och att släppa taget.",
    "New perspective, pause, acceptance, and letting go.",
    "Stagnation, fördröjning eller ovilja att se saker annorlunda.",
    "Stagnation, delays, or unwillingness to shift perspective.",
    "Den hängde är mystikern som frivilligt stannar upp och vänder blicken upp och ner. Arketypen visar att ett tillfälligt stopp inte är ett misslyckande, utan en chans att släppa kontrollen och se en helt ny lösning.",
    "The Hanged Man is the mystic who pauses willingly to view the world upside down. This archetype shows that a pause is not failure, but an invitation to surrender control and discover a fresh perspective."
  ),
  maj(
    "maj-13", "Döden", "Death", "Vatten", "Water", "Skorpionen", "Scorpio", "no",
    "Transformation, avslut som ger plats för något nytt.",
    "Transformation, endings that clear space for renewal.",
    "Rädsla för förändring, att hålla fast vid det förflutna.",
    "Fear of change, clinging to the past.",
    "Döden är den stora förvandlaren som rensar bort det som spelat ut sin roll. Arketypen handlar om naturliga avslut och ömsning av gammalt skinn – först när det gamla får gå kan något nytt slå rot.",
    "Death is the great transformer clearing away what has outlived its purpose. This archetype speaks of natural endings and shedding old skin—only when the old falls away can renewal take root."
  ),
  maj(
    "maj-14", "Måttfullhet", "Temperance", "Eld", "Fire", "Skytten", "Sagittarius", "yes",
    "Harmoni, tålamod, läkning och gyllene medelväg.",
    "Harmony, patience, healing, and the middle path.",
    "Obalans, överdrifter eller otålighet.",
    "Imbalance, excess, or impatience.",
    "Måttfullhet är alkemisten som blandar motsatser till en harmonisk helhet. Arketypen manar till tålamod, läkning och balans – att låta saker mogna i rätt takt i stället för att pressa fram resultat.",
    "Temperance is the alchemist blending opposites into a harmonious whole. This archetype encourages patience, healing, and balance—allowing things to mature organically rather than forcing outcomes."
  ),
  maj(
    "maj-15", "Djävulen", "The Devil", "Jord", "Earth", "Stenbocken", "Capricorn", "no",
    "Frestelse, bundenhet, skuggsidor och starka begär.",
    "Temptation, attachment, shadow self, and strong desires.",
    "Frigörelse, insikt om ohälsosamma mönster och ny frihet.",
    "Liberation, recognizing unhealthy patterns, and reclaiming freedom.",
    "Djävulen speglar våra skuggsidor, begär och de osynliga kedjor vi ibland själva håller fast vid. Arketypen bjuder in dig att syna gamla vanor, rädslor eller beroenden i ljuset så att du kan ta tillbaka din frihet.",
    "The Devil mirrors our shadow side, temptations, and the invisible chains we sometimes hold onto ourselves. This archetype invites you to examine attachments or fears honestly so you can reclaim your freedom."
  ),
  maj(
    "maj-16", "Tornet", "The Tower", "Eld", "Fire", "Mars", "Mars", "no",
    "Plötslig förändring, sanning som bryter igenom och uppvaknande.",
    "Sudden upheaval, breakthrough truth, and awakening.",
    "Att skjuta upp oundviklig förändring eller lindrigare omställning.",
    "Delaying inevitable change or a milder shake-up.",
    "Tornet är blixten som slår ner i falska fasader och sköra grunder. Även om skiftet kan kännas omskakande befriar arketypen dig från illusioner så att du kan bygga något mycket sannare på fast mark.",
    "The Tower is the lightning strike shattering fragile foundations and false facades. Though disruptive, this archetype frees you from illusion so you can rebuild on honest, solid ground."
  ),
  maj(
    "maj-17", "Stjärnan", "The Star", "Luft", "Air", "Vattumannen", "Aquarius", "yes",
    "Hopp, läkning, inspiration och lugn framtidstro.",
    "Hope, healing, inspiration, and calm faith in the future.",
    "Tappat hopp, trötthet eller behov av att hitta tillbaka till tilliten.",
    "Loss of faith, fatigue, or needing to reconnect with hope.",
    "Stjärnan kommer efter stormen som en stilla källa av hopp, läkning och förnyad tillit. Arketypen påminner om att du är på rätt väg och att klarhet, inspiration och lugn återvänder steg för steg.",
    "The Star arrives after the storm as a quiet wellspring of hope, healing, and renewed faith. This archetype reassures you that you are guided and that clarity and inspiration are returning."
  ),
  maj(
    "maj-18", "Månen", "The Moon", "Vatten", "Water", "Fiskarna", "Pisces", "maybe",
    "Drömmar, intuition, illusioner och det som döljs i mörkret.",
    "Dreams, intuition, illusions, and what lies beneath the surface.",
    "Klarhet som växer fram, släppa oro eller genomskåda dimma.",
    "Emerging clarity, releasing anxiety, or seeing through fog.",
    "Månen belyser drömmarnas, intuitionens och skuggornas landskap där inget är helt svartvitt. Arketypen uppmanar dig att gå varsamt fram genom dimman, skilja rädsla från magkänsla och låta sanningen klarna i sin egen tid.",
    "The Moon illuminates the realm of dreams, intuition, and shadows where nothing is black and white. This archetype urges you to walk gently through uncertainty, separating fear from intuition."
  ),
  maj(
    "maj-19", "Solen", "The Sun", "Eld", "Fire", "Solen", "Sun", "yes",
    "Glädje, värme, framgång, tydlighet och livskraft.",
    "Joy, warmth, success, clarity, and vitality.",
    "Tillfälliga moln, dämpad entusiasm eller orealistiska förväntningar.",
    "Temporary clouds, muted enthusiasm, or unrealistic expectations.",
    "Solen är livskraftens, glädjens och den obrutna klarhetens arketyp. Den sprider värme över situationen och påminner dig om att fira framsteg, vara öppen med vem du är och lita på din egen lyskraft.",
    "The Sun is the archetype of vitality, joy, and unmistakable clarity. It brings warmth to your situation, reminding you to celebrate progress, show up openly, and trust your own radiance."
  ),
  maj(
    "maj-20", "Domen", "Judgement", "Eld", "Fire", "Pluto", "Pluto", "yes",
    "Uppvaknande, kall, förlåtelse och att ta nästa stora steg.",
    "Awakening, calling, forgiveness, and stepping into a new chapter.",
    "Självkritik, tvekan eller att ignorera ett inre kall.",
    "Self-criticism, doubt, or ignoring an inner calling.",
    "Domen är uppvaknandets trumpet som kallar dig till ett högre och mer medvetet kapitel. Arketypen handlar om förlåtelse, att summera gamla lärdomar utan skuld och våga svara på ett inre kall.",
    "Judgement is the call of awakening inviting you into a more conscious chapter. This archetype centers on forgiveness, integrating past lessons without guilt, and answering an inner calling."
  ),
  maj(
    "maj-21", "Världen", "The World", "Jord", "Earth", "Saturnus", "Saturn", "yes",
    "Fullbordan, helhet, måluppfyllelse och en avslutad cykel.",
    "Completion, wholeness, achievement, and closing a cycle.",
    "Oavslutade trådar, försening eller behov av ett sista steg.",
    "Unfinished business, delays, or needing one final step.",
    "Världen markerar fullbordan, helhet och den stolta avslutningen på en stor livscykel. Arketypen firar hur långt du kommit och visar att alla pusselbitar faller på plats inför nästa resa.",
    "The World marks completion, wholeness, and the triumphant close of a major cycle. This archetype celebrates how far you have come as the pieces align before your next journey begins."
  )
];
