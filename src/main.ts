/**
 * Scratch Studio Helper - Playful Kid-Friendly Scratch-Block App Shell
 * Mounts all five zero-backend Scratch 3.0 asset preparation modules.
 */

import './style.css';
import { initSpriteCutout, renderSpriteCutoutPanel } from './modules/spriteCutout';
import { initSfxGenerator, renderSfxGeneratorPanel } from './modules/sfxGenerator';
import { initArtText, renderArtTextPanel } from './modules/artText';
import { initSpriteSheet, renderSpriteSheetPanel } from './modules/spriteSheet';
import { initAudioTrimmer, renderAudioTrimmerPanel } from './modules/audioTrimmer';
import { initStickerMaker, renderStickerMakerPanel } from './modules/stickerMaker';
import { renderSticker, type StickerName } from './utils/stickers';

// Auto-recover if a user had an older tab open before a fresh Netlify deploy
window.addEventListener('vite:preloadError', () => {
  window.location.reload();
});

interface TabDef {
  id: string;
  emoji: string;
  label: string;
  tooltip: string;
  tooltipBg: string;
  tooltipBorder: string;
  tooltipText: string;
  activeClass: string;
  idleClass: string;
  cardBorderClass: string;
  cornerTopRight: StickerName;
  cornerBottomLeft: StickerName;
  render: () => string;
}

const TABS: TabDef[] = [
  {
    id: 'cutout',
    emoji: '✨',
    label: 'Background Remover',
    tooltip: 'Remove image backgrounds automatically for Scratch!',
    tooltipBg: '#EEF6FF',
    tooltipBorder: '#4C97FF',
    tooltipText: '#1E4E8C',
    activeClass: 'bg-[#4C97FF] text-white border-[#3373CC] shadow-md shadow-[#4C97FF]/30',
    idleClass: 'bg-white text-slate-700 border-[#C7E0FF] hover:bg-[#EEF6FF] hover:text-[#2B6CB0]',
    cardBorderClass: 'border-[#B8D8FF]',
    cornerTopRight: 'magicScissors',
    cornerBottomLeft: 'paintbrushSparkles',
    render: renderSpriteCutoutPanel,
  },
  {
    id: 'sfx',
    emoji: '🎵',
    label: 'Fun Sound',
    tooltip: 'Make fun retro game sounds like coin, jump & laser!',
    tooltipBg: '#F5F0FF',
    tooltipBorder: '#9966FF',
    tooltipText: '#5528B8',
    activeClass: 'bg-[#9966FF] text-white border-[#774DCB] shadow-md shadow-[#9966FF]/30',
    idleClass: 'bg-white text-slate-700 border-[#DECFFF] hover:bg-[#F5F0FF] hover:text-[#6B3FD9]',
    cardBorderClass: 'border-[#D5C0FF]',
    cornerTopRight: 'musicNotes',
    cornerBottomLeft: 'boombox',
    render: renderSfxGeneratorPanel,
  },
  {
    id: 'arttext',
    emoji: '🎨',
    label: 'Title Text',
    tooltip: 'Create colorful 3D title text for games & buttons!',
    tooltipBg: '#FFF8EB',
    tooltipBorder: '#FFAB19',
    tooltipText: '#945600',
    activeClass: 'bg-[#FFAB19] text-white border-[#CF8B17] shadow-md shadow-[#FFAB19]/30',
    idleClass: 'bg-white text-slate-700 border-[#FFE0A3] hover:bg-[#FFF8EB] hover:text-[#B86E00]',
    cardBorderClass: 'border-[#FFD98A]',
    cornerTopRight: 'goldenCrown',
    cornerBottomLeft: 'smilingStar',
    render: renderArtTextPanel,
  },
  {
    id: 'sheet',
    emoji: '✂️',
    label: 'Sprite Cutter',
    tooltip: 'Slice one big sprite sheet into animation frames!',
    tooltipBg: '#ECFCF6',
    tooltipBorder: '#0FBD8C',
    tooltipText: '#066649',
    activeClass: 'bg-[#0FBD8C] text-white border-[#0B8E69] shadow-md shadow-[#0FBD8C]/30',
    idleClass: 'bg-white text-slate-700 border-[#B7F2DF] hover:bg-[#ECFCF6] hover:text-[#087F5B]',
    cardBorderClass: 'border-[#A7EDD6]',
    cornerTopRight: 'filmstripGrid',
    cornerBottomLeft: 'magicScissors',
    render: renderSpriteSheetPanel,
  },
  {
    id: 'audio',
    emoji: '🎧',
    label: 'Trim Music',
    tooltip: "Cut your music & keep it under Scratch's 10 MB limit!",
    tooltipBg: '#FFF0F3',
    tooltipBorder: '#FF6680',
    tooltipText: '#A6233D',
    activeClass: 'bg-[#FF6680] text-white border-[#D94B64] shadow-md shadow-[#FF6680]/30',
    idleClass: 'bg-white text-slate-700 border-[#FFCCD6] hover:bg-[#FFF0F3] hover:text-[#C83752]',
    cardBorderClass: 'border-[#FFC0CC]',
    cornerTopRight: 'headphones',
    cornerBottomLeft: 'cassetteTape',
    render: renderAudioTrimmerPanel,
  },
  {
    id: 'stickers',
    emoji: '🌟',
    label: 'Sticker Maker',
    tooltip: 'Make & download cute stickers for your Scratch games!',
    tooltipBg: '#ECFEFF',
    tooltipBorder: '#00BCD4',
    tooltipText: '#0E7490',
    activeClass: 'bg-[#00BCD4] text-white border-[#0097A7] shadow-md shadow-[#00BCD4]/30',
    idleClass: 'bg-white text-slate-700 border-[#A5F3FC] hover:bg-[#ECFEFF] hover:text-[#0E7490]',
    cardBorderClass: 'border-[#67E8F9]',
    cornerTopRight: 'smilingStar',
    cornerBottomLeft: 'paintbrushSparkles',
    render: renderStickerMakerPanel,
  },
];

