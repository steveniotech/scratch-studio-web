/**
 * Module 05: Audio Trimmer & MP3 Compressor (Berry Pink #FF6680 theme)
 * - Decodes local audio (MP3 / WAV / M4A / OGG) and extracts audio from videos (MP4 / WebM / MOV) via Web Audio API
 * - Cheerful pink waveform visualizer + clip preview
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
      <div class="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#FFC0CC] bg-[#FFF0F3] px-5 py-4">
        <div>
          <span class="inline-flex items-center gap-1.5 rounded-full bg-[#FF6680] px-3 py-1 text-xs font-extrabold text-white">
            🎧 Scratch Music Trimmer
          </span>
          <h2 class="mt-2 text-2xl font-extrabold text-slate-900">Trim Music &amp; Make Safe MP3</h2>
          <p class="mt-1 text-sm font-medium text-slate-600">
            Upload a song or an MP4/WebM/MOV video—we automatically extract the audio, trim your clip, and keep it safely under 10 MB for Scratch!
          </p>
        </div>
        <div class="flex flex-wrap gap-2 text-xs font-extrabold">
          <span class="rounded-full border-2 border-[#FFCCD6] bg-white px-3 py-1.5 text-[#C83752]">🎵 Audio &amp; MP4 / WebM / MOV</span>
          <span class="rounded-full border-2 border-[#B7F2DF] bg-white px-3 py-1.5 text-[#087F5B]">✅ Always Under 10 MB</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <!-- Left Controls -->
        <div class="space-y-4 lg:col-span-5">
          <div class="rounded-3xl border-2 border-[#FFCCD6] bg-white p-4 shadow-xs">
            <label for="audioLocalFile" class="mb-2 block text-sm font-extrabold text-slate-800">
              1️⃣ Pick an Audio or Video File
            </label>
            <input
              type="file"
              id="audioLocalFile"
              accept="audio/*,video/mp4,video/webm,video/quicktime"
              class="block w-full cursor-pointer rounded-2xl border-2 border-dashed border-[#FFC0CC] bg-[#FFF7F9] px-3 py-2.5 text-sm font-semibold text-slate-700 file:mr-3 file:cursor-pointer file:rounded-xl file:border-0 file:bg-[#FF6680] file:px-4 file:py-2 file:text-xs file:font-extrabold file:text-white hover:border-[#FF6680]"
            />
            <p class="mt-2 text-xs font-semibold text-slate-500">
              🎬 Supports MP4, WebM &amp; MOV videos—we'll pull out the sound and turn it into a Scratch MP3 automatically!
            </p>
          </div>

          <div class="space-y-3 rounded-3xl border-2 border-[#FFCCD6] bg-white p-4 shadow-xs">
            <div class="text-sm font-extrabold text-slate-800">2️⃣ Pick Start &amp; End Time</div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label for="audioStart" class="mb-1 block text-xs font-bold text-slate-600">
                  Start Time
                </label>
                <input
                  type="text"
                  id="audioStart"
                  value="00:00"
                  placeholder="00:00"
                  class="w-full rounded-2xl border-2 border-[#FFCCD6] bg-[#FFF7F9] px-3.5 py-2.5 text-base font-extrabold text-slate-900 focus:border-[#FF6680] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label for="audioEnd" class="mb-1 block text-xs font-bold text-slate-600">
                  End Time (Blank = End)
                </label>
                <input
                  type="text"
                  id="audioEnd"
                  placeholder="e.g. 01:30"
                  class="w-full rounded-2xl border-2 border-[#FFCCD6] bg-[#FFF7F9] px-3.5 py-2.5 text-base font-extrabold text-slate-900 focus:border-[#FF6680] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#FFF0F3] px-3.5 py-2.5 text-xs font-extrabold text-[#C83752]">
              <span id="audioClipDuration">⏱️ Clip length: --:--</span>
              <span id="audioEstSize" class="rounded-full bg-white px-2.5 py-0.5 text-[#FF6680]">Est. size: -- MB</span>
            </div>

            <div class="flex flex-wrap gap-2.5 pt-1">
              <button
                id="btnAudioPreview"
                type="button"
                disabled
                class="btn-3d border-slate-300 bg-slate-100 px-4 py-2.5 text-sm text-slate-700"
              >
                ▶️ Listen
              </button>
              <button
                id="btnAudioEncode"
                type="button"
                disabled
                class="btn-3d flex-1 border-[#D94B64] bg-[#FF6680] px-4 py-2.5 text-sm text-white"
              >
                🎧 Trim &amp; Save MP3
              </button>
            </div>
          </div>

          <!-- Playful Encoding Progress Bar -->
          <div id="audioProgressWrap" class="hidden space-y-2 rounded-3xl border-2 border-[#FFC0CC] bg-white p-4 shadow-xs">
            <div class="flex items-center justify-between gap-2 text-xs font-extrabold">
              <span id="audioProgressLabel" class="truncate text-[#C83752]">Making your Scratch MP3...</span>
              <span id="audioProgressPct" class="shrink-0 rounded-full bg-[#FFF0F3] px-2.5 py-0.5 text-[#FF6680]">0%</span>
            </div>
            <div class="h-3 w-full overflow-hidden rounded-full bg-[#FFE4EA]">
              <div
                id="audioProgressBar"
                class="h-full w-0 rounded-full bg-gradient-to-r from-[#FF6680] via-[#FFAB19] to-[#0FBD8C] transition-all duration-100"
              ></div>
            </div>
          </div>

          <p id="audioStatus" class="rounded-2xl border border-[#FFCCD6] bg-white px-4 py-2.5 text-sm font-semibold text-slate-600">
            👆 Choose an audio file (MP3, WAV, M4A, OGG) or a video (MP4, WebM, MOV) to start!
          </p>
        </div>

        <!-- Right Waveform Stage & Scratch Warning -->
        <div class="space-y-4 lg:col-span-7">
          <div class="overflow-hidden rounded-3xl border-2 border-[#FFC0CC] bg-white p-5 shadow-xs">
            <div class="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm font-extrabold">
              <span class="flex items-center gap-2 text-[#C83752]">
                <span>🎶</span>
                Music Clip Preview
              </span>
              <span id="audioFileTelemetry" class="rounded-full bg-[#FFF0F3] px-3 py-1 text-xs text-[#C83752]">
                No song loaded yet
              </span>
            </div>

            <canvas
              id="audioWaveCanvas"
              width="580"
              height="170"
              class="w-full rounded-2xl border-2 border-[#FFCCD6] bg-[#FFF7F9]"
            ></canvas>
          </div>

          <!-- Kid-Friendly Scratch 10 MB Warning Box -->
          <div class="rounded-3xl border-2 border-[#FF99AA] bg-[#FFF0F3] p-4 text-sm font-medium leading-relaxed text-[#9F1239]">
            <div class="mb-1 text-sm font-extrabold text-[#BE123C]">
              ⚠️ Super Important Scratch Tip!
            </div>
            <strong>Don't edit this MP3 inside Scratch's Sound Editor!</strong>
            If you trim or edit an MP3 inside Scratch, Scratch turns it into a giant uncompressed WAV file (over 5&times; bigger!) and your project might say <em>"Project could not save"</em>. Always trim your song right here first, then play it with Scratch sound blocks!
          </div>

          <!-- Easy Duration Guide -->
          <div class="rounded-3xl border-2 border-[#D6E8FF] bg-white p-4 shadow-xs">
            <div class="mb-2.5 text-xs font-extrabold uppercase tracking-wide text-slate-500">
              💡 Auto-Shrink Guide (Always Under 10 MB!)
            </div>
            <div class="grid grid-cols-3 gap-2.5 text-center text-xs">
              <div class="rounded-2xl border-2 border-[#B8D8FF] bg-[#EEF6FF] p-2.5">
                <div class="text-sm font-extrabold text-[#2B6CB0]">128 kbps</div>
                <div class="mt-0.5 font-bold text-slate-700">Up to ~9.9 min</div>
                <div class="text-[11px] font-semibold text-slate-500">Best Quality</div>
              </div>
              <div class="rounded-2xl border-2 border-[#FFE0A3] bg-[#FFF8EB] p-2.5">
                <div class="text-sm font-extrabold text-[#B86E00]">96 kbps</div>
                <div class="mt-0.5 font-bold text-slate-700">Up to ~13 min</div>
                <div class="text-[11px] font-semibold text-slate-500">Auto Shrink 1</div>
              </div>
              <div class="rounded-2xl border-2 border-[#FFCCD6] bg-[#FFF0F3] p-2.5">
                <div class="text-sm font-extrabold text-[#C83752]">64 kbps</div>
                <div class="mt-0.5 font-bold text-slate-700">Up to ~19 min</div>
                <div class="text-[11px] font-semibold text-slate-500">Auto Shrink 2</div>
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
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
      btnPreview.textContent = '▶️ Listen';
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
    ctx.fillStyle = '#FFF7F9';
    ctx.fillRect(0, 0, w, h);

    // Center baseline
    ctx.strokeStyle = 'rgba(255, 102, 128, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    if (!decodedBuffer) return;

    const bounds = getTrimBounds();
    const totalDur = decodedBuffer.duration || 1;
    const startX = bounds ? (bounds.start / totalDur) * w : 0;
    const endX = bounds ? (bounds.end / totalDur) * w : w;

    // Highlight active trim window in warm berry tint
    if (bounds) {
      ctx.fillStyle = 'rgba(255, 102, 128, 0.16)';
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
      ctx.fillStyle = inSelection ? '#FF4D6D' : '#F3C4CE';
      const yTop = mid + min * mid * 0.85;
      const barH = Math.max(2, (max - min) * mid * 0.85);
      ctx.fillRect(x, yTop, 1.2, barH);
    }

    // Playful trim start/end markers
    if (bounds) {
      ctx.strokeStyle = '#C83752';
      ctx.lineWidth = 2.5;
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
      clipDurText.textContent = '⏱️ Check start/end time!';
      estSizeText.textContent = 'Est. size: -- MB';
      return;
    }
    const dur = bounds.end - bounds.start;
    const est128Bytes = dur * 16_000;
    clipDurText.textContent = `⏱️ Clip length: ${formatTimeMMSS(dur)}`;
    estSizeText.textContent = `Est. size: ~${formatDecimalMB(est128Bytes)} MB`;
  }

  drawAudioWaveform();

  fileInput.addEventListener('change', async () => {
    stopPreview();
    const file = fileInput.files?.[0];
    if (!file) return;

    const isVideo = file.type.startsWith('video/') || /\.(mp4|webm|mov)$/i.test(file.name);
    statusText.textContent = isVideo
      ? `🎬 Extracting audio from video "${file.name}"...`
      : `🎵 Loading "${file.name}"...`;
    btnPreview.disabled = true;
    btnEncode.disabled = true;

    try {
      const ctx = ensureAudioCtx();
      const arrayBuf = await file.arrayBuffer();
      decodedBuffer = await ctx.decodeAudioData(arrayBuf.slice(0));

      startInput.value = '00:00';
      endInput.value = formatTimeMMSS(decodedBuffer.duration);

      const chLabel = decodedBuffer.numberOfChannels === 1 ? 'Mono' : 'Stereo';
      fileTelemetry.textContent = `${formatTimeMMSS(decodedBuffer.duration)} · ${chLabel} · ${formatDecimalMB(file.size)} MB`;

      btnPreview.disabled = false;
      btnEncode.disabled = false;
      refreshClipSummary();
      statusText.textContent = isVideo
        ? `🎉 Extracted audio from "${file.name}"! Set start & end times, then click "Trim & Save MP3".`
        : `🎉 Loaded "${file.name}"! Set start & end times, then click "Trim & Save MP3".`;
    } catch (err) {
      decodedBuffer = null;
      fileTelemetry.textContent = 'Could not read audio';
      const message = err instanceof Error ? err.message : String(err);
      statusText.textContent = `Oops! Could not extract audio from this file. Make sure your video has sound (MP4/WebM/MOV) or try an MP3/WAV file. (${message})`;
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
      statusText.textContent = '😅 Make sure End Time is after Start Time!';
      return;
    }

    const ctx = ensureAudioCtx();
    const src = ctx.createBufferSource();
    src.buffer = decodedBuffer;
    src.connect(ctx.destination);
    src.onended = () => {
      if (activeSource === src) {
        activeSource = null;
        btnPreview.textContent = '▶️ Listen';
      }
    };
    activeSource = src;
    btnPreview.textContent = '⏹️ Stop';
    src.start(0, bounds.start, bounds.end - bounds.start);
  });

  btnEncode.addEventListener('click', async () => {
    stopPreview();
    const bounds = getTrimBounds();
    if (!decodedBuffer || !bounds) {
      statusText.textContent = '😅 Make sure End Time is after Start Time!';
      return;
    }

    btnEncode.disabled = true;
    btnPreview.disabled = true;
    progressWrap.classList.remove('hidden');

    try {
      let chosenBlob: Blob | null = null;
      let chosenBitrate = 128;

      for (const kbps of BITRATE_TIERS) {
        progressLabel.textContent = `Making ${kbps} kbps Scratch MP3...`;
        progressPct.textContent = '0%';
        progressBar.style.width = '5%';
        statusText.textContent = `🎧 Compressing your clip at ${kbps} kbps...`;

        const blob = await encodeSliceToMp3(decodedBuffer, bounds.start, bounds.end, kbps, (pct) => {
          progressPct.textContent = `${pct}%`;
          progressBar.style.width = `${Math.max(5, pct)}%`;
        });

        if (blob.size <= SAFE_MAX_BYTES) {
          chosenBlob = blob;
          chosenBitrate = kbps;
          break;
        }

        statusText.textContent = `Still ${formatDecimalMB(blob.size)} MB (> 9.5 MB) — shrinking a little more so it fits Scratch...`;
      }

      if (!chosenBlob) {
        progressLabel.textContent = 'Clip is still too long for Scratch (> 9.5 MB)';
        statusText.textContent =
          '😅 This clip is still over Scratch\'s 10 MB limit even at 64 kbps. Try making the clip a little shorter!';
        return;
      }

      triggerBlobDownload(chosenBlob, 'scratch_bgm.mp3');
      const mb = formatDecimalMB(chosenBlob.size);
      progressLabel.textContent = `🎉 Ready! (${chosenBitrate} kbps · ${mb} MB)`;
      progressPct.textContent = '100%';
      progressBar.style.width = '100%';
      statusText.textContent = `✅ Saved scratch_bgm.mp3 (${mb} MB at ${chosenBitrate} kbps — safely under Scratch's 10 MB limit)!`;
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      progressLabel.textContent = 'Oops! Could not save MP3';
      statusText.textContent = `Oops! MP3 compression failed: ${message}`;
    } finally {
      btnEncode.disabled = false;
      btnPreview.disabled = false;
    }
  });
}
