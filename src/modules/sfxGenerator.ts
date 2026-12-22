/**
 * Module 02: 8-bit SFX Generator (Vibrant Purple #9966FF theme)
 * - Real-time Web Audio API synthesis (OfflineAudioContext @ 22.05 kHz)
 * - Six classic arcade presets with fun pitch variations
 * - Bright lavender sound-wave canvas & 16-bit mono PCM WAV export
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
      <div class="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#D5C0FF] bg-[#F5F0FF] px-5 py-4">
        <div>
          <span class="inline-flex items-center gap-1.5 rounded-full bg-[#9966FF] px-3 py-1 text-xs font-extrabold text-white">
            🎵 Retro Arcade Sound Maker
          </span>
          <h2 class="mt-2 text-2xl font-extrabold text-slate-900">8-bit Sound Effects</h2>
          <p class="mt-1 text-sm font-medium text-slate-600">
            Tap any arcade button to create awesome retro game sounds! Every click gives you a fresh new twist.
          </p>
        </div>
        <div class="flex flex-wrap gap-2 text-xs font-extrabold">
          <span class="rounded-full border-2 border-[#D5C0FF] bg-white px-3 py-1.5 text-[#6B3FD9]">🎮 100% Free to Use</span>
          <span class="rounded-full border-2 border-[#B7F2DF] bg-white px-3 py-1.5 text-[#087F5B]">⚡ Tiny WAV File</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <!-- Left Controls -->
        <div class="space-y-4 lg:col-span-5">
          <div class="rounded-3xl border-2 border-[#DECFFF] bg-white p-4 shadow-xs">
            <label class="mb-3 block text-sm font-extrabold text-slate-800">
              1️⃣ Tap a Sound Button!
            </label>
            <div class="grid grid-cols-3 gap-2.5">
              <button data-sfx-preset="coin" type="button" class="btn-3d border-[#CF8B17] bg-[#FFAB19] px-2 py-3 text-sm text-white">🪙 Coin</button>
              <button data-sfx-preset="jump" type="button" class="btn-3d border-[#3373CC] bg-[#4C97FF] px-2 py-3 text-sm text-white">🦘 Jump</button>
              <button data-sfx-preset="laser" type="button" class="btn-3d border-[#774DCB] bg-[#9966FF] px-2 py-3 text-sm text-white">⚡ Laser</button>
              <button data-sfx-preset="explosion" type="button" class="btn-3d border-[#D94B64] bg-[#FF6680] px-2 py-3 text-sm text-white">💥 Boom</button>
              <button data-sfx-preset="hit" type="button" class="btn-3d border-slate-400 bg-slate-500 px-2 py-3 text-sm text-white">💢 Hit</button>
              <button data-sfx-preset="powerup" type="button" class="btn-3d border-[#0B8E69] bg-[#0FBD8C] px-2 py-3 text-sm text-white">⭐ PowerUp</button>
            </div>
          </div>

          <!-- Fun Sound Sliders -->
          <div class="space-y-4 rounded-3xl border-2 border-[#DECFFF] bg-white p-4 shadow-xs">
            <div>
              <label for="sfxWave" class="mb-1.5 block text-sm font-extrabold text-slate-800">
                2️⃣ Mix Your Own Sound
              </label>
              <select id="sfxWave" class="w-full rounded-2xl border-2 border-[#DECFFF] bg-[#FAF7FF] px-3 py-2.5 text-sm font-bold text-slate-800 focus:border-[#9966FF] focus:outline-none">
                <option value="square">👾 Classic 8-bit Beep (Square)</option>
                <option value="sawtooth">⚡ Zappy Synth (Sawtooth)</option>
                <option value="triangle">🎶 Soft Chiptune (Triangle)</option>
                <option value="sine">🫧 Smooth Bubble (Sine)</option>
                <option value="noise">💥 Boom &amp; Whoosh (Noise)</option>
              </select>
            </div>

            <div>
              <div class="mb-1.5 flex items-center justify-between">
                <label for="sfxFreq" class="text-sm font-bold text-slate-700">Start Pitch</label>
                <span class="rounded-full bg-[#9966FF] px-3 py-0.5 text-xs font-extrabold text-white"><span id="sfxFreqVal">520</span> Hz</span>
              </div>
              <input type="range" id="sfxFreq" class="kid-slider" style="--slider-color: #9966FF" min="100" max="1600" value="520" />
            </div>

            <div>
              <div class="mb-1.5 flex items-center justify-between">
                <label for="sfxEndFreq" class="text-sm font-bold text-slate-700">End Pitch (Slide)</label>
                <span class="rounded-full bg-[#9966FF] px-3 py-0.5 text-xs font-extrabold text-white"><span id="sfxEndFreqVal">980</span> Hz</span>
              </div>
              <input type="range" id="sfxEndFreq" class="kid-slider" style="--slider-color: #9966FF" min="40" max="2000" value="980" />
            </div>

            <div>
              <div class="mb-1.5 flex items-center justify-between">
                <label for="sfxDur" class="text-sm font-bold text-slate-700">How Long</label>
                <span class="rounded-full bg-[#9966FF] px-3 py-0.5 text-xs font-extrabold text-white"><span id="sfxDurVal">0.25</span> sec</span>
              </div>
              <input type="range" id="sfxDur" class="kid-slider" style="--slider-color: #9966FF" min="0.06" max="1.20" step="0.02" value="0.25" />
            </div>
          </div>

          <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              id="btnPreviewSfx"
              type="button"
              class="btn-3d border-[#774DCB] bg-[#9966FF] px-4 py-3 text-sm text-white"
            >
              🔊 Play Sound
            </button>
            <button
              id="btnExportSfx"
              type="button"
              class="btn-3d border-[#0B8E69] bg-[#0FBD8C] px-4 py-3 text-sm text-white"
            >
              ⬇️ Save WAV
            </button>
          </div>
        </div>

        <!-- Right Playful Sound Wave Stage -->
        <div class="lg:col-span-7">
          <div class="overflow-hidden rounded-3xl border-2 border-[#D5C0FF] bg-white p-5 shadow-xs">
            <div class="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm font-extrabold">
              <span class="flex items-center gap-2 text-[#6B3FD9]">
                <span>〰️</span>
                Sound Wave Preview
              </span>
              <span id="sfxTelemetry" class="rounded-full bg-[#F5F0FF] px-3 py-1 text-xs text-[#6B3FD9]">
                Tap any sound button!
              </span>
            </div>

            <canvas
              id="waveCanvas"
              width="560"
              height="240"
              class="w-full rounded-2xl border-2 border-[#DECFFF] bg-[#F8F5FF]"
            ></canvas>

            <div class="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F5F0FF] px-4 py-3 text-sm font-semibold text-slate-700">
              <span id="sfxStatus">👆 Click Coin, Jump, Laser, or Boom on the left to hear it!</span>
              <span class="rounded-full bg-[#0FBD8C] px-3 py-0.5 text-xs font-extrabold text-white">Scratch Ready</span>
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
    ctx.fillStyle = '#F8F5FF';
    ctx.fillRect(0, 0, w, h);

    // Friendly pastel grid lines
    ctx.strokeStyle = 'rgba(153, 102, 255, 0.14)';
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

    // Center line
    ctx.strokeStyle = 'rgba(153, 102, 255, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    if (!samples) return;

    ctx.strokeStyle = '#7C3AED';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    const step = Math.max(1, Math.ceil(samples.length / w));
    const mid = h / 2;
    for (let x = 0; x < w; x++) {
      const sample = samples[x * step] || 0;
      const y = mid + sample * mid * 0.82;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function playBuffer(buffer: AudioBuffer): void {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
    sfxTelemetry.textContent = `${opts.dur.toFixed(2)}s · ${kb} KB WAV`;
    sfxStatus.textContent = `🎉 Cool sound ready (~${kb} KB)! Click "Save WAV" to use it in Scratch.`;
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
      sfxStatus.textContent = '👉 Tap a sound button or click "Play Sound" first!';
      return;
    }
    const blob = encodeWavBlob(lastAudioBuffer);
    triggerBlobDownload(blob, `scratch_sfx_${lastPresetName}.wav`);
  });
}
