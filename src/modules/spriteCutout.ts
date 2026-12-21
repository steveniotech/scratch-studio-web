/**
 * Module 01: Sprite Cutout & Resize
 * - Instant solid-color Magic Wand (Canvas flood fill) + 4-corner auto-removal
 * - Undo history stack + Reset
 * - In-browser AI Background Removal powered by @imgly/background-removal with live progress bar
 * - Auto-trim transparent margins & export Scratch-ready PNG (480 / 960 / Original) or HD Vector SVG
 */

import { buildTrimmedCanvas, exportCanvasAsFormat } from '../utils/export';

interface CanvasSnapshot {
  width: number;
  height: number;
  data: ImageData;
}

export function renderSpriteCutoutPanel(): string {
  return `
    <div class="flex flex-col gap-6">
      <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div>
          <div class="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            <span class="h-1.5 w-1.5 rounded-full bg-cyan-500"></span>
            Module 01 &middot; Image Lab
          </div>
          <h2 class="mt-1 text-xl font-bold tracking-tight text-slate-900">Sprite Cutout &amp; Scratch Resize</h2>
          <p class="mt-1 text-sm text-slate-500">
            Click any solid background to erase it instantly, or run on-device AI cutout for complex scenes. Transparent margins are auto-trimmed for Scratch centering.
          </p>
        </div>
        <div class="flex items-center gap-2 font-mono text-xs">
          <span class="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-slate-600">PNG / HD SVG</span>
          <span class="rounded-md border border-cyan-200 bg-cyan-50 px-2.5 py-1 text-cyan-700">ON-DEVICE AI</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <!-- Left Controls -->
        <div class="space-y-4 lg:col-span-5">
          <div>
            <label for="cutoutFile" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              1. Upload Sprite Image
            </label>
            <input
              type="file"
              id="cutoutFile"
              accept="image/*"
              class="block w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-indigo-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:border-indigo-300"
            />
          </div>

          <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div class="flex items-center justify-between">
              <label for="tolRange" class="text-xs font-semibold uppercase tracking-wide text-slate-600">
                Magic Wand Tolerance
              </label>
              <span id="tolVal" class="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs font-semibold text-cyan-300">38</span>
            </div>
            <input type="range" id="tolRange" class="tech-slider" min="5" max="120" value="38" />
            <p class="text-xs text-slate-500">Higher values erase a wider range of similar shades when clicking the preview.</p>

            <div class="flex flex-wrap gap-2 pt-1">
              <button
                id="btnAutoCorners"
                type="button"
                class="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-700 active:scale-[0.99]"
              >
                Auto-Remove Corners
              </button>
              <button
                id="btnUndoCutout"
                type="button"
                disabled
                class="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
              >
                Undo
              </button>
              <button
                id="btnResetCutout"
                type="button"
                class="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                Reset
              </button>
            </div>
          </div>

          <!-- On-Device AI Cutout Card -->
          <div class="rounded-xl border border-slate-800 bg-slate-950 p-4 text-slate-100">
            <div class="flex items-center justify-between gap-2">
              <div>
                <div class="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                  Browser Neural Cutout
                </div>
                <p class="mt-0.5 text-xs text-slate-400">
                  Runs locally via WebAssembly. First run downloads the AI model (~40 MB) and caches it in your browser.
                </p>
              </div>
            </div>

            <div class="mt-3 flex flex-wrap items-center gap-2">
              <select
                id="aiModelSelect"
                class="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 font-mono text-xs text-slate-200 focus:border-cyan-400 focus:outline-none"
                title="Choose AI model quality"
              >
                <option value="isnet_quint8" selected>Fast Model (~40 MB)</option>
                <option value="isnet_fp16">HD Model (~80 MB)</option>
              </select>
              <button
                id="btnAiCutout"
                type="button"
                class="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
              >
                AI Remove Background
              </button>
            </div>

            <!-- Live Download & Inference Progress Bar -->
            <div id="aiProgressWrap" class="mt-3 hidden space-y-1.5 rounded-lg border border-slate-800 bg-slate-900/90 p-3">
              <div class="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span id="aiProgressLabel" class="truncate text-slate-300">Initializing AI model...</span>
                <span id="aiProgressPct" class="shrink-0 font-semibold text-cyan-400">0%</span>
              </div>
              <div class="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  id="aiProgressBar"
                  class="h-full w-0 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 transition-all duration-150"
                ></div>
              </div>
              <div id="aiProgressDetail" class="font-mono text-[10px] text-slate-500"></div>
            </div>
          </div>

          <!-- Export Preset & Buttons -->
          <div class="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <div>
              <label for="scratchSizePreset" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Scratch Export Size (Auto-Trimmed)
              </label>
              <select
                id="scratchSizePreset"
                class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none"
              >
                <option value="480">Standard Sprite (Max side &le; 480 px)</option>
                <option value="960" selected>Scratch 3.0 HD Bitmap (Max side &le; 960 px)</option>
                <option value="0">Keep Original Size</option>
              </select>
            </div>

            <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                id="btnExportCutoutPng"
                type="button"
                class="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
              >
                Download Transparent PNG
              </button>
              <button
                id="btnExportCutoutSvg"
                type="button"
                class="inline-flex items-center justify-center rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-900 transition hover:bg-amber-100"
              >
                Download HD Vector SVG
              </button>
            </div>

            <div class="rounded-lg border border-indigo-100 bg-indigo-50/70 px-3 py-2 text-xs text-indigo-900">
              <strong class="font-semibold">HD Vector Tip:</strong> SVG wraps your PNG so Scratch skips bitmap downscaling. Do <strong>not</strong> click "Convert to Bitmap" after importing.
            </div>
          </div>
        </div>

        <!-- Right Preview Stage -->
        <div class="space-y-3 lg:col-span-7">
          <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 font-mono text-xs text-slate-300">
            <span id="cutoutDimBadge">NO IMAGE LOADED</span>
            <span id="cutoutUndoBadge" class="text-cyan-400">MAGIC WAND READY</span>
          </div>

          <div
            id="cutoutDropZone"
            class="checkerboard relative flex min-h-[380px] flex-col items-center justify-center overflow-auto rounded-2xl border-2 border-dashed border-slate-300 p-4 transition"
          >
            <div
              id="cutoutEmptyHint"
              class="pointer-events-none rounded-xl border border-slate-200 bg-white/95 px-5 py-4 text-center shadow-xs"
            >
              <p class="text-sm font-semibold text-slate-700">Drop a sprite image here or click Upload</p>
              <p class="mt-1 font-mono text-xs text-slate-400">PNG &middot; JPG &middot; WebP &middot; 100% Local</p>
            </div>
            <canvas
              id="cutoutCanvas"
              class="hidden max-w-full cursor-crosshair rounded shadow-sm"
              title="Click any background color to make it transparent"
            ></canvas>
          </div>

          <p id="cutoutInfo" class="font-mono text-xs text-slate-500">
            Ready. Upload an image, then click any solid background spot on the preview to erase it.
          </p>
        </div>
      </div>
    </div>
  `;
}

