/**
 * Module 04: Sprite Sheet Cutter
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
      <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div>
          <div class="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            <span class="h-1.5 w-1.5 rounded-full bg-cyan-500"></span>
            Module 04 &middot; Animation Frames
          </div>
          <h2 class="mt-1 text-xl font-bold tracking-tight text-slate-900">Sprite Sheet Cutter</h2>
          <p class="mt-1 text-sm text-slate-500">
            Upload a sprite sheet, align the red cutting grid with columns and rows, then export individual PNG costumes or download all frames as a single ZIP archive.
          </p>
        </div>
        <div class="flex items-center gap-2 font-mono text-xs">
          <span class="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-slate-600">PNG FRAMES</span>
          <span class="rounded-md border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-indigo-700">ZIP BUNDLE</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <!-- Left Controls -->
        <div class="space-y-4 lg:col-span-5">
          <div>
            <label for="sheetFile" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              1. Upload Sprite Sheet Image
            </label>
            <input
              type="file"
              id="sheetFile"
              accept="image/*"
              class="block w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-indigo-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:border-indigo-300"
            />
          </div>

          <div class="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div>
              <label for="sheetCols" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Columns (Across)
              </label>
              <input
                type="number"
                id="sheetCols"
                value="4"
                min="1"
                max="32"
                class="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label for="sheetRows" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Rows (Down)
              </label>
              <input
                type="number"
                id="sheetRows"
                value="1"
                min="1"
                max="32"
                class="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              id="btnSliceSheet"
              type="button"
              class="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              Slice into Frames
            </button>
            <button
              id="btnDownloadZip"
              type="button"
              disabled
              class="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-45"
            >
              Download All (.zip)
            </button>
          </div>

          <p id="sheetInfo" class="font-mono text-xs text-slate-500">
            Upload a sprite sheet to preview the red grid lines.
          </p>

          <div
            id="framesContainer"
            class="grid max-h-[340px] grid-cols-3 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-4"
          ></div>
        </div>

        <!-- Right Grid Preview -->
        <div class="space-y-3 lg:col-span-7">
          <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 font-mono text-xs text-slate-300">
            <span id="sheetDimBadge">NO SHEET LOADED</span>
            <span id="sheetFrameBadge" class="text-cyan-400">GRID 4 &times; 1</span>
          </div>

          <div
            id="sheetDropZone"
            class="checkerboard flex min-h-[360px] flex-col items-center justify-center overflow-auto rounded-2xl border-2 border-dashed border-slate-300 p-4 transition"
          >
            <div
              id="sheetEmptyHint"
              class="pointer-events-none rounded-xl border border-slate-200 bg-white/95 px-5 py-4 text-center shadow-xs"
            >
              <p class="text-sm font-semibold text-slate-700">Drop a sprite sheet here or click Upload</p>
              <p class="mt-1 font-mono text-xs text-slate-400">Red lines preview exact frame cuts</p>
            </div>
            <canvas id="sheetCanvas" class="hidden max-w-full rounded"></canvas>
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
    frameBadge.textContent = `GRID ${cols} x ${rows} (${cols * rows} FRAMES)`;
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

    dimBadge.textContent = `SHEET ${sheetImg.width} x ${sheetImg.height} PX`;
    sheetInfo.textContent = `Frame size: ${Math.floor(fw)} x ${Math.floor(fh)} px (${cols * rows} frames total). Click "Slice into Frames".`;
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
    dropZone.classList.add('border-indigo-500', 'ring-2', 'ring-indigo-200');
  });
  dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('border-indigo-500', 'ring-2', 'ring-indigo-200');
  });
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('border-indigo-500', 'ring-2', 'ring-indigo-200');
    loadSheetFile(e.dataTransfer?.files?.[0]);
  });

  function canvasToBlob(c: HTMLCanvasElement): Promise<Blob> {
    return new Promise((resolve, reject) => {
      c.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to encode PNG frame.'));
      }, 'image/png');
    });
  }

  btnSlice.addEventListener('click', async () => {
    if (!sheetImg) {
      sheetInfo.textContent = 'Please upload a sprite sheet image first.';
      return;
    }

    const { cols, rows } = getGrid();
    const fw = Math.floor(sheetImg.width / cols);
    const fh = Math.floor(sheetImg.height / rows);
    if (fw < 1 || fh < 1) {
      sheetInfo.textContent = 'Too many columns or rows for this image size.';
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
          'flex flex-col items-center rounded-xl border border-slate-200 bg-white p-2 text-center shadow-2xs transition hover:border-indigo-300';
        card.innerHTML = `
          <img src="${dataUrl}" alt="Frame ${idx}" class="checkerboard h-14 w-14 rounded object-contain p-0.5" />
          <a href="${dataUrl}" download="${filename}" class="mt-1.5 font-mono text-[11px] font-semibold text-indigo-600 hover:underline">
            #${String(idx).padStart(2, '0')} PNG
          </a>
        `;
        framesContainer.appendChild(card);
        idx++;
      }
    }

    btnSlice.disabled = false;
    btnZip.disabled = slicedFrames.length === 0;
    sheetInfo.textContent = `Sliced ${slicedFrames.length} frames (${fw} x ${fh} px each). Download individually or as a ZIP.`;
  });

  btnZip.addEventListener('click', async () => {
    if (!slicedFrames.length) return;
    btnZip.disabled = true;
    const origText = btnZip.textContent;
    btnZip.textContent = 'Zipping...';

    try {
      const zip = new JSZip();
      for (const frame of slicedFrames) {
        zip.file(frame.filename, frame.blob);
      }
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      triggerBlobDownload(zipBlob, 'scratch_sprite_frames.zip');
      sheetInfo.textContent = `Downloaded scratch_sprite_frames.zip (${slicedFrames.length} PNG frames).`;
    } finally {
      btnZip.disabled = false;
      btnZip.textContent = origText;
    }
  });
}