function mountApp(): void {
  const root = document.getElementById('app');
  if (!root) return;

  root.innerHTML = `
    <header class="sticky top-0 z-30 border-b-2 border-[#D6E8FF] bg-white/95 backdrop-blur-md">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <div class="flex items-center gap-3.5">
          <div class="relative flex h-12 w-12 items-center justify-center rounded-2xl border-b-4 border-[#3373CC] bg-[#4C97FF] shadow-sm">
            ${renderSticker('catMascot', { className: 'h-11 w-11', rotateDeg: -6, interactive: true })}
            <div class="pointer-events-none select-none absolute -right-2.5 -top-2.5">
              ${renderSticker('smilingStar', { className: 'h-6 w-6 sticker-float', rotateDeg: 12 })}
            </div>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Scratch Studio Helper
              </h1>
              <span class="hidden sm:inline-flex items-center">
                ${renderSticker('lightningBolt', { className: 'h-7 w-7', rotateDeg: 10, interactive: true })}
              </span>
            </div>
            <p class="text-sm font-medium text-slate-500">
              Make cool sprites, retro sounds &amp; music for your Scratch games!
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2.5">
          <span class="hidden md:inline-flex items-center">
            ${renderSticker('gameController', { className: 'h-9 w-11 sticker-float-slow', rotateDeg: -8, interactive: true })}
          </span>
          <div class="inline-flex items-center gap-2 rounded-full border-2 border-[#B7F2DF] bg-[#ECFCF6] px-4 py-1.5 text-xs font-bold text-[#087F5B] sm:text-sm">
            <span aria-hidden="true">🛡️</span>
            <span>Safe &amp; Ad-Free &middot; Works Offline</span>
          </div>
        </div>
      </div>
    </header>

    <main class="playful-bg relative flex-1 overflow-x-clip">
      <!-- Floating Outer Margin Die-Cut Stickers (Wide Screens Only) -->
      <div class="pointer-events-none select-none hidden xl:block" aria-hidden="true">
        <div class="absolute left-3 top-14 2xl:left-8">
          ${renderSticker('miniRocket', { className: 'h-16 w-16 sticker-float', rotateDeg: -11 })}
        </div>
        <div class="absolute left-4 top-[48%] 2xl:left-10">
          ${renderSticker('gameController', { className: 'h-14 w-16 sticker-float-slow', rotateDeg: 9 })}
        </div>
        <div class="absolute bottom-14 left-5 2xl:left-12">
          ${renderSticker('pixelHeart', { className: 'h-14 w-14 sticker-float', rotateDeg: -10 })}
        </div>
        <div class="absolute right-3 top-16 2xl:right-8">
          ${renderSticker('smilingStar', { className: 'h-16 w-16 sticker-float-slow', rotateDeg: 11 })}
        </div>
        <div class="absolute right-4 top-[46%] 2xl:right-10">
          ${renderSticker('lightningBolt', { className: 'h-15 w-14 sticker-float', rotateDeg: -9 })}
        </div>
        <div class="absolute bottom-16 right-5 2xl:right-12">
          ${renderSticker('musicNotes', { className: 'h-15 w-15 sticker-float-slow', rotateDeg: 10 })}
        </div>
      </div>

      <div class="relative z-10 mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <!-- Playful Scratch-Block Capsule Navigation (6 Modules) -->
        <nav
          aria-label="Scratch toolkit tabs"
          class="mb-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
        >
          ${TABS.map(
            (tab, index) => `
              <button
                type="button"
                data-tab-btn="${tab.id}"
                class="btn-3d border-2 px-2.5 py-3 text-xs sm:text-sm ${index === 0 ? tab.activeClass : tab.idleClass}"
              >
                <span class="text-base leading-none sm:text-lg" aria-hidden="true">${tab.emoji}</span>
                <span>${tab.label}</span>
              </button>
            `,
          ).join('')}
        </nav>

        <!-- Main Workspace Card with Tab-Matched Corner Stickers -->
        <div
          id="mainWorkspaceCard"
          class="relative rounded-3xl border-2 ${TABS[0].cardBorderClass} bg-[#FFFDF7] p-5 shadow-md shadow-sky-900/5 transition-colors sm:p-8"
        >
          <!-- Dynamic per-tab corner stickers (hidden on small mobile screens, non-interactive) -->
          <div
            id="cardStickerTopRight"
            class="pointer-events-none select-none absolute -right-5 -top-7 z-20 hidden md:block"
            aria-hidden="true"
          >
            ${renderSticker(TABS[0].cornerTopRight, { className: 'h-14 w-14', rotateDeg: 10 })}
          </div>
          <div
            id="cardStickerBottomLeft"
            class="pointer-events-none select-none absolute -bottom-7 -left-5 z-20 hidden md:block"
            aria-hidden="true"
          >
            ${renderSticker(TABS[0].cornerBottomLeft, { className: 'h-14 w-16', rotateDeg: -9 })}
          </div>

          ${TABS.map(
            (tab, index) => `
              <section id="panel-${tab.id}" class="${index === 0 ? 'block' : 'hidden'}">
                ${tab.render()}
              </section>
            `,
          ).join('')}
        </div>
      </div>
    </main>

    <footer class="border-t-2 border-[#D6E8FF] bg-white">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div class="text-sm font-semibold text-slate-500">
          🚀 Scratch Studio Helper &middot; Made for young Scratch creators &middot; No ads, ever!
        </div>
        <div class="flex flex-wrap items-center gap-2 text-xs font-extrabold sm:text-sm">
          <span class="rounded-full border-2 border-[#B8D8FF] bg-[#EEF6FF] px-3 py-1 text-[#2B6CB0]">
            📐 Stage: 480&times;360
          </span>
          <span class="rounded-full border-2 border-[#FFE0A3] bg-[#FFF8EB] px-3 py-1 text-[#B86E00]">
            🖼️ HD Sprite: 960&times;720
          </span>
          <span class="rounded-full border-2 border-[#FFCCD6] bg-[#FFF0F3] px-3 py-1 text-[#C83752]">
            📦 Max Size: 10 MB
          </span>
        </div>
      </div>
    </footer>
  `;

  const workspaceCard = document.getElementById('mainWorkspaceCard') as HTMLDivElement;
  const cardStickerTopRight = document.getElementById('cardStickerTopRight') as HTMLDivElement;
  const cardStickerBottomLeft = document.getElementById('cardStickerBottomLeft') as HTMLDivElement;
  const tabButtons = root.querySelectorAll<HTMLButtonElement>('[data-tab-btn]');

  // Floating custom hover tooltip mounted on body so it is never clipped by parent overflow
  // and always stays safely inside the viewport edges.
  const tooltipEl = document.createElement('div');
  tooltipEl.id = 'tabHoverTooltip';
  tooltipEl.setAttribute('role', 'tooltip');
  tooltipEl.setAttribute('aria-hidden', 'true');
  tooltipEl.className = 'tab-tooltip';
  tooltipEl.innerHTML = `
    <span class="tab-tooltip-arrow" aria-hidden="true"></span>
    <span class="tab-tooltip-text"></span>
  `;
  document.body.appendChild(tooltipEl);

  const tooltipArrow = tooltipEl.querySelector('.tab-tooltip-arrow') as HTMLSpanElement;
  const tooltipText = tooltipEl.querySelector('.tab-tooltip-text') as HTMLSpanElement;

  function hideTooltip(): void {
    tooltipEl.classList.remove('is-visible');
    tooltipEl.setAttribute('aria-hidden', 'true');
  }

  function showTooltip(btn: HTMLButtonElement, tab: TabDef): void {
    tooltipText.textContent = tab.tooltip;
    tooltipEl.style.backgroundColor = tab.tooltipBg;
    tooltipEl.style.borderColor = tab.tooltipBorder;
    tooltipEl.style.color = tab.tooltipText;
    tooltipArrow.style.backgroundColor = tab.tooltipBg;
    tooltipArrow.style.borderColor = tab.tooltipBorder;

    // Position right below the hovered tab while clamping within horizontal viewport bounds
    const btnRect = btn.getBoundingClientRect();
    const tipWidth = tooltipEl.offsetWidth || 240;
    const edgeMargin = 12;
    const btnCenterX = btnRect.left + btnRect.width / 2;

    let left = btnCenterX - tipWidth / 2;
    left = Math.max(edgeMargin, Math.min(left, window.innerWidth - tipWidth - edgeMargin));

    const top = btnRect.bottom + 11;
    const arrowLeft = Math.max(20, Math.min(tipWidth - 20, btnCenterX - left));

    tooltipEl.style.left = `${Math.round(left)}px`;
    tooltipEl.style.top = `${Math.round(top)}px`;
    tooltipArrow.style.left = `${Math.round(arrowLeft)}px`;

    tooltipEl.setAttribute('aria-hidden', 'false');
    tooltipEl.classList.add('is-visible');
  }

  window.addEventListener('scroll', hideTooltip, { passive: true });
  window.addEventListener('resize', hideTooltip, { passive: true });

  tabButtons.forEach((btn) => {
    const tabDef = TABS.find((t) => t.id === btn.dataset.tabBtn);
    if (tabDef) {
      btn.setAttribute('aria-describedby', 'tabHoverTooltip');
      btn.addEventListener('mouseenter', () => showTooltip(btn, tabDef));
      btn.addEventListener('mouseleave', hideTooltip);
      btn.addEventListener('blur', hideTooltip);
      btn.addEventListener('focus', () => {
        if (btn.matches(':focus-visible')) showTooltip(btn, tabDef);
      });
    }

    btn.addEventListener('click', () => {
      hideTooltip();
      const targetId = btn.dataset.tabBtn!;
      const activeTab = TABS.find((t) => t.id === targetId);
      if (!activeTab) return;

      tabButtons.forEach((other) => {
        const otherDef = TABS.find((t) => t.id === other.dataset.tabBtn)!;
        const isActive = otherDef.id === targetId;
        other.className = `btn-3d border-2 px-2.5 py-3 text-xs sm:text-sm ${
          isActive ? otherDef.activeClass : otherDef.idleClass
        }`;
      });

      workspaceCard.className = `relative rounded-3xl border-2 ${activeTab.cardBorderClass} bg-[#FFFDF7] p-5 shadow-md shadow-sky-900/5 transition-colors sm:p-8`;
      cardStickerTopRight.innerHTML = renderSticker(activeTab.cornerTopRight, {
        className: 'h-14 w-14',
        rotateDeg: 10,
      });
      cardStickerBottomLeft.innerHTML = renderSticker(activeTab.cornerBottomLeft, {
        className: 'h-14 w-16',
        rotateDeg: -9,
      });

      TABS.forEach((tab) => {
        const panel = document.getElementById(`panel-${tab.id}`);
        if (panel) {
          panel.classList.toggle('hidden', tab.id !== targetId);
        }
      });
    });
  });

  // Initialize all six modules
  initSpriteCutout();
  initSfxGenerator();
  initArtText();
  initSpriteSheet();
  initAudioTrimmer();
  initStickerMaker();
}

mountApp();
