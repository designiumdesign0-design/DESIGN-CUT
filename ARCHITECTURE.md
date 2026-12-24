# Architecture

## Current runtime

    Browser UI
      - HTMLVideoElement preview + IndexedDB Blob cache
      - versioned Project Core (shared JSON model / integer ticks)
      - HTTP API
            MediaStore -> managed filesystem + metadata index + FFprobe
            RenderEngine -> FFmpeg subprocess + progress/cancel/status
            ProjectStore -> atomic project JSON files
            ComfyUI adapter -> configured ComfyUI HTTP API

The local Node server is the web application's media authority. Uploads are streamed to a temporary file, hashed, probed, and atomically moved into the managed media directory. Media is addressed by stable asset ID, never by a persisted object URL. Browser IndexedDB keeps a Blob cache; server storage is the durable source used by playback and export.

## Project time model

Project v1 uses a one-million-tick-per-second integer timebase. Clip positions, source in-points and durations also carry integer tick strings to avoid JSON BigInt limitations. Frame conversion accepts rational frame rates such as 30000/1001; audio sample conversion uses integer arithmetic. Existing numeric seconds remain for UI/API compatibility. The current renderer reads numeric seconds, so a future engine migration must use tick fields as canonical and define variable-frame-rate semantics explicitly.

## Render boundary

The UI submits a validated project and export settings to /api/render; it never constructs FFmpeg command strings. RenderEngine resolves stable asset IDs through MediaStore, builds a filter graph, starts FFmpeg with argument arrays (not a shell), reports real progress, supports cancellation and only exposes a download after a non-empty output file is produced. Current MP4 export covers basic video clips, audio tracks and embedded clip audio. Unsupported effects/transitions/text are not silently claimed as rendered.

## AI boundary

COMFYUI_URL is server-side configuration. The adapter calls ComfyUI system_stats, prompt, queue, history and view endpoints. Workflow JSON is submitted as-is; ComfyUI owns execution and model availability. Freefield was inspected as an MIT-licensed ComfyUI workflow application and informs the API-format workflow approach, but its source code is not copied into this repository. Model weights, custom nodes and workflow licences require separate review.

## Desktop direction

The product remains closed-source/proprietary and uses an independently developed engine. Concat is not a source or runtime dependency. A future Windows app can wrap the same Project Core with a Rust native engine, but the Rust toolchain could not be installed in this restricted environment because DNS resolution for the official rustup host failed. No native Rust code is claimed as built.

## Persistence and recovery

- Media files: .designcut-data/media/
- Asset index: .designcut-data/media-index.json (atomic temp-file rename)
- Projects: .designcut-data/projects/<project-id>.json (atomic temp-file rename)
- Thumbnails and render outputs: .designcut-data/thumbnails/ and .designcut-data/renders/
- Browser cache: IndexedDB database design-cut-media (Blob, project and generation stores)

Back up .designcut-data/ to preserve a local project library. A project references stable media asset IDs; if media is missing, relink it with the same asset ID.