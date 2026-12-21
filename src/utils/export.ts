/**
 * Shared client-side download, canvas auto-trimming, SVG wrapping, and formatting utilities.
 */

export function triggerDownload(url: string, filename: string, isObjectUrl = false): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  if (isObjectUrl) {
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  triggerDownload(url, filename, true);
}

/**
 * Crops transparent margins from a canvas and optionally scales down proportionally
 * so its longest side does not exceed maxDim (e.g. 480 or 960 px for Scratch 3.0).
 */
export function buildTrimmedCanvas(sourceCanvas: HTMLCanvasElement, maxDim: number): HTMLCanvasElement {
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;
  const ctx = sourceCanvas.getContext('2d', { willReadFrequently: true });
  if (!ctx || !w || !h) return sourceCanvas;

  const data = ctx.getImageData(0, 0, w, h).data;
  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  let found = false;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 10) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
        found = true;
      }
    }
  }

  if (!found) return sourceCanvas;

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  let outW = cropW;
  let outH = cropH;

  if (maxDim > 0 && (cropW > maxDim || cropH > maxDim)) {
    const scale = Math.min(maxDim / cropW, maxDim / cropH);
    outW = Math.max(1, Math.round(cropW * scale));
    outH = Math.max(1, Math.round(cropH * scale));
  }

  const out = document.createElement('canvas');
  out.width = outW;
  out.height = outH;
  const outCtx = out.getContext('2d');
  if (outCtx) {
    outCtx.drawImage(sourceCanvas, minX, minY, cropW, cropH, 0, 0, outW, outH);
  }
  return out;
}

/**
 * Exports a canvas as either a transparent PNG or a Scratch-compatible HD Vector SVG
 * wrapping the PNG Data URI so Scratch 3.0 bypasses bitmap downsampling.
 */
export function exportCanvasAsFormat(
  canvas: HTMLCanvasElement,
  format: 'png' | 'svg',
  baseName: string,
): void {
  const pngDataUrl = canvas.toDataURL('image/png');
  if (format === 'png') {
    triggerDownload(pngDataUrl, `${baseName}.png`);
    return;
  }

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" ` +
    `width="${canvas.width}" height="${canvas.height}" viewBox="0 0 ${canvas.width} ${canvas.height}">` +
    `<image width="${canvas.width}" height="${canvas.height}" xlink:href="${pngDataUrl}"/></svg>`;

  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  triggerBlobDownload(blob, `${baseName}.svg`);
}

/**
 * Parses timestamps like "90", "01:30", "01:30.5", or "00:01:30" into seconds.
 */
export function parseTimeToSeconds(raw: string): number | null {
  const text = raw.trim();
  if (!text) return null;

  const parts = text.split(':').map((p) => Number(p));
  if (parts.some((n) => Number.isNaN(n) || n < 0)) return null;

  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
}

export function formatTimeMMSS(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe - mins * 60;
  const wholeSecs = Math.floor(secs);
  const tenths = Math.floor((secs - wholeSecs) * 10);
  const mm = String(mins).padStart(2, '0');
  const ss = String(wholeSecs).padStart(2, '0');
  return tenths > 0 ? `${mm}:${ss}.${tenths}` : `${mm}:${ss}`;
}

export function formatDecimalMB(bytes: number): string {
  return (bytes / 1_000_000).toFixed(2);
}
