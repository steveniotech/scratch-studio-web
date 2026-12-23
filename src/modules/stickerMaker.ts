/**
 * Module 06: Cute Sticker Maker (Bright Cyan #00BCD4 theme)
 * - 36 built-in custom vector SVG stickers across 4 Scratch-friendly categories
 * - Upload your own image (PNG / JPG / WEBP) to turn it into a die-cut sticker
 * - White die-cut sticker border toggle + thickness slider + soft sticker shadow
 * - Fun sticker text (Top / Bottom + bright colors), sticker recoloring & playful tilt
 * - Live transparent checkerboard preview + auto-trimmed PNG & crisp Vector SVG export
 */

import {
  STICKER_CATEGORIES,
  STICKER_LIBRARY,
  buildLibraryStickerCanvasSvg,
  buildLibraryStickerSvg,
  type LibrarySticker,
  type StickerCategory,
} from '../utils/stickerLibrary';
import { buildTrimmedCanvas, triggerBlobDownload, triggerDownload } from '../utils/export';

const QUICK_COLORS = ['#FFAB19', '#4C97FF', '#FF6680', '#0FBD8C', '#9966FF', '#FFD43B'];
const CANVAS_SIZE = 500;
const EXPORT_MAX_DIM = 640;

function escapeXml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

/**
 * Converts a sticker's inner vector markup into a pure-white expanded backing silhouette
 * so exported SVGs have a crisp die-cut white border that works cleanly in Scratch 3.0.
 */
function buildVectorWhiteBacking(innerSvg: string, strokePx: number): string {
  const expanded = Math.max(4, Math.round(strokePx * 1.15));
  return innerSvg
    .replace(/stroke="[^"]*"/g, 'stroke="#FFFFFF"')
    .replace(/stroke-width="[^"]*"/g, `stroke-width="${expanded}"`)
    .replace(/fill="(?!none)[^"]*"/g, 'fill="#FFFFFF"')
    .replace(/<(path|circle|ellipse|rect|polygon|polyline|line)\b/g, (m) => {
      return `${m} stroke="#FFFFFF" stroke-width="${expanded}" stroke-linejoin="round" stroke-linecap="round"`;
    });
}

