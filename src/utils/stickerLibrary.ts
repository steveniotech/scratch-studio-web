/**
 * Built-in Cute Vector Sticker Library for Scratch Studio Helper (36 custom SVGs).
 * Zero external image URLs — every sticker is pure inline SVG with a customizable
 * `{{COLOR}}` primary accent token so students can recolor stickers cleanly.
 */

export type StickerCategory = 'pets' | 'game' | 'comic' | 'food';

export interface LibrarySticker {
  id: string;
  name: string;
  category: StickerCategory;
  defaultColor: string;
  /** Inner SVG markup authored on a 100x100 viewBox (centered roughly inside 14..86). */
  innerSvg: string;
}

export const STICKER_CATEGORIES: { id: 'all' | StickerCategory; label: string }[] = [
  { id: 'all', label: '✨ All (36)' },
  { id: 'pets', label: '🐾 Pets & Faces' },
  { id: 'game', label: '🎮 Game Items' },
  { id: 'comic', label: '💬 Speech & Comic' },
  { id: 'food', label: '🍕 Food & Nature' },
];

export const STICKER_LIBRARY: LibrarySticker[] = [
  // ==================== 1. CUTE PETS & FACES (9) ====================
  {
    id: 'orange-cat',
    name: 'Happy Cat',
    category: 'pets',
    defaultColor: '#FFAB19',
    innerSvg: `
      <path d="M24 34 L19 14 L38 25 Q50 21 62 25 L81 14 L76 34 Q86 46 84 60 Q82 82 50 84 Q18 82 16 60 Q14 46 24 34 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M25 30 L23 20 L33 26 Z" fill="#FF85A1"/>
      <path d="M75 30 L77 20 L67 26 Z" fill="#FF85A1"/>
      <ellipse cx="50" cy="64" rx="20" ry="12" fill="#FFF7E6"/>
      <circle cx="37" cy="49" r="4.5" fill="#1E293B"/>
      <circle cx="63" cy="49" r="4.5" fill="#1E293B"/>
      <circle cx="38.5" cy="47.5" r="1.6" fill="#FFFFFF"/>
      <circle cx="64.5" cy="47.5" r="1.6" fill="#FFFFFF"/>
      <ellipse cx="28" cy="57" rx="4.5" ry="2.8" fill="#FF6680" opacity="0.55"/>
      <ellipse cx="72" cy="57" rx="4.5" ry="2.8" fill="#FF6680" opacity="0.55"/>
      <polygon points="50,56 46,60.5 54,60.5" fill="#FF6680"/>
      <path d="M43 65 Q50 72 57 65" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
      <path d="M13 55 L24 56 M14 62 L24 61 M87 55 L76 56 M86 62 L76 61" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'happy-puppy',
    name: 'Cute Puppy',
    category: 'pets',
    defaultColor: '#D99B66',
    innerSvg: `
      <ellipse cx="20" cy="50" rx="11" ry="21" transform="rotate(14 20 50)" fill="#8B5A2B" stroke="#1E293B" stroke-width="3.2"/>
      <ellipse cx="80" cy="50" rx="11" ry="21" transform="rotate(-14 80 50)" fill="#8B5A2B" stroke="#1E293B" stroke-width="3.2"/>
      <circle cx="50" cy="52" r="30" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2"/>
      <ellipse cx="37" cy="48" rx="9" ry="10" fill="#8B5A2B" opacity="0.45"/>
      <ellipse cx="50" cy="64" rx="17" ry="12" fill="#FFF8EB"/>
      <circle cx="38" cy="47" r="4.2" fill="#1E293B"/>
      <circle cx="62" cy="47" r="4.2" fill="#1E293B"/>
      <circle cx="39.3" cy="45.6" r="1.5" fill="#FFFFFF"/>
      <circle cx="63.3" cy="45.6" r="1.5" fill="#FFFFFF"/>
      <ellipse cx="50" cy="58" rx="6" ry="4.2" fill="#1E293B"/>
      <path d="M44 65 Q50 71 56 65" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M47 68 Q50 76 53 68" fill="#FF6680" stroke="#1E293B" stroke-width="2"/>
    `,
  },
  {
    id: 'teddy-bear',
    name: 'Teddy Bear',
    category: 'pets',
    defaultColor: '#B57442',
    innerSvg: `
      <circle cx="25" cy="28" r="12" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2"/>
      <circle cx="75" cy="28" r="12" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2"/>
      <circle cx="25" cy="28" r="6" fill="#FDE6C4"/>
      <circle cx="75" cy="28" r="6" fill="#FDE6C4"/>
      <circle cx="50" cy="54" r="31" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2"/>
      <ellipse cx="50" cy="63" rx="16" ry="12" fill="#FDE6C4"/>
      <circle cx="38" cy="48" r="4" fill="#1E293B"/>
      <circle cx="62" cy="48" r="4" fill="#1E293B"/>
      <circle cx="39.3" cy="46.7" r="1.4" fill="#FFFFFF"/>
      <circle cx="63.3" cy="46.7" r="1.4" fill="#FFFFFF"/>
      <ellipse cx="29" cy="56" rx="4.5" ry="2.6" fill="#FF6680" opacity="0.5"/>
      <ellipse cx="71" cy="56" rx="4.5" ry="2.6" fill="#FF6680" opacity="0.5"/>
      <ellipse cx="50" cy="58" rx="5.5" ry="3.8" fill="#1E293B"/>
      <path d="M44 65 Q50 70 56 65" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'sunny-smiley',
    name: 'Happy Face',
    category: 'pets',
    defaultColor: '#FFD43B',
    innerSvg: `
      <circle cx="50" cy="50" r="34" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.4"/>
      <path d="M27 32 Q35 22 48 21" fill="none" stroke="#FFF9DB" stroke-width="4" stroke-linecap="round"/>
      <circle cx="37" cy="44" r="4.6" fill="#1E293B"/>
      <circle cx="63" cy="44" r="4.6" fill="#1E293B"/>
      <circle cx="38.5" cy="42.5" r="1.7" fill="#FFFFFF"/>
      <circle cx="64.5" cy="42.5" r="1.7" fill="#FFFFFF"/>
      <ellipse cx="28" cy="53" rx="5.2" ry="3" fill="#FF6680" opacity="0.55"/>
      <ellipse cx="72" cy="53" rx="5.2" ry="3" fill="#FF6680" opacity="0.55"/>
      <path d="M34 57 Q50 74 66 57" fill="#FF6680" stroke="#1E293B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'friendly-ghost',
    name: 'Cute Ghost',
    category: 'pets',
    defaultColor: '#E0F2FE',
    innerSvg: `
      <path d="M22 82 V46 C22 25 34 15 50 15 C66 15 78 25 78 46 V82 L68 74 L59 82 L50 74 L41 82 L32 74 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="39" cy="46" r="4.6" fill="#1E293B"/>
      <circle cx="61" cy="46" r="4.6" fill="#1E293B"/>
      <circle cx="40.5" cy="44.5" r="1.6" fill="#FFFFFF"/>
      <circle cx="62.5" cy="44.5" r="1.6" fill="#FFFFFF"/>
      <ellipse cx="30" cy="54" rx="4.5" ry="2.6" fill="#FF85A1" opacity="0.65"/>
      <ellipse cx="70" cy="54" rx="4.5" ry="2.6" fill="#FF85A1" opacity="0.65"/>
      <path d="M44 56 Q50 63 56 56" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'space-alien',
    name: 'Space Alien',
    category: 'pets',
    defaultColor: '#0FBD8C',
    innerSvg: `
      <path d="M35 30 L26 16 M65 30 L74 16" stroke="#1E293B" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="25" cy="15" r="5" fill="#FFD43B" stroke="#1E293B" stroke-width="2.6"/>
      <circle cx="75" cy="15" r="5" fill="#FFD43B" stroke="#1E293B" stroke-width="2.6"/>
      <ellipse cx="50" cy="54" rx="32" ry="27" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2"/>
      <circle cx="35" cy="50" r="8.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.6"/>
      <circle cx="65" cy="50" r="8.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.6"/>
      <circle cx="36" cy="50" r="4.2" fill="#1E293B"/>
      <circle cx="64" cy="50" r="4.2" fill="#1E293B"/>
      <circle cx="37.5" cy="48.5" r="1.5" fill="#FFFFFF"/>
      <circle cx="65.5" cy="48.5" r="1.5" fill="#FFFFFF"/>
      <path d="M41 66 Q50 73 59 66" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'cute-robot',
    name: 'Mini Robot',
    category: 'pets',
    defaultColor: '#4C97FF',
    innerSvg: `
      <path d="M50 26 V16" stroke="#1E293B" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="50" cy="14" r="5.5" fill="#FF6680" stroke="#1E293B" stroke-width="2.6"/>
      <rect x="13" y="45" width="9" height="18" rx="4" fill="#FFAB19" stroke="#1E293B" stroke-width="2.8"/>
      <rect x="78" y="45" width="9" height="18" rx="4" fill="#FFAB19" stroke="#1E293B" stroke-width="2.8"/>
      <rect x="20" y="26" width="60" height="54" rx="14" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2"/>
      <rect x="28" y="36" width="44" height="24" rx="8" fill="#1E293B"/>
      <circle cx="40" cy="48" r="5" fill="#38BDF8"/>
      <circle cx="60" cy="48" r="5" fill="#38BDF8"/>
      <circle cx="41.5" cy="46.5" r="1.6" fill="#FFFFFF"/>
      <circle cx="61.5" cy="46.5" r="1.6" fill="#FFFFFF"/>
      <rect x="37" y="66" width="26" height="7" rx="3.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.4"/>
      <path d="M45 66 V73 M55 66 V73" stroke="#1E293B" stroke-width="2"/>
    `,
  },
  {
    id: 'happy-frog',
    name: 'Happy Frog',
    category: 'pets',
    defaultColor: '#4ADE80',
    innerSvg: `
      <circle cx="31" cy="30" r="13" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2"/>
      <circle cx="69" cy="30" r="13" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2"/>
      <ellipse cx="50" cy="58" rx="34" ry="25" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2"/>
      <ellipse cx="50" cy="67" rx="22" ry="12" fill="#ECFCCB"/>
      <circle cx="31" cy="30" r="7.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.4"/>
      <circle cx="69" cy="30" r="7.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.4"/>
      <circle cx="32" cy="30" r="3.8" fill="#1E293B"/>
      <circle cx="68" cy="30" r="3.8" fill="#1E293B"/>
      <ellipse cx="26" cy="56" rx="5" ry="2.8" fill="#FF6680" opacity="0.55"/>
      <ellipse cx="74" cy="56" rx="5" ry="2.8" fill="#FF6680" opacity="0.55"/>
      <path d="M35 58 Q50 69 65 58" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'cute-panda',
    name: 'Cute Panda',
    category: 'pets',
    defaultColor: '#FFFFFF',
    innerSvg: `
      <circle cx="24" cy="27" r="11" fill="#1E293B"/>
      <circle cx="76" cy="27" r="11" fill="#1E293B"/>
      <circle cx="50" cy="54" r="31" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2"/>
      <ellipse cx="36" cy="50" rx="9" ry="11" transform="rotate(18 36 50)" fill="#1E293B"/>
      <ellipse cx="64" cy="50" rx="9" ry="11" transform="rotate(-18 64 50)" fill="#1E293B"/>
      <circle cx="37" cy="48" r="3.2" fill="#FFFFFF"/>
      <circle cx="63" cy="48" r="3.2" fill="#FFFFFF"/>
      <circle cx="37.8" cy="47.2" r="1.3" fill="#1E293B"/>
      <circle cx="62.2" cy="47.2" r="1.3" fill="#1E293B"/>
      <ellipse cx="27" cy="61" rx="4.5" ry="2.6" fill="#FF85A1" opacity="0.65"/>
      <ellipse cx="73" cy="61" rx="4.5" ry="2.6" fill="#FF85A1" opacity="0.65"/>
      <ellipse cx="50" cy="58" rx="5" ry="3.4" fill="#1E293B"/>
      <path d="M44 65 Q50 70 56 65" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
    `,
  },

  // ==================== 2. GAME ITEMS (9) ====================
  {
    id: 'gold-coin',
    name: 'Gold Coin',
    category: 'game',
    defaultColor: '#FFD43B',
    innerSvg: `
      <circle cx="50" cy="50" r="34" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.4"/>
      <circle cx="50" cy="50" r="25" fill="#FFAB19" stroke="#1E293B" stroke-width="2.4"/>
      <path d="M50 31 L54.5 43 L67 44 L57.5 52 L60.5 64 L50 57.5 L39.5 64 L42.5 52 L33 44 L45.5 43 Z" fill="#FFF9DB" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'pixel-heart',
    name: 'Pixel Heart',
    category: 'game',
    defaultColor: '#FF6680',
    innerSvg: `
      <path d="M24 20 H40 V28 H60 V20 H76 V28 H84 V50 H76 V58 H68 V66 H60 V74 H52 V82 H48 V74 H40 V66 H32 V58 H24 V50 H16 V28 H24 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="26" y="30" width="9" height="9" fill="#FFFFFF" opacity="0.7"/>
      <rect x="26" y="39" width="6" height="6" fill="#FFFFFF" opacity="0.7"/>
    `,
  },
  {
    id: 'sparkle-gem',
    name: 'Magic Gem',
    category: 'game',
    defaultColor: '#22D3EE',
    innerSvg: `
      <polygon points="30,22 70,22 86,44 50,84 14,44" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.4" stroke-linejoin="round"/>
      <polygon points="30,22 50,44 14,44" fill="#FFFFFF" opacity="0.45"/>
      <polygon points="30,22 70,22 50,44" fill="#FFFFFF" opacity="0.25"/>
      <polyline points="14,44 86,44" fill="none" stroke="#1E293B" stroke-width="2.6"/>
      <polyline points="30,22 38,44 50,84 62,44 70,22" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'royal-crown',
    name: 'King Crown',
    category: 'game',
    defaultColor: '#FFAB19',
    innerSvg: `
      <path d="M16 74 L12 32 L34 48 L50 22 L66 48 L88 32 L84 74 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="17" y="64" width="66" height="11" rx="4" fill="#FFD43B" stroke="#1E293B" stroke-width="3"/>
      <circle cx="50" cy="50" r="5.5" fill="#4C97FF" stroke="#1E293B" stroke-width="2.4"/>
      <circle cx="30" cy="53" r="4.2" fill="#FF6680" stroke="#1E293B" stroke-width="2.2"/>
      <circle cx="70" cy="53" r="4.2" fill="#0FBD8C" stroke="#1E293B" stroke-width="2.2"/>
      <circle cx="12" cy="29" r="4.5" fill="#FFD43B" stroke="#1E293B" stroke-width="2.4"/>
      <circle cx="50" cy="19" r="5" fill="#FFD43B" stroke="#1E293B" stroke-width="2.4"/>
      <circle cx="88" cy="29" r="4.5" fill="#FFD43B" stroke="#1E293B" stroke-width="2.4"/>
    `,
  },
  {
    id: 'golden-key',
    name: 'Secret Key',
    category: 'game',
    defaultColor: '#FFD43B',
    innerSvg: `
      <path d="M46 44 H84 V56 H76 V64 H67 V56 H61 V62 H53 V56 H46 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="32" cy="50" r="19" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2"/>
      <circle cx="32" cy="50" r="8" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.8"/>
    `,
  },
  {
    id: 'treasure-chest',
    name: 'Loot Chest',
    category: 'game',
    defaultColor: '#D97706',
    innerSvg: `
      <path d="M16 44 C16 26 28 20 50 20 C72 20 84 26 84 44 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="16" y="44" width="68" height="36" rx="6" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2"/>
      <rect x="26" y="21" width="10" height="59" fill="#FFD43B" stroke="#1E293B" stroke-width="2.6"/>
      <rect x="64" y="21" width="10" height="59" fill="#FFD43B" stroke="#1E293B" stroke-width="2.6"/>
      <rect x="16" y="42" width="68" height="9" fill="#FFD43B" stroke="#1E293B" stroke-width="2.6"/>
      <rect x="43" y="40" width="14" height="17" rx="4" fill="#FFF9DB" stroke="#1E293B" stroke-width="2.8"/>
      <circle cx="50" cy="48" r="2.8" fill="#1E293B"/>
    `,
  },
  {
    id: 'lightning-bolt',
    name: 'Super Bolt',
    category: 'game',
    defaultColor: '#FFD43B',
    innerSvg: `
      <polygon points="56,12 22,54 45,54 37,88 78,44 54,44" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M51 25 L35 45" stroke="#FFF9DB" stroke-width="4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'mini-rocket',
    name: 'Space Rocket',
    category: 'game',
    defaultColor: '#FF6680',
    innerSvg: `
      <path d="M40 68 Q50 88 60 68 Z" fill="#FFAB19" stroke="#1E293B" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M45 69 Q50 79 55 69 Z" fill="#FFE066"/>
      <path d="M34 50 L18 63 L31 67 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <path d="M66 50 L82 63 L69 67 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <path d="M50 12 C64 24 68 42 66 64 L50 71 L34 64 C32 42 36 24 50 12 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M50 12 C58 19 63 26 64.5 32 H35.5 C37 26 42 19 50 12 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="50" cy="46" r="10" fill="#4C97FF" stroke="#1E293B" stroke-width="3"/>
      <circle cx="47" cy="43" r="3" fill="#E0F2FE"/>
    `,
  },
  {
    id: 'winner-trophy',
    name: 'Gold Trophy',
    category: 'game',
    defaultColor: '#FFD43B',
    innerSvg: `
      <path d="M26 24 H14 C14 42 22 48 31 48" fill="none" stroke="#1E293B" stroke-width="6" stroke-linecap="round"/>
      <path d="M26 24 H14 C14 42 22 48 31 48" fill="none" stroke="{{COLOR}}" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M74 24 H86 C86 42 78 48 69 48" fill="none" stroke="#1E293B" stroke-width="6" stroke-linecap="round"/>
      <path d="M74 24 H86 C86 42 78 48 69 48" fill="none" stroke="{{COLOR}}" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M26 18 H74 V42 C74 56 63 64 50 64 C37 64 26 56 26 42 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="44" y="64" width="12" height="12" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3"/>
      <rect x="30" y="74" width="40" height="10" rx="4" fill="#FFAB19" stroke="#1E293B" stroke-width="3"/>
      <path d="M50 28 L53 36 L61 36.5 L55 41.5 L57 49 L50 44.5 L43 49 L45 41.5 L39 36.5 L47 36 Z" fill="#FFF9DB" stroke="#1E293B" stroke-width="2"/>
    `,
  },

  // ==================== 3. SPEECH & COMIC (9) ====================
  {
    id: 'speech-bubble',
    name: 'Talk Bubble',
    category: 'comic',
    defaultColor: '#4C97FF',
    innerSvg: `
      <path d="M18 22 H82 C87 22 90 26 90 32 V60 C90 66 87 70 82 70 H45 L26 84 L30 70 H18 C13 70 10 66 10 60 V32 C10 26 13 22 18 22 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="34" cy="46" r="5" fill="#FFFFFF"/>
      <circle cx="50" cy="46" r="5" fill="#FFFFFF"/>
      <circle cx="66" cy="46" r="5" fill="#FFFFFF"/>
    `,
  },
  {
    id: 'thought-cloud',
    name: 'Idea Cloud',
    category: 'comic',
    defaultColor: '#FFFFFF',
    innerSvg: `
      <path d="M26 64 C15 64 11 55 15 46 C12 36 22 25 34 28 C40 18 58 17 65 27 C78 25 88 36 84 47 C89 56 82 64 72 64 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="32" cy="74" r="5.5" fill="{{COLOR}}" stroke="#1E293B" stroke-width="2.8"/>
      <circle cx="22" cy="83" r="3.5" fill="{{COLOR}}" stroke="#1E293B" stroke-width="2.4"/>
      <path d="M50 34 L53 42 L61 42.5 L55 47.5 L57 55 L50 50.5 L43 55 L45 47.5 L39 42.5 L47 42 Z" fill="#FFD43B" stroke="#1E293B" stroke-width="2"/>
    `,
  },
  {
    id: 'comic-burst',
    name: 'Boom Burst',
    category: 'comic',
    defaultColor: '#FFAB19',
    innerSvg: `
      <polygon points="50,10 61,28 82,18 76,38 92,50 74,60 80,82 59,74 50,90 41,74 20,82 26,60 8,50 24,38 18,18 39,28" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="50,24 58,36 72,30 68,44 79,50 67,57 70,71 57,65 50,76 43,65 30,71 33,57 21,50 32,44 28,30 42,36" fill="#FFE066"/>
    `,
  },
  {
    id: 'comic-pow',
    name: 'POW!',
    category: 'comic',
    defaultColor: '#FF6680',
    innerSvg: `
      <polygon points="50,10 61,27 83,18 76,38 92,50 74,61 81,82 59,74 50,90 41,74 19,82 26,61 8,50 24,38 17,18 39,27" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <text x="50" y="57" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="25" font-weight="900" fill="#FFE066" stroke="#1E293B" stroke-width="4" paint-order="stroke fill" letter-spacing="1">POW!</text>
    `,
  },
  {
    id: 'comic-win',
    name: 'WIN!',
    category: 'comic',
    defaultColor: '#FFD43B',
    innerSvg: `
      <path d="M50 10 L61 32 L86 35 L68 53 L73 78 L50 66 L27 78 L32 53 L14 35 L39 32 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <text x="50" y="55" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="23" font-weight="900" fill="#FFFFFF" stroke="#1E293B" stroke-width="4" paint-order="stroke fill" letter-spacing="1">WIN!</text>
    `,
  },
  {
    id: 'comic-wow',
    name: 'WOW!',
    category: 'comic',
    defaultColor: '#9966FF',
    innerSvg: `
      <polygon points="50,12 63,26 84,22 78,42 92,54 74,64 78,84 58,76 48,88 38,74 18,80 24,60 10,48 26,38 22,18 42,26" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <text x="50" y="57" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="23" font-weight="900" fill="#FFE066" stroke="#1E293B" stroke-width="4" paint-order="stroke fill">WOW!</text>
    `,
  },
  {
    id: 'comic-new',
    name: 'NEW!',
    category: 'comic',
    defaultColor: '#0FBD8C',
    innerSvg: `
      <rect x="12" y="28" width="76" height="44" rx="16" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.4"/>
      <rect x="18" y="34" width="64" height="32" rx="11" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="5 4"/>
      <text x="50" y="58" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="24" font-weight="900" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.6" paint-order="stroke fill" letter-spacing="1">NEW!</text>
    `,
  },
  {
    id: 'comic-go',
    name: 'GO!',
    category: 'comic',
    defaultColor: '#22C55E',
    innerSvg: `
      <path d="M14 34 H54 V20 L88 50 L54 80 V66 H14 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.4" stroke-linejoin="round"/>
      <text x="45" y="58" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="24" font-weight="900" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.8" paint-order="stroke fill">GO!</text>
    `,
  },
  {
    id: 'comic-hi',
    name: 'HI!',
    category: 'comic',
    defaultColor: '#00BCD4',
    innerSvg: `
      <path d="M18 20 H82 C87 20 90 25 90 31 V59 C90 65 87 69 82 69 H44 L25 84 L29 69 H18 C13 69 10 65 10 59 V31 C10 25 13 20 18 20 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <text x="50" y="54" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="28" font-weight="900" fill="#FFF9DB" stroke="#1E293B" stroke-width="4" paint-order="stroke fill">HI!</text>
    `,
  },

  // ==================== 4. FOOD & NATURE (9) ====================
  {
    id: 'happy-rainbow',
    name: 'Rainbow',
    category: 'food',
    defaultColor: '#FF6680',
    innerSvg: `
      <path d="M16 68 A34 34 0 0 1 84 68" fill="none" stroke="{{COLOR}}" stroke-width="11" stroke-linecap="round"/>
      <path d="M24 68 A26 26 0 0 1 76 68" fill="none" stroke="#FFD43B" stroke-width="10" stroke-linecap="round"/>
      <path d="M32 68 A18 18 0 0 1 68 68" fill="none" stroke="#4C97FF" stroke-width="9" stroke-linecap="round"/>
      <path d="M12 68 A38 38 0 0 1 88 68" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="22" cy="72" r="10" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.8"/>
      <circle cx="31" cy="73" r="8" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.8"/>
      <circle cx="78" cy="72" r="10" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.8"/>
      <circle cx="69" cy="73" r="8" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.8"/>
      <rect x="18" y="68" width="16" height="10" fill="#FFFFFF"/>
      <rect x="66" y="68" width="16" height="10" fill="#FFFFFF"/>
    `,
  },
  {
    id: 'fluffy-cloud',
    name: 'Happy Cloud',
    category: 'food',
    defaultColor: '#E0F2FE',
    innerSvg: `
      <path d="M24 72 C14 72 10 63 14 54 C14 44 24 38 34 40 C39 27 57 25 65 36 C77 35 88 45 86 57 C88 66 80 72 70 72 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="40" cy="54" r="3.6" fill="#1E293B"/>
      <circle cx="60" cy="54" r="3.6" fill="#1E293B"/>
      <ellipse cx="33" cy="60" rx="4" ry="2.2" fill="#FF85A1" opacity="0.6"/>
      <ellipse cx="67" cy="60" rx="4" ry="2.2" fill="#FF85A1" opacity="0.6"/>
      <path d="M45 60 Q50 65 55 60" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'smiling-star',
    name: 'Super Star',
    category: 'food',
    defaultColor: '#FFD43B',
    innerSvg: `
      <path d="M50 11 L61 35 L87 38 L67 55 L73 82 L50 68 L27 82 L33 55 L13 38 L39 35 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="42" cy="49" r="3.8" fill="#1E293B"/>
      <circle cx="58" cy="49" r="3.8" fill="#1E293B"/>
      <circle cx="43.2" cy="47.8" r="1.3" fill="#FFFFFF"/>
      <circle cx="59.2" cy="47.8" r="1.3" fill="#FFFFFF"/>
      <ellipse cx="36" cy="55" rx="3.8" ry="2.3" fill="#FF6680" opacity="0.55"/>
      <ellipse cx="64" cy="55" rx="3.8" ry="2.3" fill="#FF6680" opacity="0.55"/>
      <path d="M45 56 Q50 62 55 56" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'pizza-slice',
    name: 'Pizza Slice',
    category: 'food',
    defaultColor: '#FFD43B',
    innerSvg: `
      <path d="M50 86 L18 26 Q50 14 82 26 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M16 26 Q50 12 84 26 L79 36 Q50 24 21 36 Z" fill="#D97706" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="42" cy="46" r="6" fill="#EF4444" stroke="#1E293B" stroke-width="2.2"/>
      <circle cx="60" cy="48" r="5.5" fill="#EF4444" stroke="#1E293B" stroke-width="2.2"/>
      <circle cx="50" cy="65" r="5.5" fill="#EF4444" stroke="#1E293B" stroke-width="2.2"/>
      <circle cx="54" cy="37" r="2.8" fill="#22C55E"/>
    `,
  },
  {
    id: 'pink-donut',
    name: 'Yum Donut',
    category: 'food',
    defaultColor: '#FF85A1',
    innerSvg: `
      <circle cx="50" cy="50" r="34" fill="#F5B971" stroke="#1E293B" stroke-width="3.4"/>
      <path d="M18 46 C18 26 32 16 50 16 C68 16 82 26 82 46 C77 54 71 48 65 54 C59 60 54 50 47 56 C40 62 34 50 27 55 C22 58 18 52 18 46 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="50" cy="50" r="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.2"/>
      <rect x="33" y="25" width="7" height="3.2" rx="1.6" transform="rotate(-25 33 25)" fill="#FFD43B"/>
      <rect x="57" y="23" width="7" height="3.2" rx="1.6" transform="rotate(20 57 23)" fill="#38BDF8"/>
      <rect x="69" y="36" width="7" height="3.2" rx="1.6" transform="rotate(-35 69 36)" fill="#4ADE80"/>
      <rect x="25" y="38" width="7" height="3.2" rx="1.6" transform="rotate(30 25 38)" fill="#FFFFFF"/>
    `,
  },
  {
    id: 'ice-cream',
    name: 'Ice Cream',
    category: 'food',
    defaultColor: '#FF85A1',
    innerSvg: `
      <polygon points="32,50 68,50 50,88" fill="#F5B971" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M39 58 L57 70 M44 72 L56 58" stroke="#D97706" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="38" cy="44" r="13" fill="#4ADE80" stroke="#1E293B" stroke-width="3"/>
      <circle cx="62" cy="44" r="13" fill="#FFE066" stroke="#1E293B" stroke-width="3"/>
      <circle cx="50" cy="30" r="16" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2"/>
      <circle cx="50" cy="14" r="5" fill="#EF4444" stroke="#1E293B" stroke-width="2.4"/>
      <circle cx="44" cy="27" r="2.2" fill="#1E293B"/>
      <circle cx="56" cy="27" r="2.2" fill="#1E293B"/>
      <path d="M47 32 Q50 35 53 32" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'cute-sun',
    name: 'Happy Sun',
    category: 'food',
    defaultColor: '#FFAB19',
    innerSvg: `
      <g stroke="{{COLOR}}" stroke-width="7" stroke-linecap="round">
        <line x1="50" y1="10" x2="50" y2="20"/>
        <line x1="50" y1="80" x2="50" y2="90"/>
        <line x1="10" y1="50" x2="20" y2="50"/>
        <line x1="80" y1="50" x2="90" y2="50"/>
        <line x1="21" y1="21" x2="28" y2="28"/>
        <line x1="72" y1="72" x2="79" y2="79"/>
        <line x1="79" y1="21" x2="72" y2="28"/>
        <line x1="28" y1="72" x2="21" y2="79"/>
      </g>
      <circle cx="50" cy="50" r="25" fill="#FFD43B" stroke="#1E293B" stroke-width="3.2"/>
      <circle cx="42" cy="47" r="3.4" fill="#1E293B"/>
      <circle cx="58" cy="47" r="3.4" fill="#1E293B"/>
      <ellipse cx="36" cy="53" rx="3.8" ry="2.2" fill="#FF6680" opacity="0.55"/>
      <ellipse cx="64" cy="53" rx="3.8" ry="2.2" fill="#FF6680" opacity="0.55"/>
      <path d="M44 55 Q50 61 56 55" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'power-mushroom',
    name: '1-UP Shroom',
    category: 'food',
    defaultColor: '#EF4444',
    innerSvg: `
      <rect x="33" y="54" width="34" height="30" rx="11" fill="#FFF7E6" stroke="#1E293B" stroke-width="3.2"/>
      <path d="M16 58 C16 28 30 16 50 16 C70 16 84 28 84 58 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="50" cy="34" r="9.5" fill="#FFFFFF"/>
      <circle cx="28" cy="46" r="6.5" fill="#FFFFFF"/>
      <circle cx="72" cy="46" r="6.5" fill="#FFFFFF"/>
      <ellipse cx="43" cy="68" rx="2.8" ry="4.5" fill="#1E293B"/>
      <ellipse cx="57" cy="68" rx="2.8" ry="4.5" fill="#1E293B"/>
    `,
  },
  {
    id: 'sweet-cupcake',
    name: 'Cupcake',
    category: 'food',
    defaultColor: '#9966FF',
    innerSvg: `
      <polygon points="24,52 76,52 68,84 32,84" fill="#FFAB19" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M38 52 L41 84 M50 52 V84 M62 52 L59 84" stroke="#CF8B17" stroke-width="2.4"/>
      <path d="M22 54 C16 44 24 34 33 34 C35 22 46 18 54 22 C63 19 73 27 72 36 C81 38 83 49 76 54 Z" fill="{{COLOR}}" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="52" cy="18" r="6" fill="#FF6680" stroke="#1E293B" stroke-width="2.6"/>
      <circle cx="42" cy="42" r="2.8" fill="#FFD43B"/>
      <circle cx="58" cy="39" r="2.8" fill="#38BDF8"/>
      <circle cx="66" cy="46" r="2.6" fill="#FFFFFF"/>
    `,
  },
];

/** Builds a responsive inline SVG string (no hardcoded huge width/height) for thumbnail cards. */
export function buildLibraryStickerSvg(sticker: LibrarySticker, accentColor?: string): string {
  const color = accentColor || sticker.defaultColor;
  const body = sticker.innerSvg.replaceAll('{{COLOR}}', color);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="block h-full w-full">${body}</svg>`;
}

/** Builds a crisp high-resolution SVG string with explicit dimensions for Canvas2D rasterization. */
export function buildLibraryStickerCanvasSvg(sticker: LibrarySticker, accentColor?: string): string {
  const color = accentColor || sticker.defaultColor;
  const body = sticker.innerSvg.replaceAll('{{COLOR}}', color);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="320" height="320">${body}</svg>`;
}
