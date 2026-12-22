/**
 * Module 01: Sprite Cutout & Resize (Scratch Blue #4C97FF theme)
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
      <div class="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#B8D8FF] bg-[#EEF6FF] px-5 py-4">
        <div>
          <span class="inline-flex items-center gap-1.5 rounded-full bg-[#4C97FF] px-3 py-1 text-xs font-extrabold text-white">
            ✨ Step-by-Step Sprite Maker
          </span>
          <h2 class="mt-2 text-2xl font-extrabold text-slate-900">Sprite Cutout &amp; Resize</h2>
          <p class="mt-1 text-sm font-medium text-slate-600">
            Erase backgrounds with one click, or let Magic AI cut out tricky pictures for your Scratch game!
          </p>
        </div>
        <div class="flex flex-wrap gap-2 text-xs font-extrabold">
          <span class="rounded-full border-2 border-[#B8D8FF] bg-white px-3 py-1.5 text-[#2B6CB0]">🖼️ PNG &amp; HD SVG</span>
          <span class="rounded-full border-2 border-[#DECFFF] bg-white px-3 py-1.5 text-[#6B3FD9]">🤖 Built-in AI</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <!-- Left Controls -->
        <div class="space-y-4 lg:col-span-5">
          <div class="rounded-3xl border-2 border-[#D6E8FF] bg-white p-4 shadow-xs">
            <label for="cutoutFile" class="mb-2 block text-sm font-extrabold text-slate-800">
              1️⃣ Pick Your Picture
            </label>
            <input
              type="file"
              id="cutoutFile"
              accept="image/*"
              class="block w-full cursor-pointer rounded-2xl border-2 border-dashed border-[#B8D8FF] bg-[#F7FBFF] px-3 py-2.5 text-sm font-semibold text-slate-700 file:mr-3 file:cursor-pointer file:rounded-xl file:border-0 file:bg-[#4C97FF] file:px-4 file:py-2 file:text-xs file:font-extrabold file:text-white hover:border-[#4C97FF]"
            />
          </div>

          <!-- Magic Wand Controls -->
          <div class="space-y-3 rounded-3xl border-2 border-[#D6E8FF] bg-white p-4 shadow-xs">
            <div class="flex items-center justify-between">
              <label for="tolRange" class="text-sm font-extrabold text-slate-800">
                🪄 Magic Wand Strength
              </label>
              <span id="tolVal" class="rounded-full bg-[#4C97FF] px-3 py-0.5 text-sm font-extrabold text-white">38</span>
            </div>
            <input type="range" id="tolRange" class="kid-slider" style="--slider-color: #4C97FF" min="5" max="120" value="38" />
            <p class="text-xs font-medium text-slate-500">
              Slide right to erase more similar colors when you click the background.
            </p>

            <div class="flex flex-wrap gap-2.5 pt-1">
              <button
                id="btnAutoCorners"
                type="button"
                class="btn-3d flex-1 border-[#3373CC] bg-[#4C97FF] px-4 py-2.5 text-sm text-white"
              >
                🪄 Remove Corners
              </button>
              <button
                id="btnUndoCutout"
                type="button"
                disabled
                class="btn-3d border-slate-300 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-700"
              >
                ↩️ Undo
              </button>
              <button
                id="btnResetCutout"
                type="button"
                class="btn-3d border-slate-300 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-700"
              >
                🔄 Reset
              </button>
            </div>
          </div>

          <!-- Friendly Magic AI Card -->
          <div class="rounded-3xl border-2 border-[#D5C0FF] bg-[#F5F0FF] p-4 shadow-xs">
            <div class="text-sm font-extrabold text-[#5B21B6]">
              ✨ Magic AI Background Remover
            </div>
            <p class="mt-1 text-xs font-medium text-slate-600">
              Great for busy photos! First time takes a few seconds to load the helper model on your device.
            </p>

            <div class="mt-3 flex flex-wrap items-center gap-2.5">
              <select
                id="aiModelSelect"
                class="rounded-2xl border-2 border-[#D5C0FF] bg-white px-3 py-2.5 text-xs font-bold text-slate-700 focus:border-[#9966FF] focus:outline-none"
                title="Choose AI speed or detail"
              >
                <option value="isnet_quint8" selected>⚡ Fast Mode (~40 MB)</option>
                <option value="isnet_fp16">🌟 Extra Detail (~80 MB)</option>
              </select>
              <button
                id="btnAiCutout"
                type="button"
                class="btn-3d flex-1 border-[#774DCB] bg-[#9966FF] px-4 py-2.5 text-sm text-white"
              >
                ✨ Magic AI Cutout
              </button>
            </div>

            <!-- Live Download & Processing Progress Bar -->
            <div id="aiProgressWrap" class="mt-3 hidden space-y-2 rounded-2xl border-2 border-[#DECFFF] bg-white p-3">
              <div class="flex items-center justify-between gap-2 text-xs font-extrabold">
                <span id="aiProgressLabel" class="truncate text-[#5B21B6]">Starting Magic AI...</span>
                <span id="aiProgressPct" class="shrink-0 rounded-full bg-[#F5F0FF] px-2.5 py-0.5 text-[#774DCB]">0%</span>
              </div>
              <div class="h-3 w-full overflow-hidden rounded-full bg-[#EFE6FF]">
                <div
                  id="aiProgressBar"
                  class="h-full w-0 rounded-full bg-gradient-to-r from-[#4C97FF] via-[#9966FF] to-[#0FBD8C] transition-all duration-150"
                ></div>
              </div>
              <div id="aiProgressDetail" class="text-xs font-semibold text-slate-500"></div>
            </div>
          </div>

          <!-- Save & Export Card -->
          <div class="space-y-3 rounded-3xl border-2 border-[#B7F2DF] bg-white p-4 shadow-xs">
            <div>
              <label for="scratchSizePreset" class="mb-1.5 block text-sm font-extrabold text-slate-800">
                2️⃣ Pick Sprite Size (Auto-Centered!)
              </label>
              <select
                id="scratchSizePreset"
                class="w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-bold text-slate-800 focus:border-[#4C97FF] focus:outline-none"
              >
                <option value="480">Normal Sprite (Up to 480 px)</option>
                <option value="960" selected>Super Crisp HD (Up to 960 px)</option>
                <option value="0">Keep Original Size</option>
              </select>
            </div>

            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                id="btnExportCutoutPng"
                type="button"
                class="btn-3d border-[#0B8E69] bg-[#0FBD8C] px-4 py-3 text-sm text-white"
              >
                ⬇️ Save PNG
              </button>
              <button
                id="btnExportCutoutSvg"
                type="button"
                class="btn-3d border-[#CF8B17] bg-[#FFAB19] px-4 py-3 text-sm text-white"
              >
                🌟 Save HD SVG
              </button>
            </div>

            <div class="rounded-2xl border-2 border-[#FFE0A3] bg-[#FFF8EB] px-3.5 py-2.5 text-xs font-semibold text-[#945600]">
              💡 <strong>Pro Tip:</strong> Save as <strong>HD SVG</strong> so your sprite stays super sharp in full screen! After uploading to Scratch, don't click "Convert to Bitmap".
            </div>
          </div>
        </div>

        <!-- Right Preview Stage -->
        <div class="space-y-3 lg:col-span-7">
          <div class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#B8D8FF] bg-[#EEF6FF] px-4 py-2.5 text-xs font-extrabold text-[#2B6CB0]">
            <span id="cutoutDimBadge">🖼️ No picture uploaded yet</span>
            <span id="cutoutUndoBadge" class="rounded-full bg-white px-3 py-0.5 text-[#4C97FF]">Magic Wand Ready!</span>
          </div>

          <div
            id="cutoutDropZone"
            class="checkerboard relative flex min-h-[400px] flex-col items-center justify-center overflow-auto rounded-3xl border-3 border-dashed border-[#99C4FF] p-5 transition"
          >
            <div
              id="cutoutEmptyHint"
              class="pointer-events-none rounded-3xl border-2 border-[#B8D8FF] bg-white/95 px-6 py-5 text-center shadow-sm"
            >
              <div class="text-4xl">🎨</div>
              <p class="mt-2 text-base font-extrabold text-slate-800">Drop your sprite picture right here!</p>
              <p class="mt-1 text-xs font-semibold text-slate-500">Or click "Choose File" on the left (PNG, JPG, WebP)</p>
            </div>
            <canvas
              id="cutoutCanvas"
              class="hidden max-w-full cursor-crosshair rounded-xl shadow-sm"
              title="Click any background color to erase it"
            ></canvas>
          </div>

          <p id="cutoutInfo" class="rounded-2xl border border-[#D6E8FF] bg-white px-4 py-2.5 text-sm font-semibold text-slate-600">
            👆 Tip: Upload a picture, then click any background spot to erase it!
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
      dimBadge.textContent = '🖼️ No picture uploaded yet';
      undoBadge.textContent = 'Magic Wand Ready!';
      btnUndo.disabled = true;
      return;
    }
    dimBadge.textContent = `📐 Size: ${canvas.width} × ${canvas.height} px`;
    undoBadge.textContent = `Undo steps: ${history.length}`;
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
      infoText.textContent = `🎉 Loaded "${file.name}" (${img.width} × ${img.height} px)! Click the background to erase it.`;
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
    dropZone.classList.add('border-[#4C97FF]', 'ring-4', 'ring-[#4C97FF]/25');
  });

  dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('border-[#4C97FF]', 'ring-4', 'ring-[#4C97FF]/25');
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('border-[#4C97FF]', 'ring-4', 'ring-[#4C97FF]/25');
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
    infoText.textContent = '✨ Poof! Background erased. Click other spots if needed, or hit Undo.';
  });

  btnAutoCorners.addEventListener('click', () => {
    if (!originalImage) {
      infoText.textContent = '👉 Upload a picture first, then click Remove Corners!';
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
    infoText.textContent = '🪄 Awesome! Corner backgrounds removed. Click any leftover spots to clean them up.';
  });

  btnUndo.addEventListener('click', () => {
    const snap = history.pop();
    if (!snap) return;
    canvas.width = snap.width;
    canvas.height = snap.height;
    ctx.putImageData(snap.data, 0, 0);
    updateBadges();
    infoText.textContent = '↩️ Undid your last step!';
  });

  btnReset.addEventListener('click', () => {
    if (!originalImage) return;
    pushHistory();
    canvas.width = originalImage.width;
    canvas.height = originalImage.height;
    ctx.clearRect(0, 0, originalImage.width, originalImage.height);
    ctx.drawImage(originalImage, 0, 0);
    updateBadges();
    infoText.textContent = `🔄 Back to the original picture (${originalImage.width} × ${originalImage.height} px)!`;
  });

  btnAi.addEventListener('click', async () => {
    if (!originalFile || !originalImage) {
      infoText.textContent = '👉 Upload a picture first to try Magic AI Cutout!';
      return;
    }

    const selectedModel = aiModelSelect.value as 'isnet_quint8' | 'isnet_fp16';
    btnAi.disabled = true;
    aiModelSelect.disabled = true;
    btnAi.textContent = '✨ Working Magic...';
    aiProgressWrap.classList.remove('hidden');
    aiProgressLabel.textContent = 'Waking up Magic AI...';
    aiProgressPct.textContent = '0%';
    aiProgressBar.style.width = '5%';
    aiProgressDetail.textContent = 'Getting ready right inside your browser';
    infoText.textContent = '🤖 Magic AI is cutting out your sprite! Hang tight...';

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
          aiProgressBar.style.width = `${Math.max(5, pct)}%`;

          if (key.startsWith('fetch:')) {
            aiProgressLabel.textContent = 'Loading Magic AI helper...';
            if (total > 100_000) {
              const curMb = (current / 1_000_000).toFixed(1);
              const totMb = (total / 1_000_000).toFixed(1);
              aiProgressDetail.textContent = `${curMb} MB of ${totMb} MB (saved on your device for next time!)`;
            } else {
              aiProgressDetail.textContent = 'Preparing AI tools...';
            }
          } else if (key.startsWith('compute:')) {
            aiProgressLabel.textContent = 'Cutting out your sprite...';
            aiProgressDetail.textContent = 'Almost done!';
          } else {
            aiProgressLabel.textContent = 'Working on your picture...';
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
        aiProgressLabel.textContent = '🎉 Magic AI Cutout Complete!';
        aiProgressPct.textContent = '100%';
        aiProgressBar.style.width = '100%';
        aiProgressDetail.textContent = `Your sprite is ready (${resultImg.width} × ${resultImg.height} px)!`;
        infoText.textContent = `🎉 Magic AI cutout complete (${resultImg.width} × ${resultImg.height} px)! Click Save PNG or Save HD SVG.`;
      };
      resultImg.src = objUrl;
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      aiProgressLabel.textContent = 'Oops! Magic AI hit a snag';
      aiProgressDetail.textContent = message;
      infoText.textContent = `Oops! Magic AI couldn't finish: ${message}`;
    } finally {
      btnAi.disabled = false;
      aiModelSelect.disabled = false;
      btnAi.textContent = '✨ Magic AI Cutout';
    }
  });

  function handleExport(format: 'png' | 'svg'): void {
    if (!originalImage) {
      infoText.textContent = '👉 Upload a picture first before saving!';
      return;
    }
    const maxDim = parseInt(sizePreset.value, 10);
    const trimmed = buildTrimmedCanvas(canvas, maxDim);
    exportCanvasAsFormat(trimmed, format, 'scratch_sprite');
    infoText.textContent = `✅ Saved ${format.toUpperCase()} (${trimmed.width} × ${trimmed.height} px) — trimmed and ready for Scratch!`;
  }

  btnPng.addEventListener('click', () => handleExport('png'));
  btnSvg.addEventListener('click', () => handleExport('svg'));
}
