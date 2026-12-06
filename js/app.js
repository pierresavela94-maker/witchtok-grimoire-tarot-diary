(() => {
  const STORAGE_KEY = "tarotdagboken_entries_v1";
  const LANG_KEY = "tarotdagboken_lang";

  const SPREAD_PRESETS = {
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

  // Utförliga arketypbeskrivningar för alla 22 kort i Stora arkanan
  const MAJOR_ARCHETYPES = {
    "maj-00": {
      sv: "Narren är den eviga nybörjaren och vandraren som kliver ut mot det okända med lätt packning. Arketypen påminner om att nya kapitel kräver nyfikenhet, tillit och modet att släppa behovet av att ha alla svar i förväg.",
      en: "The Fool is the eternal beginner and wanderer stepping into the unknown with an open heart. This archetype reminds you that new chapters call for curiosity, trust, and the courage to move forward without having every answer."
    },
    "maj-01": {
      sv: "Magikern är skaparen och brobyggaren mellan tanke och verklighet. Arketypen visar att du redan har verktygen, kunskapen och viljestyrkan som krävs – nyckeln nu är fokuserad handling och tydlig intention.",
      en: "The Magician is the creator and bridge between thought and reality. This archetype shows you already possess the tools, skill, and willpower needed—the key now is focused action and clear intention."
    },
    "maj-02": {
      sv: "Översteprästinnan vaktar tröskeln till det undermedvetna, drömmar och tyst vetande. Hennes arketyp uppmanar dig att sakta ner, lyssna bortom bruset och lita på de subtila signaler som logiken ännu inte kan förklara.",
      en: "The High Priestess guards the threshold of the subconscious, dreams, and quiet knowing. Her archetype invites you to slow down, listen beneath the noise, and trust subtle insights before logic catches up."
    },
    "maj-03": {
      sv: "Kejsarinnan förkroppsligar fruktbarhet, skaparkraft, sensualitet och jordnära omsorg. Arketypen bjuder in dig att nära dina projekt, din kropp och dina relationer med värme och tålamod så att de får blomma ut naturligt.",
      en: "The Empress embodies abundance, creativity, sensuality, and grounded nurturing. This archetype invites you to tend to your projects, body, and relationships with warmth so they can flourish naturally."
    },
    "maj-04": {
      sv: "Kejsaren står för ordning, struktur, beskydd och moget ledarskap. Arketypen handlar om att ta ansvar för ditt eget rike, sätta tydliga gränser och bygga stadiga ramar som ger långsiktig trygghet.",
      en: "The Emperor represents order, structure, protection, and steady leadership. This archetype calls you to take ownership of your domain, set clear boundaries, and build frameworks that support long-term stability."
    },
    "maj-05": {
      sv: "Översteprästen är läraren, vägledaren och bäraren av tradition och gemensamma värderingar. Arketypen pekar på djupare lärande, mentorskap eller att utforska vilka principer och övertygelser du faktiskt vill leva efter.",
      en: "The Hierophant is the teacher, guide, and keeper of tradition and shared wisdom. This archetype points toward deeper study, mentorship, or examining which core values and principles truly anchor your life."
    },
    "maj-06": {
      sv: "De älskande handlar inte bara om romantik utan om djup samklang och hjärtats val. Arketypen ställer dig inför vad du verkligen värdesätter och uppmanar dig att välja äkthet framför bekvämlighet.",
      en: "The Lovers speaks not only of romance, but of deep alignment and heartfelt choice. This archetype asks what you truly value and encourages choosing authenticity over convenience."
    },
    "maj-07": {
      sv: "Vagnen är krigaren och segraren som håller ihop motstridiga krafter med fast hand. Arketypen visar att framgång nu kommer genom riktning, självdisciplin och modet att styra kursen även när det skakar.",
      en: "The Chariot is the driver and victor uniting opposing forces with a steady hand. This archetype shows that progress comes through clear direction, self-discipline, and steering confidently through turbulence."
    },
    "maj-08": {
      sv: "Styrka representerar det stilla modet som tämjer råa impulser med värme snarare än tvång. Arketypen påminner om att din största kraft ligger i tålamod, medkänsla och förmågan att stå stadigt i stormen.",
      en: "Strength represents quiet courage that tames raw impulses through compassion rather than force. This archetype reminds you that your deepest power lies in patience, heart, and steady presence."
    },
    "maj-09": {
      sv: "Eremiten är den vise sökaren som drar sig undan världens brus för att finna sitt eget inre ljus. Arketypen visar att svaren du letar efter inte finns utifrån just nu, utan i stillhet, reflektion och ärlig självrannsakan.",
      en: "The Hermit is the wise seeker stepping back from outer noise to find an inner lantern. This archetype signals that the answers you need lie within solitude, reflection, and honest self-inquiry."
    },
    "maj-10": {
      sv: "Ödets hjul symboliserar livets ständiga cykler, vändpunkter och skiften bortom vår direkta kontroll. Arketypen påminner om att inget tillstånd varar för evigt – konsten är att följa med i rörelsen och fånga medvinden.",
      en: "The Wheel of Fortune symbolizes life's turning cycles, fate, and shifts beyond direct control. This archetype reminds you that nothing stays fixed forever—wisdom lies in adapting and catching the momentum."
    },
    "maj-11": {
      sv: "Rättvisa är sanningens vågskål där handling och konsekvens möts i full klarhet. Arketypen ber dig vara helt ärlig mot dig själv, väga fakta objektivt och fatta beslut som håller i längden.",
      en: "Justice is the scale of truth where cause and effect meet in full clarity. This archetype asks for complete honesty, objective weighing of facts, and decisions rooted in integrity."
    },
    "maj-12": {
      sv: "Den hängde är mystikern som frivilligt stannar upp och vänder blicken upp och ner. Arketypen visar att ett tillfälligt stopp inte är ett misslyckande, utan en chans att släppa kontrollen och se en helt ny lösning.",
      en: "The Hanged Man is the mystic who pauses willingly to view the world upside down. This archetype shows that a pause is not failure, but an invitation to surrender control and discover a fresh perspective."
    },
    "maj-13": {
      sv: "Döden är den stora förvandlaren som rensar bort det som spelat ut sin roll. Arketypen handlar om naturliga avslut och ömsning av gammalt skinn – först när det gamla får gå kan något nytt slå rot.",
      en: "Death is the great transformer clearing away what has outlived its purpose. This archetype speaks of natural endings and shedding old skin—only when the old falls away can renewal take root."
    },
    "maj-14": {
      sv: "Måttfullhet är alkemisten som blandar motsatser till en harmonisk helhet. Arketypen manar till tålamod, läkning och balans – att låta saker mogna i rätt takt i stället för att pressa fram resultat.",
      en: "Temperance is the alchemist blending opposites into a harmonious whole. This archetype encourages patience, healing, and balance—allowing things to mature organically rather than forcing outcomes."
    },
    "maj-15": {
      sv: "Djävulen speglar våra skuggsidor, begär och de osynliga kedjor vi ibland själva håller fast vid. Arketypen bjuder in dig att syna gamla vanor, rädslor eller beroenden i ljuset så att du kan ta tillbaka din frihet.",
      en: "The Devil mirrors our shadow side, temptations, and the invisible chains we sometimes hold onto ourselves. This archetype invites you to examine attachments or fears honestly so you can reclaim your freedom."
    },
    "maj-16": {
      sv: "Tornet är blixten som slår ner i falska fasader och sköra grunder. Även om skiftet kan kännas omskakande befriar arketypen dig från illusioner så att du kan bygga något mycket sannare på fast mark.",
      en: "The Tower is the lightning strike shattering fragile foundations and false facades. Though disruptive, this archetype frees you from illusion so you can rebuild on honest, solid ground."
    },
    "maj-17": {
      sv: "Stjärnan kommer efter stormen som en stilla källa av hopp, läkning och förnyad tillit. Arketypen påminner om att du är på rätt väg och att klarhet, inspiration och lugn återvänder steg för steg.",
      en: "The Star arrives after the storm as a quiet wellspring of hope, healing, and renewed faith. This archetype reassures you that you are guided and that clarity and inspiration are returning."
    },
    "maj-18": {
      sv: "Månen belyser drömmarnas, intuitionens och skuggornas landskap där inget är helt svartvitt. Arketypen uppmanar dig att gå varsamt fram genom dimman, skilja rädsla från magkänsla och låta sanningen klarna i sin egen tid.",
      en: "The Moon illuminates the realm of dreams, intuition, and shadows where nothing is black and white. This archetype urges you to walk gently through uncertainty, separating fear from intuition."
    },
    "maj-19": {
      sv: "Solen är livskraftens, glädjens och den obrutna klarhetens arketyp. Den sprider värme över situationen och påminner dig om att fira framsteg, vara öppen med vem du är och lita på din egen lyskraft.",
      en: "The Sun is the archetype of vitality, joy, and unmistakable clarity. It brings warmth to your situation, reminding you to celebrate progress, show up openly, and trust your own radiance."
    },
    "maj-20": {
      sv: "Domen är uppvaknandets trumpet som kallar dig till ett högre och mer medvetet kapitel. Arketypen handlar om förlåtelse, att summera gamla lärdomar utan skuld och våga svara på ett inre kall.",
      en: "Judgement is the call of awakening inviting you into a more conscious chapter. This archetype centers on forgiveness, integrating past lessons without guilt, and answering an inner calling."
    },
    "maj-21": {
      sv: "Världen markerar fullbordan, helhet och den stolta avslutningen på en stor livscykel. Arketypen firar hur långt du kommit och visar att alla pusselbitar faller på plats inför nästa resa.",
      en: "The World marks completion, wholeness, and the triumphant close of a major cycle. This archetype celebrates how far you have come as the pieces align before your next journey begins."
    }
  };

  const state = {
    lang: localStorage.getItem(LANG_KEY) || "sv",
    activeTab: "draw",
    activeGuideSubtab: "crystals",
    deckFilter: "all",
    deckSearch: "",
    journalFilter: "all",
    crystalSearch: "",
    showCrystalCare: false,
    deityFilter: "all",
    spreadPreset: "time",
    currentDraw: [], // { card, reversed, flipped, intuition, unlocked }
    entries: JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")
  };

  const t = () => window.TRANSLATIONS[state.lang];
  const getDeck = () => window.TAROT_DECK || [];

  function escapeHtml(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function saveEntries() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.entries));
  }

  function getPositionLabel(idx) {
    const isSv = state.lang === "sv";
    if (state.currentDraw.length === 3) {
      const preset = SPREAD_PRESETS[state.spreadPreset];
      const label = preset?.[state.lang]?.labels?.[idx];
      if (label) return label;
    }
    return isSv ? `Kort ${idx + 1}` : `Card ${idx + 1}`;
  }

  function getSuitLabel(cardId = "") {
    const isSv = state.lang === "sv";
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

  function inferEntrySpreadType(entry) {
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

  function updateStaticUI() {
    const tr = t();
    document.querySelector("header h1").textContent = tr.appTitle;
    document.getElementById("backup-btn").textContent = tr.backup;
    document.getElementById("lang-toggle").textContent = state.lang === "sv" ? "SV → EN" : "EN → SV";

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      const tab = btn.dataset.tab;
      const label = btn.querySelector(".nav-label");
      if (label && tr.nav[tab]) label.textContent = tr.nav[tab];

      const isActive = tab === state.activeTab;
      btn.classList.toggle("is-active", isActive);
      btn.classList.toggle("font-semibold", isActive);
    });
  }

  // --- Fördjupad kortinformation för alla 78 kort ---
  function getDetailedCardInfo(card, reversed) {
    const isSv = state.lang === "sv";
    const [prefix, numStr] = card.id.split("-");
    const num = parseInt(numStr, 10);
    const core = reversed ? card.reversed[state.lang] : card.upright[state.lang];

    const suitMeta = {
      maj: { element: isSv ? "Eter / Stora arkanan" : "Aether / Major Arcana", theme: "" },
      wan: {
        element: isSv ? "Eld • Stavar" : "Fire • Wands",
        theme: isSv
          ? "Stavar handlar om drivkraft, passion, kreativitet, vilja och hur du omsätter inspiration i handling."
          : "Wands govern drive, passion, creativity, willpower, and how you turn inspiration into action."
      },
      cup: {
        element: isSv ? "Vatten • Bägare" : "Water • Cups",
        theme: isSv
          ? "Bägare speglar känslolivet, relationer, intuition, empati och vad som ger ditt hjärta näring."
          : "Cups reflect emotions, relationships, intuition, empathy, and what nourishes your heart."
      },
      swo: {
        element: isSv ? "Luft • Svärd" : "Air • Swords",
        theme: isSv
          ? "Svärd rör tankar, kommunikation, sanning, klarsyn och hur du hanterar mentala utmaningar och beslut."
          : "Swords concern thoughts, communication, truth, clarity, and how you navigate mental challenges and decisions."
      },
      pen: {
        element: isSv ? "Jord • Mynt" : "Earth • Pentacles",
        theme: isSv
          ? "Mynt står för det praktiska: arbete, ekonomi, hälsa, hem, trygghet och långsiktigt byggande."
          : "Pentacles represent the tangible world: work, finances, health, home, stability, and steady growth."
      }
    };

    const rankNotesSv = {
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
    };

    const rankNotesEn = {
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
    };

    const meta = suitMeta[prefix] || suitMeta.maj;
    const orientationNote = reversed
      ? (isSv
          ? "Eftersom kortet ligger upp-och-ned pekar energin ofta inåt, känns blockerad eller vill uppmärksamma något du håller tillbaka eller skjuter upp."
          : "Because this card is reversed, its energy often turns inward, feels blocked, or highlights something being resisted or delayed.")
      : (isSv
          ? "I rättvänt läge flödar kortets energi öppet och direkt – se det som en tydlig signal om vad som är aktivt runt dig just nu."
          : "Upright, this card's energy flows openly and directly—take it as a clear signal of what is active around you right now.");

    let deeper = "";
    if (prefix === "maj") {
      const archetypeText = MAJOR_ARCHETYPES[card.id]?.[state.lang] || "";
      deeper = `${archetypeText} ${orientationNote}`.trim();
    } else {
      const rankText = (isSv ? rankNotesSv[num] : rankNotesEn[num]) || "";
      deeper = `${meta.theme} ${rankText} ${orientationNote}`.trim();
    }

    const reflection = reversed
      ? (isSv
          ? "Var i ditt liv märker du motstånd mot just den här energin, och vilket litet steg skulle lätta på trycket?"
          : "Where in your life do you feel resistance to this energy, and what small step would ease the tension?")
      : (isSv
          ? "Hur kan du medvetet använda den här energin under de närmaste dagarna för att komma närmare det du vill?"
          : "How can you consciously work with this energy over the next few days to move closer to what you want?");

    return { element: meta.element, core, deeper, reflection };
  }

  // --- Månfas + nedräkning ---
  const PHASE_ORDER = [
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

  function formatDuration(dur) {
    const tr = t().moon;
    if (dur.days > 0) return `${dur.days} ${tr.daysShort} ${dur.hours} ${tr.hoursShort}`;
    return `${dur.hours} ${tr.hoursShort} ${dur.minutes} ${tr.minsShort}`;
  }

  function getMoonInfo(date = new Date()) {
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

  function getMoonOrbSVG(phaseRatio, illumination) {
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

  function getMoonPhaseIconSVG(phaseKey, sizeClass = "w-6 h-6") {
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

  // --- KOSMOS & NUMEROLOGI (Sol, Måne, Rising, Merkurius, Venus, Mars + Födelseort) ---
  function reduceNumber(num, keepMaster = true) {
    let n = Number(num);
    while (n > 9 && !(keepMaster && [11, 22, 33].includes(n))) {
      n = String(n).split("").map(Number).reduce((a, b) => a + b, 0);
    }
    return n;
  }

  function nameToNumerology(str = "") {
    const clean = str.toUpperCase().replace(/[^A-ZÅÄÖ]/g, "");
    if (!clean) return null;
    const map = {
      A: 1, J: 1, S: 1, Å: 1, Ä: 1,
      B: 2, K: 2, T: 2,
      C: 3, L: 3, U: 3,
      D: 4, M: 4, V: 4,
      E: 5, N: 5, W: 5,
      F: 6, O: 6, X: 6, Ö: 6,
      G: 7, P: 7, Y: 7,
      H: 8, Q: 8, Z: 8,
      I: 9, R: 9
    };
    const sum = clean.split("").reduce((acc, ch) => acc + (map[ch] || 0), 0);
    return sum ? reduceNumber(sum, true) : null;
  }

  function norm360(deg) {
    return ((deg % 360) + 360) % 360;
  }

  function calculateBirthChart(dateStr, timeStr, cityObj) {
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

    // Ascendent (Rising) baserad på lokal stjärntid + födelseortens latitud/longitud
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

    const zodiac = window.COSMIC_DATA?.zodiac || [];
    const toSign = (deg) => ({
      sign: zodiac[Math.floor(norm360(deg) / 30) % 12],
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

  function calculateNumerologyProfile(dateStr, cityName) {
    if (!dateStr || !dateStr.includes("-")) return null;
    const [yearStr, monthStr, dayStr] = dateStr.split("-");
    const year = Number(yearStr);
    const month = Number(monthStr);
    const day = Number(dayStr);

    const lifePath = reduceNumber(
      reduceNumber(year, true) + reduceNumber(month, true) + reduceNumber(day, true),
      true
    );
    const birthday = reduceNumber(day, true);
    const currentYear = new Date().getFullYear();
    const personalYear = reduceNumber(
      reduceNumber(currentYear, false) + reduceNumber(month, false) + reduceNumber(day, false),
      true
    );
    const birthPlaceNum = nameToNumerology((cityName || "").split(",")[0]);

    return { lifePath, birthday, personalYear, currentYear, birthPlaceNum, cityName };
  }

  // --- KORTDRAGNING ---
  function renderDrawnDetailsHTML() {
    const tr = t().draw;
    const isSv = state.lang === "sv";
    const flippedItems = state.currentDraw
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => item.flipped);

    if (!state.currentDraw.length) return "";
    if (!flippedItems.length) {
      return `
        <div class="gold-card rounded-2xl p-4 text-center text-xs text-gold-300/85 italic">
          ${isSv ? "Tryck på korten ovan för att vända dem och börja med din egen intuition." : "Tap the cards above to reveal them and start with your own intuition."}
        </div>
      `;
    }

    return flippedItems.map(({ item, idx }) => {
      const cardName = item.card.name[state.lang];
      const info = getDetailedCardInfo(item.card, item.reversed);
      const safeIntuition = escapeHtml(item.intuition || "");
      const posLabel = getPositionLabel(idx);

      return `
        <div class="gold-card rounded-2xl p-4 sm:p-5 space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[10px] font-display uppercase tracking-widest text-yellow-300 font-semibold">${posLabel}</span>
                <span class="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300">
                  ${item.reversed ? tr.reversed : tr.upright}
                </span>
              </div>
              <h3 class="font-display text-base sm:text-lg font-semibold text-gold-300 mt-0.5">${cardName}</h3>
              <p class="text-[11px] text-purple-300/80">${info.element}</p>
            </div>
            <button data-remove-card="${idx}" class="text-xs text-purple-300/50 hover:text-red-400 px-1.5 py-0.5">✕</button>
          </div>

          ${!item.unlocked ? `
            <div class="p-3.5 rounded-xl bg-plum-950/85 border border-yellow-400/35 space-y-2.5">
              <label class="block text-xs font-medium text-yellow-300">
                ${isSv ? "Steg 1: Vad är din första intuition?" : "Step 1: What is your first intuition?"}
              </label>
              <textarea data-intuition-input="${idx}" rows="2"
                placeholder="${isSv ? "Titta på symbolen – vilken känsla, tanke eller betydelse får du direkt?" : "Look at the symbol—what feeling, thought, or meaning comes to you first?"}"
                class="w-full bg-plum-900/70 border border-gold-500/30 rounded-lg px-3 py-2 text-xs sm:text-sm text-purple-50 placeholder:text-purple-300/45 focus:outline-none focus:border-yellow-400">${safeIntuition}</textarea>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <button data-unlock-card="${idx}" class="gold-btn px-4 py-2 rounded-lg text-xs">
                  ${isSv ? "Lås upp förklaring" : "Unlock Meaning"}
                </button>
                <button data-skip-unlock="${idx}" class="text-[11px] text-purple-300/60 hover:text-gold-300 underline">
                  ${isSv ? "Visa direkt" : "Reveal anyway"}
                </button>
              </div>
            </div>
          ` : `
            ${item.intuition ? `
              <div class="p-3 rounded-xl bg-yellow-400/10 border border-yellow-400/30 space-y-1">
                <span class="block text-[10px] uppercase tracking-wider text-yellow-300 font-semibold">${isSv ? "Din intuition" : "Your Intuition"}</span>
                <p class="text-xs sm:text-sm text-purple-50 italic leading-relaxed">"${safeIntuition}"</p>
              </div>
            ` : ""}
            <div class="space-y-2.5 text-xs sm:text-sm">
              <div class="p-3 rounded-xl bg-plum-950/80 border border-gold-500/25 space-y-1">
                <span class="block text-[10px] uppercase tracking-wider text-gold-400 font-semibold">${isSv ? "Kärnbetydelse" : "Core Meaning"}</span>
                <p class="text-purple-50 font-medium leading-relaxed">${info.core}</p>
              </div>
              <div class="p-3 rounded-xl bg-plum-950/70 border border-gold-500/20 space-y-1">
                <span class="block text-[10px] uppercase tracking-wider text-gold-400 font-semibold">${isSv ? "Arketyp & fördjupad vägledning" : "Archetype & Deeper Guidance"}</span>
                <p class="text-purple-100/85 leading-relaxed">${info.deeper}</p>
              </div>
              <p class="text-xs italic text-gold-300/90 pt-0.5">✦ ${isSv ? "Reflektion" : "Reflection"}: ${info.reflection}</p>
            </div>
          `}
        </div>
      `;
    }).join("");
  }

  function refreshDrawnDetailsDOM() {
    const container = document.getElementById("drawn-details-container");
    if (!container) return;
    container.innerHTML = renderDrawnDetailsHTML();
    bindDrawnDetailEvents();
  }

  function bindDrawnDetailEvents() {
    document.querySelectorAll("[data-intuition-input]").forEach((input) => {
      input.oninput = (e) => {
        const idx = Number(input.dataset.intuitionInput);
        if (state.currentDraw[idx]) state.currentDraw[idx].intuition = e.target.value;
      };
    });

    document.querySelectorAll("[data-unlock-card]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.unlockCard);
        const item = state.currentDraw[idx];
        if (!item) return;
        if ((item.intuition || "").trim().length < 2) {
          const input = document.querySelector(`[data-intuition-input="${idx}"]`);
          if (input) { input.focus(); input.classList.add("border-yellow-400"); }
          return;
        }
        item.unlocked = true;
        refreshDrawnDetailsDOM();
      };
    });

    document.querySelectorAll("[data-skip-unlock]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.skipUnlock);
        if (state.currentDraw[idx]) {
          state.currentDraw[idx].unlocked = true;
          refreshDrawnDetailsDOM();
        }
      };
    });

    document.querySelectorAll("[data-remove-card]").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        state.currentDraw.splice(Number(btn.dataset.removeCard), 1);
        render();
      };
    });
  }

  function flipCardDOM(idx, forceOpen = false) {
    const item = state.currentDraw[idx];
    if (!item) return;
    if (forceOpen && item.flipped) return;
    item.flipped = forceOpen ? true : !item.flipped;

    const cardEl = document.querySelector(`[data-flip-card="${idx}"]`);
    const sceneEl = cardEl?.closest(".tarot-scene");
    if (cardEl) cardEl.classList.toggle("is-flipped", item.flipped);
    if (sceneEl) {
      sceneEl.classList.remove("is-animating");
      void sceneEl.offsetWidth;
      sceneEl.classList.add("is-animating");
      setTimeout(() => sceneEl.classList.remove("is-animating"), 760);
    }

    const labelEl = document.querySelector(`[data-card-mini-label="${idx}"]`);
    if (labelEl) {
      labelEl.textContent = item.flipped
        ? item.card.name[state.lang]
        : (state.lang === "sv" ? "Tryck" : "Tap");
    }

    refreshDrawnDetailsDOM();
    const flipAllBtn = document.getElementById("flip-all-btn");
    if (flipAllBtn && state.currentDraw.every((c) => c.flipped)) flipAllBtn.remove();
  }

  function renderDrawView() {
    const tr = t().draw;
    const isSv = state.lang === "sv";
    const deck = getDeck();
    if (!deck.length) return `<p class="text-purple-300/70 text-sm">${tr.emptyDeck}</p>`;

    const optionsHtml = deck
      .map((c) => `<option value="${c.id}" class="bg-plum-950">${c.name[state.lang]}</option>`)
      .join("");
    const hasUnflipped = state.currentDraw.some((item) => !item.flipped);
    const flipAllLabel = isSv ? "Vänd alla kort" : "Reveal All Cards";

    const spreadSelectorHtml = state.currentDraw.length === 3 ? `
      <div class="gold-card rounded-xl p-3 space-y-2">
        <span class="block text-[10px] uppercase tracking-widest text-gold-400">
          ${isSv ? "Positioner för 3-kortsläggning (byter kort vid val)" : "3-Card Spread Positions (draws fresh cards)"}
        </span>
        <div class="flex flex-wrap gap-1.5">
          ${Object.entries(SPREAD_PRESETS).map(([key, val]) => `
            <button data-spread-preset="${key}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition ${
              state.spreadPreset === key ? "gold-btn" : "bg-plum-950/80 text-purple-200/80 border border-gold-500/25 hover:text-gold-300"
            }">${val[state.lang].name}</button>
          `).join("")}
        </div>
      </div>
    ` : "";

    const cardsHtml = state.currentDraw.map((item, idx) => {
      const cardName = item.card.name[state.lang];
      const posLabel = getPositionLabel(idx);
      const frontSvg = window.getCardFrontSVG ? window.getCardFrontSVG(item.card.id, cardName) : "";
      const backSvg = window.getCardBackSVG ? window.getCardBackSVG() : "";
      return `
        <div class="flex flex-col items-center gap-1.5">
          ${state.currentDraw.length === 3 ? `<span class="text-[10px] font-display uppercase tracking-wider text-yellow-300/95 text-center">${posLabel}</span>` : ""}
          <div class="tarot-scene w-full max-w-[116px] sm:max-w-[148px] mx-auto">
            <div data-flip-card="${idx}" class="tarot-inner ${item.flipped ? "is-flipped" : ""}">
              <div class="tarot-face tarot-back flex items-center justify-center p-0.5">${backSvg}</div>
              <div class="tarot-face tarot-front flex items-center justify-center p-0.5">
                <div class="w-full h-full ${item.reversed ? "rotate-180" : ""}">${frontSvg}</div>
              </div>
            </div>
          </div>
          <span data-card-mini-label="${idx}" class="font-display text-[10px] sm:text-xs text-gold-300 text-center leading-tight line-clamp-1">
            ${item.flipped ? cardName : (isSv ? "Tryck" : "Tap")}
          </span>
        </div>
      `;
    }).join("");

    const gridCols = state.currentDraw.length === 1
      ? "grid-cols-1 max-w-[160px] mx-auto"
      : state.currentDraw.length === 2 ? "grid-cols-2 max-w-[320px] mx-auto" : "grid-cols-3";

    return `
      <section class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>
          <div class="flex flex-wrap gap-2">
            <button id="draw-1-btn" class="gold-btn px-3.5 py-2 text-xs sm:text-sm rounded-lg">${tr.auto1}</button>
            <button id="draw-3-btn" class="px-3.5 py-2 text-xs sm:text-sm rounded-lg bg-plum-900 hover:bg-plum-800 border border-gold-500/40 text-gold-300 font-medium transition">${tr.auto3}</button>
            ${hasUnflipped ? `<button id="flip-all-btn" class="px-3 py-2 text-xs sm:text-sm rounded-lg bg-yellow-400/15 hover:bg-yellow-400/25 border border-yellow-400/50 text-yellow-300 transition">${flipAllLabel}</button>` : ""}
          </div>
        </div>
        <div class="gold-card rounded-2xl p-4 space-y-3">
          <label class="block text-xs uppercase tracking-wider text-gold-300/80">${tr.manualLabel}</label>
          <div class="flex flex-wrap gap-2.5 items-center">
            <select id="manual-card-select" class="flex-1 min-w-[180px] bg-plum-950 border border-gold-500/35 rounded-lg px-3 py-2 text-sm text-purple-50 focus:outline-none focus:border-gold-400">${optionsHtml}</select>
            <label class="flex items-center gap-1.5 text-xs text-purple-200 px-1 cursor-pointer">
              <input type="checkbox" id="manual-reversed" class="accent-gold-500" /> ${tr.reversed}
            </label>
            <button id="manual-add-btn" class="px-3.5 py-2 text-sm rounded-lg bg-plum-800 hover:bg-plum-700 border border-gold-500/40 text-gold-300 font-medium transition">${tr.manualAdd}</button>
          </div>
        </div>
        ${spreadSelectorHtml}
        ${state.currentDraw.length ? `<div class="grid ${gridCols} gap-2.5 sm:gap-4 pt-1">${cardsHtml}</div>` : ""}
        ${state.currentDraw.length ? `<div id="drawn-details-container" class="space-y-3.5">${renderDrawnDetailsHTML()}</div>` : ""}
        ${state.currentDraw.length ? `
          <form id="save-reading-form" class="gold-card rounded-2xl p-5 space-y-3.5">
            <input id="reading-question" type="text" placeholder="${tr.questionPlaceholder}" class="w-full bg-plum-950/90 border border-gold-500/30 rounded-lg px-3.5 py-2.5 text-sm text-purple-50 placeholder:text-purple-300/40 focus:outline-none focus:border-gold-400" />
            <textarea id="reading-notes" rows="4" placeholder="${tr.notesPlaceholder}" class="w-full bg-plum-950/90 border border-gold-500/30 rounded-lg px-3.5 py-2.5 text-sm text-purple-50 placeholder:text-purple-300/40 focus:outline-none focus:border-gold-400"></textarea>
            <button type="submit" class="gold-btn w-full py-2.5 rounded-lg text-sm tracking-wide">${tr.saveBtn}</button>
          </form>
        ` : ""}
      </section>
    `;
  }

  // --- VY: DAGBOK ---
  function renderJournalView() {
    const tr = t().journal;
    const isSv = state.lang === "sv";
    const deck = getDeck();

    const journalFilters = [
      { key: "all", label: isSv ? "Alla" : "All" },
      { key: "single", label: isSv ? "Dagens Kort" : "Daily Card" },
      { key: "time", label: SPREAD_PRESETS.time[state.lang].name },
      { key: "advice", label: SPREAD_PRESETS.advice[state.lang].name },
      { key: "mind", label: SPREAD_PRESETS.mind[state.lang].name }
    ];

    const filteredEntries = state.entries.filter((entry) => {
      if (state.journalFilter === "all") return true;
      return inferEntrySpreadType(entry) === state.journalFilter;
    });

    const trashIconSvg = `
      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="3 6 5 6 21 6"/>
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
        <path d="M10 11v6M14 11v6"/>
        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
      </svg>
    `;

    const listHtml = filteredEntries.length
      ? filteredEntries.map((entry) => {
          const isoDate = new Date(entry.date).toISOString().slice(0, 10);
          const cards = entry.cards || [];
          const isSingle = cards.length === 1;
          const spreadType = inferEntrySpreadType(entry);
          const spreadName = spreadType === "single"
            ? (isSv ? "Dagens Kort" : "Daily Card")
            : (SPREAD_PRESETS[spreadType]?.[state.lang]?.name || (isSv ? "Läggning" : "Spread"));

          if (isSingle) {
            const c = cards[0];
            const deckCard = deck.find((d) => d.id === c.id);
            const displayName = deckCard ? deckCard.name[state.lang] : c.name;
            const svg = deckCard && window.getCardFrontSVG ? window.getCardFrontSVG(deckCard.id, displayName) : "";
            const info = deckCard ? getDetailedCardInfo(deckCard, c.reversed) : null;
            const orientLabel = c.reversed ? t().draw.reversed : t().draw.upright;
            const badgeClass = c.reversed
              ? "bg-rose-500/15 border-rose-400/35 text-rose-300"
              : "bg-emerald-500/15 border-emerald-400/35 text-emerald-300";
            const userInterpretation = [c.intuition, entry.notes].filter(Boolean).join("\n\n");

            return `
              <article class="gold-card rounded-2xl p-4 sm:p-5 space-y-4">
                <div class="flex items-start justify-between gap-3">
                  <div class="flex items-start gap-3.5 min-w-0">
                    <div class="w-12 sm:w-14 aspect-[2/3] rounded-lg overflow-hidden bg-plum-950 border border-gold-500/45 shrink-0 p-0.5">
                      <div class="w-full h-full ${c.reversed ? "rotate-180" : ""}">${svg}</div>
                    </div>
                    <div class="min-w-0 space-y-1">
                      <div class="flex flex-wrap items-center gap-2">
                        <span class="text-xs text-purple-300/80 font-mono">${isoDate}</span>
                        <span class="text-[10px] font-medium px-2 py-0.5 rounded-full border ${badgeClass}">${orientLabel}</span>
                      </div>
                      <h3 class="font-display text-base sm:text-lg font-semibold uppercase tracking-wide text-purple-50 truncate">${escapeHtml(displayName)}</h3>
                      <p class="text-xs text-gold-400">${getSuitLabel(c.id)}</p>
                    </div>
                  </div>
                  <button data-delete-entry="${entry.id}" title="${tr.delete}" class="p-1.5 rounded-lg text-purple-300/45 hover:text-red-400 hover:bg-plum-950/60 transition shrink-0">${trashIconSvg}</button>
                </div>
                ${entry.question ? `<div class="space-y-1"><span class="block text-[10px] uppercase tracking-widest text-purple-300/65 font-semibold">${isSv ? "Fråga / Intention" : "Question / Intention"}</span><p class="text-sm text-purple-100 font-medium">${escapeHtml(entry.question)}</p></div>` : ""}
                ${userInterpretation ? `<div class="space-y-1"><span class="block text-[10px] uppercase tracking-widest text-purple-300/65 font-semibold">${isSv ? "Din egen tolkning" : "Your Own Interpretation"}</span><p class="text-sm text-purple-50/95 whitespace-pre-line leading-relaxed">${escapeHtml(userInterpretation)}</p></div>` : ""}
                ${info ? `
                  <div class="rounded-xl bg-obsidian/80 border border-gold-500/20 p-3.5 sm:p-4 space-y-1.5">
                    <h4 class="text-[11px] uppercase tracking-wider font-semibold text-gold-400">${isSv ? `Kortets betydelse (${orientLabel.toUpperCase()})` : `Card Meaning (${orientLabel.toUpperCase()})`}</h4>
                    <p class="text-xs sm:text-sm font-medium text-gold-300/95 leading-relaxed">${info.core}</p>
                    <p class="text-xs text-purple-200/80 leading-relaxed pt-0.5">${info.deeper}</p>
                  </div>
                ` : ""}
              </article>
            `;
          }

          const multiCardsHtml = cards.map((c) => {
            const deckCard = deck.find((d) => d.id === c.id);
            const displayName = deckCard ? deckCard.name[state.lang] : c.name;
            const svg = deckCard && window.getCardFrontSVG ? window.getCardFrontSVG(deckCard.id, displayName) : "";
            const info = deckCard ? getDetailedCardInfo(deckCard, c.reversed) : null;
            const orientLabel = c.reversed ? t().draw.reversed : t().draw.upright;
            const badgeClass = c.reversed
              ? "bg-rose-500/15 border-rose-400/35 text-rose-300"
              : "bg-emerald-500/15 border-emerald-400/35 text-emerald-300";

            return `
              <div class="rounded-xl bg-obsidian/75 border border-gold-500/20 p-3 space-y-2">
                <div class="flex items-center gap-3">
                  <div class="w-10 aspect-[2/3] rounded-md overflow-hidden bg-plum-950 border border-gold-500/40 shrink-0 p-0.5">
                    <div class="w-full h-full ${c.reversed ? "rotate-180" : ""}">${svg}</div>
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="flex flex-wrap items-center gap-1.5">
                      ${c.position ? `<span class="text-[10px] font-display uppercase tracking-wider text-yellow-300 font-semibold">${escapeHtml(c.position)}</span>` : ""}
                      <span class="text-[9px] px-1.5 py-0.5 rounded-full border ${badgeClass}">${orientLabel}</span>
                    </div>
                    <h4 class="font-display text-sm font-semibold uppercase text-purple-50 truncate">${escapeHtml(displayName)}</h4>
                    <p class="text-[11px] text-gold-400/90">${getSuitLabel(c.id)}</p>
                  </div>
                </div>
                ${c.intuition ? `<p class="text-xs text-purple-100/90 italic border-l-2 border-yellow-400/50 pl-2.5">"${escapeHtml(c.intuition)}"</p>` : ""}
                ${info ? `<p class="text-xs text-purple-200/80 leading-relaxed">${info.core}</p>` : ""}
              </div>
            `;
          }).join("");

          return `
            <article class="gold-card rounded-2xl p-4 sm:p-5 space-y-4">
              <div class="flex items-start justify-between gap-2">
                <div class="space-y-0.5">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="text-xs text-purple-300/80 font-mono">${isoDate}</span>
                    <span class="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300">${escapeHtml(spreadName)}</span>
                  </div>
                  ${entry.question ? `<h3 class="font-display text-base font-semibold text-purple-50 pt-0.5">${escapeHtml(entry.question)}</h3>` : ""}
                </div>
                <button data-delete-entry="${entry.id}" title="${tr.delete}" class="p-1.5 rounded-lg text-purple-300/45 hover:text-red-400 hover:bg-plum-950/60 transition shrink-0">${trashIconSvg}</button>
              </div>
              <div class="space-y-2.5">${multiCardsHtml}</div>
              ${entry.notes ? `<div class="space-y-1 pt-1"><span class="block text-[10px] uppercase tracking-widest text-purple-300/65 font-semibold">${isSv ? "Din egen tolkning" : "Your Own Interpretation"}</span><p class="text-sm text-purple-50/95 whitespace-pre-line leading-relaxed">${escapeHtml(entry.notes)}</p></div>` : ""}
            </article>
          `;
        }).join("")
      : `<div class="gold-card rounded-2xl p-8 text-center text-sm text-purple-200/70">${tr.empty}</div>`;

    return `
      <section class="space-y-5">
        <div class="space-y-1.5">
          <h2 class="font-display text-xl sm:text-2xl font-semibold uppercase tracking-wide text-gold-300">${isSv ? "Dina sparade läggningar" : "Your Saved Readings"}</h2>
          <p class="text-xs sm:text-sm text-purple-200/75 leading-relaxed">${isSv ? "Bläddra bland dina tidigare dragningar, spreads, tolkningar och lärdomar." : "Browse your past draws, spreads, interpretations, and insights."}</p>
        </div>
        <div class="flex flex-wrap gap-2">
          ${journalFilters.map((f) => `
            <button data-journal-filter="${f.key}" class="px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
              state.journalFilter === f.key ? "gold-btn" : "bg-plum-950/85 text-purple-200/80 border border-gold-500/25 hover:border-gold-400/60 hover:text-gold-300"
            }">${f.label}</button>
          `).join("")}
        </div>
        <div class="space-y-4">${listHtml}</div>
      </section>
    `;
  }

  // --- VY: KOMPENDIUM ---
  function renderDeckGridItems() {
    const tr = t().deck;
    const query = state.deckSearch.trim().toLowerCase();
    const filtered = getDeck().filter((card) => {
      const matchesSuit = state.deckFilter === "all" || card.id.startsWith(state.deckFilter + "-");
      if (!matchesSuit) return false;
      if (!query) return true;
      const hay = `${card.name.sv} ${card.name.en} ${card.upright[state.lang]} ${card.reversed[state.lang]}`.toLowerCase();
      return hay.includes(query);
    });
    if (!filtered.length) return `<p class="col-span-full text-center text-sm text-purple-300/70 py-8">${tr.empty}</p>`;
    return filtered.map((card) => {
      const cardName = card.name[state.lang];
      const svg = window.getCardFrontSVG ? window.getCardFrontSVG(card.id, cardName) : "";
      return `
        <button data-inspect-card="${card.id}" class="group gold-card rounded-xl p-2 flex flex-col items-center gap-1.5 hover:border-gold-400/70 hover:-translate-y-0.5 transition text-center">
          <div class="w-full aspect-[2/3] rounded-lg overflow-hidden bg-plum-950/80 border border-gold-500/25">${svg}</div>
          <span class="font-display text-[11px] text-gold-300 group-hover:text-gold-400 leading-tight line-clamp-1">${cardName}</span>
        </button>
      `;
    }).join("");
  }

  function renderDeckView() {
    const tr = t().deck;
    const filters = ["all", "maj", "wan", "cup", "swo", "pen"];
    return `
      <section class="space-y-4">
        <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>
        <input id="deck-search-input" type="search" value="${escapeHtml(state.deckSearch)}" placeholder="${tr.searchPlaceholder}" class="w-full bg-plum-950/90 border border-gold-500/35 rounded-xl px-4 py-2.5 text-sm text-purple-50 placeholder:text-purple-300/45 focus:outline-none focus:border-gold-400" />
        <div class="flex flex-wrap gap-1.5">
          ${filters.map((key) => `<button data-deck-filter="${key}" class="px-3 py-1.5 rounded-lg text-xs font-medium transition ${state.deckFilter === key ? "gold-btn" : "bg-plum-900/80 text-purple-200/75 border border-gold-500/25 hover:text-gold-300"}">${tr[key]}</button>`).join("")}
        </div>
        <div id="deck-grid" class="grid grid-cols-3 sm:grid-cols-4 gap-3">${renderDeckGridItems()}</div>
      </section>
    `;
  }

  function openCardDetailModal(cardId) {
    const card = getDeck().find((c) => c.id === cardId);
    if (!card) return;
    const tr = t().deck;
    const isSv = state.lang === "sv";
    const cardName = card.name[state.lang];
    const svg = window.getCardFrontSVG ? window.getCardFrontSVG(card.id, cardName) : "";
    const upInfo = getDetailedCardInfo(card, false);
    const revInfo = getDetailedCardInfo(card, true);

    const modal = document.createElement("div");
    modal.className = "fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50";
    modal.innerHTML = `
      <div class="gold-card rounded-2xl max-w-md w-full p-5 space-y-4 max-h-[90vh] overflow-y-auto">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="font-display text-lg font-semibold text-gold-300">${cardName}</h3>
            <p class="text-[11px] text-purple-300/80">${upInfo.element}</p>
          </div>
          <button id="close-card-modal" class="text-purple-300/60 hover:text-gold-300 text-sm px-1">✕</button>
        </div>
        <div class="w-36 mx-auto aspect-[2/3] rounded-xl overflow-hidden bg-plum-950 border border-gold-500/50 shadow-lg">${svg}</div>
        <div class="space-y-3 text-xs sm:text-sm">
          <div class="p-3 rounded-xl bg-plum-950/80 border border-gold-500/25 space-y-1">
            <h4 class="text-[11px] uppercase tracking-wider text-gold-400 font-semibold">${tr.uprightLabel}</h4>
            <p class="text-purple-50 font-medium leading-relaxed">${upInfo.core}</p>
            <p class="text-purple-100/80 leading-relaxed pt-1">${upInfo.deeper}</p>
          </div>
          <div class="p-3 rounded-xl bg-plum-950/70 border border-gold-500/20 space-y-1">
            <h4 class="text-[11px] uppercase tracking-wider text-purple-300 font-semibold">${tr.reversedLabel}</h4>
            <p class="text-purple-100/90 leading-relaxed">${revInfo.core}</p>
          </div>
          <p class="text-xs italic text-gold-300/90">✦ ${isSv ? "Reflektion" : "Reflection"}: ${upInfo.reflection}</p>
        </div>
        <button id="close-card-modal-btn" class="gold-btn w-full py-2 rounded-lg text-sm">${tr.close}</button>
      </div>
    `;
    document.body.appendChild(modal);
    const close = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) close(); };
    document.getElementById("close-card-modal").onclick = close;
    document.getElementById("close-card-modal-btn").onclick = close;
  }

  // --- VY: MÅNE ---
  function renderMoonView() {
    const tr = t().moon;
    const moon = getMoonInfo();
    const phases = window.COSMIC_DATA?.moonPhases || {};
    const phaseData = phases[moon.phaseKey] || { name: { sv: moon.phaseKey, en: moon.phaseKey }, focus: { sv: "", en: "" } };
    const nextPhaseData = phases[moon.nextPhaseKey] || { name: { sv: moon.nextPhaseKey, en: moon.nextPhaseKey } };
    const locale = state.lang === "sv" ? "sv-SE" : "en-US";
    const nextDateStr = moon.nextPhaseDate.toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short" });
    const timelineTitle = state.lang === "sv" ? "Måncykelns 8 faser" : "8 Phases of the Lunar Cycle";
    const nowLabel = state.lang === "sv" ? "Nu" : "Now";

    const timelineHtml = PHASE_ORDER.map((item) => {
      const isCurrent = item.key === moon.phaseKey;
      const pName = phases[item.key]?.name?.[state.lang] || item.key;
      return `
        <div class="relative rounded-xl p-2.5 flex flex-col items-center text-center gap-1.5 transition ${
          isCurrent ? "bg-yellow-400/15 border border-yellow-400/75 shadow-[0_0_16px_rgba(250,204,21,0.22)]" : "bg-plum-950/75 border border-gold-500/20 opacity-80"
        }">
          ${isCurrent ? `<span class="absolute -top-2 px-1.5 py-0.5 rounded-full bg-yellow-400 text-plum-950 text-[9px] font-bold uppercase tracking-wider">${nowLabel}</span>` : ""}
          ${getMoonPhaseIconSVG(item.key, "w-8 h-8")}
          <span class="font-display text-[10px] leading-tight ${isCurrent ? "text-yellow-300 font-semibold" : "text-purple-200/80"}">${pName}</span>
        </div>
      `;
    }).join("");

    return `
      <section class="space-y-5">
        <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>
        <div class="gold-card rounded-2xl p-5 sm:p-7 space-y-5">
          <div class="flex flex-col sm:flex-row items-center gap-6">
            <div class="flex flex-col items-center shrink-0">
              ${getMoonOrbSVG(moon.phaseRatio, moon.illumination)}
              <span class="mt-2 text-xs uppercase tracking-widest text-yellow-300 font-semibold">${moon.illumination}% • ${moon.isWaxing ? tr.waxing : tr.waning}</span>
            </div>
            <div class="flex-1 text-center sm:text-left space-y-3 w-full">
              <div class="flex items-center justify-center sm:justify-start gap-2.5">
                ${getMoonPhaseIconSVG(moon.phaseKey, "w-7 h-7")}
                <h3 class="font-display text-2xl font-semibold text-gold-300">${phaseData.name[state.lang]}</h3>
              </div>
              <div class="flex flex-wrap justify-center sm:justify-start gap-2 text-xs">
                <span class="px-2.5 py-1 rounded-full bg-plum-950/90 border border-gold-500/30 text-purple-200">${tr.illumination}: <strong class="text-yellow-300">${moon.illumination}%</strong></span>
                <span class="px-2.5 py-1 rounded-full bg-plum-950/90 border border-gold-500/30 text-purple-200">${tr.cycleDay}: <strong class="text-yellow-300">${moon.cycleDay} / 29.5</strong></span>
              </div>
              <div class="p-3.5 rounded-xl bg-plum-950/85 border border-gold-500/35 space-y-1.5">
                <div class="flex items-center justify-between text-[11px] uppercase tracking-wider text-gold-400">
                  <span>${tr.nextPhase}</span><span>${nextDateStr}</span>
                </div>
                <div class="flex items-center justify-between gap-2 pt-0.5">
                  <span class="flex items-center gap-2 font-display text-sm sm:text-base text-purple-50">${getMoonPhaseIconSVG(moon.nextPhaseKey, "w-5 h-5")}<span>${nextPhaseData.name[state.lang]}</span></span>
                  <span class="font-display text-sm sm:text-base font-semibold text-yellow-300">${formatDuration(moon.nextPhaseDur)}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="p-3 rounded-xl bg-plum-950/75 border border-gold-500/25 flex flex-col items-center gap-1">
              <div class="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-purple-200/85">${getMoonPhaseIconSVG("full_moon", "w-4 h-4")}<span>${tr.nextFullMoon}</span></div>
              <span class="font-display text-sm sm:text-base font-semibold text-yellow-300">${formatDuration(moon.nextFullDur)}</span>
            </div>
            <div class="p-3 rounded-xl bg-plum-950/75 border border-gold-500/25 flex flex-col items-center gap-1">
              <div class="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-purple-200/85">${getMoonPhaseIconSVG("new_moon", "w-4 h-4")}<span>${tr.nextNewMoon}</span></div>
              <span class="font-display text-sm sm:text-base font-semibold text-yellow-300">${formatDuration(moon.nextNewDur)}</span>
            </div>
          </div>
          <div class="pt-4 border-t border-gold-500/20 text-left">
            <h4 class="font-display text-xs uppercase tracking-widest text-gold-400 mb-1.5">${tr.ritualTip}</h4>
            <p class="text-sm text-purple-100/85 leading-relaxed">${phaseData.focus[state.lang]}</p>
          </div>
        </div>
        <div class="gold-card rounded-2xl p-4 sm:p-5 space-y-3.5">
          <div class="flex items-center justify-between">
            <h3 class="font-display text-sm uppercase tracking-widest text-gold-300">${timelineTitle}</h3>
            <span class="text-[11px] text-purple-300/70">29.5 ${tr.daysShort}</span>
          </div>
          <div class="grid grid-cols-4 sm:grid-cols-8 gap-2 pt-1">${timelineHtml}</div>
        </div>
      </section>
    `;
  }

  // --- VY: GUIDER (Kristaller + Skötsel, Gudomar, Ritualer, Kosmos & Numerologi) ---
  function renderCrystalsSection() {
    const isSv = state.lang === "sv";
    const care = window.CRYSTAL_CARE_GUIDE || { cleansing: [], charging: [] };
    const crystals = window.CRYSTALS_DATA || [];
    const q = state.crystalSearch.trim().toLowerCase();

    const filtered = crystals.filter((c) => {
      if (!q) return true;
      return `${c.name.sv} ${c.name.en} ${c.keywords[state.lang]} ${c.description[state.lang]}`.toLowerCase().includes(q);
    });

    const careHtml = `
      <div class="gold-card rounded-2xl p-4 space-y-3 border-yellow-400/35">
        <button id="toggle-crystal-care" class="w-full flex items-center justify-between text-left">
          <div>
            <h3 class="font-display text-sm sm:text-base font-semibold text-yellow-300">
              ${isSv ? "Guide: Tömma (Rena) & Ladda kristaller" : "Guide: Cleansing & Charging Crystals"}
            </h3>
            <p class="text-[11px] text-purple-300/80">
              ${isSv ? "Tryck för att läsa hur du renar bort gammal energi och laddar nytt" : "Tap to read how to clear stagnant energy and recharge"}
            </p>
          </div>
          <span class="text-gold-300 text-sm">${state.showCrystalCare ? "▲" : "▼"}</span>
        </button>

        ${state.showCrystalCare ? `
          <div class="space-y-4 pt-2 border-t border-gold-500/20 text-xs sm:text-sm">
            <div class="space-y-2">
              <h4 class="font-display text-xs uppercase tracking-widest text-gold-400">
                ${isSv ? "1. Tömma & Rena från tung energi" : "1. Cleansing Stagnant Energy"}
              </h4>
              ${care.cleansing.map((m) => `
                <div class="p-3 rounded-xl bg-plum-950/80 border border-gold-500/20 space-y-1">
                  <strong class="text-gold-300 block">${m.title[state.lang]}</strong>
                  <p class="text-purple-100/85 leading-relaxed">${m.desc[state.lang]}</p>
                </div>
              `).join("")}
            </div>
            <div class="space-y-2">
              <h4 class="font-display text-xs uppercase tracking-widest text-yellow-300">
                ${isSv ? "2. Ladda med ny energi & intention" : "2. Charging with Fresh Energy"}
              </h4>
              ${care.charging.map((m) => `
                <div class="p-3 rounded-xl bg-plum-950/80 border border-gold-500/20 space-y-1">
                  <strong class="text-gold-300 block">${m.title[state.lang]}</strong>
                  <p class="text-purple-100/85 leading-relaxed">${m.desc[state.lang]}</p>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </div>
    `;

    const listHtml = filtered.map((c) => `
      <article class="gold-card rounded-2xl p-4 sm:p-5 space-y-2.5">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 class="font-display text-base sm:text-lg font-semibold text-gold-300">${c.name[state.lang]}</h3>
            <p class="text-[11px] uppercase tracking-wider text-purple-300/80">${c.keywords[state.lang]}</p>
          </div>
          <div class="flex flex-wrap gap-1.5 text-[10px]">
            <span class="px-2 py-0.5 rounded-full border ${c.waterSafe ? "bg-emerald-500/15 border-emerald-400/35 text-emerald-300" : "bg-rose-500/15 border-rose-400/35 text-rose-300"}">
              ${c.waterSafe ? (isSv ? "Vattentålig" : "Water-safe") : (isSv ? "Ej vatten" : "No water")}
            </span>
            <span class="px-2 py-0.5 rounded-full border ${c.sunSafe ? "bg-yellow-400/15 border-yellow-400/40 text-yellow-300" : "bg-purple-500/15 border-purple-400/35 text-purple-200"}">
              ${c.sunSafe ? (isSv ? "Tål sol" : "Sun-safe") : (isSv ? "Bleks i sol" : "Fades in sun")}
            </span>
          </div>
        </div>

        ${c.element ? `
          <div class="flex flex-wrap gap-3 text-[11px] text-gold-400/90">
            <span><strong>${isSv ? "Element" : "Element"}:</strong> ${c.element[state.lang]}</span>
            <span><strong>Chakra:</strong> ${c.chakra[state.lang]}</span>
          </div>
        ` : ""}

        <p class="text-xs sm:text-sm text-purple-100/90 leading-relaxed">${c.description[state.lang]}</p>

        ${c.cleanse ? `
          <div class="grid sm:grid-cols-2 gap-2 pt-1 text-xs">
            <div class="p-2.5 rounded-xl bg-plum-950/80 border border-gold-500/20">
              <span class="block text-[10px] uppercase tracking-wider text-gold-400 font-semibold mb-0.5">${isSv ? "Tömma / Rena" : "Cleanse"}</span>
              <p class="text-purple-100/85">${c.cleanse[state.lang]}</p>
            </div>
            <div class="p-2.5 rounded-xl bg-plum-950/80 border border-gold-500/20">
              <span class="block text-[10px] uppercase tracking-wider text-yellow-300 font-semibold mb-0.5">${isSv ? "Ladda" : "Charge"}</span>
              <p class="text-purple-100/85">${c.charge[state.lang]}</p>
            </div>
          </div>
        ` : ""}
      </article>
    `).join("");

    return `
      <div class="space-y-3.5">
        ${careHtml}
        <input id="crystal-search-input" type="search" value="${escapeHtml(state.crystalSearch)}"
          placeholder="${isSv ? "Sök kristall eller egenskap (t.ex. skydd, drömmar)..." : "Search crystal or property (e.g. protection, dreams)..."}"
          class="w-full bg-plum-950/90 border border-gold-500/35 rounded-xl px-4 py-2.5 text-sm text-purple-50 placeholder:text-purple-300/45 focus:outline-none focus:border-gold-400" />
        <div id="crystals-list" class="space-y-3.5">${listHtml}</div>
      </div>
    `;
  }

  function renderDeitiesSection() {
    const isSv = state.lang === "sv";
    const deities = window.DEITIES_DATA || [];
    const pantheons = ["all", ...new Set(deities.map((d) => d.pantheon[state.lang]))];

    const filtered = deities.filter((d) => state.deityFilter === "all" || d.pantheon[state.lang] === state.deityFilter);

    const cardsHtml = filtered.map((d) => `
      <article class="gold-card rounded-2xl p-4 sm:p-5 space-y-3">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span class="text-[10px] uppercase tracking-widest text-yellow-300 font-semibold">${d.pantheon[state.lang]}</span>
            <h3 class="font-display text-lg font-semibold text-gold-300">${d.name[state.lang]}</h3>
            <p class="text-xs text-purple-200/85 italic">${d.title[state.lang]}</p>
          </div>
          <span class="text-[10px] px-2.5 py-1 rounded-full bg-plum-950 border border-gold-500/30 text-gold-300">
            ${d.bestTime[state.lang]}
          </span>
        </div>

        <p class="text-[11px] uppercase tracking-wider text-gold-400/90">${d.domains[state.lang]}</p>
        <p class="text-xs sm:text-sm text-purple-100/90 leading-relaxed">${d.overview[state.lang]}</p>

        <div class="grid sm:grid-cols-2 gap-2.5 text-xs">
          <div class="p-3 rounded-xl bg-plum-950/80 border border-gold-500/20 space-y-1">
            <span class="block text-[10px] uppercase tracking-wider text-gold-400 font-semibold">${isSv ? "Symboler & Tecken" : "Symbols & Signs"}</span>
            <p class="text-purple-100/85 leading-relaxed">${d.symbols[state.lang]}</p>
          </div>
          <div class="p-3 rounded-xl bg-plum-950/80 border border-gold-500/20 space-y-1">
            <span class="block text-[10px] uppercase tracking-wider text-gold-400 font-semibold">${isSv ? "Offergåvor & Handlingar" : "Offerings & Devotional Acts"}</span>
            <p class="text-purple-100/85 leading-relaxed">${d.offerings[state.lang]}</p>
          </div>
        </div>

        <div class="p-3 rounded-xl bg-plum-950/75 border border-gold-500/20 text-xs space-y-1">
          <span class="block text-[10px] uppercase tracking-wider text-gold-400 font-semibold">${isSv ? "Altare, Ljus & Kristaller" : "Altar, Candles & Crystals"}</span>
          <p class="text-purple-100/85 leading-relaxed">${d.altar[state.lang]}</p>
        </div>

        <div class="p-3 rounded-xl bg-yellow-400/10 border border-yellow-400/30 text-xs space-y-1">
          <span class="block text-[10px] uppercase tracking-wider text-yellow-300 font-semibold">${isSv ? "Hur du dyrkar & arbetar med dem" : "How to Worship & Work With Them"}</span>
          <p class="text-purple-50/95 leading-relaxed">${d.worship[state.lang]}</p>
        </div>
      </article>
    `).join("");

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap gap-1.5">
          ${pantheons.map((p) => `
            <button data-deity-filter="${escapeHtml(p)}" class="px-3 py-1.5 rounded-full text-xs font-medium transition ${
              state.deityFilter === p ? "gold-btn" : "bg-plum-950/85 text-purple-200/80 border border-gold-500/25 hover:text-gold-300"
            }">
              ${p === "all" ? (isSv ? "Alla panteon" : "All Pantheons") : escapeHtml(p)}
            </button>
          `).join("")}
        </div>
        <div class="space-y-3.5">${cardsHtml}</div>
      </div>
    `;
  }

  function renderCosmicAndNumerologyResult(chart, profile) {
    const tr = t().guides;
    const isSv = state.lang === "sv";
    const numData = window.COSMIC_DATA?.numerology || {};
    const lp = numData[profile.lifePath];
    const bd = numData[profile.birthday];
    const py = numData[profile.personalYear];
    const bp = profile.birthPlaceNum ? numData[profile.birthPlaceNum] : null;

    const placements = [
      { key: "sun", label: isSv ? "Soltecken (Kärna)" : "Sun Sign (Core)", descKey: "traits" },
      { key: "moon", label: isSv ? "Måntecken (Känslor)" : "Moon Sign (Emotions)", descKey: "traits" },
      { key: "rising", label: isSv ? "Ascendent / Rising (Uttryck)" : "Ascendant / Rising", descKey: "traits" },
      { key: "mercury", label: isSv ? "Merkurius (Tanke & Tal)" : "Mercury (Mind & Speech)", descKey: "traits" },
      { key: "venus", label: isSv ? "Venus (Kärlek & Estetik)" : "Venus (Love & Beauty)", descKey: "love" },
      { key: "mars", label: isSv ? "Mars (Driv & Passion)" : "Mars (Drive & Passion)", descKey: "drive" }
    ];

    const chartHtml = chart ? `
      <div class="space-y-3 pt-2">
        <div class="flex items-center justify-between">
          <h3 class="font-display text-sm uppercase tracking-widest text-yellow-300">
            ${isSv ? "Din Födelsekarta" : "Your Birth Chart"}
          </h3>
          <span class="text-[10px] text-purple-300/75">${escapeHtml(profile.cityName || "")}</span>
        </div>
        <div class="grid sm:grid-cols-2 gap-2.5">
          ${placements.map((p) => {
            const data = chart[p.key];
            if (!data?.sign) return "";
            const s = data.sign;
            return `
              <div class="p-3.5 rounded-xl bg-plum-950/85 border border-gold-500/30 space-y-1">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10px] uppercase tracking-wider text-gold-400 font-semibold">${p.label}</span>
                  <span class="text-[10px] text-purple-300/70">${data.degree}° • ${s.element[state.lang]}</span>
                </div>
                <h4 class="font-display text-base font-semibold text-gold-300">${s.name[state.lang]}</h4>
                <p class="text-xs text-purple-100/85 leading-relaxed">${s[p.descKey][state.lang]}</p>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    ` : "";

    const numHtml = lp ? `
      <div class="space-y-3.5 pt-3 border-t border-gold-500/20">
        <h3 class="font-display text-sm uppercase tracking-widest text-yellow-300">
          ${isSv ? "Din Numerologi" : "Your Numerology"}
        </h3>
        <div class="p-4 sm:p-5 rounded-2xl bg-plum-950/80 border border-gold-500/40 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <div>
              <span class="text-[11px] uppercase tracking-widest text-gold-400">${tr.lifePathTitle}</span>
              <h4 class="font-display text-lg font-semibold text-gold-300">${profile.lifePath} – ${lp.title[state.lang]}</h4>
            </div>
            <div class="w-11 h-11 rounded-full bg-gold-500/15 border border-gold-400/50 flex items-center justify-center font-display text-xl font-bold text-gold-300 shrink-0">${profile.lifePath}</div>
          </div>
          <p class="text-xs uppercase tracking-wider text-purple-300/85">${lp.keywords[state.lang]}</p>
          <p class="text-sm text-purple-100/90 leading-relaxed">${lp.overview[state.lang]}</p>
          <div class="grid sm:grid-cols-2 gap-2.5 pt-1 text-xs">
            <div class="p-3 rounded-xl bg-plum-900/70 border border-gold-500/20">
              <span class="block text-gold-400 font-semibold uppercase tracking-wider mb-1">${tr.strengths}</span>
              <p class="text-purple-100/85 leading-relaxed">${lp.strengths[state.lang]}</p>
            </div>
            <div class="p-3 rounded-xl bg-plum-900/70 border border-gold-500/20">
              <span class="block text-purple-300 font-semibold uppercase tracking-wider mb-1">${tr.challenges}</span>
              <p class="text-purple-100/85 leading-relaxed">${lp.challenges[state.lang]}</p>
            </div>
          </div>
          <p class="text-xs text-purple-200/80 pt-1"><strong class="text-gold-300">${tr.tarotLink}:</strong> ${lp.tarot[state.lang]}</p>
          <p class="text-xs italic text-gold-300/90">✦ ${tr.advice}: ${lp.advice[state.lang]}</p>
        </div>

        <div class="grid sm:grid-cols-3 gap-2.5">
          ${bd ? `
            <div class="p-3.5 rounded-xl bg-plum-950/75 border border-gold-500/25 space-y-1">
              <div class="flex items-center justify-between"><span class="text-[10px] uppercase tracking-wider text-gold-400">${tr.birthdayTitle}</span><span class="font-display font-bold text-gold-300">${profile.birthday}</span></div>
              <h5 class="font-display text-xs text-purple-50">${bd.title[state.lang]}</h5>
              <p class="text-[11px] text-purple-200/80 leading-relaxed">${bd.overview[state.lang]}</p>
            </div>
          ` : ""}
          ${py ? `
            <div class="p-3.5 rounded-xl bg-plum-950/75 border border-gold-500/25 space-y-1">
              <div class="flex items-center justify-between"><span class="text-[10px] uppercase tracking-wider text-gold-400">${tr.personalYearTitle} (${profile.currentYear})</span><span class="font-display font-bold text-gold-300">${profile.personalYear}</span></div>
              <h5 class="font-display text-xs text-purple-50">${py.title[state.lang]}</h5>
              <p class="text-[11px] text-purple-200/80 leading-relaxed">${py.advice[state.lang]}</p>
            </div>
          ` : ""}
          ${bp ? `
            <div class="p-3.5 rounded-xl bg-plum-950/75 border border-gold-500/25 space-y-1">
              <div class="flex items-center justify-between"><span class="text-[10px] uppercase tracking-wider text-yellow-300">${tr.birthPlaceNumberTitle}</span><span class="font-display font-bold text-yellow-300">${profile.birthPlaceNum}</span></div>
              <h5 class="font-display text-xs text-purple-50">${bp.title[state.lang]}</h5>
              <p class="text-[11px] text-purple-200/80 leading-relaxed">${bp.keywords[state.lang]}</p>
            </div>
          ` : ""}
        </div>
      </div>
    ` : "";

    return `<div class="space-y-4 pt-3">${chartHtml}${numHtml}</div>`;
  }

  function renderGuidesView() {
    const tr = t().guides;
    const sub = state.activeGuideSubtab;
    const rituals = window.RITUALS_DATA || [];
    const cities = window.COSMIC_DATA?.cities || [];

    let bodyHtml = "";
    if (sub === "crystals") {
      bodyHtml = renderCrystalsSection();
    } else if (sub === "deities") {
      bodyHtml = renderDeitiesSection();
    } else if (sub === "rituals") {
      bodyHtml = rituals.map((r) => `
        <div class="gold-card rounded-2xl p-4 space-y-2">
          <div class="flex flex-wrap justify-between items-center gap-2">
            <h3 class="font-display text-base font-semibold text-gold-300">${r.title[state.lang]}</h3>
            <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300">${r.moonPhase[state.lang]}</span>
          </div>
          <p class="text-sm text-purple-100/85 leading-relaxed">${r.steps[state.lang]}</p>
        </div>
      `).join("");
    } else {
      bodyHtml = `
        <div class="gold-card rounded-2xl p-4 sm:p-5 space-y-3.5">
          <div class="grid sm:grid-cols-2 gap-3">
            <div class="space-y-1">
              <label class="block text-xs uppercase tracking-wider text-gold-300/85">${tr.birthDateLabel}</label>
              <input id="birth-date-input" type="date" class="w-full bg-plum-950 border border-gold-500/35 rounded-lg px-3 py-2 text-sm text-purple-50 focus:outline-none focus:border-gold-400" />
            </div>
            <div class="space-y-1">
              <label class="block text-xs uppercase tracking-wider text-gold-300/85">${tr.birthTimeLabel}</label>
              <input id="birth-time-input" type="time" value="12:00" class="w-full bg-plum-950 border border-gold-500/35 rounded-lg px-3 py-2 text-sm text-purple-50 focus:outline-none focus:border-gold-400" />
            </div>
          </div>
          <div class="space-y-1">
            <label class="block text-xs uppercase tracking-wider text-gold-300/85">${tr.birthPlaceLabel}</label>
            <select id="birth-city-select" class="w-full bg-plum-950 border border-gold-500/35 rounded-lg px-3 py-2 text-sm text-purple-50 focus:outline-none focus:border-gold-400">
              ${cities.map((c, idx) => `<option value="${idx}" class="bg-plum-950">${escapeHtml(c.name)}</option>`).join("")}
            </select>
          </div>
          <button id="calc-lifepath-btn" class="gold-btn w-full py-2.5 rounded-lg text-sm">${tr.calcBtn}</button>
          <div id="lifepath-output"></div>
        </div>
      `;
    }

    return `
      <section class="space-y-5">
        <h2 class="font-display text-xl font-semibold text-gold-300 tracking-wide">${tr.title}</h2>
        <div class="flex flex-wrap gap-1.5 border-b border-gold-500/20 pb-3">
          ${["crystals", "deities", "rituals", "numerology"].map((key) => `
            <button data-subtab="${key}" class="px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              sub === key ? "gold-btn" : "bg-plum-900/80 text-purple-200/75 border border-gold-500/25 hover:text-gold-300"
            }">${tr[key]}</button>
          `).join("")}
        </div>
        <div class="space-y-3.5">${bodyHtml}</div>
      </section>
    `;
  }

  // --- BACKUP MODAL ---
  function openBackupModal() {
    const tr = t().backupModal;
    const modal = document.createElement("div");
    modal.id = "backup-modal";
    modal.className = "fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50";
    modal.innerHTML = `
      <div class="gold-card rounded-2xl max-w-sm w-full p-5 space-y-4">
        <h3 class="font-display text-lg font-semibold text-gold-300">${tr.title}</h3>
        <p class="text-sm text-purple-200/80">${tr.desc}</p>
        <div class="space-y-2.5">
          <button id="export-json-btn" class="gold-btn w-full py-2.5 rounded-lg text-sm">${tr.exportBtn}</button>
          <label class="block w-full py-2.5 rounded-lg bg-plum-900 hover:bg-plum-800 text-center text-sm text-gold-300 cursor-pointer border border-gold-500/35 transition">
            ${tr.importBtn}
            <input id="import-json-input" type="file" accept=".json" class="hidden" />
          </label>
        </div>
        <button id="close-backup-modal" class="w-full py-1.5 text-xs text-purple-300/60 hover:text-gold-300">${tr.close}</button>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("close-backup-modal").onclick = () => modal.remove();
    document.getElementById("export-json-btn").onclick = () => {
      const blob = new Blob([JSON.stringify(state.entries, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `tarotdagboken-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    };
    document.getElementById("import-json-input").onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!Array.isArray(parsed)) throw new Error();
          state.entries = parsed;
          saveEntries();
          alert(tr.importSuccess);
          modal.remove();
          render();
        } catch {
          alert(tr.importError);
        }
      };
      reader.readAsText(file);
    };
  }

  // --- KORTDRAGNING & RENDERING ---
  function drawRandom(count) {
    const deck = [...getDeck()];
    state.currentDraw = [];
    for (let i = 0; i < count && deck.length; i++) {
      const idx = Math.floor(Math.random() * deck.length);
      const [card] = deck.splice(idx, 1);
      state.currentDraw.push({ card, reversed: Math.random() < 0.3, flipped: false, intuition: "", unlocked: false });
    }
    render();
  }

  function bindDeckInspectors() {
    document.querySelectorAll("[data-inspect-card]").forEach((btn) => {
      btn.onclick = () => openCardDetailModal(btn.dataset.inspectCard);
    });
  }

  function render() {
    updateStaticUI();
    const container = document.getElementById("app-content");
    if (state.activeTab === "draw") container.innerHTML = renderDrawView();
    else if (state.activeTab === "journal") container.innerHTML = renderJournalView();
    else if (state.activeTab === "deck") container.innerHTML = renderDeckView();
    else if (state.activeTab === "moon") container.innerHTML = renderMoonView();
    else if (state.activeTab === "guides") container.innerHTML = renderGuidesView();
    bindDynamicEvents();
  }

  function bindDynamicEvents() {
    const draw1 = document.getElementById("draw-1-btn");
    const draw3 = document.getElementById("draw-3-btn");
    const flipAll = document.getElementById("flip-all-btn");

    if (draw1) draw1.onclick = () => drawRandom(1);
    if (draw3) draw3.onclick = () => drawRandom(3);
    if (flipAll) {
      flipAll.onclick = () => {
        state.currentDraw.forEach((_, idx) => setTimeout(() => flipCardDOM(idx, true), idx * 140));
      };
    }

    document.querySelectorAll("[data-spread-preset]").forEach((btn) => {
      btn.onclick = () => {
        const nextPreset = btn.dataset.spreadPreset;
        if (state.spreadPreset === nextPreset) return;
        state.spreadPreset = nextPreset;
        drawRandom(3);
      };
    });

    document.querySelectorAll("[data-flip-card]").forEach((el) => {
      el.onclick = () => flipCardDOM(Number(el.dataset.flipCard));
    });

    const manualAdd = document.getElementById("manual-add-btn");
    if (manualAdd) {
      manualAdd.onclick = () => {
        const id = document.getElementById("manual-card-select").value;
        const reversed = document.getElementById("manual-reversed").checked;
        const card = getDeck().find((c) => c.id === id);
        if (card) {
          state.currentDraw.push({ card, reversed, flipped: true, intuition: "", unlocked: false });
          render();
        }
      };
    }

    bindDrawnDetailEvents();

    const saveForm = document.getElementById("save-reading-form");
    if (saveForm) {
      saveForm.onsubmit = (e) => {
        e.preventDefault();
        const spreadType = state.currentDraw.length === 1
          ? "single"
          : (state.currentDraw.length === 3 ? state.spreadPreset : "none");

        state.entries.unshift({
          id: Date.now().toString(),
          date: new Date().toISOString(),
          spreadType,
          question: document.getElementById("reading-question").value.trim(),
          notes: document.getElementById("reading-notes").value.trim(),
          cards: state.currentDraw.map((item, idx) => ({
            id: item.card.id,
            name: item.card.name[state.lang],
            reversed: item.reversed,
            position: state.currentDraw.length === 3 && state.spreadPreset !== "none" ? getPositionLabel(idx) : "",
            intuition: (item.intuition || "").trim()
          }))
        });
        saveEntries();
        state.currentDraw = [];
        alert(t().draw.savedMsg);
        state.activeTab = "journal";
        render();
      };
    }

    document.querySelectorAll("[data-journal-filter]").forEach((btn) => {
      btn.onclick = () => { state.journalFilter = btn.dataset.journalFilter; render(); };
    });

    document.querySelectorAll("[data-delete-entry]").forEach((btn) => {
      btn.onclick = () => {
        if (!confirm(t().journal.deleteConfirm)) return;
        state.entries = state.entries.filter((e) => e.id !== btn.dataset.deleteEntry);
        saveEntries();
        render();
      };
    });

    const deckSearch = document.getElementById("deck-search-input");
    if (deckSearch) {
      deckSearch.oninput = (e) => {
        state.deckSearch = e.target.value;
        const grid = document.getElementById("deck-grid");
        if (grid) { grid.innerHTML = renderDeckGridItems(); bindDeckInspectors(); }
      };
    }
    document.querySelectorAll("[data-deck-filter]").forEach((btn) => {
      btn.onclick = () => { state.deckFilter = btn.dataset.deckFilter; render(); };
    });
    bindDeckInspectors();

    document.querySelectorAll("[data-subtab]").forEach((btn) => {
      btn.onclick = () => { state.activeGuideSubtab = btn.dataset.subtab; render(); };
    });

    const toggleCare = document.getElementById("toggle-crystal-care");
    if (toggleCare) {
      toggleCare.onclick = () => { state.showCrystalCare = !state.showCrystalCare; render(); };
    }

    const crystalSearch = document.getElementById("crystal-search-input");
    if (crystalSearch) {
      crystalSearch.oninput = (e) => {
        state.crystalSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const el = document.getElementById("crystal-search-input");
        if (el) { el.focus(); el.setSelectionRange(pos, pos); }
      };
    }

    document.querySelectorAll("[data-deity-filter]").forEach((btn) => {
      btn.onclick = () => { state.deityFilter = btn.dataset.deityFilter; render(); };
    });

    const calcBtn = document.getElementById("calc-lifepath-btn");
    if (calcBtn) {
      calcBtn.onclick = () => {
        const dateVal = document.getElementById("birth-date-input").value;
        const timeVal = document.getElementById("birth-time-input").value || "12:00";
        const cityIdx = Number(document.getElementById("birth-city-select").value || 0);
        const cityObj = (window.COSMIC_DATA?.cities || [])[cityIdx] || { name: "Eskilstuna, Sverige", lat: 59.37, lon: 16.51, tz: 1 };
        const out = document.getElementById("lifepath-output");
        if (!dateVal || !out) return;
        const profile = calculateNumerologyProfile(dateVal, cityObj.name);
        const chart = calculateBirthChart(dateVal, timeVal, cityObj);
        out.innerHTML = renderCosmicAndNumerologyResult(chart, profile);
      };
    }
  }

  document.getElementById("lang-toggle").onclick = () => {
    state.lang = state.lang === "sv" ? "en" : "sv";
    localStorage.setItem(LANG_KEY, state.lang);
    render();
  };

  document.getElementById("backup-btn").onclick = openBackupModal;

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.onclick = () => { state.activeTab = btn.dataset.tab; render(); };
  });

  render();
})();
