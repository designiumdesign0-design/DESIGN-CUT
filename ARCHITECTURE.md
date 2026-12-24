# Architecture

DESIGN CUT is proprietary and uses an independently developed media engine. Concat is excluded as a source/runtime dependency. The shared versioned project model is renderer-neutral; UI code must not assemble FFmpeg commands. Preview and export must eventually consume identical timeline semantics.

Intended boundaries: Web/Windows UI -> Project Core -> engine-neutral edit plan -> native media engine. AI requests use a separate workflow service -> local/cloud workers. Unsupported project data must never be silently discarded.

Project v1 stores settings, typed tracks, asset metadata and clips with timeline/source ranges, transform, speed, volume, effects and keyframe placeholders. Schema migrations, transitions, masks, nested sequences, audio routing and color management remain future work.