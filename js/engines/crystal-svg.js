const CRYSTAL_FILES = {
  "Amethyst": "amethyst.jpg",
  "Clear Quartz": "clear-quartz.jpg",
  "Selenite (Satin Spar)": "selenite.jpg",
  "Labradorite": "labradorite.jpg",
  "Rose Quartz": "rose-quartz.jpg",
  "Black Tourmaline": "black-tourmaline.jpg",
  "Black Obsidian": "black-obsidian.jpg",
  "Moonstone": "moonstone.jpg",
  "Citrine": "citrine.jpg",
  "Tiger's Eye": "tigers-eye.jpg",
  "Carnelian": "carnelian.jpg",
  "Green Aventurine": "green-aventurine.jpg",
  "Lapis Lazuli": "lapis-lazuli.jpg",
  "Fluorite": "fluorite.jpg",
  "Malachite": "malachite.jpg",
  "Smoky Quartz": "smoky-quartz.jpg",
  "Pyrite": "pyrite.jpg",
  "Red Jasper": "red-jasper.jpg",
  "Moss Agate": "moss-agate.jpg",
  "Blue Kyanite": "blue-kyanite.jpg"
};

const CRYSTAL_STYLES = {
  "Amethyst": { shape: "cluster", c1: "#e9d5ff", c2: "#9333ea", c3: "#4c1d95", glow: "#a855f7" },
  "Clear Quartz": { shape: "point", c1: "#ffffff", c2: "#e2e8f0", c3: "#94a3b8", glow: "#f8fafc" },
  "Selenite (Satin Spar)": { shape: "wand", c1: "#ffffff", c2: "#f1f5f9", c3: "#cbd5e1", glow: "#ffffff" },
  "Labradorite": { shape: "tumbled", c1: "#38bdf8", c2: "#334155", c3: "#0f172a", glow: "#22d3ee", sheen: "#a3e635" },
  "Rose Quartz": { shape: "tumbled", c1: "#fce7f3", c2: "#f472b6", c3: "#be185d", glow: "#f9a8d4" },
  "Black Tourmaline": { shape: "wand", c1: "#52525b", c2: "#27272a", c3: "#09090b", glow: "#71717a", striated: true },
  "Black Obsidian": { shape: "tumbled", c1: "#64748b", c2: "#1e1b2e", c3: "#020617", glow: "#475569" },
  "Moonstone": { shape: "tumbled", c1: "#f8fafc", c2: "#bae6fd", c3: "#64748b", glow: "#e0f2fe", sheen: "#93c5fd" },
  "Citrine": { shape: "point", c1: "#fef08a", c2: "#f59e0b", c3: "#b45309", glow: "#fbbf24" },
  "Tiger's Eye": { shape: "tumbled", c1: "#fcd34d", c2: "#b45309", c3: "#451a03", glow: "#f59e0b", banded: true },
  "Carnelian": { shape: "tumbled", c1: "#fdba74", c2: "#ea580c", c3: "#9a3412", glow: "#fb923c" },
  "Green Aventurine": { shape: "tumbled", c1: "#bbf7d0", c2: "#22c55e", c3: "#14532d", glow: "#4ade80" },
  "Lapis Lazuli": { shape: "tumbled", c1: "#60a5fa", c2: "#1d4ed8", c3: "#1e1b4b", glow: "#3b82f6", flecks: "#fde047" },
  "Fluorite": { shape: "point", c1: "#5eead4", c2: "#a855f7", c3: "#3b0764", glow: "#c084fc" },
  "Malachite": { shape: "tumbled", c1: "#4ade80", c2: "#15803d", c3: "#052e16", glow: "#22c55e", banded: true },
  "Smoky Quartz": { shape: "point", c1: "#d6d3d1", c2: "#78716c", c3: "#292524", glow: "#a8a29e" },
  "Pyrite": { shape: "cube", c1: "#fef08a", c2: "#ca8a04", c3: "#713f12", glow: "#eab308" },
  "Red Jasper": { shape: "tumbled", c1: "#f87171", c2: "#b91c1c", c3: "#450a0a", glow: "#ef4444" },
  "Moss Agate": { shape: "tumbled", c1: "#ecfdf5", c2: "#86efac", c3: "#14532d", glow: "#4ade80", moss: true },
  "Blue Kyanite": { shape: "blade", c1: "#bae6fd", c2: "#2563eb", c3: "#1e3a8a", glow: "#60a5fa", striated: true }
};

