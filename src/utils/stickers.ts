/**
 * Custom inline SVG vinyl die-cut stickers for Scratch Studio Helper.
 * Every sticker features a crisp white die-cut border and soft drop shadow
 * (via `.die-cut-sticker` in style.css) with zero external image dependencies.
 */

export type StickerName =
  | 'catMascot'
  | 'smilingStar'
  | 'gameController'
  | 'miniRocket'
  | 'lightningBolt'
  | 'musicNotes'
  | 'pixelHeart'
  | 'paintbrushSparkles'
  | 'magicScissors'
  | 'boombox'
  | 'goldenCrown'
  | 'filmstripGrid'
  | 'headphones'
  | 'cassetteTape';

const STICKER_SVGS: Record<StickerName, string> = {
  // Smiling Scratch-inspired orange cat mascot
  catMascot: `
    <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
      <!-- White die-cut backing -->
      <path d="M22 30 L17 12 L34 22 Q44 19 54 22 L71 12 L66 30 Q75 40 73 53 Q71 72 44 74 Q17 72 15 53 Q13 40 22 30 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="11" stroke-linejoin="round"/>
      <!-- Cat head -->
      <path d="M22 30 L17 12 L34 22 Q44 19 54 22 L71 12 L66 30 Q75 40 73 53 Q71 72 44 74 Q17 72 15 53 Q13 40 22 30 Z" fill="#FFAB19" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Inner ears -->
      <path d="M23 26 L21 17 L30 22 Z" fill="#FF85A1"/>
      <path d="M65 26 L67 17 L58 22 Z" fill="#FF85A1"/>
      <!-- Cream muzzle -->
      <ellipse cx="44" cy="57" rx="18" ry="11" fill="#FFF7E6"/>
      <!-- Eyes -->
      <circle cx="33" cy="44" r="4.2" fill="#1E293B"/>
      <circle cx="55" cy="44" r="4.2" fill="#1E293B"/>
      <circle cx="34.5" cy="42.5" r="1.5" fill="#FFFFFF"/>
      <circle cx="56.5" cy="42.5" r="1.5" fill="#FFFFFF"/>
      <!-- Rosy cheeks -->
      <ellipse cx="25" cy="51" rx="4.2" ry="2.6" fill="#FF6680" opacity="0.55"/>
      <ellipse cx="63" cy="51" rx="4.2" ry="2.6" fill="#FF6680" opacity="0.55"/>
      <!-- Nose & happy smile -->
      <polygon points="44,50 40.5,54 47.5,54" fill="#FF6680"/>
      <path d="M38 58 Q44 64 50 58" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Whiskers -->
      <path d="M13 49 L23 50 M14 55 L23 54 M75 49 L65 50 M74 55 L65 54" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>
    </svg>
  `,

  // Smiling golden star
  smilingStar: `
    <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
      <path d="M44 10 L53 31 L76 33 L58 48 L64 71 L44 59 L24 71 L30 48 L12 33 L35 31 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="12" stroke-linejoin="round"/>
      <path d="M44 10 L53 31 L76 33 L58 48 L64 71 L44 59 L24 71 L30 48 L12 33 L35 31 Z" fill="#FFD43B" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Highlight -->
      <path d="M44 18 L48 28" stroke="#FFF9DB" stroke-width="3" stroke-linecap="round"/>
      <!-- Cute face -->
      <circle cx="37" cy="43" r="3.2" fill="#1E293B"/>
      <circle cx="51" cy="43" r="3.2" fill="#1E293B"/>
      <circle cx="38" cy="42" r="1.1" fill="#FFFFFF"/>
      <circle cx="52" cy="42" r="1.1" fill="#FFFFFF"/>
      <ellipse cx="32" cy="48" rx="3.2" ry="2" fill="#FF6680" opacity="0.55"/>
      <ellipse cx="56" cy="48" rx="3.2" ry="2" fill="#FF6680" opacity="0.55"/>
      <path d="M40 49 Q44 54 48 49" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/>
    </svg>
  `,

  // Retro arcade game controller
  gameController: `
    <svg viewBox="0 0 96 76" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
      <path d="M26 18 H70 C81 18 88 28 86 42 L83 56 C81 64 73 66 67 60 L60 52 H36 L29 60 C23 66 15 64 13 56 L10 42 C8 28 15 18 26 18 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="12" stroke-linejoin="round"/>
      <path d="M26 18 H70 C81 18 88 28 86 42 L83 56 C81 64 73 66 67 60 L60 52 H36 L29 60 C23 66 15 64 13 56 L10 42 C8 28 15 18 26 18 Z" fill="#4C97FF" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Inner faceplate -->
      <rect x="20" y="25" width="56" height="20" rx="10" fill="#EEF6FF" opacity="0.35"/>
      <!-- Yellow D-pad -->
      <path d="M29 27 V43 M21 35 H37" stroke="#1E293B" stroke-width="7" stroke-linecap="round"/>
      <path d="M29 27 V43 M21 35 H37" stroke="#FFD43B" stroke-width="3.6" stroke-linecap="round"/>
      <!-- Center start/select -->
      <rect x="43" y="34" width="5" height="3" rx="1.5" fill="#1E293B"/>
      <rect x="50" y="34" width="5" height="3" rx="1.5" fill="#1E293B"/>
      <!-- Action buttons -->
      <circle cx="67" cy="31" r="4.2" fill="#FF6680" stroke="#1E293B" stroke-width="2.2"/>
      <circle cx="75" cy="38" r="4.2" fill="#0FBD8C" stroke="#1E293B" stroke-width="2.2"/>
      <circle cx="61" cy="39" r="3.6" fill="#FFAB19" stroke="#1E293B" stroke-width="2.2"/>
    </svg>
  `,

  // Mini rocket ship
  miniRocket: `
    <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
      <g stroke="#FFFFFF" stroke-width="11" stroke-linejoin="round" stroke-linecap="round" fill="#FFFFFF">
        <path d="M44 10 C56 20 60 36 58 55 L44 63 L30 55 C28 36 32 20 44 10 Z"/>
        <path d="M30 44 L17 55 L26 60 Z"/>
        <path d="M58 44 L71 55 L62 60 Z"/>
        <path d="M37 62 Q44 79 51 62 Z"/>
      </g>
      <!-- Flame -->
      <path d="M36 60 Q44 78 52 60 Z" fill="#FFAB19" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M40 61 Q44 71 48 61 Z" fill="#FFE066"/>
      <!-- Fins -->
      <path d="M30 44 L17 55 L28 58 Z" fill="#FF6680" stroke="#1E293B" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M58 44 L71 55 L60 58 Z" fill="#FF6680" stroke="#1E293B" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Body -->
      <path d="M44 10 C56 20 60 36 58 55 L44 61 L30 55 C28 36 32 20 44 10 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Nose cone -->
      <path d="M44 10 C51 16 55 22 56.5 27 H31.5 C33 22 37 16 44 10 Z" fill="#FF6680" stroke="#1E293B" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Window -->
      <circle cx="44" cy="40" r="8.5" fill="#4C97FF" stroke="#1E293B" stroke-width="2.8"/>
      <circle cx="41.5" cy="37.5" r="2.6" fill="#E0F2FE"/>
    </svg>
  `,

  // Electric lightning bolt
  lightningBolt: `
    <svg viewBox="0 0 76 88" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
      <path d="M46 10 L18 47 H37 L29 78 L58 40 H39 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="12" stroke-linejoin="round"/>
      <path d="M46 10 L18 47 H37 L29 78 L58 40 H39 Z" fill="#FFD43B" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <path d="M41 22 L28 40" stroke="#FFF9DB" stroke-width="3.2" stroke-linecap="round"/>
    </svg>
  `,

  // Bouncy music notes
  musicNotes: `
    <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
      <g fill="#FFFFFF" stroke="#FFFFFF" stroke-width="11" stroke-linejoin="round" stroke-linecap="round">
        <path d="M35 58 V23 L66 16 V51"/>
        <ellipse cx="26" cy="60" rx="10" ry="8"/>
        <ellipse cx="57" cy="53" rx="10" ry="8"/>
      </g>
      <path d="M35 58 V22 L66 15 V51" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M35 22 L66 15 V25 L35 32 Z" fill="#9966FF" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="26" cy="60" rx="10" ry="8" transform="rotate(-14 26 60)" fill="#FF6680" stroke="#1E293B" stroke-width="3"/>
      <ellipse cx="57" cy="53" rx="10" ry="8" transform="rotate(-14 57 53)" fill="#9966FF" stroke="#1E293B" stroke-width="3"/>
      <circle cx="23" cy="58" r="2.2" fill="#FFFFFF"/>
      <circle cx="54" cy="51" r="2.2" fill="#FFFFFF"/>
    </svg>
  `,

  // Retro 8-bit pixel heart
  pixelHeart: `
    <svg viewBox="0 0 88 80" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
      <path d="M22 14 H36 V22 H52 V14 H66 V22 H74 V42 H66 V50 H58 V58 H50 V66 H38 V58 H30 V50 H22 V42 H14 V22 H22 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="11" stroke-linejoin="round"/>
      <path d="M22 14 H36 V22 H52 V14 H66 V22 H74 V42 H66 V50 H58 V58 H50 V66 H38 V58 H30 V50 H22 V42 H14 V22 H22 Z" fill="#FF6680" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Pixel shine -->
      <rect x="22" y="22" width="8" height="8" fill="#FFD6DF"/>
      <rect x="22" y="30" width="6" height="6" fill="#FFD6DF"/>
    </svg>
  `,

  // Paintbrush & sparkles
  paintbrushSparkles: `
    <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
      <g fill="#FFFFFF" stroke="#FFFFFF" stroke-width="11" stroke-linejoin="round" stroke-linecap="round">
        <path d="M64 16 L72 24 L42 54 L34 46 Z"/>
        <path d="M35 46 C26 48 22 56 20 68 C31 67 40 62 42 53 Z"/>
        <path d="M24 22 L27 28 L33 31 L27 34 L24 40 L21 34 L15 31 L21 28 Z"/>
      </g>
      <!-- Handle -->
      <path d="M64 16 L72 24 L44 52 L36 44 Z" fill="#FFAB19" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Metal band -->
      <path d="M40 40 L48 48 L43 53 L35 45 Z" fill="#CBD5E1" stroke="#1E293B" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Brush tip dipped in teal paint -->
      <path d="M35 46 C26 48 22 56 20 68 C31 67 40 62 42 53 Z" fill="#0FBD8C" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Sparkle -->
      <path d="M24 20 L27 27 L34 30 L27 33 L24 40 L21 33 L14 30 L21 27 Z" fill="#FFD43B" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="64" cy="54" r="3.5" fill="#4C97FF"/>
    </svg>
  `,

  // Magic scissors with sparkle
  magicScissors: `
    <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
      <g fill="#FFFFFF" stroke="#FFFFFF" stroke-width="11" stroke-linejoin="round" stroke-linecap="round">
        <circle cx="24" cy="30" r="10"/>
        <circle cx="24" cy="58" r="10"/>
        <path d="M33 35 L73 56"/>
        <path d="M33 53 L73 32"/>
        <path d="M64 15 L66.5 21 L72.5 23.5 L66.5 26 L64 32 L61.5 26 L55.5 23.5 L61.5 21 Z"/>
      </g>
      <!-- Blades -->
      <path d="M32 34 L73 55 L68 59 L30 42 Z" fill="#E2E8F0" stroke="#1E293B" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M32 54 L73 33 L68 29 L30 46 Z" fill="#CBD5E1" stroke="#1E293B" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Pivot -->
      <circle cx="44" cy="44" r="3.2" fill="#FFAB19" stroke="#1E293B" stroke-width="2"/>
      <!-- Handles -->
      <circle cx="24" cy="30" r="10" fill="#4C97FF" stroke="#1E293B" stroke-width="3"/>
      <circle cx="24" cy="30" r="4.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
      <circle cx="24" cy="58" r="10" fill="#0FBD8C" stroke="#1E293B" stroke-width="3"/>
      <circle cx="24" cy="58" r="4.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
      <!-- Sparkle -->
      <path d="M64 14 L66.5 20.5 L73 23 L66.5 25.5 L64 32 L61.5 25.5 L55 23 L61.5 20.5 Z" fill="#FFD43B" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round"/>
    </svg>
  `,

  // Retro mini boombox
  boombox: `
    <svg viewBox="0 0 96 76" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
      <g fill="#FFFFFF" stroke="#FFFFFF" stroke-width="11" stroke-linejoin="round">
        <path d="M28 24 V14 H68 V24"/>
        <rect x="12" y="24" width="72" height="40" rx="10"/>
      </g>
      <!-- Handle -->
      <path d="M28 24 V14 H68 V24" stroke="#1E293B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M28 24 V14 H68 V24" stroke="#FFD43B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Body -->
      <rect x="12" y="24" width="72" height="40" rx="10" fill="#9966FF" stroke="#1E293B" stroke-width="3"/>
      <!-- Left & right speakers -->
      <circle cx="27" cy="45" r="11" fill="#2E1065" stroke="#1E293B" stroke-width="2.8"/>
      <circle cx="27" cy="45" r="4.5" fill="#FFD43B"/>
      <circle cx="69" cy="45" r="11" fill="#2E1065" stroke="#1E293B" stroke-width="2.8"/>
      <circle cx="69" cy="45" r="4.5" fill="#FFD43B"/>
      <!-- Center tape deck -->
      <rect x="41" y="34" width="14" height="10" rx="3" fill="#FFFDF7" stroke="#1E293B" stroke-width="2.2"/>
      <rect x="41" y="48" width="14" height="7" rx="2.5" fill="#FF6680" stroke="#1E293B" stroke-width="2.2"/>
    </svg>
  `,

  // Sunny golden crown
  goldenCrown: `
    <svg viewBox="0 0 92 76" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
      <path d="M14 58 L10 24 L30 38 L46 16 L62 38 L82 24 L78 58 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="12" stroke-linejoin="round"/>
      <path d="M14 58 L10 24 L30 38 L46 16 L62 38 L82 24 L78 58 Z" fill="#FFAB19" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Crown base stripe -->
      <rect x="15" y="50" width="62" height="9" rx="3" fill="#FFD43B" stroke="#1E293B" stroke-width="2.8"/>
      <!-- Jewels -->
      <circle cx="46" cy="40" r="4.5" fill="#4C97FF" stroke="#1E293B" stroke-width="2.2"/>
      <circle cx="28" cy="43" r="3.5" fill="#FF6680" stroke="#1E293B" stroke-width="2"/>
      <circle cx="64" cy="43" r="3.5" fill="#0FBD8C" stroke="#1E293B" stroke-width="2"/>
      <!-- Top pearls -->
      <circle cx="10" cy="22" r="3.5" fill="#FFD43B" stroke="#1E293B" stroke-width="2.2"/>
      <circle cx="46" cy="14" r="4" fill="#FFD43B" stroke="#1E293B" stroke-width="2.2"/>
      <circle cx="82" cy="22" r="3.5" fill="#FFD43B" stroke="#1E293B" stroke-width="2.2"/>
    </svg>
  `,

  // Sprite sheet filmstrip / 4-frame grid
  filmstripGrid: `
    <svg viewBox="0 0 92 76" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
      <rect x="10" y="14" width="72" height="48" rx="10" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="11" stroke-linejoin="round"/>
      <rect x="10" y="14" width="72" height="48" rx="10" fill="#0FBD8C" stroke="#1E293B" stroke-width="3"/>
      <!-- 2x2 animation frames -->
      <rect x="18" y="21" width="25" height="15" rx="4" fill="#FFFDF7" stroke="#1E293B" stroke-width="2.2"/>
      <rect x="49" y="21" width="25" height="15" rx="4" fill="#FFFDF7" stroke="#1E293B" stroke-width="2.2"/>
      <rect x="18" y="40" width="25" height="15" rx="4" fill="#FFFDF7" stroke="#1E293B" stroke-width="2.2"/>
      <rect x="49" y="40" width="25" height="15" rx="4" fill="#FFFDF7" stroke="#1E293B" stroke-width="2.2"/>
      <!-- Tiny bouncing dots showing motion -->
      <circle cx="27" cy="30" r="3.5" fill="#4C97FF"/>
      <circle cx="62" cy="27" r="3.5" fill="#FFAB19"/>
      <circle cx="33" cy="47" r="3.5" fill="#FF6680"/>
      <circle cx="65" cy="49" r="3.5" fill="#9966FF"/>
    </svg>
  `,

  // Plush studio headphones
  headphones: `
    <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
      <g fill="#FFFFFF" stroke="#FFFFFF" stroke-width="12" stroke-linejoin="round" stroke-linecap="round">
        <path d="M20 50 V42 C20 26 30 16 44 16 C58 16 68 26 68 42 V50"/>
        <rect x="12" y="44" width="16" height="26" rx="8"/>
        <rect x="60" y="44" width="16" height="26" rx="8"/>
      </g>
      <!-- Headband -->
      <path d="M20 48 V41 C20 26 30 16 44 16 C58 16 68 26 68 41 V48" stroke="#1E293B" stroke-width="8" stroke-linecap="round"/>
      <path d="M20 48 V41 C20 26 30 16 44 16 C58 16 68 26 68 41 V48" stroke="#FF6680" stroke-width="4" stroke-linecap="round"/>
      <!-- Ear cups -->
      <rect x="12" y="44" width="16" height="26" rx="8" fill="#FF6680" stroke="#1E293B" stroke-width="3"/>
      <rect x="60" y="44" width="16" height="26" rx="8" fill="#FF6680" stroke="#1E293B" stroke-width="3"/>
      <rect x="23" y="48" width="5" height="18" rx="2.5" fill="#FFE4EA"/>
      <rect x="60" y="48" width="5" height="18" rx="2.5" fill="#FFE4EA"/>
    </svg>
  `,

  // Cute retro cassette tape
  cassetteTape: `
    <svg viewBox="0 0 96 72" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
      <rect x="10" y="12" width="76" height="48" rx="10" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="11" stroke-linejoin="round"/>
      <rect x="10" y="12" width="76" height="48" rx="10" fill="#FF6680" stroke="#1E293B" stroke-width="3"/>
      <!-- Label -->
      <rect x="18" y="19" width="60" height="25" rx="5" fill="#FFFDF7" stroke="#1E293B" stroke-width="2.4"/>
      <rect x="18" y="19" width="60" height="7" rx="3" fill="#FFD43B"/>
      <!-- Tape window & reels -->
      <rect x="29" y="29" width="38" height="11" rx="5.5" fill="#1E293B"/>
      <circle cx="37" cy="34.5" r="3.6" fill="#FFFFFF"/>
      <circle cx="59" cy="34.5" r="3.6" fill="#FFFFFF"/>
      <!-- Bottom trapezoid -->
      <path d="M28 60 L32 49 H64 L68 60 Z" fill="#D94B64" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round"/>
    </svg>
  `,
};

export function renderSticker(
  name: StickerName,
  options: {
    className?: string;
    rotateDeg?: number;
    interactive?: boolean;
  } = {},
): string {
  const { className = 'h-14 w-14', rotateDeg = 0, interactive = false } = options;
  const baseClasses = interactive
    ? 'die-cut-sticker die-cut-sticker-interactive select-none'
    : 'die-cut-sticker pointer-events-none select-none';

  return `
    <span
      aria-hidden="true"
      class="${baseClasses} ${className}"
      style="--sticker-rot: ${rotateDeg}deg;"
    >
      ${STICKER_SVGS[name]}
    </span>
  `;
}
