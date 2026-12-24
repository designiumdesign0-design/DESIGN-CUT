# DESIGN CUT

DESIGN CUT is a proprietary video-editing and AI-creation application under active development. The current media foundation uses a browser UI, a Node.js local media service and system FFmpeg/FFprobe executables. The native Rust engine and Windows desktop shell are still pending.

## Current working media path

- Import media with streaming HTTP uploads into a managed project data directory.
- Store asset metadata in an atomic JSON index; compute SHA-256 hashes and detect duplicates.
- Probe duration, dimensions, frame rate and audio streams with FFprobe.
- Stream stored media with HTTP byte-range support for browser video playback.
- Generate JPEG thumbnails with FFmpeg.
- Relink an asset while preserving its asset ID; refresh metadata and remove assets.
- Persist project JSON on disk and reopen saved projects.
- Use an integer microsecond project timebase with rational frame-rate conversion.
- Export a basic multi-clip video timeline to H.264/AAC MP4 using FFmpeg, progress reporting and cancellation.
- Cache browser media Blobs and project/generation metadata in IndexedDB.
- Proxy ComfyUI status, workflow submission, queue/history and output retrieval through the server.

## Requirements

- Node.js 22.6 or newer.
- FFmpeg and FFprobe on PATH. MP4 H.264/AAC export requires an FFmpeg build with libx264 and AAC support.
- A browser with IndexedDB and HTML video support.
- Optional local ComfyUI server for AI workflows.

## Run locally

    npm run dev

Open http://127.0.0.1:4173. Media and projects are stored in .designcut-data by default. Set DESIGNCUT_DATA_DIR to choose another directory.

On PowerShell, configure ComfyUI before starting:

    $env:COMFYUI_URL = "http://127.0.0.1:8188"
    npm run dev

On Linux/macOS:

    COMFYUI_URL=http://127.0.0.1:8188 npm run dev

AI Studio accepts ComfyUI API-format workflow JSON. The server URL is configured server-side; it is not exposed as a browser credential. No generation is shown as complete until ComfyUI returns a completed history entry.

## Tests

    npm run check
    npm test

The integration test creates a real test video with FFmpeg, imports it through HTTP, checks metadata and range streaming, detects duplicates, relinks a replacement file, saves/reopens the project, exports MP4 and validates H.264/AAC streams with FFprobe. It restarts the server and verifies persisted media/project data.

For browser E2E (requires Chromium, Python Playwright and local URL access allowed by browser policy):

    CHROMIUM_PATH=/usr/bin/chromium DESIGNCUT_BROWSER_E2E=1 npm test

## Honest scope

This is a media foundation, not yet a professional finished editor. Browser preview uses HTMLVideoElement and is reliable for a directly selected source clip; multi-track compositing preview, transitions, effects, captions, advanced audio mixing, WebCodecs frame processing, native GPU acceleration and Rust/Tauri desktop remain future work. MP4 export covers basic video/audio clip timing; not every effect or project feature is rendered. AI Studio's ComfyUI adapter is implemented but requires a real reachable ComfyUI server to verify actual generations.

The system FFmpeg used during development is an externally installed GPL-enabled build. DESIGN CUT does not bundle it. Any redistributed desktop FFmpeg build requires a separate licence/codec compliance review.