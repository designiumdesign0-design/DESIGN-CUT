# Testing

## Automated checks

    npm run check
    npm test

Expected in the development environment: syntax checks pass and 12 Node tests pass. The integration test creates a synthetic source video with FFmpeg, then exercises HTTP upload, FFprobe metadata, SHA-256 duplicate detection, byte-range streaming, JPEG thumbnail generation, project persistence, actual FFmpeg rendering, output download and FFprobe validation. It also relinks a replacement media file while preserving its asset ID, restarts the server, and checks that the media and project remain available.

The frame/time tests cover integer tick conversion, common integer frame rates, 30000/1001 rational frame rate and audio sample timestamps.

## Browser E2E

Requires Chromium, Python 3 and Python Playwright. Run:

    CHROMIUM_PATH=/usr/bin/chromium DESIGNCUT_BROWSER_E2E=1 npm test

The browser test creates a project, imports a real generated MP4, waits for HTML video metadata, plays and seeks, splits a clip, saves, returns home, reopens the saved project, exports via FFmpeg and downloads the resulting MP4. In the shared development container, Chromium's managed URLBlocklist initially blocked all local URLs; the browser E2E was run after temporarily removing that policy block and restoring the original policy afterwards.

## External services / platform checks still required

- Install and verify stable Rust/Cargo on a network-enabled Windows development machine; then run cargo check on the native engine workspace once created.
- Connect a real local ComfyUI server, test system_stats, submit a known API-format workflow, poll queue/history and retrieve its output.
- Test large media uploads and IndexedDB quota handling across Chrome, Edge and Firefox.
- Test cancellation under long renders, multi-track audio/video combinations, variable-frame-rate footage, malformed media and missing-file relinking.
- Build and test the Windows desktop package on Windows with MSVC Build Tools and WebView2.

Do not interpret an API route or UI control as a passed external integration test.