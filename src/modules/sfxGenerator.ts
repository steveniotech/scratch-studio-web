/**
 * Module 02: 8-bit SFX Generator
 * - Real-time Web Audio API synthesis (OfflineAudioContext @ 22.05 kHz)
 * - Six classic arcade presets with slight pitch jitter
 * - Live oscilloscope waveform display & 16-bit mono PCM WAV export
 */

import { triggerBlobDownload } from '../utils/export';

type WaveOption = 'square' | 'sawtooth' | 'triangle' | 'sine' | 'noise';

interface SfxOptions {
  wave: WaveOption;
  f1: number;
  f2: number;
  dur: number;
  step: boolean;
}

const PRESETS: Record<string, SfxOptions> = {
  coin:      { wave: 'square',   f1: 980,  f2: 1480, dur: 0.22, step: true },
  jump:      { wave: 'square',   f1: 260,  f2: 760,  dur: 0.24, step: false },
  laser:     { wave: 'sawtooth', f1: 1200, f2: 180,  dur: 0.20, step: false },
  explosion: { wave: 'noise',    f1: 300,  f2: 60,   dur: 0.55, step: false },
  hit:       { wave: 'sawtooth', f1: 280,  f2: 90,   dur: 0.14, step: false },
  powerup:   { wave: 'triangle', f1: 360,  f2: 1320, dur: 0.45, step: true },
};

