/**
 * Module 01: Background Remover (Scratch Blue #4C97FF theme)
 * - Ultra-simple 3-step workflow built for young Scratch creators:
 *   1. Drag & drop or pick an image (PNG / JPG / WEBP)
 *   2. Click "Remove Background" powered by @imgly/background-removal with a live progress bar
 *   3. Automatically trims transparent borders & fits Scratch HD size (max 960 px), then Download PNG
 */

import { buildTrimmedCanvas, exportCanvasAsFormat } from '../utils/export';

const SCRATCH_HD_MAX_DIM = 960;

export function renderSpriteCutoutPanel(): string {
  return `
    <div class="flex flex-col gap-6">
      <div class="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#B8D8FF] bg-[#EEF6FF] px-5 py-4">
        <div>
          <span class="inline-flex items-center gap-1.5 rounded-full bg-[#4C97FF] px-3 py-1 text-xs font-extrabold text-white">
            ✨ One-Click Sprite Cutout
          </span>
          <h2 class="mt-2 text-2xl font-extrabold text-slate-900">Background Remover</h2>
          <p class="mt-1 text-sm font-medium text-slate-600">
            Upload a picture, tap one big button to erase the background, and download a clean sprite ready for Scratch!
          </p>
        </div>
        <div class="flex flex-wrap gap-2 text-xs font-extrabold">
          <span class="rounded-full border-2 border-[#B8D8FF] bg-white px-3 py-1.5 text-[#2B6CB0]">🖼️ PNG / JPG / WEBP</span>
          <span class="rounded-full border-2 border-[#B7F2DF] bg-white px-3 py-1.5 text-[#087F5B]">📐 Auto-Sized for Scratch</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <!-- Left Simple 3-Step Controls -->
        <div class="space-y-4 lg:col-span-5">
          <!-- Step 1: Upload -->
          <div class="rounded-3xl border-2 border-[#D6E8FF] bg-white p-5 shadow-xs">
            <label for="cutoutFile" class="mb-2 block text-base font-extrabold text-slate-800">
              1️⃣ Upload Your Picture
            </label>
            <input
              type="file"
              id="cutoutFile"
              accept="image/png,image/jpeg,image/webp,image/*"
              class="block w-full cursor-pointer rounded-2xl border-2 border-dashed border-[#B8D8FF] bg-[#F7FBFF] px-3 py-2.5 text-sm font-semibold text-slate-700 file:mr-3 file:cursor-pointer file:rounded-xl file:border-0 file:bg-[#4C97FF] file:px-4 file:py-2 file:text-xs file:font-extrabold file:text-white hover:border-[#4C97FF]"
            />
            <p class="mt-2 text-xs font-semibold text-slate-500">
              You can also drag &amp; drop a PNG, JPG, or WEBP onto the preview box!
            </p>
          </div>

          <!-- Step 2: Big Remove Background Button + Progress Bar -->
          <div class="space-y-3 rounded-3xl border-2 border-[#B8D8FF] bg-[#EEF6FF] p-5 shadow-xs">
            <div class="text-base font-extrabold text-[#1E4E8C]">
              2️⃣ Erase the Background
            </div>
            <button
              id="btnAiCutout"
              type="button"
              disabled
              class="btn-3d w-full border-[#3373CC] bg-[#4C97FF] px-5 py-4 text-base text-white shadow-sm"
            >
              ✨ Remove Background
            </button>
            <p class="text-xs font-semibold text-slate-600">
              Runs safely right in your browser. The first time takes a few seconds to load the AI helper, then it's super fast!
            </p>

            <!-- Live Download & Cutout Progress Bar -->
            <div id="aiProgressWrap" class="hidden space-y-2 rounded-2xl border-2 border-[#B8D8FF] bg-white p-3.5">
              <div class="flex items-center justify-between gap-2 text-xs font-extrabold">
                <span id="aiProgressLabel" class="truncate text-[#1E4E8C]">Starting AI helper...</span>
                <span id="aiProgressPct" class="shrink-0 rounded-full bg-[#EEF6FF] px-2.5 py-0.5 text-[#3373CC]">0%</span>
              </div>
              <div class="h-3.5 w-full overflow-hidden rounded-full bg-[#DCEBFF]">
                <div
                  id="aiProgressBar"
                  class="h-full w-0 rounded-full bg-gradient-to-r from-[#4C97FF] via-[#9966FF] to-[#0FBD8C] transition-all duration-150"
                ></div>
              </div>
              <div id="aiProgressDetail" class="text-xs font-semibold text-slate-500"></div>
            </div>
          </div>

          <!-- Step 3: Download PNG & Upload Another -->
          <div class="space-y-3 rounded-3xl border-2 border-[#B7F2DF] bg-white p-5 shadow-xs">
            <div class="text-base font-extrabold text-slate-800">
              3️⃣ Save for Scratch
            </div>
            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                id="btnExportCutoutPng"
                type="button"
                disabled
                class="btn-3d border-[#0B8E69] bg-[#0FBD8C] px-4 py-3.5 text-sm text-white"
              >
                ⬇️ Download PNG
              </button>
              <button
                id="btnUploadAnother"
                type="button"
                class="btn-3d border-slate-300 bg-slate-100 px-4 py-3.5 text-sm text-slate-700"
              >
                🔄 Upload Another
              </button>
            </div>
            <p class="text-xs font-semibold text-slate-500">
              Extra transparent edges are trimmed automatically and resized to fit Scratch (up to 960 px).
            </p>
          </div>

          <p id="cutoutInfo" class="rounded-2xl border border-[#D6E8FF] bg-white px-4 py-2.5 text-sm font-semibold text-slate-600">
            👆 Pick a picture to get started!
          </p>
        </div>

        <!-- Right Transparent Checkerboard Preview -->
        <div class="space-y-3 lg:col-span-7">
          <div class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#B8D8FF] bg-[#EEF6FF] px-4 py-2.5 text-xs font-extrabold text-[#2B6CB0]">
            <span id="cutoutDimBadge">🖼️ No picture uploaded yet</span>
            <span id="cutoutStateBadge" class="rounded-full bg-white px-3 py-0.5 text-[#4C97FF]">Step 1: Upload</span>
          </div>

          <div
            id="cutoutDropZone"
            class="checkerboard relative flex min-h-[420px] cursor-pointer flex-col items-center justify-center overflow-auto rounded-3xl border-3 border-dashed border-[#99C4FF] p-6 transition hover:border-[#4C97FF]"
          >
            <div
              id="cutoutEmptyHint"
              class="pointer-events-none rounded-3xl border-2 border-[#B8D8FF] bg-white/95 px-7 py-6 text-center shadow-sm"
            >
              <div class="text-5xl">🖼️</div>
              <p class="mt-3 text-lg font-extrabold text-slate-800">Drop a picture here or click to upload!</p>
              <p class="mt-1 text-xs font-semibold text-slate-500">Supports PNG, JPG, and WEBP</p>
            </div>
            <canvas
              id="cutoutCanvas"
              class="hidden max-w-full rounded-xl shadow-sm"
            ></canvas>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initSpriteCutout(): void {
  const fileInput = document.getElementById('cutoutFile') as HTMLInputElement;
  const btnAi = document.getElementById('btnAiCutout') as HTMLButtonElement;
  const aiProgressWrap = document.getElementById('aiProgressWrap') as HTMLDivElement;
  const aiProgressLabel = document.getElementById('aiProgressLabel') as HTMLSpanElement;
  const aiProgressPct = document.getElementById('aiProgressPct') as HTMLSpanElement;
  const aiProgressBar = document.getElementById('aiProgressBar') as HTMLDivElement;
  const aiProgressDetail = document.getElementById('aiProgressDetail') as HTMLDivElement;
  const btnPng = document.getElementById('btnExportCutoutPng') as HTMLButtonElement;
  const btnUploadAnother = document.getElementById('btnUploadAnother') as HTMLButtonElement;
  const dropZone = document.getElementById('cutoutDropZone') as HTMLDivElement;
  const emptyHint = document.getElementById('cutoutEmptyHint') as HTMLDivElement;
  const canvas = document.getElementById('cutoutCanvas') as HTMLCanvasElement;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  const dimBadge = document.getElementById('cutoutDimBadge') as HTMLSpanElement;
  const stateBadge = document.getElementById('cutoutStateBadge') as HTMLSpanElement;
  const infoText = document.getElementById('cutoutInfo') as HTMLParagraphElement;

  let uploadedFile: File | null = null;
  let hasCutoutResult = false;
  let isProcessing = false;

  function resetAll(): void {
    uploadedFile = null;
    hasCutoutResult = false;
    fileInput.value = '';
    canvas.width = 0;
    canvas.height = 0;
    canvas.classList.add('hidden');
    emptyHint.classList.remove('hidden');
    dropZone.classList.add('cursor-pointer');
    btnAi.disabled = true;
    btnPng.disabled = true;
    aiProgressWrap.classList.add('hidden');
    dimBadge.textContent = '🖼️ No picture uploaded yet';
    stateBadge.textContent = 'Step 1: Upload';
    infoText.textContent = '👆 Pick a picture to get started!';
  }

  function loadImageFile(file: File | undefined): void {
    if (!file || !file.type.startsWith('image/') || isProcessing) return;
    uploadedFile = file;
    hasCutoutResult = false;
    btnPng.disabled = true;
    aiProgressWrap.classList.add('hidden');

    const objUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objUrl);
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.clearRect(0, 0, img.width, img.height);
      ctx.drawImage(img, 0, 0);
      canvas.classList.remove('hidden');
      emptyHint.classList.add('hidden');
      dropZone.classList.remove('cursor-pointer');
      btnAi.disabled = false;
      dimBadge.textContent = `📐 Original: ${img.width} × ${img.height} px`;
      stateBadge.textContent = 'Step 2: Remove Background';
      infoText.textContent = `🎉 Loaded "${file.name}"! Now click "✨ Remove Background".`;
    };
    img.src = objUrl;
  }

  fileInput.addEventListener('change', () => {
    loadImageFile(fileInput.files?.[0]);
  });

  // Allow clicking the empty dropzone to open the file picker
  dropZone.addEventListener('click', () => {
    if (!uploadedFile && !isProcessing) {
      fileInput.click();
    }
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

  btnAi.addEventListener('click', async () => {
    if (!uploadedFile || isProcessing) return;

    isProcessing = true;
    btnAi.disabled = true;
    btnPng.disabled = true;
    btnUploadAnother.disabled = true;
    btnAi.textContent = '✨ Removing Background...';
    stateBadge.textContent = 'Working Magic...';

    aiProgressWrap.classList.remove('hidden');
    aiProgressLabel.textContent = 'Loading AI helper...';
    aiProgressPct.textContent = '0%';
    aiProgressBar.style.width = '5%';
    aiProgressDetail.textContent = 'Getting ready right inside your browser';
    infoText.textContent = '🤖 Removing the background... hang tight!';

    try {
      const { removeBackground } = await import('@imgly/background-removal');

      const resultBlob = await removeBackground(uploadedFile, {
        model: 'isnet_quint8',
        output: {
          format: 'image/png',
          quality: 1,
        },
        progress: (key: string, current: number, total: number) => {
          const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
          aiProgressPct.textContent = `${pct}%`;
          aiProgressBar.style.width = `${Math.max(5, pct)}%`;

          if (key.startsWith('fetch:')) {
            aiProgressLabel.textContent = 'Downloading AI helper...';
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

        // Draw raw cutout, then auto-trim transparent borders and fit Scratch HD max size (960 px)
        const rawCanvas = document.createElement('canvas');
        rawCanvas.width = resultImg.width;
        rawCanvas.height = resultImg.height;
        rawCanvas.getContext('2d')?.drawImage(resultImg, 0, 0);

        const trimmed = buildTrimmedCanvas(rawCanvas, SCRATCH_HD_MAX_DIM);
        canvas.width = trimmed.width;
        canvas.height = trimmed.height;
        ctx.clearRect(0, 0, trimmed.width, trimmed.height);
        ctx.drawImage(trimmed, 0, 0);

        hasCutoutResult = true;
        btnPng.disabled = false;
        dimBadge.textContent = `✨ Sprite Ready: ${trimmed.width} × ${trimmed.height} px`;
        stateBadge.textContent = 'Step 3: Download PNG!';
        aiProgressLabel.textContent = '🎉 Background Removed!';
        aiProgressPct.textContent = '100%';
        aiProgressBar.style.width = '100%';
        aiProgressDetail.textContent = `Auto-trimmed & sized for Scratch (${trimmed.width} × ${trimmed.height} px)`;
        infoText.textContent = '🎉 Awesome! Your transparent sprite is ready—click "⬇️ Download PNG"!';
      };
      resultImg.src = objUrl;
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      // Guard against stale chunk errors if an old tab was cached across deploys
      if (/Failed to fetch dynamically imported module|Importing a module script failed/i.test(message)) {
        if (!sessionStorage.getItem('bg_chunk_reloaded')) {
          sessionStorage.setItem('bg_chunk_reloaded', '1');
          window.location.reload();
          return;
        }
      }
      aiProgressLabel.textContent = 'Oops! Something went wrong';
      aiProgressDetail.textContent = message;
      stateBadge.textContent = 'Try Again';
      infoText.textContent = `Oops! Could not remove background: ${message}`;
    } finally {
      isProcessing = false;
      btnAi.disabled = !uploadedFile;
      btnUploadAnother.disabled = false;
      btnAi.textContent = '✨ Remove Background';
    }
  });

  btnPng.addEventListener('click', () => {
    if (!hasCutoutResult || !canvas.width || !canvas.height) return;
    exportCanvasAsFormat(canvas, 'png', 'scratch_sprite');
    infoText.textContent = `✅ Downloaded scratch_sprite.png (${canvas.width} × ${canvas.height} px) — ready to upload into Scratch!`;
  });

  btnUploadAnother.addEventListener('click', () => {
    if (isProcessing) return;
    resetAll();
    fileInput.click();
  });
}
