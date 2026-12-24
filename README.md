# DESIGN CUT

DESIGN CUT is a proprietary video editing and AI creation application under active development.

## Repository status

The current GitHub development branch contains the Phase 2 architecture and licensing documents. The next media-foundation source snapshot was implemented and tested in a separate development workspace, but has not yet been synced into this branch. Do not infer that media storage, FFmpeg rendering or ComfyUI adapter files are already present in this repository.

## Media-foundation snapshot

A separate source archive is available in this conversation. It includes the Node.js media server, filesystem media store, FFmpeg render engine, shared integer-tick project core, browser IndexedDB cache, HTML video preview, ComfyUI adapter, tests and updated documentation.

The snapshot requires Node.js 22.6+, FFmpeg and FFprobe on PATH. Run npm run dev after applying the archive. See README and TESTING files inside the archive for setup and test commands.

## Product and licence direction

DESIGN CUT is proprietary / closed-source with an independently developed media engine. Concat is not included as a source or runtime dependency. Freefield was audited as an MIT-licensed ComfyUI workflow reference; its source is not copied into the current branch.