export function initSpriteCutout(): void {
  const fileInput = document.getElementById('cutoutFile') as HTMLInputElement;
  const tolRange = document.getElementById('tolRange') as HTMLInputElement;
  const tolVal = document.getElementById('tolVal') as HTMLSpanElement;
  const btnAutoCorners = document.getElementById('btnAutoCorners') as HTMLButtonElement;
  const btnUndo = document.getElementById('btnUndoCutout') as HTMLButtonElement;
  const btnReset = document.getElementById('btnResetCutout') as HTMLButtonElement;
  const btnAi = document.getElementById('btnAiCutout') as HTMLButtonElement;
  const aiModelSelect = document.getElementById('aiModelSelect') as HTMLSelectElement;
  const aiProgressWrap = document.getElementById('aiProgressWrap') as HTMLDivElement;
  const aiProgressLabel = document.getElementById('aiProgressLabel') as HTMLSpanElement;
  const aiProgressPct = document.getElementById('aiProgressPct') as HTMLSpanElement;
  const aiProgressBar = document.getElementById('aiProgressBar') as HTMLDivElement;
  const aiProgressDetail = document.getElementById('aiProgressDetail') as HTMLDivElement;
  const sizePreset = document.getElementById('scratchSizePreset') as HTMLSelectElement;
  const btnPng = document.getElementById('btnExportCutoutPng') as HTMLButtonElement;
  const btnSvg = document.getElementById('btnExportCutoutSvg') as HTMLButtonElement;
  const dropZone = document.getElementById('cutoutDropZone') as HTMLDivElement;
  const emptyHint = document.getElementById('cutoutEmptyHint') as HTMLDivElement;
  const canvas = document.getElementById('cutoutCanvas') as HTMLCanvasElement;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  const dimBadge = document.getElementById('cutoutDimBadge') as HTMLSpanElement;
  const undoBadge = document.getElementById('cutoutUndoBadge') as HTMLSpanElement;
  const infoText = document.getElementById('cutoutInfo') as HTMLParagraphElement;

  let originalImage: HTMLImageElement | null = null;
  let originalFile: File | null = null;
  let history: CanvasSnapshot[] = [];

  function updateBadges(): void {
    if (!originalImage) {
      dimBadge.textContent = 'NO IMAGE LOADED';
      undoBadge.textContent = 'MAGIC WAND READY';
      btnUndo.disabled = true;
      return;
    }
    dimBadge.textContent = `CANVAS ${canvas.width} x ${canvas.height} PX`;
    undoBadge.textContent = `UNDO STEPS: ${history.length}`;
    btnUndo.disabled = history.length === 0;
  }

  function pushHistory(): void {
    if (!canvas.width || !canvas.height) return;
    history.push({
      width: canvas.width,
      height: canvas.height,
      data: ctx.getImageData(0, 0, canvas.width, canvas.height),
    });
    if (history.length > 15) history.shift();
    updateBadges();
  }

  function loadImageFile(file: File | undefined): void {
    if (!file || !file.type.startsWith('image/')) return;
    originalFile = file;
    const objUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objUrl);
      originalImage = img;
      history = [];
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.clearRect(0, 0, img.width, img.height);
      ctx.drawImage(img, 0, 0);
      canvas.classList.remove('hidden');
      emptyHint.classList.add('hidden');
      updateBadges();
      infoText.textContent = `Loaded "${file.name}" (${img.width} x ${img.height} px). Click any background spot to erase.`;
    };
    img.src = objUrl;
  }

  function floodFillTransparent(startX: number, startY: number, tolerance: number): void {
    const w = canvas.width;
    const h = canvas.height;
    if (!w || !h || startX < 0 || startX >= w || startY < 0 || startY >= h) return;

    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;
    const startIdx = (startY * w + startX) * 4;
    if (data[startIdx + 3] === 0) return;

    const sr = data[startIdx];
    const sg = data[startIdx + 1];
    const sb = data[startIdx + 2];
    const visited = new Uint8Array(w * h);
    const stack: number[] = [startX, startY];
    const maxDiff = tolerance * 3;

    while (stack.length > 0) {
      const y = stack.pop()!;
      const x = stack.pop()!;
      if (x < 0 || x >= w || y < 0 || y >= h) continue;

      const pos = y * w + x;
      if (visited[pos]) continue;
      visited[pos] = 1;

      const idx = pos * 4;
      if (data[idx + 3] === 0) continue;

      const diff =
        Math.abs(data[idx] - sr) +
        Math.abs(data[idx + 1] - sg) +
        Math.abs(data[idx + 2] - sb);

      if (diff <= maxDiff) {
        data[idx + 3] = 0;
        stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
      }
    }

    ctx.putImageData(imgData, 0, 0);
  }

  tolRange.addEventListener('input', () => {
    tolVal.textContent = tolRange.value;
  });

  fileInput.addEventListener('change', () => {
    loadImageFile(fileInput.files?.[0]);
  });

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('border-indigo-500', 'ring-2', 'ring-indigo-200');
  });

  dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('border-indigo-500', 'ring-2', 'ring-indigo-200');
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('border-indigo-500', 'ring-2', 'ring-indigo-200');
    loadImageFile(e.dataTransfer?.files?.[0]);
  });

  canvas.addEventListener('click', (e) => {
    if (!originalImage) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) * (canvas.width / rect.width));
    const y = Math.floor((e.clientY - rect.top) * (canvas.height / rect.height));
    const tol = parseInt(tolRange.value, 10);
    pushHistory();
    floodFillTransparent(x, y, tol);
    infoText.textContent = `Erased region at (${x}, ${y}) with tolerance ${tol}. Click enclosed spots or Undo.`;
  });

  btnAutoCorners.addEventListener('click', () => {
    if (!originalImage) {
      infoText.textContent = 'Please upload an image first.';
      return;
    }
    const tol = parseInt(tolRange.value, 10);
    const w = canvas.width;
    const h = canvas.height;
    pushHistory();
    floodFillTransparent(0, 0, tol);
    floodFillTransparent(w - 1, 0, tol);
    floodFillTransparent(0, h - 1, tol);
    floodFillTransparent(w - 1, h - 1, tol);
    infoText.textContent = 'Removed solid corner backgrounds. Click any enclosed regions if needed.';
  });

  btnUndo.addEventListener('click', () => {
    const snap = history.pop();
    if (!snap) return;
    canvas.width = snap.width;
    canvas.height = snap.height;
    ctx.putImageData(snap.data, 0, 0);
    updateBadges();
    infoText.textContent = 'Undid last edit.';
  });

  btnReset.addEventListener('click', () => {
    if (!originalImage) return;
    pushHistory();
    canvas.width = originalImage.width;
    canvas.height = originalImage.height;
    ctx.clearRect(0, 0, originalImage.width, originalImage.height);
    ctx.drawImage(originalImage, 0, 0);
    updateBadges();
    infoText.textContent = `Restored original image (${originalImage.width} x ${originalImage.height} px).`;
  });

  btnAi.addEventListener('click', async () => {
    if (!originalFile || !originalImage) {
      infoText.textContent = 'Please upload a sprite image before running AI Remove Background.';
      return;
    }

    const selectedModel = aiModelSelect.value as 'isnet_quint8' | 'isnet_fp16';
    btnAi.disabled = true;
    aiModelSelect.disabled = true;
    btnAi.textContent = 'Processing in Browser...';
    aiProgressWrap.classList.remove('hidden');
    aiProgressLabel.textContent = 'Loading AI engine...';
    aiProgressPct.textContent = '0%';
    aiProgressBar.style.width = '4%';
    aiProgressDetail.textContent = 'Preparing WebAssembly runtime';
    infoText.textContent = 'Running @imgly/background-removal directly in your browser...';

    try {
      const { removeBackground } = await import('@imgly/background-removal');

      const resultBlob = await removeBackground(originalFile, {
        model: selectedModel,
        output: {
          format: 'image/png',
          quality: 1,
        },
        progress: (key: string, current: number, total: number) => {
          const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
          aiProgressPct.textContent = `${pct}%`;
          aiProgressBar.style.width = `${Math.max(4, pct)}%`;

          if (key.startsWith('fetch:')) {
            const assetName = key.replace('fetch:', '').split('/').pop() || 'model';
            aiProgressLabel.textContent = `Downloading AI asset (${assetName})...`;
            if (total > 100_000) {
              const curMb = (current / 1_000_000).toFixed(1);
              const totMb = (total / 1_000_000).toFixed(1);
              aiProgressDetail.textContent = `${curMb} MB / ${totMb} MB (cached automatically after first run)`;
            } else {
              aiProgressDetail.textContent = 'Fetching runtime resources...';
            }
          } else if (key.startsWith('compute:')) {
            aiProgressLabel.textContent = 'Running AI background removal...';
            aiProgressDetail.textContent = 'Segmenting foreground sprite locally on CPU/GPU';
          } else {
            aiProgressLabel.textContent = `Working (${key})...`;
          }
        },
      });

      const objUrl = URL.createObjectURL(resultBlob);
      const resultImg = new Image();
      resultImg.onload = () => {
        URL.revokeObjectURL(objUrl);
        pushHistory();
        canvas.width = resultImg.width;
        canvas.height = resultImg.height;
        ctx.clearRect(0, 0, resultImg.width, resultImg.height);
        ctx.drawImage(resultImg, 0, 0);
        updateBadges();
        aiProgressLabel.textContent = 'AI cutout complete!';
        aiProgressPct.textContent = '100%';
        aiProgressBar.style.width = '100%';
        aiProgressDetail.textContent = `Output ready (${resultImg.width} x ${resultImg.height} px)`;
        infoText.textContent = `AI cutout complete (${resultImg.width} x ${resultImg.height} px). Export as PNG or HD SVG below.`;
      };
      resultImg.src = objUrl;
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      aiProgressLabel.textContent = 'AI cutout failed';
      aiProgressDetail.textContent = message;
      infoText.textContent = `AI background removal failed: ${message}`;
    } finally {
      btnAi.disabled = false;
      aiModelSelect.disabled = false;
      btnAi.textContent = 'AI Remove Background';
    }
  });

  function handleExport(format: 'png' | 'svg'): void {
    if (!originalImage) {
      infoText.textContent = 'Please upload an image first.';
      return;
    }
    const maxDim = parseInt(sizePreset.value, 10);
    const trimmed = buildTrimmedCanvas(canvas, maxDim);
    exportCanvasAsFormat(trimmed, format, 'scratch_sprite');
    infoText.textContent = `Exported ${format.toUpperCase()} (${trimmed.width} x ${trimmed.height} px, auto-trimmed for Scratch).`;
  }

  btnPng.addEventListener('click', () => handleExport('png'));
  btnSvg.addEventListener('click', () => handleExport('svg'));
}
