(() => {
  const ROMAN = [
    "0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
    "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"
  ];

  // Unika guldiga SVG-symboler för Stora arkanan (0–21)
  const MAJOR_ICONS = {
    "maj-00": `<circle cx="60" cy="64" r="14"/><path d="M60 44v-8M60 92v-8M40 64h-8M88 64h-8M46 50l-6-6M80 78l-6-6M74 50l6-6M46 78l-6 6"/><path d="M34 118 Q60 100 86 118" stroke-dasharray="3 3"/>`,
    "maj-01": `<path d="M40 58 C40 48 54 48 60 58 C66 68 80 68 80 58 C80 48 66 48 60 58 C54 68 40 68 40 58 Z"/><line x1="60" y1="74" x2="60" y2="118"/><polygon points="60,72 64,80 56,80"/>`,
    "maj-02": `<path d="M34 48v72M86 48v72"/><path d="M64 62 a18 18 0 1 0 0 36 a13 13 0 1 1 0-36 z"/><circle cx="60" cy="80" r="3" fill="currentColor"/>`,
    "maj-03": `<circle cx="60" cy="70" r="16"/><line x1="60" y1="86" x2="60" y2="114"/><line x1="48" y1="100" x2="72" y2="100"/><path d="M44 48 l8 6 l8-10 l8 10 l8-6"/>`,
    "maj-04": `<path d="M38 112 V62 L49 74 L60 52 L71 74 L82 62 V112 Z"/><line x1="34" y1="112" x2="86" y2="112"/><circle cx="60" cy="88" r="6"/>`,
    "maj-05": `<line x1="60" y1="48" x2="60" y2="114"/><line x1="46" y1="62" x2="74" y2="62"/><line x1="50" y1="76" x2="70" y2="76"/><circle cx="48" cy="100" r="7"/><circle cx="72" cy="100" r="7"/>`,
    "maj-06": `<circle cx="50" cy="82" r="14"/><circle cx="70" cy="82" r="14"/><polygon points="60,44 63,53 72,56 63,59 60,68 57,59 48,56 57,53"/>`,
    "maj-07": `<circle cx="60" cy="86" r="22"/><circle cx="60" cy="86" r="5"/><path d="M60 64v44M38 86h44M44 70l32 32M76 70L44 102"/><polygon points="60,44 64,54 56,54"/>`,
    "maj-08": `<path d="M40 56 C40 46 54 46 60 56 C66 66 80 66 80 56 C80 46 66 46 60 56 C54 66 40 66 40 56 Z"/><circle cx="60" cy="92" r="17"/><path d="M51 90 l9-9 l9 9 l-9 11 z"/>`,
    "maj-09": `<path d="M60 44 v12"/><polygon points="48,58 72,58 78,96 42,96"/><line x1="42" y1="96" x2="78" y2="96"/><polygon points="60,66 63,74 71,77 63,80 60,88 57,80 49,77 57,74"/>`,
    "maj-10": `<circle cx="60" cy="82" r="26"/><circle cx="60" cy="82" r="16"/><circle cx="60" cy="82" r="4"/><path d="M60 56v52M34 82h52M42 64l36 36M78 64L42 100"/>`,
    "maj-11": `<line x1="60" y1="48" x2="60" y2="112"/><line x1="36" y1="64" x2="84" y2="64"/><path d="M36 64 l-7 18 h14 z M84 64 l-7 18 h14 z"/><line x1="48" y1="112" x2="72" y2="112"/>`,
    "maj-12": `<line x1="38" y1="52" x2="82" y2="52"/><line x1="60" y1="52" x2="60" y2="90"/><polygon points="46,74 74,74 60,104"/><circle cx="60" cy="108" r="7" stroke-dasharray="2 2"/>`,
    "maj-13": `<path d="M60 48 C44 48 40 66 44 82 C48 94 54 102 60 102 C66 102 72 94 76 82 C80 66 76 48 60 48 Z"/><circle cx="52" cy="72" r="4"/><circle cx="68" cy="72" r="4"/><path d="M54 90 v8 M60 90 v8 M66 90 v8"/>`,
    "maj-14": `<polygon points="60,48 80,82 40,82"/><polygon points="60,114 80,80 40,80"/><path d="M46 98 Q60 106 74 98"/>`,
    "maj-15": `<circle cx="60" cy="82" r="24"/><polygon points="60,106 46,63 79,88 41,88 74,63" fill="none"/>`,
    "maj-16": `<path d="M46 114 V64 L52 56 L60 62 L68 56 L74 64 V114 Z"/><polyline points="68,42 54,66 66,68 52,90"/>`,
    "maj-17": `<polygon points="60,46 65,71 90,76 65,81 60,106 55,81 30,76 55,71"/><circle cx="38" cy="54" r="2.5"/><circle cx="82" cy="54" r="2.5"/><circle cx="40" cy="104" r="2.5"/><circle cx="80" cy="104" r="2.5"/>`,
    "maj-18": `<path d="M68 52 a24 24 0 1 0 0 48 a18 18 0 1 1 0-48 z"/><path d="M36 112 Q48 104 60 112 T84 112"/>`,
    "maj-19": `<circle cx="60" cy="82" r="16"/><path d="M60 48v12M60 104v12M26 82h12M82 82h12M36 58l9 9M75 97l9 9M84 58l-9 9M45 97l-9 9"/>`,
    "maj-20": `<path d="M60 48 v54"/><path d="M34 72 Q46 58 60 72 Q74 58 86 72"/><path d="M38 84 Q49 74 60 84 Q71 74 82 84"/><polygon points="60,102 68,114 52,114"/>`,
    "maj-21": `<ellipse cx="60" cy="82" rx="22" ry="30"/><circle cx="60" cy="82" r="8"/><circle cx="38" cy="54" r="3"/><circle cx="82" cy="54" r="3"/><circle cx="38" cy="110" r="3"/><circle cx="82" cy="110" r="3"/>`
  };

  // Svitsymboler för Lilla arkanan
  const SUIT_ICONS = {
    wan: `<line x1="60" y1="54" x2="60" y2="114" stroke-width="2.2"/><path d="M60 46 C66 54 68 62 60 68 C52 62 54 54 60 46 Z"/><path d="M60 76 l10-6 M60 90 l-10-6 M60 102 l9-5"/>`,
    cup: `<path d="M40 58 H80 C80 82 70 90 60 90 C50 90 40 82 40 58 Z"/><line x1="60" y1="90" x2="60" y2="110"/><path d="M46 110 H74"/><path d="M46 66 Q60 72 74 66" opacity="0.7"/>`,
    swo: `<line x1="60" y1="46" x2="60" y2="114" stroke-width="2"/><polygon points="60,44 64,54 56,54"/><path d="M42 94 H78"/><circle cx="60" cy="114" r="3"/>`,
    pen: `<circle cx="60" cy="82" r="24"/><circle cx="60" cy="82" r="20" stroke-dasharray="2 3" opacity="0.6"/><polygon points="60,60 73,100 39,75 81,75 47,100" fill="none"/>`
  };

  // Subtila hovmarkeringar (Page=11, Riddare=12, Drottning=13, Kung=14)
  const COURT_BADGE = {
    11: { label: "PAGE", icon: `<path d="M52 126 Q60 118 68 126" opacity="0.85"/>` },
    12: { label: "KNIGHT", icon: `<polygon points="60,118 66,125 60,132 54,125" opacity="0.85"/>` },
    13: { label: "QUEEN", icon: `<path d="M48 128 L52 120 L60 125 L68 120 L72 128 Z" opacity="0.85"/>` },
    14: { label: "KING", icon: `<path d="M46 128 L49 118 L55 124 L60 116 L65 124 L71 118 L74 128 Z" opacity="0.85"/>` }
  };

  // Subtila prickar/siffermarkeringar för Ess–10 i Lilla arkanan
  function getMinorNumeralMarkup(num) {
    if (num >= 11) {
      const court = COURT_BADGE[num];
      return {
        topText: court.label,
        bottomMarkup: court.icon
      };
    }
    const dots = [];
    const count = Math.min(num, 10);
    const spacing = 7;
    const startX = 60 - ((count - 1) * spacing) / 2;
    for (let i = 0; i < count; i++) {
      dots.push(`<circle cx="${(startX + i * spacing).toFixed(1)}" cy="126" r="1.5" fill="currentColor" opacity="0.75"/>`);
    }
    return {
      topText: ROMAN[num],
      bottomMarkup: dots.join("")
    };
  }

  window.getCardFrontSVG = function (cardId, cardTitle = "") {
    const [prefix, numStr] = cardId.split("-");
    const num = parseInt(numStr, 10);
    let topText = "";
    let centerIcon = "";
    let bottomMarkup = "";

    if (prefix === "maj") {
      topText = ROMAN[num] ?? "";
      centerIcon = MAJOR_ICONS[cardId] || `<circle cx="60" cy="82" r="18"/>`;
      bottomMarkup = `<polygon points="60,121 62,126 67,128 62,130 60,135 58,130 53,128 58,126" fill="currentColor" opacity="0.7"/>`;
    } else {
      centerIcon = SUIT_ICONS[prefix] || SUIT_ICONS.pen;
      const minor = getMinorNumeralMarkup(num);
      topText = minor.topText;
      bottomMarkup = minor.bottomMarkup;
    }

    return `
      <svg viewBox="0 0 120 180" class="w-full h-full text-gold-400 select-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldGrad-${cardId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f5df98"/>
            <stop offset="50%" stop-color="#d4af37"/>
            <stop offset="100%" stop-color="#a67c1e"/>
          </linearGradient>
        </defs>

        <!-- Yttre och inre guldram -->
        <rect x="6" y="6" width="108" height="168" rx="6" fill="none" stroke="url(#goldGrad-${cardId})" stroke-width="1.2" opacity="0.85"/>
        <rect x="11" y="11" width="98" height="158" rx="4" fill="none" stroke="url(#goldGrad-${cardId})" stroke-width="0.6" opacity="0.45"/>

        <!-- Hörndekorationer -->
        <circle cx="15" cy="15" r="1.4" fill="#e6c365"/>
        <circle cx="105" cy="15" r="1.4" fill="#e6c365"/>
        <circle cx="15" cy="165" r="1.4" fill="#e6c365"/>
        <circle cx="105" cy="165" r="1.4" fill="#e6c365"/>

        <!-- Romersk siffra / Hovtitel längst upp -->
        <text x="60" y="29" text-anchor="middle" fill="#f5df98" font-family="Cinzel, serif" font-size="9.5" letter-spacing="1.5" opacity="0.9">
          ${topText}
        </text>
        <line x1="36" y1="35" x2="84" y2="35" stroke="#d4af37" stroke-width="0.6" opacity="0.4"/>

        <!-- Huvudsymbol i mitten -->
        <g stroke="url(#goldGrad-${cardId})" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">
          ${centerIcon}
        </g>

        <!-- Subtila siffermarkeringar / symbol nederst -->
        <g stroke="#e6c365" stroke-width="1.1" fill="none">
          ${bottomMarkup}
        </g>

        <!-- Kortets namn längst ned -->
        <line x1="24" y1="143" x2="96" y2="143" stroke="#d4af37" stroke-width="0.6" opacity="0.4"/>
        <text x="60" y="157" text-anchor="middle" fill="#f5df98" font-family="Cinzel, serif" font-size="7.4" letter-spacing="0.8">
          ${cardTitle.toUpperCase()}
        </text>
      </svg>
    `;
  };

  // Ornaterad baksida för 3D-flipp
  window.getCardBackSVG = function () {
    return `
      <svg viewBox="0 0 120 180" class="w-full h-full text-gold-400 select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="7" y="7" width="106" height="166" rx="6" fill="none" stroke="#d4af37" stroke-width="1.2" opacity="0.8"/>
        <rect x="13" y="13" width="94" height="154" rx="4" fill="none" stroke="#d4af37" stroke-width="0.7" stroke-dasharray="3 2" opacity="0.5"/>
        <circle cx="60" cy="90" r="32" fill="none" stroke="#d4af37" stroke-width="1" opacity="0.65"/>
        <circle cx="60" cy="90" r="22" fill="none" stroke="#f5df98" stroke-width="0.7" opacity="0.45"/>
        <polygon points="60,54 66,84 96,90 66,96 60,126 54,96 24,90 54,84" fill="none" stroke="#e6c365" stroke-width="1.2"/>
        <circle cx="60" cy="90" r="4" fill="#d4af37"/>
        <path d="M60 28 a7 7 0 1 0 0 14 a5 5 0 1 1 0-14 z" fill="#e6c365" opacity="0.8"/>
        <path d="M60 138 a7 7 0 1 0 0 14 a5 5 0 1 1 0-14 z" fill="#e6c365" opacity="0.8"/>
      </svg>
    `;
  };
})();
