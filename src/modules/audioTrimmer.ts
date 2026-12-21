/**
 * Module 05: Audio Trimmer & MP3 Compressor (100% Browser-Based)
 * - Decodes local MP3 / WAV / M4A / OGG files with Web Audio API
 * - Interactive waveform trim visualizer + live audio preview
 * - Encodes to MP3 locally with @breezystack/lamejs at 128 kbps
 * - Auto-steps down to 96 kbps or 64 kbps whenever size exceeds 9.5 MB (Scratch 10 MB red line)
 */

import { Mp3Encoder } from '@breezystack/lamejs';
import {
  formatDecimalMB,
  formatTimeMMSS,
  parseTimeToSeconds,
  triggerBlobDownload,
} from '../utils/export';

const SAFE_MAX_BYTES = 9_500_000; // 9.5 MB safety cap strictly under Scratch's 10 MB limit
const BITRATE_TIERS = [128, 96, 64] as const;

export function renderAudioTrimmerPanel(): string {
  return `
    <div class="flex flex-col gap-6">
      <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div>
          <div class="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            <span class="h-1.5 w-1.5 rounded-full bg-cyan-500"></span>
            Module 05 &middot; Local Audio Engine
          </div>
          <h2 class="mt-1 text-xl font-bold tracking-tight text-slate-900">Audio Trimmer &amp; MP3 Compressor</h2>
          <p class="mt-1 text-sm text-slate-500">
            Trim local audio right in your browser and compress to 128 kbps MP3. Automatically steps down to 96k / 64k if needed to stay under 9.5 MB for Scratch.
          </p>
        </div>
        <div class="flex items-center gap-2 font-mono text-xs">
          <span class="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-slate-600">MP3 / WAV / M4A / OGG</span>
          <span class="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-700">&le; 9.5 MB AUTO-FIT</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <!-- Left Controls -->
        <div class="space-y-4 lg:col-span-5">
          <div>
            <label for="audioLocalFile" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              1. Upload Local Audio File
            </label>
            <input
              type="file"
              id="audioLocalFile"
              accept="audio/*,.mp3,.wav,.m4a,.ogg"
              class="block w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-indigo-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:border-indigo-300"
            />
          </div>

          <div class="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label for="audioStart" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Start Time
                </label>
                <input
                  type="text"
                  id="audioStart"
                  value="00:00"
                  placeholder="00:00"
                  class="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label for="audioEnd" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  End Time (Blank = End)
                </label>
                <input
                  type="text"
                  id="audioEnd"
                  placeholder="e.g. 01:30"
                  class="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-600">
              <span id="audioClipDuration">CLIP: --:--</span>
              <span id="audioEstSize" class="text-indigo-600">EST 128K: -- MB</span>
            </div>

            <div class="flex flex-wrap gap-2">
              <button
                id="btnAudioPreview"
                type="button"
                disabled
                class="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
              >
                Preview Trim
              </button>
              <button
                id="btnAudioEncode"
                type="button"
                disabled
                class="inline-flex flex-1 items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-45"
              >
                Trim &amp; Compress to MP3
              </button>
            </div>
          </div>

          <!-- Encoding Progress Bar -->
          <div id="audioProgressWrap" class="hidden space-y-1.5 rounded-xl border border-slate-800 bg-slate-950 p-3.5 text-slate-100">
            <div class="flex items-center justify-between gap-2 font-mono text-[11px]">
              <span id="audioProgressLabel" class="truncate text-slate-300">Encoding MP3...</span>
              <span id="audioProgressPct" class="shrink-0 font-semibold text-cyan-400">0%</span>
            </div>
            <div class="h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                id="audioProgressBar"
                class="h-full w-0 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 transition-all duration-100"
              ></div>
            </div>
          </div>

          <p id="audioStatus" class="font-mono text-xs text-slate-500">
            Ready. Select an MP3, WAV, M4A, or OGG file from your computer.
          </p>
        </div>

        <!-- Right Waveform Monitor & Scratch Red-Line Guide -->
        <div class="space-y-4 lg:col-span-7">
          <div class="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 p-5 shadow-sm">
            <div class="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span class="flex items-center gap-2 text-cyan-400">
                <span class="h-2 w-2 rounded-full bg-cyan-400"></span>
                TRIM WAVEFORM
              </span>
              <span id="audioFileTelemetry" class="text-slate-400">NO AUDIO LOADED</span>
            </div>

            <canvas
              id="audioWaveCanvas"
              width="580"
              height="160"
              class="w-full rounded-xl border border-slate-800 bg-slate-900"
            ></canvas>
          </div>

          <!-- Prominent Scratch MP3-to-WAV Warning -->
          <div class="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs leading-relaxed text-rose-900">
            <div class="mb-1 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-rose-700">
              <span class="h-2 w-2 rounded-full bg-rose-500"></span>
              Critical Scratch 3.0 Audio Rule
            </div>
            <strong>Do NOT edit this MP3 inside Scratch's built-in Sound Editor!</strong>
            Scratch automatically converts edited MP3 files into uncompressed WAV (~5.5&times; larger: a 3-minute song jumps from ~2.9 MB to ~15.9 MB), breaking Scratch's 10 MB limit and causing <em>"Project could not save"</em>. Always trim here first, then play it directly with Scratch sound blocks.
          </div>

          <!-- Bitrate Capacity Table -->
          <div class="rounded-xl border border-slate-200 bg-white p-4">
            <div class="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Scratch 9.5 MB Safe Duration Guide
            </div>
            <div class="grid grid-cols-3 gap-2 font-mono text-xs">
              <div class="rounded-lg border border-indigo-100 bg-indigo-50/60 p-2.5">
                <div class="font-bold text-indigo-700">128 kbps</div>
                <div class="mt-0.5 text-slate-600">Up to ~9.9 min</div>
                <div class="text-[11px] text-slate-400">Default Quality</div>
              </div>
              <div class="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <div class="font-bold text-slate-800">96 kbps</div>
                <div class="mt-0.5 text-slate-600">Up to ~13.2 min</div>
                <div class="text-[11px] text-slate-400">Auto Fallback 1</div>
              </div>
              <div class="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <div class="font-bold text-slate-800">64 kbps</div>
                <div class="mt-0.5 text-slate-600">Up to ~19.8 min</div>
                <div class="text-[11px] text-slate-400">Auto Fallback 2</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function floatToInt16(channelData: Float32Array, startIdx: number, length: number): Int16Array {
  const out = new Int16Array(length);
  for (let i = 0; i < length; i++) {
    const s = Math.max(-1, Math.min(1, channelData[startIdx + i]));
    out[i] = s < 0 ? Math.round(s * 0x8000) : Math.round(s * 0x7fff);
  }
  return out;
}

function yieldFrame(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

async function encodeSliceToMp3(
  audioBuffer: AudioBuffer,
  startSec: number,
  endSec: number,
  kbps: number,
  onProgress: (pct: number) => void,
): Promise<Blob> {
  const sampleRate = audioBuffer.sampleRate;
  const channels = Math.min(2, audioBuffer.numberOfChannels);
  const startSample = Math.max(0, Math.floor(startSec * sampleRate));
  const endSample = Math.min(audioBuffer.length, Math.floor(endSec * sampleRate));
  const totalSamples = Math.max(1, endSample - startSample);

  const leftPcm = floatToInt16(audioBuffer.getChannelData(0), startSample, totalSamples);
  const rightPcm =
    channels === 2
      ? floatToInt16(audioBuffer.getChannelData(1), startSample, totalSamples)
      : undefined;

  const encoder = new Mp3Encoder(channels, sampleRate, kbps);
  const chunkSize = 1152;
  const mp3Parts: Uint8Array<ArrayBuffer>[] = [];
  let blockCount = 0;

  for (let offset = 0; offset < totalSamples; offset += chunkSize) {
    const leftChunk = leftPcm.subarray(offset, offset + chunkSize);
    const rightChunk = rightPcm ? rightPcm.subarray(offset, offset + chunkSize) : undefined;
    const encoded = rightChunk
      ? encoder.encodeBuffer(leftChunk, rightChunk)
      : encoder.encodeBuffer(leftChunk);

    if (encoded.length > 0) {
      mp3Parts.push(new Uint8Array(encoded));
    }

    blockCount++;
    if (blockCount % 48 === 0) {
      onProgress(Math.min(99, Math.round((offset / totalSamples) * 100)));
      await yieldFrame();
    }
  }

  const flushed = encoder.flush();
  if (flushed.length > 0) {
    mp3Parts.push(new Uint8Array(flushed));
  }
  onProgress(100);

  return new Blob(mp3Parts, { type: 'audio/mpeg' });
}

export function initAudioTrimmer(): void {
  const fileInput = document.getElementById('audioLocalFile') as HTMLInputElement;
  const startInput = document.getElementById('audioStart') as HTMLInputElement;
  const endInput = document.getElementById('audioEnd') as HTMLInputElement;
  const clipDurText = document.getElementById('audioClipDuration') as HTMLSpanElement;
  const estSizeText = document.getElementById('audioEstSize') as HTMLSpanElement;
  const btnPreview = document.getElementById('btnAudioPreview') as HTMLButtonElement;
  const btnEncode = document.getElementById('btnAudioEncode') as HTMLButtonElement;
  const progressWrap = document.getElementById('audioProgressWrap') as HTMLDivElement;
  const progressLabel = document.getElementById('audioProgressLabel') as HTMLSpanElement;
  const progressPct = document.getElementById('audioProgressPct') as HTMLSpanElement;
  const progressBar = document.getElementById('audioProgressBar') as HTMLDivElement;
  const statusText = document.getElementById('audioStatus') as HTMLParagraphElement;
  const fileTelemetry = document.getElementById('audioFileTelemetry') as HTMLSpanElement;
  const waveCanvas = document.getElementById('audioWaveCanvas') as HTMLCanvasElement;

  let decodedBuffer: AudioBuffer | null = null;
  let audioCtx: AudioContext | null = null;
  let activeSource: AudioBufferSourceNode | null = null;

  function ensureAudioCtx(): AudioContext {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') void audioCtx.resume();
    return audioCtx;
  }

  function stopPreview(): void {
    if (activeSource) {
      try {
        activeSource.stop();
      } catch {
        // Ignore already-stopped source
      }
      activeSource = null;
      btnPreview.textContent = 'Preview Trim';
    }
  }

  function getTrimBounds(): { start: number; end: number } | null {
    if (!decodedBuffer) return null;
    const total = decodedBuffer.duration;
    const parsedStart = parseTimeToSeconds(startInput.value);
    const parsedEnd = parseTimeToSeconds(endInput.value);

    const start = parsedStart === null ? 0 : Math.max(0, Math.min(parsedStart, total));
    const end = parsedEnd === null ? total : Math.max(0, Math.min(parsedEnd, total));
    if (end <= start) return null;
    return { start, end };
  }

  function drawAudioWaveform(): void {
    const ctx = waveCanvas.getContext('2d');
    if (!ctx) return;

    const w = waveCanvas.width;
    const h = waveCanvas.height;
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, w, h);

    // Subtle grid baseline
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    if (!decodedBuffer) return;

    const bounds = getTrimBounds();
    const totalDur = decodedBuffer.duration || 1;
    const startX = bounds ? (bounds.start / totalDur) * w : 0;
    const endX = bounds ? (bounds.end / totalDur) * w : w;

    // Highlight active trim window
    if (bounds) {
      ctx.fillStyle = 'rgba(6, 182, 212, 0.15)';
      ctx.fillRect(startX, 0, Math.max(2, endX - startX), h);
    }

    const data = decodedBuffer.getChannelData(0);
    const step = Math.max(1, Math.floor(data.length / w));
    const mid = h / 2;

    for (let x = 0; x < w; x++) {
      let min = 1;
      let max = -1;
      const base = x * step;
      for (let j = 0; j < step && base + j < data.length; j += Math.max(1, Math.floor(step / 16))) {
        const v = data[base + j];
        if (v < min) min = v;
        if (v > max) max = v;
      }
      const inSelection = bounds ? x >= startX && x <= endX : true;
      ctx.fillStyle = inSelection ? '#22d3ee' : '#334155';
      const yTop = mid + min * mid * 0.86;
      const barH = Math.max(1.5, (max - min) * mid * 0.86);
      ctx.fillRect(x, yTop, 1, barH);
    }

    // Trim boundary lines
    if (bounds) {
      ctx.strokeStyle = '#818cf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(startX, 0);
      ctx.lineTo(startX, h);
      ctx.moveTo(endX, 0);
      ctx.lineTo(endX, h);
      ctx.stroke();
    }
  }

  function refreshClipSummary(): void {
    drawAudioWaveform();
    const bounds = getTrimBounds();
    if (!decodedBuffer || !bounds) {
      clipDurText.textContent = 'CLIP: INVALID RANGE';
      estSizeText.textContent = 'EST 128K: -- MB';
      return;
    }
    const dur = bounds.end - bounds.start;
    const est128Bytes = dur * 16_000;
    clipDurText.textContent = `CLIP: ${formatTimeMMSS(dur)}`;
    estSizeText.textContent = `EST 128K: ~${formatDecimalMB(est128Bytes)} MB`;
  }

  drawAudioWaveform();

  fileInput.addEventListener('change', async () => {
    stopPreview();
    const file = fileInput.files?.[0];
    if (!file) return;

    statusText.textContent = `Decoding "${file.name}" in browser...`;
    btnPreview.disabled = true;
    btnEncode.disabled = true;

    try {
      const ctx = ensureAudioCtx();
      const arrayBuf = await file.arrayBuffer();
      decodedBuffer = await ctx.decodeAudioData(arrayBuf.slice(0));

      startInput.value = '00:00';
      endInput.value = formatTimeMMSS(decodedBuffer.duration);

      const chLabel = decodedBuffer.numberOfChannels === 1 ? 'MONO' : 'STEREO';
      const khz = (decodedBuffer.sampleRate / 1000).toFixed(1);
      fileTelemetry.textContent = `${formatTimeMMSS(decodedBuffer.duration)} · ${khz} kHz · ${chLabel} · ${formatDecimalMB(file.size)} MB`;

      btnPreview.disabled = false;
      btnEncode.disabled = false;
      refreshClipSummary();
      statusText.textContent = `Loaded "${file.name}". Adjust start/end times or click "Trim & Compress to MP3".`;
    } catch (err) {
      decodedBuffer = null;
      fileTelemetry.textContent = 'DECODE ERROR';
      const message = err instanceof Error ? err.message : String(err);
      statusText.textContent = `Could not decode audio file: ${message}`;
      drawAudioWaveform();
    }
  });

  startInput.addEventListener('input', refreshClipSummary);
  endInput.addEventListener('input', refreshClipSummary);

  btnPreview.addEventListener('click', () => {
    if (activeSource) {
      stopPreview();
      return;
    }
    const bounds = getTrimBounds();
    if (!decodedBuffer || !bounds) {
      statusText.textContent = 'Please check your start and end timestamps.';
      return;
    }

    const ctx = ensureAudioCtx();
    const src = ctx.createBufferSource();
    src.buffer = decodedBuffer;
    src.connect(ctx.destination);
    src.onended = () => {
      if (activeSource === src) {
        activeSource = null;
        btnPreview.textContent = 'Preview Trim';
      }
    };
    activeSource = src;
    btnPreview.textContent = 'Stop Preview';
    src.start(0, bounds.start, bounds.end - bounds.start);
  });

  btnEncode.addEventListener('click', async () => {
    stopPreview();
    const bounds = getTrimBounds();
    if (!decodedBuffer || !bounds) {
      statusText.textContent = 'Invalid time range. End time must be greater than start time.';
      return;
    }

    btnEncode.disabled = true;
    btnPreview.disabled = true;
    progressWrap.classList.remove('hidden');

    try {
      let chosenBlob: Blob | null = null;
      let chosenBitrate = 128;

      for (const kbps of BITRATE_TIERS) {
        progressLabel.textContent = `Encoding ${kbps} kbps MP3 in browser...`;
        progressPct.textContent = '0%';
        progressBar.style.width = '4%';
        statusText.textContent = `Compressing audio at ${kbps} kbps...`;

        const blob = await encodeSliceToMp3(decodedBuffer, bounds.start, bounds.end, kbps, (pct) => {
          progressPct.textContent = `${pct}%`;
          progressBar.style.width = `${Math.max(4, pct)}%`;
        });

        if (blob.size <= SAFE_MAX_BYTES) {
          chosenBlob = blob;
          chosenBitrate = kbps;
          break;
        }

        statusText.textContent = `${kbps} kbps output was ${formatDecimalMB(blob.size)} MB (> 9.5 MB). Trying lower bitrate...`;
      }

      if (!chosenBlob) {
        progressLabel.textContent = 'Clip exceeds 9.5 MB even at 64 kbps';
        statusText.textContent =
          'Audio clip is too long for Scratch 10 MB limit even at 64 kbps. Please shorten the start/end time range.';
        return;
      }

      triggerBlobDownload(chosenBlob, 'scratch_bgm.mp3');
      const mb = formatDecimalMB(chosenBlob.size);
      progressLabel.textContent = `Complete (${chosenBitrate} kbps · ${mb} MB)`;
      progressPct.textContent = '100%';
      progressBar.style.width = '100%';
      statusText.textContent = `Downloaded scratch_bgm.mp3 (${mb} MB at ${chosenBitrate} kbps — safely under Scratch's 10 MB limit).`;
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      progressLabel.textContent = 'Encoding error';
      statusText.textContent = `MP3 compression failed: ${message}`;
    } finally {
      btnEncode.disabled = false;
      btnPreview.disabled = false;
    }
  });
}