export function renderSfxGeneratorPanel(): string {
  return `
    <div class="flex flex-col gap-6">
      <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div>
          <div class="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            <span class="h-1.5 w-1.5 rounded-full bg-cyan-500"></span>
            Module 02 &middot; Web Audio Synth
          </div>
          <h2 class="mt-1 text-xl font-bold tracking-tight text-slate-900">8-bit SFX Generator</h2>
          <p class="mt-1 text-sm text-slate-500">
            Synthesize royalty-free retro arcade sounds in real time. Exports lightweight 16-bit mono WAV files that work great with Scratch's sound effects.
          </p>
        </div>
        <div class="flex items-center gap-2 font-mono text-xs">
          <span class="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-slate-600">22.05 kHz</span>
          <span class="rounded-md border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-indigo-700">16-BIT MONO WAV</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <!-- Left Controls -->
        <div class="space-y-4 lg:col-span-5">
          <div>
            <label class="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              1. Arcade Presets (Click to Preview &amp; Randomize)
            </label>
            <div class="grid grid-cols-3 gap-2">
              <button data-sfx-preset="coin" type="button" class="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs font-bold text-amber-900 transition hover:bg-amber-100 active:scale-[0.98]">Coin</button>
              <button data-sfx-preset="jump" type="button" class="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2.5 text-xs font-bold text-indigo-900 transition hover:bg-indigo-100 active:scale-[0.98]">Jump</button>
              <button data-sfx-preset="laser" type="button" class="rounded-lg border border-cyan-200 bg-cyan-50 px-3 py-2.5 text-xs font-bold text-cyan-900 transition hover:bg-cyan-100 active:scale-[0.98]">Laser</button>
              <button data-sfx-preset="explosion" type="button" class="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-bold text-rose-900 transition hover:bg-rose-100 active:scale-[0.98]">Boom</button>
              <button data-sfx-preset="hit" type="button" class="rounded-lg border border-slate-200 bg-slate-100 px-3 py-2.5 text-xs font-bold text-slate-800 transition hover:bg-slate-200 active:scale-[0.98]">Hit</button>
              <button data-sfx-preset="powerup" type="button" class="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100 active:scale-[0.98]">PowerUp</button>
            </div>
          </div>

          <div class="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div>
              <label for="sfxWave" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Waveform Type
              </label>
              <select id="sfxWave" class="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none">
                <option value="square">Square (Classic 8-bit)</option>
                <option value="sawtooth">Sawtooth (Crisp Synth)</option>
                <option value="triangle">Triangle (Soft Chiptune)</option>
                <option value="sine">Sine (Beep / Bubble)</option>
                <option value="noise">White Noise (Explosion / Step)</option>
              </select>
            </div>

            <div>
              <div class="mb-1.5 flex items-center justify-between">
                <label for="sfxFreq" class="text-xs font-semibold uppercase tracking-wide text-slate-600">Start Pitch</label>
                <span class="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs text-cyan-300"><span id="sfxFreqVal">520</span> Hz</span>
              </div>
              <input type="range" id="sfxFreq" class="tech-slider" min="100" max="1600" value="520" />
            </div>

            <div>
              <div class="mb-1.5 flex items-center justify-between">
                <label for="sfxEndFreq" class="text-xs font-semibold uppercase tracking-wide text-slate-600">End Pitch (Slide)</label>
                <span class="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs text-cyan-300"><span id="sfxEndFreqVal">980</span> Hz</span>
              </div>
              <input type="range" id="sfxEndFreq" class="tech-slider" min="40" max="2000" value="980" />
            </div>

            <div>
              <div class="mb-1.5 flex items-center justify-between">
                <label for="sfxDur" class="text-xs font-semibold uppercase tracking-wide text-slate-600">Duration</label>
                <span class="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs text-cyan-300"><span id="sfxDurVal">0.25</span> s</span>
              </div>
              <input type="range" id="sfxDur" class="tech-slider" min="0.06" max="1.20" step="0.02" value="0.25" />
            </div>
          </div>

          <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              id="btnPreviewSfx"
              type="button"
              class="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              Preview Sound
            </button>
            <button
              id="btnExportSfx"
              type="button"
              class="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              Download WAV
            </button>
          </div>
        </div>

        <!-- Right Oscilloscope Monitor -->
        <div class="lg:col-span-7">
          <div class="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 p-5 shadow-sm">
            <div class="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span class="flex items-center gap-2 text-cyan-400">
                <span class="h-2 w-2 rounded-full bg-cyan-400"></span>
                WAVEFORM MONITOR
              </span>
              <span id="sfxTelemetry" class="text-slate-400">IDLE &middot; CLICK ANY PRESET</span>
            </div>

            <canvas
              id="waveCanvas"
              width="560"
              height="240"
              class="w-full rounded-xl border border-slate-800 bg-slate-900"
            ></canvas>

            <div class="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 font-mono text-xs text-slate-400">
              <span id="sfxStatus">Click a preset button on the left to synthesize and audition a sound.</span>
              <span class="text-emerald-400">SCRATCH-SAFE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initSfxGenerator(): void {
  const waveSelect = document.getElementById('sfxWave') as HTMLSelectElement;
  const freqInput = document.getElementById('sfxFreq') as HTMLInputElement;
  const freqVal = document.getElementById('sfxFreqVal') as HTMLSpanElement;
  const endFreqInput = document.getElementById('sfxEndFreq') as HTMLInputElement;
  const endFreqVal = document.getElementById('sfxEndFreqVal') as HTMLSpanElement;
  const durInput = document.getElementById('sfxDur') as HTMLInputElement;
  const durVal = document.getElementById('sfxDurVal') as HTMLSpanElement;
  const btnPreview = document.getElementById('btnPreviewSfx') as HTMLButtonElement;
  const btnExport = document.getElementById('btnExportSfx') as HTMLButtonElement;
  const waveCanvas = document.getElementById('waveCanvas') as HTMLCanvasElement;
  const sfxStatus = document.getElementById('sfxStatus') as HTMLSpanElement;
  const sfxTelemetry = document.getElementById('sfxTelemetry') as HTMLSpanElement;

  let lastAudioBuffer: AudioBuffer | null = null;
  let lastPresetName = 'custom';
  let playbackCtx: AudioContext | null = null;

  function drawGridAndWave(samples?: Float32Array): void {
    const ctx = waveCanvas.getContext('2d');
    if (!ctx) return;

    const w = waveCanvas.width;
    const h = waveCanvas.height;
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, w, h);

    // Subtle oscilloscope grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.lineWidth = 1;
    for (let x = 40; x < w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 40; y < h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Center zero line
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.25)';
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    if (!samples) return;

    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 2;
    ctx.beginPath();
    const step = Math.max(1, Math.ceil(samples.length / w));
    const mid = h / 2;
    for (let x = 0; x < w; x++) {
      const sample = samples[x * step] || 0;
      const y = mid + sample * mid * 0.85;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function playBuffer(buffer: AudioBuffer): void {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!playbackCtx) playbackCtx = new AudioCtx();
    if (playbackCtx.state === 'suspended') {
      void playbackCtx.resume();
    }
    const src = playbackCtx.createBufferSource();
    src.buffer = buffer;
    src.connect(playbackCtx.destination);
    src.start(0);
  }

  async function synthesize(opts: SfxOptions): Promise<void> {
    const sampleRate = 22050;
    const length = Math.max(1, Math.floor(sampleRate * opts.dur));
    const offline = new OfflineAudioContext(1, length, sampleRate);

    const gain = offline.createGain();
    gain.gain.setValueAtTime(0.01, 0);
    gain.gain.linearRampToValueAtTime(0.65, 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, opts.dur);
    gain.connect(offline.destination);

    if (opts.wave === 'noise') {
      const buf = offline.createBuffer(1, length, sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < length; i++) ch[i] = Math.random() * 2 - 1;

      const src = offline.createBufferSource();
      src.buffer = buf;

      const filter = offline.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(opts.f1 * 3, 0);
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, opts.f2), opts.dur);

      src.connect(filter);
      filter.connect(gain);
      src.start(0);
    } else {
      const osc = offline.createOscillator();
      osc.type = opts.wave;
      osc.frequency.setValueAtTime(opts.f1, 0);
      if (opts.step) {
        osc.frequency.setValueAtTime(opts.f2, opts.dur * 0.35);
      } else {
        osc.frequency.exponentialRampToValueAtTime(Math.max(30, opts.f2), opts.dur);
      }
      osc.connect(gain);
      osc.start(0);
      osc.stop(opts.dur);
    }

    const rendered = await offline.startRendering();
    lastAudioBuffer = rendered;
    playBuffer(rendered);
    drawGridAndWave(rendered.getChannelData(0));

    const kb = ((rendered.length * 2 + 44) / 1024).toFixed(1);
    sfxTelemetry.textContent = `${opts.wave.toUpperCase()} · ${opts.dur.toFixed(2)}s · ${kb} KB`;
    sfxStatus.textContent = `Generated 16-bit mono WAV (~${kb} KB). Ready to download for Scratch!`;
  }

  function encodeWavBlob(buffer: AudioBuffer): Blob {
    const samples = buffer.getChannelData(0);
    const sr = buffer.sampleRate;
    const dataLen = samples.length * 2;
    const ab = new ArrayBuffer(44 + dataLen);
    const view = new DataView(ab);

    const writeStr = (off: number, str: string) => {
      for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + dataLen, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sr, true);
    view.setUint32(28, sr * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, dataLen, true);

    let offset = 44;
    for (let i = 0; i < samples.length; i++, offset += 2) {
      const s = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    }

    return new Blob([ab], { type: 'audio/wav' });
  }

  drawGridAndWave();

  freqInput.addEventListener('input', () => {
    freqVal.textContent = freqInput.value;
  });
  endFreqInput.addEventListener('input', () => {
    endFreqVal.textContent = endFreqInput.value;
  });
  durInput.addEventListener('input', () => {
    durVal.textContent = durInput.value;
  });

  document.querySelectorAll<HTMLButtonElement>('[data-sfx-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sfxPreset!;
      const preset = PRESETS[key];
      if (!preset) return;

      lastPresetName = key;
      const jitter = () => 0.92 + Math.random() * 0.16;
      const f1 = Math.round(preset.f1 * jitter());
      const f2 = Math.round(preset.f2 * jitter());

      waveSelect.value = preset.wave;
      freqInput.value = String(f1);
      freqVal.textContent = String(f1);
      endFreqInput.value = String(f2);
      endFreqVal.textContent = String(f2);
      durInput.value = String(preset.dur);
      durVal.textContent = String(preset.dur);

      void synthesize({ wave: preset.wave, f1, f2, dur: preset.dur, step: preset.step });
    });
  });

  btnPreview.addEventListener('click', () => {
    lastPresetName = 'custom';
    void synthesize({
      wave: waveSelect.value as WaveOption,
      f1: Number(freqInput.value),
      f2: Number(endFreqInput.value),
      dur: Number(durInput.value),
      step: false,
    });
  });

  btnExport.addEventListener('click', () => {
    if (!lastAudioBuffer) {
      sfxStatus.textContent = 'Please click a preset or "Preview Sound" first.';
      return;
    }
    const blob = encodeWavBlob(lastAudioBuffer);
    triggerBlobDownload(blob, `scratch_sfx_${lastPresetName}.wav`);
  });
}
