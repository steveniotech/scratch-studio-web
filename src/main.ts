/**
 * Scratch Studio Helper - Minimalist Tech Client-Side App Shell
 * Mounts all five zero-backend Scratch 3.0 asset preparation modules.
 */

import './style.css';
import { initSpriteCutout, renderSpriteCutoutPanel } from './modules/spriteCutout';
import { initSfxGenerator, renderSfxGeneratorPanel } from './modules/sfxGenerator';
import { initArtText, renderArtTextPanel } from './modules/artText';
import { initSpriteSheet, renderSpriteSheetPanel } from './modules/spriteSheet';
import { initAudioTrimmer, renderAudioTrimmerPanel } from './modules/audioTrimmer';

interface TabDef {
  id: string;
  code: string;
  label: string;
  render: () => string;
}

const TABS: TabDef[] = [
  { id: 'cutout', code: '01', label: 'Sprite Cutout', render: renderSpriteCutoutPanel },
  { id: 'sfx', code: '02', label: '8-bit SFX', render: renderSfxGeneratorPanel },
  { id: 'arttext', code: '03', label: 'Game Art Text', render: renderArtTextPanel },
  { id: 'sheet', code: '04', label: 'Sheet Cutter', render: renderSpriteSheetPanel },
  { id: 'audio', code: '05', label: 'Audio MP3', render: renderAudioTrimmerPanel },
];

function mountApp(): void {
  const root = document.getElementById('app');
  if (!root) return;

  root.innerHTML = `
    <header class="sticky top-0 z-30 border-b border-slate-200/90 bg-white/90 backdrop-blur-md">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <div class="flex items-center gap-3">
          <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-cyan-400 shadow-xs ring-1 ring-indigo-500/30">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="8" height="8" rx="2"></rect>
              <rect x="13" y="3" width="8" height="8" rx="2"></rect>
              <rect x="3" y="13" width="8" height="8" rx="2"></rect>
              <path d="M17 13v8M13 17h8"></path>
            </svg>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-base font-bold tracking-tight text-slate-900 sm:text-lg">Scratch Studio Helper</h1>
              <span class="hidden rounded-md border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-700 sm:inline-block">
                v2.0 WEB
              </span>
            </div>
            <p class="text-xs text-slate-500">Zero-ad Scratch 3.0 asset workbench running 100% locally in your browser</p>
          </div>
        </div>

        <div class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-[11px] font-medium text-slate-700">
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"></span>
            <span class="relative inline-flex h-2 w-2 rounded-full bg-cyan-500"></span>
          </span>
          <span>CLIENT-SIDE &middot; PRIVATE</span>
        </div>
      </div>
    </header>

    <main class="tech-grid-bg flex-1">
      <div class="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <!-- Minimalist Tech Module Navigation -->
        <nav
          aria-label="Asset tool modules"
          class="mb-6 grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs sm:grid-cols-5"
        >
          ${TABS.map(
            (tab, index) => `
              <button
                type="button"
                data-tab-btn="${tab.id}"
                class="${
                  index === 0
                    ? 'bg-slate-950 text-white shadow-xs'
                    : 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                } flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold transition sm:text-sm"
              >
                <span class="font-mono text-[11px] ${index === 0 ? 'text-cyan-400' : 'text-slate-400'}" data-tab-code="${tab.id}">${tab.code}</span>
                <span>${tab.label}</span>
              </button>
            `,
          ).join('')}
        </nav>

        <!-- Active Module Panels -->
        <div class="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-7">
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

    <footer class="border-t border-slate-200/90 bg-white">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div class="text-xs text-slate-500">
          Scratch Studio Helper &middot; Built for students &middot; Zero ads, zero uploads to external servers
        </div>
        <div class="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
          <span class="rounded border border-slate-200 bg-slate-50 px-2 py-0.5">STAGE 480&times;360</span>
          <span class="rounded border border-slate-200 bg-slate-50 px-2 py-0.5">HD BITMAP 960&times;720</span>
          <span class="rounded border border-rose-200 bg-rose-50 px-2 py-0.5 text-rose-700">ASSET LIMIT 10 MB</span>
        </div>
      </div>
    </footer>
  `;

  // Wire tab switching
  const tabButtons = root.querySelectorAll<HTMLButtonElement>('[data-tab-btn]');
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tabBtn!;
      tabButtons.forEach((other) => {
        const isActive = other.dataset.tabBtn === targetId;
        other.className = `${
          isActive
            ? 'bg-slate-950 text-white shadow-xs'
            : 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        } flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold transition sm:text-sm`;
        const codeEl = other.querySelector<HTMLSpanElement>('[data-tab-code]');
        if (codeEl) {
          codeEl.className = `font-mono text-[11px] ${isActive ? 'text-cyan-400' : 'text-slate-400'}`;
        }
      });

      TABS.forEach((tab) => {
        const panel = document.getElementById(`panel-${tab.id}`);
        if (panel) {
          panel.classList.toggle('hidden', tab.id !== targetId);
        }
      });
    });
  });

  // Initialize all five modules
  initSpriteCutout();
  initSfxGenerator();
  initArtText();
  initSpriteSheet();
  initAudioTrimmer();
}

mountApp();
