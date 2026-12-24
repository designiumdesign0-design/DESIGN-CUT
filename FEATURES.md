# Feature status

| Feature | Status |
|---|---|
| Browser workspace / Editor / AI Studio entry points | Implemented |
| Project JSON create, validate, save and reopen | Tested and verified |
| Integer tick timebase and rational FPS conversion | Tested and verified |
| Media import to managed filesystem | Tested and verified |
| SHA-256 duplicate detection | Tested and verified |
| FFprobe duration, dimensions, FPS and audio metadata | Tested and verified |
| HTTP byte-range video delivery | Tested and verified |
| HTMLVideoElement decode/playback and seek | Browser E2E tested |
| Thumbnail generation | Tested and verified |
| Media relinking while preserving asset ID | API tested and verified |
| Project/media persistence after server restart | Tested and verified |
| Basic split clip timeline operation | Browser E2E tested; project core tested |
| Basic H.264/AAC MP4 export | Tested and verified with FFprobe |
| Render progress and cancellation API | Implemented; cancellation not yet stress-tested |
| IndexedDB Blob cache | Implemented; quota path reports failure, browser storage matrix pending |
| ComfyUI status/workflow/queue/history/output adapter | Implemented; live ComfyUI server not available for verification |
| Multi-track compositing preview | Not started |
| Full effects, transitions, captions, masks, keyframes UI | Not started |
| Rust native media engine / Windows desktop | Blocked by missing Rust toolchain and Windows build host |
| WebCodecs advanced decode / browser-native export | Not started |
| Cloud GPU and model manager | Not started |