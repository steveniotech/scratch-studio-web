# Scratch Studio Helper (Web Edition)

A **100% client-side, zero-ad** static web application designed for **Scratch 3.0** students. Every image cutout, sound synthesis, text graphic, sprite sheet slice, and MP3 compression runs directly inside the student's browser—ready for one-click static deployment on **Netlify** via GitHub.

## Modules

1. **✨ Background Remover**
   - One-click **on-device AI Background Removal** powered by `@imgly/background-removal` (WebAssembly / WebGPU) with a live download and progress bar.
   - Automatically trims empty transparent margins and resizes to fit Scratch 3.0 (`≤ 960 px`), exporting a ready-to-use transparent **PNG**.

2. **🎵 Fun Sound**
   - Real-time Web Audio API synthesis (`Coin`, `Jump`, `Laser`, `Boom`, `Hit`, `PowerUp` presets + pitch jitter + live waveform monitor).
   - Exports 16-bit mono **WAV** files (`22.05 kHz`) ready to import and edit inside Scratch.

3. **🎨 Title Text**
   - Canvas2D multi-line title and HUD button generator with offline system font stacks, custom outline width, fill/outline colors, and 3D drop shadow.
   - Exports auto-trimmed transparent **PNG** or sharp **HD Vector SVG**.

4. **✂️ Sprite Cutter**
   - Live red grid preview by columns and rows, frame size telemetry, individual PNG downloads, and one-click **ZIP archive** export via `JSZip`.

5. **🎧 Trim Music**
   - Pure local audio & video processing (`MP3`, `WAV`, `M4A`, `OGG`, plus `MP4`, `WebM`, `MOV` video audio extraction) decoded and trimmed via Web Audio API with a visual trim waveform and audio preview.
   - Encodes in-browser to **128 kbps MP3** via `@breezystack/lamejs`, automatically stepping down to **96 kbps** or **64 kbps** if the output exceeds **9.5 MB** so projects always stay safely under Scratch's 10 MB per-asset limit.

6. **🌟 Sticker Maker**
   - 36 built-in cute custom SVG stickers across 4 Scratch-friendly categories (Pets & Faces, Game Items, Speech & Comic, Food & Nature) plus custom image uploads.
   - Add a white die-cut sticker border (adjustable thickness), soft drop shadow, fun top/bottom text, main color recoloring, and playful tilt.
   - Exports auto-trimmed transparent **PNG** and crisp **Vector SVG** ready for Scratch.

## Tech Stack

- **Vite** + **TypeScript** + **Tailwind CSS**
- `@imgly/background-removal` (on-device AI background removal)
- `jszip` (sprite frame ZIP packaging)
- `@breezystack/lamejs` (client-side MP3 encoding)

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Deploy to Netlify via GitHub

This repository includes a pre-configured `netlify.toml` (`command = "npm run build"`, `publish = "dist"`, plus `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: credentialless` headers for WebAssembly acceleration without blocking external model assets).

1. Push this repository to GitHub.
2. In Netlify, choose **Add new site -> Import an existing project -> GitHub**.
3. Select this repository—Netlify automatically detects `netlify.toml` and deploys `dist/`.

## Scratch 3.0 Technical Specs

- **Stage Resolution**: `480 x 360`
- **Bitmap HD Limit**: `960 x 720` (use **HD Vector SVG** export to stay sharp in full-screen mode; do not click *Convert to Bitmap* in Scratch)
- **Single Asset Limit**: `10 MB` (never edit an imported MP3 inside Scratch's built-in Sound Editor, or Scratch will convert it into uncompressed WAV and exceed 10 MB)