export function renderStickerMakerPanel(): string {
  return `
    <div class="flex flex-col gap-6">
      <!-- Cheerful Cyan Header Banner -->
      <div class="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#A5F3FC] bg-[#ECFEFF] px-5 py-4">
        <div>
          <span class="inline-flex items-center gap-1.5 rounded-full bg-[#00BCD4] px-3 py-1 text-xs font-extrabold text-white">
            🌟 DIY Sticker Workshop
          </span>
          <h2 class="mt-2 text-2xl font-extrabold text-slate-900">Cute Sticker Maker</h2>
          <p class="mt-1 text-sm font-medium text-slate-600">
            Pick from 36 cute stickers or upload your own art, add a white sticker border &amp; fun text, and download for Scratch!
          </p>
        </div>
        <div class="flex flex-wrap gap-2 text-xs font-extrabold">
          <span class="rounded-full border-2 border-[#A5F3FC] bg-white px-3 py-1.5 text-[#0E7490]">🎨 36 Cute Stickers</span>
          <span class="rounded-full border-2 border-[#B7F2DF] bg-white px-3 py-1.5 text-[#087F5B]">🌟 PNG &amp; Vector SVG</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <!-- Left Column: Built-in Sticker Library + Upload Own Image -->
        <div class="space-y-4 lg:col-span-6">
          <div class="rounded-3xl border-2 border-[#A5F3FC] bg-white p-4 shadow-xs">
            <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div class="text-sm font-extrabold text-slate-800">1️⃣ Pick a Cute Sticker</div>
              <span class="text-xs font-semibold text-slate-500">Click to edit &middot; tap ⬇️ to save fast</span>
            </div>

            <!-- Category Filter Pills -->
            <div id="stickerCatBar" class="mb-3 flex flex-wrap gap-1.5">
              ${STICKER_CATEGORIES.map(
                (cat, idx) => `
                  <button
                    type="button"
                    data-sticker-cat="${cat.id}"
                    class="rounded-full border-2 px-3 py-1 text-xs font-extrabold transition cursor-pointer ${
                      idx === 0
                        ? 'border-[#0097A7] bg-[#00BCD4] text-white shadow-xs'
                        : 'border-[#CFFAFE] bg-[#F4FEFF] text-[#0E7490] hover:bg-[#ECFEFF]'
                    }"
                  >
                    ${cat.label}
                  </button>
                `,
              ).join('')}
            </div>

            <!-- Scrollable Sticker Grid -->
            <div
              id="stickerLibraryGrid"
              class="grid max-h-[380px] grid-cols-3 gap-2.5 overflow-x-hidden overflow-y-auto p-0.5 sm:grid-cols-4"
            ></div>
          </div>

          <!-- Upload Own Image -->
          <div class="rounded-3xl border-2 border-[#A5F3FC] bg-white p-4 shadow-xs">
            <label for="stickerUploadFile" class="mb-1.5 block text-sm font-extrabold text-slate-800">
              🖼️ Or Upload Your Own Picture
            </label>
            <input
              type="file"
              id="stickerUploadFile"
              accept="image/png,image/jpeg,image/webp,image/*"
              class="block w-full cursor-pointer rounded-2xl border-2 border-dashed border-[#A5F3FC] bg-[#F4FEFF] px-3 py-2 text-sm font-semibold text-slate-700 file:mr-3 file:cursor-pointer file:rounded-xl file:border-0 file:bg-[#00BCD4] file:px-4 file:py-1.5 file:text-xs file:font-extrabold file:text-white hover:border-[#00BCD4]"
            />
            <p class="mt-1.5 text-xs font-semibold text-slate-500">
              Turn any drawing or sprite into a white-bordered sticker! (Uploaded photos export as PNG.)
            </p>
          </div>
        </div>

        <!-- Right Column: Live Preview + Customizer + Export -->
        <div class="space-y-4 lg:col-span-6">
          <!-- Live Transparent Checkerboard Preview -->
          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#A5F3FC] bg-[#ECFEFF] px-4 py-2 text-xs font-extrabold text-[#0E7490]">
              <span id="stickerNameBadge">✨ Happy Cat</span>
              <span id="stickerModeBadge" class="rounded-full bg-white px-3 py-0.5 text-[#0097A7]">Vector Sticker</span>
            </div>

            <div class="checkerboard flex min-h-[290px] items-center justify-center overflow-hidden rounded-3xl border-3 border-dashed border-[#67E8F9] p-4">
              <canvas
                id="stickerPreviewCanvas"
                width="${CANVAS_SIZE}"
                height="${CANVAS_SIZE}"
                class="max-h-[270px] w-auto max-w-full"
              ></canvas>
            </div>
          </div>

          <!-- DIY Customizer Card -->
          <div class="space-y-4 rounded-3xl border-2 border-[#A5F3FC] bg-white p-4 shadow-xs">
            <div class="text-sm font-extrabold text-slate-800">2️⃣ Customize Your Sticker</div>

            <!-- White Sticker Border + Shadow -->
            <div class="space-y-2.5 rounded-2xl bg-[#F4FEFF] p-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <label class="inline-flex cursor-pointer items-center gap-2 text-sm font-extrabold text-slate-800">
                  <input type="checkbox" id="stickerBorderToggle" checked class="h-5 w-5 rounded accent-[#00BCD4]" />
                  White Sticker Border
                </label>
                <label class="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-700">
                  <input type="checkbox" id="stickerShadowToggle" checked class="h-4 w-4 rounded accent-[#00BCD4]" />
                  Soft Shadow
                </label>
              </div>
              <div class="flex items-center gap-3">
                <span class="text-xs font-bold text-slate-600">Thickness</span>
                <input
                  type="range"
                  id="stickerBorderSize"
                  class="kid-slider flex-1"
                  style="--slider-color: #00BCD4"
                  min="4"
                  max="24"
                  value="12"
                />
                <span id="stickerBorderSizeVal" class="w-12 rounded-full bg-[#00BCD4] py-0.5 text-center text-xs font-extrabold text-white">12 px</span>
              </div>
            </div>

            <!-- Add Fun Text -->
            <div class="space-y-2.5 rounded-2xl border border-[#CFFAFE] bg-white p-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <label for="stickerTextInput" class="text-xs font-extrabold uppercase tracking-wide text-slate-700">
                  💬 Fun Text (Optional)
                </label>
                <div class="inline-flex overflow-hidden rounded-xl border-2 border-[#A5F3FC] text-xs font-extrabold">
                  <button type="button" data-text-pos="top" class="cursor-pointer bg-white px-2.5 py-1 text-[#0E7490]">Top</button>
                  <button type="button" data-text-pos="bottom" class="cursor-pointer bg-[#00BCD4] px-2.5 py-1 text-white">Bottom</button>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  id="stickerTextInput"
                  maxlength="18"
                  placeholder="e.g. LEVEL UP!"
                  class="min-w-[160px] flex-1 rounded-2xl border-2 border-[#CFFAFE] bg-[#F4FEFF] px-3 py-2 text-sm font-bold text-slate-900 focus:border-[#00BCD4] focus:bg-white focus:outline-none"
                />
                <input
                  type="color"
                  id="stickerTextColor"
                  value="#FFAB19"
                  title="Pick text color"
                  class="h-10 w-11 cursor-pointer rounded-xl border-2 border-[#CFFAFE] bg-white p-0.5"
                />
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-[11px] font-bold text-slate-500">Text Colors:</span>
                ${QUICK_COLORS.map(
                  (c) => `
                    <button
                      type="button"
                      data-text-swatch="${c}"
                      style="background-color: ${c}"
                      title="Use ${c}"
                      class="h-5 w-5 cursor-pointer rounded-full border-2 border-white shadow-xs ring-1 ring-slate-300 transition hover:scale-115"
                    ></button>
                  `,
                ).join('')}
              </div>
            </div>

            <!-- Recolor & Tilt -->
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div id="stickerColorControls" class="space-y-2 rounded-2xl border border-[#CFFAFE] p-3">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-slate-700">🎨 Main Color</span>
                  <button
                    type="button"
                    id="btnResetStickerColor"
                    class="cursor-pointer text-[11px] font-extrabold text-[#0097A7] hover:underline"
                  >
                    Default
                  </button>
                </div>
                <div class="flex flex-wrap items-center gap-1.5">
                  <input
                    type="color"
                    id="stickerMainColor"
                    value="#FFAB19"
                    class="h-7 w-8 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5"
                  />
                  ${QUICK_COLORS.map(
                    (c) => `
                      <button
                        type="button"
                        data-main-swatch="${c}"
                        style="background-color: ${c}"
                        title="Color ${c}"
                        class="h-5 w-5 cursor-pointer rounded-full border-2 border-white shadow-xs ring-1 ring-slate-300 transition hover:scale-115"
                      ></button>
                    `,
                  ).join('')}
                </div>
              </div>

              <div class="space-y-2 rounded-2xl border border-[#CFFAFE] p-3">
                <div class="flex items-center justify-between">
                  <label for="stickerTilt" class="text-xs font-extrabold text-slate-700">🔄 Playful Tilt</label>
                  <span id="stickerTiltVal" class="rounded-full bg-[#ECFEFF] px-2 py-0.5 text-xs font-extrabold text-[#0E7490]">0°</span>
                </div>
                <input
                  type="range"
                  id="stickerTilt"
                  class="kid-slider"
                  style="--slider-color: #00BCD4"
                  min="-20"
                  max="20"
                  value="0"
                />
              </div>
            </div>
          </div>

          <!-- Export Buttons -->
          <div class="space-y-2.5 rounded-3xl border-2 border-[#B7F2DF] bg-white p-4 shadow-xs">
            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                id="btnStickerDownloadPng"
                type="button"
                class="btn-3d border-[#0B8E69] bg-[#0FBD8C] px-4 py-3 text-sm text-white"
              >
                ⬇️ Download PNG
              </button>
              <button
                id="btnStickerDownloadSvg"
                type="button"
                class="btn-3d border-[#0097A7] bg-[#00BCD4] px-4 py-3 text-sm text-white"
              >
                ⬇️ Download SVG
              </button>
            </div>
            <p id="stickerStatus" class="text-xs font-semibold text-slate-600">
              ✨ Ready! Pick any sticker and download transparent PNG or sharp vector SVG for Scratch.
            </p>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initStickerMaker(): void {
  const catBar = document.getElementById('stickerCatBar') as HTMLDivElement;
  const gridEl = document.getElementById('stickerLibraryGrid') as HTMLDivElement;
  const uploadInput = document.getElementById('stickerUploadFile') as HTMLInputElement;
  const nameBadge = document.getElementById('stickerNameBadge') as HTMLSpanElement;
  const modeBadge = document.getElementById('stickerModeBadge') as HTMLSpanElement;
  const previewCanvas = document.getElementById('stickerPreviewCanvas') as HTMLCanvasElement;
  const borderToggle = document.getElementById('stickerBorderToggle') as HTMLInputElement;
  const shadowToggle = document.getElementById('stickerShadowToggle') as HTMLInputElement;
  const borderSizeInput = document.getElementById('stickerBorderSize') as HTMLInputElement;
  const borderSizeVal = document.getElementById('stickerBorderSizeVal') as HTMLSpanElement;
  const textInput = document.getElementById('stickerTextInput') as HTMLInputElement;
  const textColorInput = document.getElementById('stickerTextColor') as HTMLInputElement;
  const mainColorInput = document.getElementById('stickerMainColor') as HTMLInputElement;
  const btnResetColor = document.getElementById('btnResetStickerColor') as HTMLButtonElement;
  const colorControls = document.getElementById('stickerColorControls') as HTMLDivElement;
  const tiltInput = document.getElementById('stickerTilt') as HTMLInputElement;
  const tiltVal = document.getElementById('stickerTiltVal') as HTMLSpanElement;
  const btnPng = document.getElementById('btnStickerDownloadPng') as HTMLButtonElement;
  const btnSvg = document.getElementById('btnStickerDownloadSvg') as HTMLButtonElement;
  const statusEl = document.getElementById('stickerStatus') as HTMLParagraphElement;

  let activeCategory: 'all' | StickerCategory = 'all';
  let selectedSticker: LibrarySticker = STICKER_LIBRARY[0];
  let customMainColor: string = selectedSticker.defaultColor;
  let uploadedImg: HTMLImageElement | null = null;
  let uploadedName = '';
  let textPosition: 'top' | 'bottom' = 'bottom';
  let renderSeq = 0;

  function loadSvgAsImage(svgMarkup: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        reject(err);
      };
      img.src = url;
    });
  }

  function updateModeUi(): void {
    const isCustomImage = uploadedImg !== null;
    if (isCustomImage) {
      nameBadge.textContent = `🖼️ ${uploadedName || 'My Picture'}`;
      modeBadge.textContent = 'Custom Photo (PNG Only)';
      btnSvg.disabled = true;
      btnSvg.title = 'Vector SVG export is only for built-in stickers — use Download PNG for uploaded images!';
      colorControls.classList.add('opacity-45', 'pointer-events-none');
    } else {
      nameBadge.textContent = `✨ ${selectedSticker.name}`;
      modeBadge.textContent = 'Vector Sticker (PNG + SVG)';
      btnSvg.disabled = false;
      btnSvg.title = 'Download crisp vector SVG for Scratch';
      colorControls.classList.remove('opacity-45', 'pointer-events-none');
    }
  }

  async function renderPreview(): Promise<void> {
    const mySeq = ++renderSeq;
    const ctx = previewCanvas.getContext('2d');
    if (!ctx) return;

    // 1. Obtain the foreground image (either uploaded photo or active SVG sticker)
    let fgImg: HTMLImageElement;
    if (uploadedImg) {
      fgImg = uploadedImg;
    } else {
      const svgStr = buildLibraryStickerCanvasSvg(selectedSticker, customMainColor);
      fgImg = await loadSvgAsImage(svgStr);
    }
    if (mySeq !== renderSeq) return;

    const borderEnabled = borderToggle.checked;
    const shadowEnabled = shadowToggle.checked;
    const borderPx = borderEnabled ? parseInt(borderSizeInput.value, 10) : 0;
    const funText = textInput.value.trim();
    const textColor = textColorInput.value;
    const tiltDeg = parseInt(tiltInput.value, 10);

    // 2. Compose the unrotated artwork + optional fun text onto an offscreen canvas
    const artCanvas = document.createElement('canvas');
    artCanvas.width = CANVAS_SIZE;
    artCanvas.height = CANVAS_SIZE;
    const artCtx = artCanvas.getContext('2d')!;

    const hasText = funText.length > 0;
    const maxArtBox = hasText ? 265 : 320;
    const scale = Math.min(maxArtBox / fgImg.width, maxArtBox / fgImg.height);
    const drawW = fgImg.width * scale;
    const drawH = fgImg.height * scale;
    const drawX = (CANVAS_SIZE - drawW) / 2;
    const drawY = hasText
      ? textPosition === 'top'
        ? (CANVAS_SIZE - drawH) / 2 + 34
        : (CANVAS_SIZE - drawH) / 2 - 34
      : (CANVAS_SIZE - drawH) / 2;

    artCtx.drawImage(fgImg, drawX, drawY, drawW, drawH);

    if (hasText) {
      const fontSize = funText.length > 12 ? 36 : 44;
      artCtx.font = `900 ${fontSize}px ui-rounded, "SF Pro Rounded", "Arial Rounded MT Bold", "Trebuchet MS", sans-serif`;
      artCtx.textAlign = 'center';
      artCtx.textBaseline = 'middle';
      artCtx.lineJoin = 'round';
      const textY = textPosition === 'top' ? drawY - 36 : drawY + drawH + 38;

      artCtx.lineWidth = 9;
      artCtx.strokeStyle = '#1E293B';
      artCtx.strokeText(funText, CANVAS_SIZE / 2, textY);
      artCtx.fillStyle = textColor;
      artCtx.fillText(funText, CANVAS_SIZE / 2, textY);
    }

    // 3. Apply playful tilt rotation onto rotatedCanvas
    const rotatedCanvas = document.createElement('canvas');
    rotatedCanvas.width = CANVAS_SIZE;
    rotatedCanvas.height = CANVAS_SIZE;
    const rotCtx = rotatedCanvas.getContext('2d')!;
    rotCtx.translate(CANVAS_SIZE / 2, CANVAS_SIZE / 2);
    rotCtx.rotate((tiltDeg * Math.PI) / 180);
    rotCtx.drawImage(artCanvas, -CANVAS_SIZE / 2, -CANVAS_SIZE / 2);

    // 4. Composite final die-cut white border + soft shadow onto previewCanvas
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    if (borderPx > 0) {
      // Build pure-white silhouette of the rotated sticker
      const silCanvas = document.createElement('canvas');
      silCanvas.width = CANVAS_SIZE;
      silCanvas.height = CANVAS_SIZE;
      const silCtx = silCanvas.getContext('2d')!;
      silCtx.drawImage(rotatedCanvas, 0, 0);
      silCtx.globalCompositeOperation = 'source-in';
      silCtx.fillStyle = '#FFFFFF';
      silCtx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

      // Dilate the white silhouette smoothly in 28 directions to form a crisp die-cut contour
      const outlineCanvas = document.createElement('canvas');
      outlineCanvas.width = CANVAS_SIZE;
      outlineCanvas.height = CANVAS_SIZE;
      const outCtx = outlineCanvas.getContext('2d')!;
      const rings = borderPx > 8 ? [borderPx * 0.55, borderPx] : [borderPx];
      const steps = 28;
      for (const r of rings) {
        for (let i = 0; i < steps; i++) {
          const angle = (i * 2 * Math.PI) / steps;
          outCtx.drawImage(silCanvas, Math.cos(angle) * r, Math.sin(angle) * r);
        }
      }
      outCtx.drawImage(silCanvas, 0, 0);

      if (shadowEnabled) {
        ctx.save();
        ctx.shadowColor = 'rgba(15, 23, 42, 0.22)';
        ctx.shadowBlur = 14;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 6;
        ctx.drawImage(outlineCanvas, 0, 0);
        ctx.restore();
      } else {
        ctx.drawImage(outlineCanvas, 0, 0);
      }

      ctx.drawImage(rotatedCanvas, 0, 0);
    } else if (shadowEnabled) {
      ctx.save();
      ctx.shadowColor = 'rgba(15, 23, 42, 0.22)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 6;
      ctx.drawImage(rotatedCanvas, 0, 0);
      ctx.restore();
    } else {
      ctx.drawImage(rotatedCanvas, 0, 0);
    }
  }

  function downloadCurrentPng(customFileName?: string): void {
    const trimmed = buildTrimmedCanvas(previewCanvas, EXPORT_MAX_DIM);
    const slug = uploadedImg
      ? 'my_sticker'
      : selectedSticker.id.replace(/[^a-z0-9_-]/gi, '_');
    const filename = customFileName || `scratch_sticker_${slug}.png`;
    triggerDownload(trimmed.toDataURL('image/png'), filename);
    statusEl.textContent = `✅ Downloaded ${filename} (${trimmed.width} × ${trimmed.height} px) — ready to upload into Scratch!`;
  }

  function downloadCurrentSvg(): void {
    if (uploadedImg) {
      statusEl.textContent = 'ℹ️ SVG export is for built-in vector stickers. Click "Download PNG" for uploaded pictures!';
      return;
    }

    const borderEnabled = borderToggle.checked;
    const borderPx = borderEnabled ? parseInt(borderSizeInput.value, 10) : 0;
    const funText = textInput.value.trim();
    const textColor = textColorInput.value;
    const tiltDeg = parseInt(tiltInput.value, 10);

    const coloredBody = selectedSticker.innerSvg.replaceAll('{{COLOR}}', customMainColor);
    const hasText = funText.length > 0;
    const artOffsetY = hasText ? (textPosition === 'top' ? 68 : 42) : 55;
    const textY = textPosition === 'top' ? 38 : 186;
    const fontSize = funText.length > 12 ? 19 : 23;
    const safeText = escapeXml(funText);

    const whiteBackingLayer =
      borderPx > 0
        ? `<g transform="translate(60 ${artOffsetY})">${buildVectorWhiteBacking(coloredBody, borderPx)}</g>`
        : '';

    const whiteTextBacking =
      hasText && borderPx > 0
        ? `<text x="110" y="${textY}" text-anchor="middle" dominant-baseline="middle" font-family="Arial Rounded MT Bold, Trebuchet MS, sans-serif" font-size="${fontSize}" font-weight="900" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="${Math.round(borderPx * 1.15 + 6)}" stroke-linejoin="round" paint-order="stroke fill">${safeText}</text>`
        : '';

    const fgTextLayer = hasText
      ? `<text x="110" y="${textY}" text-anchor="middle" dominant-baseline="middle" font-family="Arial Rounded MT Bold, Trebuchet MS, sans-serif" font-size="${fontSize}" font-weight="900" fill="${textColor}" stroke="#1E293B" stroke-width="4.5" stroke-linejoin="round" paint-order="stroke fill">${safeText}</text>`
      : '';

    const svgDoc = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="440" height="440">
  <g transform="translate(110 110) rotate(${tiltDeg}) translate(-110 -110)">
    ${whiteBackingLayer}
    ${whiteTextBacking}
    <g transform="translate(60 ${artOffsetY})">
      ${coloredBody}
    </g>
    ${fgTextLayer}
  </g>
</svg>`;

    const slug = selectedSticker.id.replace(/[^a-z0-9_-]/gi, '_');
    const filename = `scratch_sticker_${slug}.svg`;
    const blob = new Blob([svgDoc], { type: 'image/svg+xml;charset=utf-8' });
    triggerBlobDownload(blob, filename);
    statusEl.textContent = `✅ Downloaded vector ${filename} — stays super sharp at any size in Scratch!`;
  }

  function renderLibraryGrid(): void {
    const items =
      activeCategory === 'all'
        ? STICKER_LIBRARY
        : STICKER_LIBRARY.filter((s) => s.category === activeCategory);

    gridEl.innerHTML = items
      .map((s) => {
        const isSelected = !uploadedImg && selectedSticker.id === s.id;
        return `
          <div
            data-sticker-card="${s.id}"
            role="button"
            tabindex="0"
            class="sticker-card group relative flex cursor-pointer flex-col items-center overflow-hidden rounded-2xl border-2 p-2 text-center transition hover:-translate-y-0.5 ${
              isSelected
                ? 'border-[#00BCD4] bg-[#ECFEFF] shadow-xs ring-2 ring-[#00BCD4]/30'
                : 'border-[#E0F7FA] bg-[#FAFEFF] hover:border-[#67E8F9]'
            }"
          >
            <button
              type="button"
              data-quick-dl="${s.id}"
              title="Quick Download PNG"
              class="absolute right-1.5 top-1.5 z-10 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#A5F3FC] bg-white/95 text-[11px] opacity-80 shadow-2xs transition hover:scale-110 hover:bg-[#00BCD4] hover:text-white group-hover:opacity-100"
            >
              ⬇️
            </button>
            <div class="mx-auto flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden sm:h-16 sm:w-16">
              ${buildLibraryStickerSvg(s)}
            </div>
            <span class="mt-1 line-clamp-1 w-full text-[11px] font-extrabold text-slate-700">${s.name}</span>
          </div>
        `;
      })
      .join('');

    gridEl.querySelectorAll<HTMLDivElement>('[data-sticker-card]').forEach((card) => {
      const stickerId = card.dataset.stickerCard!;
      const sticker = STICKER_LIBRARY.find((s) => s.id === stickerId);
      if (!sticker) return;

      const selectThis = async () => {
        uploadedImg = null;
        uploadedName = '';
        uploadInput.value = '';
        selectedSticker = sticker;
        customMainColor = sticker.defaultColor;
        mainColorInput.value = sticker.defaultColor;
        updateModeUi();
        renderLibraryGrid();
        await renderPreview();
        statusEl.textContent = `🌟 Loaded "${sticker.name}"! Customize it or click Download.`;
      };

      card.addEventListener('click', (e) => {
        if ((e.target as HTMLElement).closest('[data-quick-dl]')) return;
        void selectThis();
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          void selectThis();
        }
      });
    });

    gridEl.querySelectorAll<HTMLButtonElement>('[data-quick-dl]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const stickerId = btn.dataset.quickDl!;
        const sticker = STICKER_LIBRARY.find((s) => s.id === stickerId);
        if (!sticker) return;
        uploadedImg = null;
        uploadedName = '';
        uploadInput.value = '';
        selectedSticker = sticker;
        customMainColor = sticker.defaultColor;
        mainColorInput.value = sticker.defaultColor;
        updateModeUi();
        renderLibraryGrid();
        await renderPreview();
        downloadCurrentPng();
      });
    });
  }

  // Category filter buttons
  catBar.querySelectorAll<HTMLButtonElement>('[data-sticker-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.stickerCat as 'all' | StickerCategory;
      catBar.querySelectorAll<HTMLButtonElement>('[data-sticker-cat]').forEach((other) => {
        const active = other.dataset.stickerCat === activeCategory;
        other.className = `rounded-full border-2 px-3 py-1 text-xs font-extrabold transition cursor-pointer ${
          active
            ? 'border-[#0097A7] bg-[#00BCD4] text-white shadow-xs'
            : 'border-[#CFFAFE] bg-[#F4FEFF] text-[#0E7490] hover:bg-[#ECFEFF]'
        }`;
      });
      renderLibraryGrid();
    });
  });

  // Upload custom image
  uploadInput.addEventListener('change', () => {
    const file = uploadInput.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const objUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objUrl);
      uploadedImg = img;
      uploadedName = file.name;
      updateModeUi();
      renderLibraryGrid();
      void renderPreview();
      statusEl.textContent = `🎉 Loaded "${file.name}"! Adjust border, text, or tilt, then click Download PNG.`;
    };
    img.src = objUrl;
  });

  // Border & Shadow controls
  borderToggle.addEventListener('change', () => void renderPreview());
  shadowToggle.addEventListener('change', () => void renderPreview());
  borderSizeInput.addEventListener('input', () => {
    borderSizeVal.textContent = `${borderSizeInput.value} px`;
    void renderPreview();
  });

  // Text controls
  textInput.addEventListener('input', () => void renderPreview());
  textColorInput.addEventListener('input', () => void renderPreview());

  document.querySelectorAll<HTMLButtonElement>('[data-text-pos]').forEach((btn) => {
    btn.addEventListener('click', () => {
      textPosition = btn.dataset.textPos as 'top' | 'bottom';
      document.querySelectorAll<HTMLButtonElement>('[data-text-pos]').forEach((other) => {
        const active = other.dataset.textPos === textPosition;
        other.className = active
          ? 'cursor-pointer bg-[#00BCD4] px-2.5 py-1 text-white'
          : 'cursor-pointer bg-white px-2.5 py-1 text-[#0E7490]';
      });
      void renderPreview();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-text-swatch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      textColorInput.value = btn.dataset.textSwatch!;
      void renderPreview();
    });
  });

  // Sticker recolor & tilt controls
  mainColorInput.addEventListener('input', () => {
    customMainColor = mainColorInput.value;
    void renderPreview();
  });

  document.querySelectorAll<HTMLButtonElement>('[data-main-swatch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      customMainColor = btn.dataset.mainSwatch!;
      mainColorInput.value = customMainColor;
      void renderPreview();
    });
  });

  btnResetColor.addEventListener('click', () => {
    customMainColor = selectedSticker.defaultColor;
    mainColorInput.value = customMainColor;
    void renderPreview();
  });

  tiltInput.addEventListener('input', () => {
    tiltVal.textContent = `${tiltInput.value}°`;
    void renderPreview();
  });

  // Export buttons
  btnPng.addEventListener('click', () => downloadCurrentPng());
  btnSvg.addEventListener('click', () => downloadCurrentSvg());

  // Initial render
  updateModeUi();
  renderLibraryGrid();
  void renderPreview();
}
