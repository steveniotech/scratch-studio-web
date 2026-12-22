/**
 * Module 04: Sprite Sheet Cutter (Grass Green #0FBD8C theme)
 * - Live red grid overlay preview by columns & rows
 * - Slices into separate transparent PNG frames
 * - Individual frame downloads plus one-click ZIP packaging via JSZip
 */

import JSZip from 'jszip';
import { triggerBlobDownload } from '../utils/export';

interface SlicedFrame {
  filename: string;
  dataUrl: string;
  blob: Blob;
}

export function renderSpriteSheetPanel(): string {
  return `
    <div class="flex flex-col gap-6">
      <div class="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#A7EDD6] bg-[#ECFCF6] px-5 py-4">
        <div>
          <span class="inline-flex items-center gap-1.5 rounded-full bg-[#0FBD8C] px-3 py-1 text-xs font-extrabold text-white">
            ✂️ Animation Frame Slicer
          </span>
          <h2 class="mt-2 text-2xl font-extrabold text-slate-900">Sprite Sheet Cutter</h2>
          <p class="mt-1 text-sm font-medium text-slate-600">
            Turn one big animation sheet into separate Scratch costumes! Line up the red grid and slice in one click.
          </p>
        </div>
        <div class="flex flex-wrap gap-2 text-xs font-extrabold">
          <span class="rounded-full border-2 border-[#B7F2DF] bg-white px-3 py-1.5 text-[#087F5B]">🎞️ Separate PNGs</span>
          <span class="rounded-full border-2 border-[#B8D8FF] bg-white px-3 py-1.5 text-[#2B6CB0]">📦 1-Click ZIP</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <!-- Left Controls -->
        <div class="space-y-4 lg:col-span-5">
          <div class="rounded-3xl border-2 border-[#B7F2DF] bg-white p-4 shadow-xs">
            <label for="sheetFile" class="mb-2 block text-sm font-extrabold text-slate-800">
              1️⃣ Upload Your Sprite Sheet
            </label>
            <input
              type="file"
              id="sheetFile"
              accept="image/*"
              class="block w-full cursor-pointer rounded-2xl border-2 border-dashed border-[#A7EDD6] bg-[#F4FDF9] px-3 py-2.5 text-sm font-semibold text-slate-700 file:mr-3 file:cursor-pointer file:rounded-xl file:border-0 file:bg-[#0FBD8C] file:px-4 file:py-2 file:text-xs file:font-extrabold file:text-white hover:border-[#0FBD8C]"
            />
          </div>

          <div class="grid grid-cols-2 gap-3 rounded-3xl border-2 border-[#B7F2DF] bg-white p-4 shadow-xs">
            <div>
              <label for="sheetCols" class="mb-1.5 block text-sm font-extrabold text-slate-800">
                Columns (Across)
              </label>
              <input
                type="number"
                id="sheetCols"
                value="4"
                min="1"
                max="32"
                class="w-full rounded-2xl border-2 border-[#B7F2DF] bg-[#F4FDF9] px-3.5 py-2.5 text-base font-extrabold text-slate-900 focus:border-[#0FBD8C] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label for="sheetRows" class="mb-1.5 block text-sm font-extrabold text-slate-800">
                Rows (Down)
              </label>
              <input
                type="number"
                id="sheetRows"
                value="1"
                min="1"
                max="32"
                class="w-full rounded-2xl border-2 border-[#B7F2DF] bg-[#F4FDF9] px-3.5 py-2.5 text-base font-extrabold text-slate-900 focus:border-[#0FBD8C] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              id="btnSliceSheet"
              type="button"
              class="btn-3d border-[#0B8E69] bg-[#0FBD8C] px-4 py-3 text-sm text-white"
            >
              ✂️ Slice Sprite Sheet
            </button>
            <button
              id="btnDownloadZip"
              type="button"
              disabled
              class="btn-3d border-[#3373CC] bg-[#4C97FF] px-4 py-3 text-sm text-white"
            >
              📦 Download All (.zip)
            </button>
          </div>

          <p id="sheetInfo" class="rounded-2xl border border-[#B7F2DF] bg-white px-4 py-2.5 text-sm font-semibold text-slate-600">
            👆 Upload a sprite sheet to see the red cutting lines!
          </p>

          <div
            id="framesContainer"
            class="grid max-h-[340px] grid-cols-3 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-4"
          ></div>
        </div>

        <!-- Right Grid Preview -->
        <div class="space-y-3 lg:col-span-7">
          <div class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#A7EDD6] bg-[#ECFCF6] px-4 py-2.5 text-xs font-extrabold text-[#087F5B]">
            <span id="sheetDimBadge">🎞️ No sprite sheet yet</span>
            <span id="sheetFrameBadge" class="rounded-full bg-white px-3 py-0.5 text-[#0FBD8C]">Grid: 4 × 1 (4 frames)</span>
          </div>

          <div
            id="sheetDropZone"
            class="checkerboard flex min-h-[380px] flex-col items-center justify-center overflow-auto rounded-3xl border-3 border-dashed border-[#84E5C5] p-5 transition"
          >
            <div
              id="sheetEmptyHint"
              class="pointer-events-none rounded-3xl border-2 border-[#A7EDD6] bg-white/95 px-6 py-5 text-center shadow-sm"
            >
              <div class="text-4xl">✂️</div>
              <p class="mt-2 text-base font-extrabold text-slate-800">Drop your sprite sheet right here!</p>
              <p class="mt-1 text-xs font-semibold text-slate-500">Red lines will show where each frame gets cut</p>
            </div>
            <canvas id="sheetCanvas" class="hidden max-w-full rounded-xl"></canvas>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initSpriteSheet(): void {
  const fileInput = document.getElementById('sheetFile') as HTMLInputElement;
  const colsInput = document.getElementById('sheetCols') as HTMLInputElement;
  const rowsInput = document.getElementById('sheetRows') as HTMLInputElement;
  const btnSlice = document.getElementById('btnSliceSheet') as HTMLButtonElement;
  const btnZip = document.getElementById('btnDownloadZip') as HTMLButtonElement;
  const sheetInfo = document.getElementById('sheetInfo') as HTMLParagraphElement;
  const framesContainer = document.getElementById('framesContainer') as HTMLDivElement;
  const dimBadge = document.getElementById('sheetDimBadge') as HTMLSpanElement;
  const frameBadge = document.getElementById('sheetFrameBadge') as HTMLSpanElement;
  const dropZone = document.getElementById('sheetDropZone') as HTMLDivElement;
  const emptyHint = document.getElementById('sheetEmptyHint') as HTMLDivElement;
  const canvas = document.getElementById('sheetCanvas') as HTMLCanvasElement;

  let sheetImg: HTMLImageElement | null = null;
  let slicedFrames: SlicedFrame[] = [];

  function getGrid(): { cols: number; rows: number } {
    const cols = Math.min(32, Math.max(1, parseInt(colsInput.value, 10) || 1));
    const rows = Math.min(32, Math.max(1, parseInt(rowsInput.value, 10) || 1));
    return { cols, rows };
  }

  function drawPreview(): void {
    const { cols, rows } = getGrid();
    frameBadge.textContent = `Grid: ${cols} × ${rows} (${cols * rows} frames)`;
    if (!sheetImg) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = sheetImg.width;
    canvas.height = sheetImg.height;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(sheetImg, 0, 0);

    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = Math.max(1, Math.round(canvas.width / 220));
    const fw = canvas.width / cols;
    const fh = canvas.height / rows;

    for (let c = 1; c < cols; c++) {
      ctx.beginPath();
      ctx.moveTo(c * fw, 0);
      ctx.lineTo(c * fw, canvas.height);
      ctx.stroke();
    }
    for (let r = 1; r < rows; r++) {
      ctx.beginPath();
      ctx.moveTo(0, r * fh);
      ctx.lineTo(canvas.width, r * fh);
      ctx.stroke();
    }

    dimBadge.textContent = `📐 Sheet: ${sheetImg.width} × ${sheetImg.height} px`;
    sheetInfo.textContent = `✨ Each frame will be ${Math.floor(fw)} × ${Math.floor(fh)} px (${cols * rows} total). Click "Slice Sprite Sheet"!`;
  }

  function loadSheetFile(file: File | undefined): void {
    if (!file || !file.type.startsWith('image/')) return;
    const objUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objUrl);
      sheetImg = img;
      slicedFrames = [];
      framesContainer.innerHTML = '';
      btnZip.disabled = true;
      canvas.classList.remove('hidden');
      emptyHint.classList.add('hidden');
      drawPreview();
    };
    img.src = objUrl;
  }

  fileInput.addEventListener('change', () => loadSheetFile(fileInput.files?.[0]));
  colsInput.addEventListener('input', drawPreview);
  rowsInput.addEventListener('input', drawPreview);

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('border-[#0FBD8C]', 'ring-4', 'ring-[#0FBD8C]/25');
  });
  dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('border-[#0FBD8C]', 'ring-4', 'ring-[#0FBD8C]/25');
  });
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('border-[#0FBD8C]', 'ring-4', 'ring-[#0FBD8C]/25');
    loadSheetFile(e.dataTransfer?.files?.[0]);
  });

  function canvasToBlob(c: HTMLCanvasElement): Promise<Blob> {
    return new Promise((resolve, reject) => {
      c.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Could not save frame PNG.'));
      }, 'image/png');
    });
  }

  btnSlice.addEventListener('click', async () => {
    if (!sheetImg) {
      sheetInfo.textContent = '👉 Upload a sprite sheet image first!';
      return;
    }

    const { cols, rows } = getGrid();
    const fw = Math.floor(sheetImg.width / cols);
    const fh = Math.floor(sheetImg.height / rows);
    if (fw < 1 || fh < 1) {
      sheetInfo.textContent = '😅 Too many columns or rows for this picture!';
      return;
    }

    btnSlice.disabled = true;
    btnZip.disabled = true;
    framesContainer.innerHTML = '';
    slicedFrames = [];

    let idx = 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const fc = document.createElement('canvas');
        fc.width = fw;
        fc.height = fh;
        const fctx = fc.getContext('2d');
        if (fctx) {
          fctx.drawImage(sheetImg, c * fw, r * fh, fw, fh, 0, 0, fw, fh);
        }

        const dataUrl = fc.toDataURL('image/png');
        const blob = await canvasToBlob(fc);
        const filename = `frame_${String(idx).padStart(2, '0')}.png`;
        slicedFrames.push({ filename, dataUrl, blob });

        const card = document.createElement('div');
        card.className =
          'flex flex-col items-center rounded-2xl border-2 border-[#B7F2DF] bg-white p-2 text-center shadow-2xs transition hover:-translate-y-0.5 hover:border-[#0FBD8C]';
        card.innerHTML = `
          <img src="${dataUrl}" alt="Frame ${idx}" class="checkerboard h-14 w-14 rounded-xl object-contain p-0.5" />
          <a href="${dataUrl}" download="${filename}" class="mt-1.5 text-xs font-extrabold text-[#087F5B] hover:underline">
            Frame ${idx}
          </a>
        `;
        framesContainer.appendChild(card);
        idx++;
      }
    }

    btnSlice.disabled = false;
    btnZip.disabled = slicedFrames.length === 0;
    sheetInfo.textContent = `🎉 Sliced ${slicedFrames.length} frames (${fw} × ${fh} px each)! Click any frame or download all as a ZIP.`;
  });

  btnZip.addEventListener('click', async () => {
    if (!slicedFrames.length) return;
    btnZip.disabled = true;
    const origText = btnZip.textContent;
    btnZip.textContent = '📦 Packing ZIP...';

    try {
      const zip = new JSZip();
      for (const frame of slicedFrames) {
        zip.file(frame.filename, frame.blob);
      }
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      triggerBlobDownload(zipBlob, 'scratch_sprite_frames.zip');
      sheetInfo.textContent = `✅ Downloaded scratch_sprite_frames.zip (${slicedFrames.length} PNG frames)!`;
    } finally {
      btnZip.disabled = false;
      btnZip.textContent = origText;
    }
  });
}
