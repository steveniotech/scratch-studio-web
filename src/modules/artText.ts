/**
 * Module 03: Game Art Text Generator
 * - Pure Canvas2D multi-line title & UI label renderer
 * - Custom system font stacks, outline width, fill/outline colors, and 3D drop shadow
 * - Auto-trimmed transparent PNG and HD Vector SVG export
 */

import { buildTrimmedCanvas, exportCanvasAsFormat } from '../utils/export';

export function renderArtTextPanel(): string {
  return `
    <div class="flex flex-col gap-6">
      <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div>
          <div class="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            <span class="h-1.5 w-1.5 rounded-full bg-cyan-500"></span>
            Module 03 &middot; Typography
          </div>
          <h2 class="mt-1 text-xl font-bold tracking-tight text-slate-900">Game Art Text Generator</h2>
          <p class="mt-1 text-sm text-slate-500">
            Create crisp multi-line game titles, start buttons, and HUD labels with outlines and 3D shadows. Export directly as Scratch costumes.
          </p>
        </div>
        <div class="flex items-center gap-2 font-mono text-xs">
          <span class="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-slate-600">CANVAS 2D</span>
          <span class="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-amber-800">PNG / HD SVG</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <!-- Left Controls -->
        <div class="space-y-4 lg:col-span-5">
          <div>
            <label for="artTextInput" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Text Content (Multi-line Supported)
            </label>
            <textarea
              id="artTextInput"
              rows="3"
              class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
            >START GAME&#10;SUPER QUEST</textarea>
          </div>

          <div>
            <label for="artFont" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Font Style (Offline System Fonts)
            </label>
            <select
              id="artFont"
              class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none"
            >
              <option value='"Arial Rounded MT Bold", "Trebuchet MS", "Helvetica Neue", sans-serif'>Rounded Bold (Arcade Title)</option>
              <option value='Impact, "Arial Black", "Helvetica Neue", sans-serif'>Heavy Impact (Poster Header)</option>
              <option value='"Comic Sans MS", "Chalkboard SE", "Marker Felt", cursive, sans-serif'>Playful Comic (Cartoon &amp; Fun)</option>
              <option value='Georgia, "Times New Roman", serif'>Classic Serif (Fantasy &amp; Story)</option>
              <option value='"Courier New", Menlo, Monaco, monospace'>Retro Monospace (Score / Timer)</option>
            </select>
          </div>

          <div class="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2">
            <div>
              <div class="mb-1.5 flex items-center justify-between">
                <label for="artSize" class="text-xs font-semibold uppercase tracking-wide text-slate-600">Font Size</label>
                <span class="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs text-cyan-300"><span id="artSizeVal">64</span>px</span>
              </div>
              <input type="range" id="artSize" class="tech-slider" min="24" max="120" value="64" />
            </div>

            <div>
              <div class="mb-1.5 flex items-center justify-between">
                <label for="artStroke" class="text-xs font-semibold uppercase tracking-wide text-slate-600">Outline</label>
                <span class="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs text-cyan-300"><span id="artStrokeVal">8</span>px</span>
              </div>
              <input type="range" id="artStroke" class="tech-slider" min="0" max="20" value="8" />
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-5 rounded-xl border border-slate-200 bg-white p-4">
            <label class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-600">
              Fill
              <input type="color" id="artFill" value="#38bdf8" class="h-9 w-11 cursor-pointer rounded-lg border border-slate-200 bg-white p-0.5" />
            </label>
            <label class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-600">
              Outline
              <input type="color" id="artStrokeColor" value="#1e1b4b" class="h-9 w-11 cursor-pointer rounded-lg border border-slate-200 bg-white p-0.5" />
            </label>
            <label class="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-700">
              <input type="checkbox" id="artShadow" checked class="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
              3D Shadow
            </label>
          </div>

          <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              id="btnArtPng"
              type="button"
              class="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              Download Transparent PNG
            </button>
            <button
              id="btnArtSvg"
              type="button"
              class="inline-flex items-center justify-center rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-900 transition hover:bg-amber-100"
            >
              Download HD Vector SVG
            </button>
          </div>
        </div>

        <!-- Right Live Preview -->
        <div class="space-y-3 lg:col-span-7">
          <div class="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 font-mono text-xs text-slate-300">
            <span>LIVE CANVAS PREVIEW</span>
            <span id="artDimBadge" class="text-cyan-400">480 x 260 PX</span>
          </div>
          <div class="checkerboard flex min-h-[340px] items-center justify-center overflow-auto rounded-2xl border-2 border-dashed border-slate-300 p-4">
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
        ctx.shadowColor = 'rgba(15, 23, 42, 0.38)';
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

    dimBadge.textContent = `${canvas.width} x ${canvas.height} PX`;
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
