# Third-party licence and distribution notes

- DESIGN CUT product direction: proprietary / closed-source. The media engine is independently implemented; Concat source/runtime components are not integrated.
- Concat archive: AGPL-3.0-or-later plus separate Free Licence terms and a commercial licence template. Not included in this application.
- Freefield archive: MIT licence. Its architecture and ComfyUI API workflow format were inspected; no Freefield source has been copied into DESIGN CUT. If source is adopted later, preserve the MIT copyright and permission notice. Each model, weight file, workflow, custom node and container image needs its own licence/security review.
- Caplabss archive: no licence file found; source is not integrated.
- CapCut installer archive: installer search scripts/URLs only; no CapCut source code included.
- FFmpeg: this workspace uses the system-installed FFmpeg binary, which reports --enable-gpl and includes GPL-enabled codecs such as libx264/libx265. DESIGN CUT does not bundle this binary. Do not redistribute this build with a proprietary desktop product without completing the applicable GPL/codec obligations. For closed-source distribution, evaluate an LGPL-compliant FFmpeg build, disable GPL components and audit every enabled codec and linked library. Codec patent/licensing obligations are separate from FFmpeg's copyright licence.
- Node.js and browser APIs are runtime dependencies. Produce an SBOM and preserve all notices for dependencies in release builds.