/**
 * Module 03: Game Art Text Generator (Sunny Orange #FFAB19 theme)
 * - Pure Canvas2D multi-line title & UI label renderer
 * - Custom system font stacks, outline width, fill/outline colors, and 3D drop shadow
 * - Auto-trimmed transparent PNG and HD Vector SVG export
 */

import { buildTrimmedCanvas, exportCanvasAsFormat } from '../utils/export';

export function renderArtTextPanel(): string {
  return `
    <div class="flex flex-col gap-6">
      <div class="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#FFD98A] bg-[#FFF8EB] px-5 py-4">
        <div>
          <span class="inline-flex items-center gap-1.5 rounded-full bg-[#FFAB19] px-3 py-1 text-xs font-extrabold text-white">
            🎨 Cool Game Title Maker
          </span>
          <h2 class="mt-2 text-2xl font-extrabold text-slate-900">Game Art Text</h2>
          <p class="mt-1 text-sm font-medium text-slate-600">
            Design bold game titles, "PLAY" buttons, and "YOU WIN!" banners with outlines and 3D shadows!
          </p>
        </div>
        <div class="flex flex-wrap gap-2 text-xs font-extrabold">
          <span class="rounded-full border-2 border-[#FFE0A3] bg-white px-3 py-1.5 text-[#B86E00]">✨ Clear Background</span>
          <span class="rounded-full border-2 border-[#B7F2DF] bg-white px-3 py-1.5 text-[#087F5B]">🌟 PNG &amp; HD SVG</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <!-- Left Controls -->
        <div class="space-y-4 lg:col-span-5">
          <div class="rounded-3xl border-2 border-[#FFE0A3] bg-white p-4 shadow-xs">
            <label for="artTextInput" class="mb-2 block text-sm font-extrabold text-slate-800">
              1️⃣ Type Your Game Title
            </label>
            <textarea
              id="artTextInput"
              rows="3"
              class="w-full rounded-2xl border-2 border-[#FFE0A3] bg-[#FFFDF7] px-3.5 py-2.5 text-base font-bold text-slate-900 focus:border-[#FFAB19] focus:bg-white focus:outline-none"
            >START GAME&#10;SUPER QUEST</textarea>
          </div>

          <div class="space-y-4 rounded-3xl border-2 border-[#FFE0A3] bg-white p-4 shadow-xs">
            <div>
              <label for="artFont" class="mb-1.5 block text-sm font-extrabold text-slate-800">
                2️⃣ Pick a Fun Font
              </label>
              <select
                id="artFont"
                class="w-full rounded-2xl border-2 border-[#FFE0A3] bg-[#FFFDF7] px-3 py-2.5 text-sm font-bold text-slate-800 focus:border-[#FFAB19] focus:outline-none"
              >
                <option value='"Arial Rounded MT Bold", "Trebuchet MS", "Helvetica Neue", sans-serif'>🎮 Rounded Arcade</option>
                <option value='Impact, "Arial Black", "Helvetica Neue", sans-serif'>💥 Super Bold Poster</option>
                <option value='"Comic Sans MS", "Chalkboard SE", "Marker Felt", cursive, sans-serif'>🎈 Playful Cartoon</option>
                <option value='Georgia, "Times New Roman", serif'>🏰 Magic Story</option>
                <option value='"Courier New", Menlo, Monaco, monospace'>👾 Retro Scoreboard</option>
              </select>
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <div class="mb-1.5 flex items-center justify-between">
                  <label for="artSize" class="text-sm font-bold text-slate-700">Text Size</label>
                  <span class="rounded-full bg-[#FFAB19] px-2.5 py-0.5 text-xs font-extrabold text-white"><span id="artSizeVal">64</span> px</span>
                </div>
                <input type="range" id="artSize" class="kid-slider" style="--slider-color: #FFAB19" min="24" max="120" value="64" />
              </div>

              <div>
                <div class="mb-1.5 flex items-center justify-between">
                  <label for="artStroke" class="text-sm font-bold text-slate-700">Outline</label>
                  <span class="rounded-full bg-[#FFAB19] px-2.5 py-0.5 text-xs font-extrabold text-white"><span id="artStrokeVal">8</span> px</span>
                </div>
                <input type="range" id="artStroke" class="kid-slider" style="--slider-color: #FFAB19" min="0" max="20" value="8" />
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-4 rounded-2xl bg-[#FFF8EB] p-3">
              <label class="flex items-center gap-2 text-sm font-bold text-slate-700">
                Inside
                <input type="color" id="artFill" value="#FFCA28" class="h-10 w-12 cursor-pointer rounded-xl border-2 border-[#FFE0A3] bg-white p-0.5" />
              </label>
              <label class="flex items-center gap-2 text-sm font-bold text-slate-700">
                Outline
                <input type="color" id="artStrokeColor" value="#2B59C3" class="h-10 w-12 cursor-pointer rounded-xl border-2 border-[#FFE0A3] bg-white p-0.5" />
              </label>
              <label class="inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-slate-800">
                <input type="checkbox" id="artShadow" checked class="h-5 w-5 rounded-md border-2 border-[#FFAB19] accent-[#FFAB19]" />
                3D Shadow
              </label>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              id="btnArtPng"
              type="button"
              class="btn-3d border-[#0B8E69] bg-[#0FBD8C] px-4 py-3 text-sm text-white"
            >
              ⬇️ Save PNG
            </button>
            <button
              id="btnArtSvg"
              type="button"
              class="btn-3d border-[#CF8B17] bg-[#FFAB19] px-4 py-3 text-sm text-white"
            >
              🌟 Save HD SVG
            </button>
          </div>
        </div>

        <!-- Right Live Preview -->
        <div class="space-y-3 lg:col-span-7">
          <div class="flex items-center justify-between rounded-2xl border-2 border-[#FFD98A] bg-[#FFF8EB] px-4 py-2.5 text-xs font-extrabold text-[#B86E00]">
            <span>✨ Live Title Preview</span>
            <span id="artDimBadge" class="rounded-full bg-white px-3 py-0.5 text-[#CF8B17]">480 × 260 px</span>
          </div>
          <div class="checkerboard flex min-h-[360px] items-center justify-center overflow-auto rounded-3xl border-3 border-dashed border-[#FFD073] p-5">
            <canvas id="artCanvas" width="480" height="260" class="max-w-full"></canvas>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initArtText(): void {
  const textInput = document.getElementById('artTextInput') as HTMLTextAreaElement;
  const fontSelect = document.getElementById('artFont') as HTMLSelectElement;
  const sizeInput = document.getElementById('artSize') as HTMLInputElement;
  const sizeVal = document.getElementById('artSizeVal') as HTMLSpanElement;
  const strokeInput = document.getElementById('artStroke') as HTMLInputElement;
  const strokeVal = document.getElementById('artStrokeVal') as HTMLSpanElement;
  const fillInput = document.getElementById('artFill') as HTMLInputElement;
  const strokeColorInput = document.getElementById('artStrokeColor') as HTMLInputElement;
  const shadowInput = document.getElementById('artShadow') as HTMLInputElement;
  const canvas = document.getElementById('artCanvas') as HTMLCanvasElement;
  const dimBadge = document.getElementById('artDimBadge') as HTMLSpanElement;
  const btnPng = document.getElementById('btnArtPng') as HTMLButtonElement;
  const btnSvg = document.getElementById('btnArtSvg') as HTMLButtonElement;

  function render(): void {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rawText = textInput.value;
    const lines = rawText.length > 0 ? rawText.split('\n') : [' '];
    const font = fontSelect.value;
    const size = parseInt(sizeInput.value, 10);
    const strokeW = parseInt(strokeInput.value, 10);
    const fill = fillInput.value;
    const strokeColor = strokeColorInput.value;
    const shadow = shadowInput.checked;

    const lineHeight = size * 1.28;
    ctx.font = `900 ${size}px ${font}`;
    const maxW = Math.max(...lines.map((line) => ctx.measureText(line).width), 120);
    const pad = strokeW * 2 + 52;

    canvas.width = Math.min(960, Math.ceil(maxW + pad));
    canvas.height = Math.min(720, Math.ceil(lines.length * lineHeight + pad));

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = `900 ${size}px ${font}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';

    const startY = canvas.height / 2 - ((lines.length - 1) * lineHeight) / 2;

    lines.forEach((line, idx) => {
      const y = startY + idx * lineHeight;
      if (shadow) {
        ctx.shadowColor = 'rgba(15, 23, 42, 0.35)';
        ctx.shadowBlur = 6;
        ctx.shadowOffsetX = 4;
        ctx.shadowOffsetY = 5;
      } else {
        ctx.shadowColor = 'transparent';
      }

      if (strokeW > 0) {
        ctx.lineWidth = strokeW;
        ctx.strokeStyle = strokeColor;
        ctx.strokeText(line, canvas.width / 2, y);
      }

      ctx.shadowColor = 'transparent';
      ctx.fillStyle = fill;
      ctx.fillText(line, canvas.width / 2, y);
    });

    dimBadge.textContent = `${canvas.width} × ${canvas.height} px`;
  }

  textInput.addEventListener('input', render);
  fontSelect.addEventListener('change', render);
  sizeInput.addEventListener('input', () => {
    sizeVal.textContent = sizeInput.value;
    render();
  });
  strokeInput.addEventListener('input', () => {
    strokeVal.textContent = strokeInput.value;
    render();
  });
  fillInput.addEventListener('input', render);
  strokeColorInput.addEventListener('input', render);
  shadowInput.addEventListener('change', render);

  function exportArt(format: 'png' | 'svg'): void {
    if (!textInput.value.trim()) return;
    const trimmed = buildTrimmedCanvas(canvas, 960);
    exportCanvasAsFormat(trimmed, format, 'scratch_art_text');
  }

  btnPng.addEventListener('click', () => exportArt('png'));
  btnSvg.addEventListener('click', () => exportArt('svg'));

  render();
}