function getShapeMarkup(style, gradId) {
  const { shape, c1, c3, sheen, banded, flecks, striated, moss } = style;

  if (shape === "point") {
    return `
      <polygon points="32,7 45,22 42,54 22,54 19,22" fill="url(#${gradId})" stroke="#f5df98" stroke-width="0.9" stroke-opacity="0.7"/>
      <polygon points="32,7 32,54 42,54 45,22" fill="${c3}" opacity="0.28"/>
      <polygon points="32,7 19,22 28,26" fill="${c1}" opacity="0.55"/>
      <line x1="32" y1="7" x2="32" y2="54" stroke="${c1}" stroke-width="0.7" opacity="0.5"/>
    `;
  }

  if (shape === "cluster") {
    return `
      <polygon points="21,20 28,28 26,53 15,53 14,31" fill="url(#${gradId})" stroke="#f5df98" stroke-width="0.7" stroke-opacity="0.6"/>
      <polygon points="44,18 50,29 48,53 38,53 37,28" fill="url(#${gradId})" stroke="#f5df98" stroke-width="0.7" stroke-opacity="0.6"/>
      <polygon points="32,8 42,21 40,54 24,54 22,21" fill="url(#${gradId})" stroke="#f5df98" stroke-width="0.9" stroke-opacity="0.75"/>
      <polygon points="32,8 32,54 40,54 42,21" fill="${c3}" opacity="0.28"/>
      <polygon points="32,8 22,21 30,24" fill="${c1}" opacity="0.55"/>
    `;
  }

  if (shape === "wand" || shape === "blade") {
    const x1 = shape === "blade" ? 23 : 22;
    const x2 = shape === "blade" ? 41 : 42;
    return `
      <rect x="${x1}" y="10" width="${x2 - x1}" height="44" rx="3" fill="url(#${gradId})" stroke="#f5df98" stroke-width="0.9" stroke-opacity="0.7"/>
      <line x1="27" y1="12" x2="27" y2="52" stroke="${c1}" stroke-width="1.2" opacity="0.55"/>
      ${striated ? `
        <line x1="31" y1="12" x2="31" y2="52" stroke="${c3}" stroke-width="0.8" opacity="0.45"/>
        <line x1="35" y1="12" x2="35" y2="52" stroke="${c1}" stroke-width="0.7" opacity="0.4"/>
        <line x1="38" y1="12" x2="38" y2="52" stroke="${c3}" stroke-width="0.8" opacity="0.45"/>
      ` : `
        <line x1="33" y1="12" x2="33" y2="52" stroke="#ffffff" stroke-width="0.8" opacity="0.5"/>
        <line x1="37" y1="12" x2="37" y2="52" stroke="#ffffff" stroke-width="0.6" opacity="0.35"/>
      `}
    `;
  }

  if (shape === "cube") {
    return `
      <polygon points="32,12 49,21 49,42 32,52 15,42 15,21" fill="url(#${gradId})" stroke="#f5df98" stroke-width="0.9" stroke-opacity="0.8"/>
      <polygon points="32,12 49,21 32,30 15,21" fill="${c1}" opacity="0.6"/>
      <polygon points="32,30 49,21 49,42 32,52" fill="${c3}" opacity="0.35"/>
      <line x1="32" y1="30" x2="32" y2="52" stroke="#fef08a" stroke-width="0.8" opacity="0.6"/>
    `;
  }

  return `
    <path d="M20,18 C27,10 42,11 47,20 C52,29 50,43 42,49 C33,55 19,53 15,43 C11,34 13,25 20,18 Z"
      fill="url(#${gradId})" stroke="#f5df98" stroke-width="0.9" stroke-opacity="0.7"/>
    ${banded ? `
      <path d="M16,28 Q32,22 48,30" fill="none" stroke="${c1}" stroke-width="2.2" opacity="0.5"/>
      <path d="M15,37 Q32,32 47,39" fill="none" stroke="${c3}" stroke-width="2.4" opacity="0.55"/>
    ` : ""}
    ${sheen ? `<ellipse cx="34" cy="27" rx="11" ry="6" transform="rotate(-22 34 27)" fill="${sheen}" opacity="0.45"/>` : ""}
    ${moss ? `
      <path d="M22,38 Q27,31 32,37 T42,33" fill="none" stroke="#15803d" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
      <path d="M20,44 Q29,40 38,45" fill="none" stroke="#166534" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>
    ` : ""}
    ${flecks ? `
      <circle cx="25" cy="26" r="1.2" fill="${flecks}" opacity="0.9"/>
      <circle cx="38" cy="23" r="1" fill="${flecks}" opacity="0.85"/>
      <circle cx="34" cy="39" r="1.3" fill="${flecks}" opacity="0.9"/>
      <circle cx="23" cy="40" r="0.9" fill="${flecks}" opacity="0.8"/>
    ` : ""}
    <ellipse cx="25" cy="21" rx="6" ry="3" transform="rotate(-28 25 21)" fill="#ffffff" opacity="0.4"/>
  `;
}

export function getCrystalSVG(englishName = "") {
  const style = CRYSTAL_STYLES[englishName] || CRYSTAL_STYLES["Clear Quartz"];
  const slug = englishName.toLowerCase().replace(/[^a-z0-9]/g, "") || "crystal";
  const gradId = `crys-${slug}`;
  const fileName = CRYSTAL_FILES[englishName];

  const fallbackSvg = `
    <svg viewBox="0 0 64 64" class="w-12 h-12 sm:w-14 sm:h-14 shrink-0 select-none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="${gradId}-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${style.glow}" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="${style.glow}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${gradId}" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stop-color="${style.c1}"/>
          <stop offset="52%" stop-color="${style.c2}"/>
          <stop offset="100%" stop-color="${style.c3}"/>
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="12" fill="#120821" stroke="#d4af37" stroke-width="0.9" stroke-opacity="0.45"/>
      <circle cx="32" cy="32" r="24" fill="url(#${gradId}-bg)"/>
      ${getShapeMarkup(style, gradId)}
    </svg>
  `;

  if (!fileName) return fallbackSvg;

  const encodedFallback = encodeURIComponent(fallbackSvg).replace(/'/g, "%27");

  return `
    <div class="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl overflow-hidden bg-plum-950 border border-gold-500/45 flex items-center justify-center">
      <img src="assets/crystals/${fileName}" alt="${englishName}" class="w-full h-full object-cover"
        onerror="this.parentElement.outerHTML=decodeURIComponent('${encodedFallback}')" />
    </div>
  `;
}
