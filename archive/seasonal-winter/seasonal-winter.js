// ========================================================
// Reusable Seasonal Winter & Holiday Engine (Den of Fao)
// Active annually: Dec 1 through Jan 8 (auto-disables Jan 9)
// Override anytime via ?holiday=on or ?holiday=off, or config.forceMode
// ========================================================
(function initSeasonalWinterEngine() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const SEASONAL_WINTER_CONFIG = {
    startMonth: 12,        // December (1-12)
    startDay: 1,
    disableMonth: 1,       // January (1-12) — disables on Jan 9 at 00:00 local time
    disableDay: 9,
    desktopMinWidth: 1024, // JS canvas snow on >= 1024px; CSS static snow on mobile
    flakeCount: 56,
    maxDpr: 1.5,
    forceMode: null        // null = automatic calendar window | 'on' | 'off'
  };

  function getPreviewOverride() {
    try {
      const params = new URLSearchParams(window.location.search);
      const val = (params.get('holiday') || '').toLowerCase();
      if (val === 'on' || val === '1' || val === 'true') return 'on';
      if (val === 'off' || val === '0' || val === 'false') return 'off';
    } catch (e) {}
    return SEASONAL_WINTER_CONFIG.forceMode;
  }

  function isWinterDate(now = new Date()) {
    const month = now.getMonth() + 1; // 1..12
    const day = now.getDate();        // 1..31
    if (month === SEASONAL_WINTER_CONFIG.startMonth && day >= SEASONAL_WINTER_CONFIG.startDay) {
      return true;
    }
    if (month === SEASONAL_WINTER_CONFIG.disableMonth && day < SEASONAL_WINTER_CONFIG.disableDay) {
      return true;
    }
    return false;
  }

  function isActive() {
    const override = getPreviewOverride();
    if (override === 'on') return true;
    if (override === 'off') return false;
    return isWinterDate();
  }

  function getFrostyMarkup() {
    return `
      <span class="winter-frosty-mascot notranslate" title="Happy Holidays from Frosty!" aria-hidden="true">
        <svg viewBox="0 0 44 48" width="28" height="30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Shadow -->
          <ellipse cx="22" cy="45" rx="12" ry="2.2" fill="rgba(0,0,0,0.35)"/>
          <!-- Twig Arms -->
          <path d="M11 28 L3 22 M6 24.5 L4 20 M33 28 L41 21 M38 23.5 L40 19" stroke="#7c4a24" stroke-width="2" stroke-linecap="round"/>
          <!-- Lower Snow Body -->
          <circle cx="22" cy="34.5" r="10.5" fill="url(#frostySnowGrad)" stroke="#cbd5e1" stroke-width="1"/>
          <!-- Coal Buttons -->
          <circle cx="22" cy="31.5" r="1.3" fill="#1e293b"/>
          <circle cx="22" cy="36" r="1.3" fill="#1e293b"/>
          <circle cx="22" cy="40.2" r="1.2" fill="#1e293b"/>
          <!-- Head -->
          <circle cx="22" cy="19.5" r="7.6" fill="url(#frostySnowGrad)" stroke="#cbd5e1" stroke-width="1"/>
          <!-- Rosy Cheeks -->
          <circle cx="17.8" cy="20.6" r="1.6" fill="#fda4af" opacity="0.75"/>
          <circle cx="26.2" cy="20.6" r="1.6" fill="#fda4af" opacity="0.75"/>
          <!-- Eyes -->
          <circle cx="19.3" cy="18" r="1.15" fill="#0f172a"/>
          <circle cx="24.7" cy="18" r="1.15" fill="#0f172a"/>
          <circle cx="19.7" cy="17.6" r="0.35" fill="#ffffff"/>
          <circle cx="25.1" cy="17.6" r="0.35" fill="#ffffff"/>
          <!-- Carrot Nose -->
          <path d="M22 19.3 L29.2 20.6 L22 21.7 Z" fill="#f97316"/>
          <!-- Coal Smile -->
          <path d="M18.6 22.8 Q22 25.1 25.4 22.8" stroke="#0f172a" stroke-width="1.25" stroke-linecap="round" stroke-dasharray="0.5 2"/>
          <!-- Red & White Scarf -->
          <path d="M14.8 25.2 Q22 28.4 29.2 25.2 L28.4 28.2 Q22 30.8 15.6 28.2 Z" fill="#dc2626"/>
          <path d="M25.5 27 L29.5 34.2 L26.2 35.4 L23 28.2 Z" fill="#b91c1c"/>
          <path d="M25.4 30.2 L28.1 29.4 M26.5 32.6 L29.1 31.8" stroke="#fef2f2" stroke-width="1.2" stroke-linecap="round"/>
          <!-- Top Hat -->
          <rect x="12.5" y="11.2" width="19" height="2.4" rx="1.2" fill="#0f172a"/>
          <path d="M15.2 11.4 L16.2 2.8 Q22 1.8 27.8 2.8 L28.8 11.4 Z" fill="#1e293b"/>
          <rect x="15.5" y="9" width="13" height="2.2" fill="#dc2626"/>
          <!-- Holly Berry on Hat -->
          <path d="M25.5 9.8 Q28.2 7.2 30 9.2 Q27.6 10.6 25.5 9.8 Z" fill="#16a34a"/>
          <circle cx="26.2" cy="9.9" r="1.2" fill="#ef4444"/>
          <defs>
            <radialGradient id="frostySnowGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="72%" stop-color="#f1f5f9"/>
              <stop offset="100%" stop-color="#cbd5e1"/>
            </radialGradient>
          </defs>
        </svg>
      </span>
    `;
  }

  function getVintageSantaSvg() {
    return `
      <svg class="winter-santa-svg" viewBox="0 0 180 190" role="img" aria-label="Classic vintage Santa Claus holding a frosted holiday glass bottle" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="santaHalo" cx="50%" cy="48%" r="50%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.32"/>
            <stop offset="65%" stop-color="#ef4444" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="santaSuitRed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ef4444"/>
            <stop offset="52%" stop-color="#c81e1e"/>
            <stop offset="100%" stop-color="#881313"/>
          </linearGradient>
          <linearGradient id="santaFaceSkin" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fed7aa"/>
            <stop offset="100%" stop-color="#f5b895"/>
          </linearGradient>
          <linearGradient id="santaFurWhite" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="#dbe4f0"/>
          </linearGradient>
          <linearGradient id="colaBottleGlass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#1c0d07"/>
            <stop offset="35%" stop-color="#5a2612"/>
            <stop offset="68%" stop-color="#2c1208"/>
            <stop offset="100%" stop-color="#140804"/>
          </linearGradient>
          <linearGradient id="santaGoldBuckle" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fde047"/>
            <stop offset="50%" stop-color="#eab308"/>
            <stop offset="100%" stop-color="#a16207"/>
          </linearGradient>
        </defs>

        <!-- Warm Nostalgic Halo -->
        <circle cx="88" cy="96" r="82" fill="url(#santaHalo)"/>
        <!-- Snow Base -->
        <ellipse cx="88" cy="178" rx="64" ry="8" fill="#e2e8f0" opacity="0.28"/>

        <!-- Left Waving Arm -->
        <path d="M52 108 C30 98 21 82 24 67 C27 59 38 62 41 72 C43 80 51 89 62 93 Z" fill="url(#santaSuitRed)" stroke="#7f1d1d" stroke-width="1.5"/>
        <!-- Left Fur Cuff -->
        <ellipse cx="30" cy="68" rx="11" ry="6.5" transform="rotate(-24 30 68)" fill="url(#santaFurWhite)" stroke="#cbd5e1" stroke-width="1"/>
        <!-- Left Gloved Waving Hand -->
        <path d="M21 63 C16 55 18 46 24 46 C27 46 28 49 29 52 C31 47 36 48 36 54 C36 60 32 65 26 66 Z" fill="#fff7ed" stroke="#cbd5e1" stroke-width="1"/>

        <!-- Jolly Torso / Coat -->
        <path d="M44 176 C44 128 54 96 88 96 C122 96 132 128 132 176 Z" fill="url(#santaSuitRed)" stroke="#7f1d1d" stroke-width="1.5"/>
        <!-- Center White Fur Placket -->
        <rect x="81" y="114" width="14" height="62" rx="6" fill="url(#santaFurWhite)"/>
        <!-- Bottom Coat Fur Trim -->
        <rect x="38" y="166" width="100" height="12" rx="6" fill="url(#santaFurWhite)" stroke="#cbd5e1" stroke-width="1"/>

        <!-- Black Leather Belt & Gold Buckle -->
        <path d="M46 144 Q88 153 130 144 L131 156 Q88 165 45 156 Z" fill="#111827"/>
        <rect x="76" y="142" width="24" height="19" rx="3.5" fill="url(#santaGoldBuckle)" stroke="#713f12" stroke-width="1.4"/>
        <rect x="81.5" y="146.5" width="13" height="10" rx="1.5" fill="#111827"/>
        <rect x="85" y="150" width="9" height="3" rx="1" fill="#fde047"/>

        <!-- Right Arm Holding Classic Vintage Cola Bottle -->
        <path d="M122 104 C138 112 148 122 146 136 C144 146 131 146 125 137 C120 130 116 122 112 118 Z" fill="url(#santaSuitRed)" stroke="#7f1d1d" stroke-width="1.5"/>
        <!-- Right Fur Cuff -->
        <ellipse cx="141" cy="127" rx="10" ry="6.5" transform="rotate(28 141 127)" fill="url(#santaFurWhite)" stroke="#cbd5e1" stroke-width="1"/>

        <!-- Classic Contoured Vintage Cola Bottle -->
        <g transform="translate(143 82) rotate(12)">
          <!-- Bottle Cap -->
          <rect x="5" y="0" width="8" height="3.5" rx="1" fill="#dc2626" stroke="#fecaca" stroke-width="0.6"/>
          <!-- Contoured Glass Silhouette -->
          <path d="M6.2 3.5 L11.8 3.5 L13.2 15 C15.8 20 17.5 24 17 31 C16.4 36 15.6 39 16.4 45 C16.9 49.5 16.2 53 14.2 54 L3.8 54 C1.8 53 1.1 49.5 1.6 45 C2.4 39 1.6 36 1 31 C0.5 24 2.2 20 4.8 15 Z" fill="url(#colaBottleGlass)" stroke="#a7f3d0" stroke-opacity="0.55" stroke-width="1.1"/>
          <!-- Iconic Red Vintage Band (No trademark text) -->
          <path d="M2.2 24.5 Q9 26.5 15.8 24.5 L15.4 33.5 Q9 35.5 2.6 33.5 Z" fill="#dc2626"/>
          <path d="M4.2 29 Q9 30.8 13.8 28.6" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.92"/>
          <!-- Frosted Glass Shine & Bubbles -->
          <path d="M4.8 17 C3.8 22 3.8 25 4.2 30 M4.5 37 C4 42 4 46 4.6 50" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round" opacity="0.45"/>
          <circle cx="9.5" cy="14" r="1" fill="#fde68a" opacity="0.7"/>
          <circle cx="11.5" cy="18" r="0.8" fill="#fef9c3" opacity="0.65"/>
        </g>

        <!-- Right Gloved Hand Wrapping Bottle -->
        <ellipse cx="145" cy="120" rx="8.5" ry="7.2" fill="#fff7ed" stroke="#cbd5e1" stroke-width="1"/>
        <path d="M139 117 Q145 119 151 117 M140 122 Q145 124 150 122" stroke="#cbd5e1" stroke-width="1" stroke-linecap="round"/>

        <!-- Santa Head & Rosy Classic Face -->
        <circle cx="88" cy="68" r="24" fill="url(#santaFaceSkin)"/>
        <!-- Ears -->
        <circle cx="64" cy="69" r="5" fill="#f5b895"/>
        <circle cx="112" cy="69" r="5" fill="#f5b895"/>
        <!-- White Eyebrows -->
        <path d="M72 58 Q78 53 84 57" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M92 57 Q98 53 104 58" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
        <!-- Twinkling Jolly Eyes -->
        <circle cx="78" cy="64.5" r="2.7" fill="#0f172a"/>
        <circle cx="98" cy="64.5" r="2.7" fill="#0f172a"/>
        <circle cx="79" cy="63.5" r="1" fill="#ffffff"/>
        <circle cx="99" cy="63.5" r="1" fill="#ffffff"/>
        <!-- Rosy Cheeks & Cherry Nose -->
        <ellipse cx="71" cy="72" rx="5.5" ry="3.8" fill="#fb7185" opacity="0.65"/>
        <ellipse cx="105" cy="72" rx="5.5" ry="3.8" fill="#fb7185" opacity="0.65"/>
        <ellipse cx="88" cy="71" rx="4.8" ry="3.8" fill="#f43f5e"/>
        <circle cx="86.5" cy="69.8" r="1.2" fill="#fecdd3" opacity="0.8"/>

        <!-- Classic Sweeping Full White Beard -->
        <path d="M62 72 C58 92 66 118 88 124 C110 118 118 92 114 72 C108 79 99 81 88 81 C77 81 68 79 62 72 Z" fill="url(#santaFurWhite)" stroke="#cbd5e1" stroke-width="1"/>
        <!-- Warm Smile Peeking Through Beard -->
        <path d="M81 82 Q88 88 95 82" fill="#991b1b"/>
        <!-- Flowing Handlebar Mustache -->
        <path d="M88 76 C80 73 69 75 63 82 C70 85 81 84 88 80 C95 84 106 85 113 82 C107 75 96 73 88 76 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="0.8"/>

        <!-- Iconic Red Velvet Santa Hat -->
        <path d="M61 52 C65 24 94 14 118 26 C133 34 139 48 135 61 C128 57 123 48 116 44 C105 49 77 53 61 52 Z" fill="url(#santaSuitRed)" stroke="#7f1d1d" stroke-width="1.4"/>
        <!-- Fluffy Hat Rim -->
        <rect x="57" y="45" width="62" height="12" rx="6" fill="url(#santaFurWhite)" stroke="#cbd5e1" stroke-width="1"/>
        <!-- Hat Pom-Pom -->
        <circle cx="134" cy="62" r="8" fill="url(#santaFurWhite)" stroke="#cbd5e1" stroke-width="1"/>

        <!-- Tiny Sparkles Around Bottle -->
        <g class="winter-twinkle">
          <path d="M162 74 L163.5 78 L167.5 79.5 L163.5 81 L162 85 L160.5 81 L156.5 79.5 L160.5 78 Z" fill="#fde047"/>
          <path d="M128 72 L129 74.5 L131.5 75.5 L129 76.5 L128 79 L127 76.5 L124.5 75.5 L127 74.5 Z" fill="#7dd3fc"/>
        </g>
      </svg>
    `;
  }

  function getChristmasTreeGiftsSvg() {
    return `
      <svg class="winter-tree-svg" viewBox="0 0 210 190" role="img" aria-label="Decorated Christmas tree with glowing star topper and wrapped gifts" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="treeStarGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.9"/>
            <stop offset="55%" stop-color="#f59e0b" stop-opacity="0.25"/>
            <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="pineLayer" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#22c55e"/>
            <stop offset="50%" stop-color="#15803d"/>
            <stop offset="100%" stop-color="#064e3b"/>
          </linearGradient>
          <linearGradient id="giftRed" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ef4444"/>
            <stop offset="100%" stop-color="#991b1b"/>
          </linearGradient>
          <linearGradient id="giftBlue" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#1d4ed8"/>
          </linearGradient>
          <linearGradient id="giftGold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#facc15"/>
            <stop offset="100%" stop-color="#ca8a04"/>
          </linearGradient>
          <linearGradient id="giftPurple" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#c084fc"/>
            <stop offset="100%" stop-color="#7e22ce"/>
          </linearGradient>
        </defs>

        <!-- Snow Drift Ground -->
        <ellipse cx="105" cy="178" rx="88" ry="10" fill="#e2e8f0" opacity="0.28"/>

        <!-- Tree Trunk -->
        <rect x="94" y="146" width="22" height="28" rx="3" fill="#78350f" stroke="#451a03" stroke-width="1.2"/>

        <!-- Tree Tiers (Bottom -> Top) -->
        <path d="M105 92 L166 154 Q105 162 44 154 Z" fill="url(#pineLayer)" stroke="#052e16" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M105 60 L154 118 Q105 126 56 118 Z" fill="url(#pineLayer)" stroke="#052e16" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M105 28 L142 82 Q105 90 68 82 Z" fill="url(#pineLayer)" stroke="#052e16" stroke-width="1.4" stroke-linejoin="round"/>

        <!-- Snow-Dusted Bough Tips -->
        <path d="M74 79 Q82 84 90 80 M120 80 Q128 84 136 79 M62 115 Q72 121 82 116 M128 116 Q138 121 148 115 M50 151 Q62 157 74 152 M136 152 Q148 157 160 151" stroke="#f8fafc" stroke-width="2.4" stroke-linecap="round" opacity="0.72"/>

        <!-- Golden Tinsel Garlands -->
        <path d="M80 66 Q105 78 130 66" stroke="#fde047" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.82"/>
        <path d="M68 102 Q105 117 142 102" stroke="#fde047" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0.82"/>
        <path d="M56 138 Q105 154 154 138" stroke="#fde047" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0.82"/>

        <!-- Ornaments (Static + Gentle Twinkle) -->
        <circle cx="94" cy="57" r="4" fill="#ef4444"/>
        <circle cx="116" cy="64" r="3.8" fill="#38bdf8"/>
        <circle cx="84" cy="94" r="4.5" fill="#facc15"/>
        <circle cx="107" cy="89" r="4.2" fill="#f43f5e"/>
        <circle cx="127" cy="97" r="4.4" fill="#c084fc"/>
        <circle cx="74" cy="130" r="4.8" fill="#38bdf8"/>
        <circle cx="98" cy="128" r="5" fill="#ef4444"/>
        <circle cx="122" cy="132" r="4.6" fill="#facc15"/>
        <circle cx="141" cy="142" r="4.4" fill="#f472b6"/>

        <!-- Twinkling Fairy Lights -->
        <g class="winter-twinkle">
          <circle cx="105" cy="48" r="2.2" fill="#fef08a"/>
          <circle cx="92" cy="76" r="2.1" fill="#fde047"/>
          <circle cx="118" cy="82" r="2.1" fill="#7dd3fc"/>
          <circle cx="88" cy="112" r="2.3" fill="#fef08a"/>
          <circle cx="132" cy="116" r="2.2" fill="#fda4af"/>
          <circle cx="66" cy="144" r="2.2" fill="#fef08a"/>
          <circle cx="112" cy="144" r="2.3" fill="#7dd3fc"/>
        </g>

        <!-- Glowing Star Topper -->
        <circle cx="105" cy="22" r="19" fill="url(#treeStarGlow)"/>
        <polygon points="105,6 109.2,16.6 120.5,17.2 111.7,24.4 114.6,35.4 105,29.2 95.4,35.4 98.3,24.4 89.5,17.2 100.8,16.6" fill="#fde047" stroke="#ca8a04" stroke-width="1"/>

        <!-- Wrapped Gifts Under the Tree -->
        <!-- Gift 1: Red Box (Far Left) -->
        <g transform="translate(24 148)">
          <rect x="0" y="6" width="32" height="24" rx="2.5" fill="url(#giftRed)" stroke="#7f1d1d" stroke-width="1.2"/>
          <rect x="-2" y="3" width="36" height="6" rx="2" fill="#dc2626" stroke="#7f1d1d" stroke-width="1"/>
          <rect x="13" y="3" width="6" height="27" fill="#fde047"/>
          <path d="M16 3 C11 -3 7 0 11 3 M16 3 C21 -3 25 0 21 3" stroke="#fde047" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>

        <!-- Gift 2: Gold Tall Box (Inner Left) -->
        <g transform="translate(61 152)">
          <rect x="0" y="4" width="26" height="24" rx="2.5" fill="url(#giftGold)" stroke="#854d0e" stroke-width="1.2"/>
          <rect x="10.5" y="4" width="5" height="24" fill="#dc2626"/>
          <rect x="0" y="13" width="26" height="4.5" fill="#dc2626"/>
          <path d="M13 4 C9 -2 5 1 9 4 M13 4 C17 -2 21 1 17 4" stroke="#ef4444" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>

        <!-- Gift 3: Crystal Blue Box (Inner Right) -->
        <g transform="translate(118 150)">
          <rect x="0" y="5" width="32" height="25" rx="2.5" fill="url(#giftBlue)" stroke="#1e3a8a" stroke-width="1.2"/>
          <rect x="-2" y="2" width="36" height="6" rx="2" fill="#60a5fa" stroke="#1e3a8a" stroke-width="1"/>
          <rect x="13" y="2" width="6" height="28" fill="#ffffff"/>
          <path d="M16 2 C11 -4 7 -1 11 2 M16 2 C21 -4 25 -1 21 2" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>

        <!-- Gift 4: Royal Purple Small Box (Far Right) -->
        <g transform="translate(154 157)">
          <rect x="0" y="3" width="26" height="20" rx="2.5" fill="url(#giftPurple)" stroke="#581c87" stroke-width="1.2"/>
          <rect x="10.5" y="3" width="5" height="20" fill="#fde047"/>
          <rect x="0" y="10.5" width="26" height="4" fill="#fde047"/>
          <path d="M13 3 C9 -2 6 0.5 9.5 3 M13 3 C17 -2 20 0.5 16.5 3" stroke="#fde047" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }

  function mountHomeHolidayScene() {
    const slot = document.getElementById('winterHomeScene');
    if (!slot) return;
    if (!isActive()) {
      slot.hidden = true;
      slot.replaceChildren();
      return;
    }
    slot.hidden = false;
    slot.innerHTML = `
      <div class="winter-holiday-banner">
        <div class="winter-holiday-art winter-holiday-art--santa">
          ${getVintageSantaSvg()}
        </div>
        <div class="winter-holiday-copy">
          <span class="winter-holiday-badge">Seasonal Workshop Edition</span>
          <h2 class="winter-holiday-title">Happy Holidays from the Den!</h2>
          <p class="winter-holiday-text">
            Grab a cold holiday drink with classic Santa, cozy up by the tree, and enjoy the winter snowfall.
          </p>
        </div>
        <div class="winter-holiday-art winter-holiday-art--tree">
          ${getChristmasTreeGiftsSvg()}
        </div>
      </div>
    `;
  }

  let winterControlsDock = null;

  function getWinterControlsDock() {
    if (!winterControlsDock) {
      winterControlsDock = document.createElement('div');
      winterControlsDock.className = 'winter-controls-dock notranslate';
      document.body.appendChild(winterControlsDock);
    }
    return winterControlsDock;
  }

  function createHolidayMusicBox() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    // Zero-bandwidth synthesized music box medley (public domain melodies)
    // Format: [melodyMidi (0 = rest), beats, optionalBassMidi]
    const MEDLEY = [
      {
        beatSec: 0.52,
        notes: [
          // Silent Night
          [67, 1.5, 48], [69, 0.5], [67, 1], [64, 3, 48],
          [67, 1.5, 48], [69, 0.5], [67, 1], [64, 3, 48],
          [74, 2, 55], [74, 1], [71, 3, 55],
          [72, 2, 48], [72, 1], [67, 3, 48],
          [69, 2, 53], [69, 1], [72, 1.5, 53], [71, 0.5], [69, 1],
          [67, 1.5, 48], [69, 0.5], [67, 1], [64, 3, 48],
          [69, 2, 53], [69, 1], [72, 1.5, 53], [71, 0.5], [69, 1],
          [67, 1.5, 48], [69, 0.5], [67, 1], [64, 3, 48],
          [74, 2, 55], [74, 1], [77, 1.5, 55], [74, 0.5], [71, 1],
          [72, 3, 48], [76, 3, 48],
          [72, 1, 55], [67, 1], [64, 1], [67, 1.5, 55], [65, 0.5], [62, 1],
          [60, 4.5, 48], [0, 1.5]
        ]
      },
      {
        beatSec: 0.40,
        notes: [
          // We Wish You a Merry Christmas
          [67, 1],
          [72, 1, 48], [72, 0.5], [74, 0.5], [72, 0.5], [71, 0.5], [69, 1, 57], [69, 1], [69, 1],
          [74, 1, 50], [74, 0.5], [76, 0.5], [74, 0.5], [72, 0.5], [71, 1, 55], [67, 1], [67, 1],
          [76, 1, 52], [76, 0.5], [77, 0.5], [76, 0.5], [74, 0.5], [72, 1, 57], [69, 1], [67, 0.5], [67, 0.5],
          [69, 1, 53], [74, 1, 55], [71, 1, 55], [72, 3, 48], [0, 1.5]
        ]
      },
      {
        beatSec: 0.36,
        notes: [
          // Jingle Bells (Chorus)
          [76, 1, 48], [76, 1], [76, 2],
          [76, 1, 48], [76, 1], [76, 2],
          [76, 1, 48], [79, 1], [72, 1.5], [74, 0.5], [76, 4, 48],
          [77, 1, 53], [77, 1], [77, 1.5], [77, 0.5],
          [77, 1, 48], [76, 1], [76, 1], [76, 0.5], [76, 0.5],
          [76, 1, 50], [74, 1], [74, 1], [76, 1], [74, 2, 55], [79, 2],
          [76, 1, 48], [76, 1], [76, 2],
          [76, 1, 48], [76, 1], [76, 2],
          [76, 1, 48], [79, 1], [72, 1.5], [74, 0.5], [76, 4, 48],
          [77, 1, 53], [77, 1], [77, 1.5], [77, 0.5],
          [77, 1, 48], [76, 1], [76, 1], [76, 0.5], [76, 0.5],
          [79, 1, 55], [79, 1], [77, 1], [74, 1], [72, 4, 48], [0, 2]
        ]
      }
    ];

    const STORAGE_KEY = 'denoffao_holiday_music';
    const MUTE_KEY = 'denoffao_holiday_music_muted';

    function isMutedByUser() {
      try {
        return localStorage.getItem(MUTE_KEY) === '1';
      } catch (e) {
        return false;
      }
    }

    function setMutedByUser(muted) {
      try {
        if (muted) {
          localStorage.setItem(MUTE_KEY, '1');
        } else {
          localStorage.removeItem(MUTE_KEY);
        }
      } catch (e) {}
    }

    let ctx = null;
    let masterGain = null;
    let filterNode = null;
    let schedulerId = null;
    let playing = false;
    let pendingResume = false;
    let songIdx = 0;
    let noteIdx = 0;
    let nextNoteTime = 0;

    function loadSavedState() {
      try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return null;
        const sIdx = Number(parsed.songIdx) || 0;
        const nIdx = Number(parsed.noteIdx) || 0;
        if (sIdx >= 0 && sIdx < MEDLEY.length) {
          songIdx = sIdx;
          noteIdx = nIdx >= 0 && nIdx < MEDLEY[sIdx].notes.length ? nIdx : 0;
        }
        return parsed;
      } catch (e) {
        return null;
      }
    }

    function saveState() {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
          playing: playing || pendingResume,
          songIdx,
          noteIdx
        }));
      } catch (e) {}
    }

    function midiToFreq(midi) {
      return 440 * Math.pow(2, (midi - 69) / 12);
    }

    function ensureContext() {
      if (!ctx) {
        ctx = new AudioCtx();
        filterNode = ctx.createBiquadFilter();
        filterNode.type = 'lowpass';
        filterNode.frequency.value = 3200;

        masterGain = ctx.createGain();
        masterGain.gain.value = 0.0001;

        filterNode.connect(masterGain);
        masterGain.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') {
        return ctx.resume().catch(() => {});
      }
      return Promise.resolve();
    }

    function triggerChime(freq, startTime, duration, volume, isBass) {
      if (!ctx || !filterNode) return;
      const sustain = Math.min(Math.max(duration * 1.4, 0.45), 2.2);

      // Warm fundamental
      const osc1 = ctx.createOscillator();
      const g1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, startTime);
      g1.gain.setValueAtTime(0.0001, startTime);
      g1.gain.linearRampToValueAtTime(volume, startTime + 0.015);
      g1.gain.exponentialRampToValueAtTime(0.0001, startTime + sustain);
      osc1.connect(g1);
      g1.connect(filterNode);
      osc1.start(startTime);
      osc1.stop(startTime + sustain + 0.04);

      if (!isBass) {
        // Music-box octave shimmer
        const osc2 = ctx.createOscillator();
        const g2 = ctx.createGain();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(freq * 2, startTime);
        g2.gain.setValueAtTime(0.0001, startTime);
        g2.gain.linearRampToValueAtTime(volume * 0.18, startTime + 0.01);
        g2.gain.exponentialRampToValueAtTime(0.0001, startTime + sustain * 0.55);
        osc2.connect(g2);
        g2.connect(filterNode);
        osc2.start(startTime);
        osc2.stop(startTime + sustain * 0.6 + 0.03);
      }
    }

    function scheduleAhead() {
      if (!playing || !ctx || document.hidden) return;
      const lookahead = 0.28;
      while (nextNoteTime < ctx.currentTime + lookahead) {
        const song = MEDLEY[songIdx];
        const entry = song.notes[noteIdx];
        const dur = entry[1] * song.beatSec;

        if (entry[0] > 0) {
          triggerChime(midiToFreq(entry[0]), nextNoteTime, dur, 0.55, false);
        }
        if (entry[2]) {
          triggerChime(midiToFreq(entry[2]), nextNoteTime, dur * 1.6, 0.24, true);
        }

        nextNoteTime += dur;
        noteIdx += 1;
        if (noteIdx >= song.notes.length) {
          noteIdx = 0;
          songIdx = (songIdx + 1) % MEDLEY.length;
        }
        saveState();
      }
    }

    function clearPendingGestureListeners() {
      document.removeEventListener('pointerdown', onFirstGesture, true);
      document.removeEventListener('click', onFirstGesture, true);
      document.removeEventListener('touchend', onFirstGesture, true);
      document.removeEventListener('keydown', onFirstGesture, true);
    }

    function attachPendingGestureListeners() {
      document.addEventListener('pointerdown', onFirstGesture, true);
      document.addEventListener('click', onFirstGesture, true);
      document.addEventListener('touchend', onFirstGesture, true);
      document.addEventListener('keydown', onFirstGesture, true);
    }

    function beginPlayback() {
      if (!ctx || !masterGain) return;
      playing = true;
      pendingResume = false;
      setMutedByUser(false);
      clearPendingGestureListeners();
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
      masterGain.gain.linearRampToValueAtTime(0.15, now + 0.25);
      nextNoteTime = now + 0.06;
      scheduleAhead();
      if (schedulerId === null) {
        schedulerId = window.setInterval(scheduleAhead, 100);
      }
      saveState();
      updateMusicToggleUi();
    }

    function onFirstGesture(ev) {
      if (!pendingResume) {
        clearPendingGestureListeners();
        return;
      }
      if (ev && ev.target && typeof ev.target.closest === 'function' && ev.target.closest('.winter-music-toggle')) {
        return;
      }
      ensureContext().then(() => {
        if (pendingResume && ctx && ctx.state === 'running') {
          beginPlayback();
        }
      });
    }

    function start(isAutoResume) {
      if (playing) return;
      const resumePromise = ensureContext();
      if (ctx && ctx.state === 'running') {
        beginPlayback();
        return;
      }
      if (isAutoResume) {
        pendingResume = true;
        saveState();
        updateMusicToggleUi();
        resumePromise.then(() => {
          if (pendingResume && ctx && ctx.state === 'running') {
            beginPlayback();
          } else if (pendingResume) {
            attachPendingGestureListeners();
          }
        });
      } else {
        setMutedByUser(false);
        resumePromise.then(() => {
          if (ctx && ctx.state === 'running') {
            beginPlayback();
          }
        });
      }
    }

    function stop() {
      pendingResume = false;
      setMutedByUser(true);
      clearPendingGestureListeners();
      if (playing) {
        playing = false;
        if (schedulerId !== null) {
          window.clearInterval(schedulerId);
          schedulerId = null;
        }
        if (ctx && masterGain) {
          const now = ctx.currentTime;
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
          masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.16);
        }
      }
      saveState();
      updateMusicToggleUi();
    }

    window.addEventListener('pagehide', saveState);

    document.addEventListener('visibilitychange', () => {
      if (!playing || !ctx) return;
      if (document.hidden) {
        ctx.suspend().catch(() => {});
      } else {
        ctx.resume().then(() => {
          nextNoteTime = ctx.currentTime + 0.08;
          scheduleAhead();
        }).catch(() => {});
      }
    });

    loadSavedState();

    return {
      isPlaying: () => playing,
      isPendingResume: () => pendingResume,
      isMuted: isMutedByUser,
      start,
      stop,
      toggle: () => {
        if (playing) {
          stop();
        } else {
          start(false);
        }
        return playing;
      }
    };
  }

  let holidayMusicBox = null;
  let musicToggleBtn = null;

  function updateMusicToggleUi() {
    if (!musicToggleBtn) return;
    const isPlaying = Boolean(holidayMusicBox && holidayMusicBox.isPlaying());
    musicToggleBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
    musicToggleBtn.setAttribute(
      'aria-label',
      isPlaying ? 'Mute holiday music box' : 'Play holiday music box'
    );
    musicToggleBtn.textContent = isPlaying ? '♫ Mute music' : '♪ Holiday music';
  }

  function toggleHolidayMusic() {
    if (!isActive()) return false;
    if (!holidayMusicBox) {
      holidayMusicBox = createHolidayMusicBox();
    }
    if (!holidayMusicBox) return false;
    const nowPlaying = holidayMusicBox.toggle();
    updateMusicToggleUi();
    return nowPlaying;
  }

  function setupHolidayMusicToggle() {
    if (!isActive()) return;
    if (!(window.AudioContext || window.webkitAudioContext)) return;
    if (musicToggleBtn) return;

    musicToggleBtn = document.createElement('button');
    musicToggleBtn.type = 'button';
    musicToggleBtn.className = 'winter-music-toggle notranslate';
    musicToggleBtn.addEventListener('click', toggleHolidayMusic);
    getWinterControlsDock().appendChild(musicToggleBtn);

    // Best-effort auto-start unless the visitor explicitly muted it
    let isMuted = false;
    try {
      isMuted = localStorage.getItem('denoffao_holiday_music_muted') === '1';
    } catch (e) {}

    if (!isMuted) {
      holidayMusicBox = createHolidayMusicBox();
      if (holidayMusicBox) {
        holidayMusicBox.start(true);
      }
    }

    updateMusicToggleUi();
  }

  function setupSnowSystem() {
    if (!isActive()) return;

    document.documentElement.setAttribute('data-season', 'winter');

    const desktopQuery = window.matchMedia(`(min-width: ${SEASONAL_WINTER_CONFIG.desktopMinWidth}px)`);
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let canvas = null;
    let ctx = null;
    let toggleBtn = null;
    let rafId = null;
    let lastTime = 0;
    let flakes = [];
    let width = 0;
    let height = 0;
    let isPaused = false;

    try {
      isPaused = localStorage.getItem('denoffao_snow_paused') === '1';
    } catch (e) {}

    function createFlakes(w, h) {
      const count = SEASONAL_WINTER_CONFIG.flakeCount;
      const list = new Array(count);
      for (let i = 0; i < count; i++) {
        const depth = Math.random(); // 0 = far, 1 = near
        list[i] = {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1.2 + depth * 2.4,
          vy: 20 + depth * 38,
          vx: (Math.random() - 0.5) * 14,
          driftAmp: 10 + depth * 18,
          driftFreq: 0.4 + Math.random() * 0.7,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.35 + depth * 0.5
        };
      }
      return list;
    }

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, SEASONAL_WINTER_CONFIG.maxDpr);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!flakes.length) {
        flakes = createFlakes(width, height);
      }
    }

    function drawFrame(now) {
      if (!ctx || isPaused || document.hidden || !desktopQuery.matches || reducedMotionQuery.matches) {
        rafId = null;
        return;
      }

      if (!lastTime) lastTime = now;
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      const t = now * 0.001;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(t * f.driftFreq + f.phase) * f.driftAmp) * dt;

        if (f.y - f.r > height) {
          f.y = -f.r * 2;
          f.x = Math.random() * width;
        }
        if (f.x - f.r > width) {
          f.x = -f.r;
        } else if (f.x + f.r < 0) {
          f.x = width + f.r;
        }

        ctx.fillStyle = `rgba(241, 248, 255, ${f.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(drawFrame);
    }

    function updateToggleUi() {
      if (!toggleBtn) return;
      toggleBtn.textContent = isPaused ? 'Resume snow' : 'Pause snow';
      toggleBtn.setAttribute('aria-label', isPaused ? 'Resume falling snow animation' : 'Pause falling snow animation');
      if (canvas) {
        canvas.style.opacity = isPaused ? '0' : '1';
      }
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
    }

    function startLoop() {
      if (rafId !== null || isPaused || document.hidden || !desktopQuery.matches || reducedMotionQuery.matches) return;
      lastTime = 0;
      rafId = window.requestAnimationFrame(drawFrame);
    }

    function isDataSaverOrLowPower() {
      try {
        if (navigator.connection && navigator.connection.saveData) return true;
        if (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2) return true;
      } catch (e) {}
      return false;
    }

    function syncSnowMode() {
      const shouldUseCanvas = desktopQuery.matches && !reducedMotionQuery.matches && !isDataSaverOrLowPower();

      if (shouldUseCanvas) {
        document.documentElement.setAttribute('data-snow-mode', 'canvas');
        if (!canvas) {
          canvas = document.createElement('canvas');
          canvas.className = 'winter-snow-canvas';
          canvas.setAttribute('aria-hidden', 'true');
          document.body.appendChild(canvas);
          ctx = canvas.getContext('2d');
          resizeCanvas();
        }
        if (!toggleBtn) {
          toggleBtn = document.createElement('button');
          toggleBtn.type = 'button';
          toggleBtn.className = 'winter-snow-toggle notranslate';
          toggleBtn.addEventListener('click', () => {
            isPaused = !isPaused;
            try {
              localStorage.setItem('denoffao_snow_paused', isPaused ? '1' : '0');
            } catch (e) {}
            updateToggleUi();
            if (isPaused) {
              stopLoop();
            } else {
              startLoop();
            }
          });
          getWinterControlsDock().prepend(toggleBtn);
        }
        toggleBtn.hidden = false;
        canvas.hidden = false;
        updateToggleUi();
        if (!isPaused) startLoop();
      } else {
        document.documentElement.setAttribute('data-snow-mode', 'static');
        stopLoop();
        if (canvas) canvas.hidden = true;
        if (toggleBtn) toggleBtn.hidden = true;
      }
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (!desktopQuery.matches) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resizeCanvas, 120);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopLoop();
      } else if (desktopQuery.matches && !reducedMotionQuery.matches && !isPaused) {
        startLoop();
      }
    });

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', syncSnowMode);
      reducedMotionQuery.addEventListener('change', syncSnowMode);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(syncSnowMode);
      reducedMotionQuery.addListener(syncSnowMode);
    }

    syncSnowMode();
  }

  window.DenSeasonalWinter = {
    config: SEASONAL_WINTER_CONFIG,
    isActive,
    getFrostyMarkup,
    getVintageSantaSvg,
    getChristmasTreeGiftsSvg,
    mountHomeHolidayScene,
    toggleMusic: toggleHolidayMusic,
    isMusicPlaying: () => Boolean(holidayMusicBox && holidayMusicBox.isPlaying())
  };

  // Apply season attribute early to avoid visual flash
  if (isActive()) {
    document.documentElement.setAttribute('data-season', 'winter');
  }

  function bootWinter() {
    mountHomeHolidayScene();
    setupSnowSystem();
    setupHolidayMusicToggle();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootWinter, { once: true });
  } else {
    bootWinter();
  }
})();
