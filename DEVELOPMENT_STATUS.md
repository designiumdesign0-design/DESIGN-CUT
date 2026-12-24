# Development Status

Last updated: 2026-12-24

## GitHub branch state

This branch contains the Phase 2 architecture and licensing documentation. The media-foundation source snapshot is currently available as a separate source archive and has not yet been committed into this GitHub branch. Do not treat the local workspace test results below as proof that these files exist in the branch.

## Verified in the separate development workspace

- Node.js 22.16.0 and npm 10.9.2.
- FFmpeg 7.1.5 and FFprobe 7.1.5 available on PATH.
- Project Core v1 and integer microsecond timebase helpers.
- Rational frame conversion tests for 24, 25, 30, 50, 60 FPS and 30000/1001.
- Filesystem media import, SHA-256 duplicate detection, FFprobe metadata, HTTP byte-range reads, thumbnail generation, relinking and metadata refresh.
- Project JSON save/reopen and persistence after a server restart.
- Actual FFmpeg H.264/AAC MP4 rendering; output was validated with FFprobe.
- Chromium E2E: create project, import video, decode/play, seek, split, save/reopen, export and download.
- npm run check passes.
- npm test passes: 12 tests, 0 failures.

## Blocked

- Rust/Cargo: missing. Official rustup installation failed because DNS could not resolve sh.rustup.rs (curl error 6). The workspace has root permissions and about 30 GB free, but outbound DNS/network access is unavailable.
- Live ComfyUI: no server is installed or reachable, so real GPU generation is not verified.
- Windows native build: current workspace is Linux x86-64 and has no MSVC toolchain.

## Remaining limitations

- Rust native engine, Tauri packaging and Windows desktop build.
- Multi-track compositing preview, effects, transitions, captions, masks, advanced audio mixing and frame-level WebCodecs.
- MOV export, broad codec matrix, 2K/4K performance qualification and variable-frame-rate semantics.
- Cloud GPU providers and model installation/VRAM management.
- The browser caches media Blobs in IndexedDB; the local server filesystem is the durable rendering authority.

The separate source archive contains the actual media-foundation implementation and its tests. The archive must be applied to this branch before the GitHub repository itself contains those implementations.