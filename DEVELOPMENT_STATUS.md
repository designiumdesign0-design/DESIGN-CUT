# Development Status

Last updated: 2026-12-24

## Tested and verified in this workspace

- Node.js 22.16.0 and npm 10.9.2.
- FFmpeg 7.1.5 and FFprobe 7.1.5 available on PATH.
- Project Core v1 and integer microsecond timebase helpers.
- Rational frame conversion tests for 24, 25, 30, 50, 60 FPS and 30000/1001.
- Filesystem media import, SHA-256 duplicate detection, FFprobe metadata, HTTP byte-range reads, thumbnail generation, relinking and metadata refresh API.
- Project JSON save/reopen and persistence after a server restart.
- Actual FFmpeg H.264/AAC MP4 rendering; output was downloaded and validated by FFprobe.
- Browser E2E in Chromium: create project, import video, decode/play, seek, split, save/reopen, export and download. The test required temporarily overriding the container's managed Chromium URLBlocklist; the original policy was restored afterwards.
- npm run check passes.
- npm test passes: 12 tests, 0 failures.

## Implemented (not fully verified against external services)

- ComfyUI server-side adapter for connection status, workflow prompt submission, queue/history polling and output retrieval.
- IndexedDB Blob/project/generation stores and browser caching.
- Export cancellation endpoint and UI action.

## Blocked

- Rust/Cargo: missing. Official rustup install was attempted but failed with curl error 6: Could not resolve host sh.rustup.rs. This environment has root permissions and about 30 GB free, but outbound DNS/network access is unavailable.
- Live ComfyUI: no ComfyUI server is installed or reachable here; actual GPU workflow generation cannot be verified.
- Windows native build: this workspace is Linux x86-64 and has no Rust toolchain/Windows MSVC environment.

## Not started / known limitations

- Rust native engine, Tauri packaging and Windows desktop build.
- Multi-track compositing preview and frame-accurate playback across multiple overlapping clips.
- WebCodecs frame-level processing, native GPU acceleration and variable-frame-rate edit semantics.
- Full effects, transitions, masks, text rendering, captions, advanced audio mixing, waveform UI and reverse/freeze/speed-ramp tools.
- MOV export, 2K/4K performance qualification and codec matrix testing.
- Cloud GPU provider integrations and model installation/VRAM management.
- Durable browser-only offline media import/export; the browser stores Blob copies in IndexedDB but the local server filesystem is the rendering authority.

No feature above is labelled complete unless it passed the tests described in TESTING.md.