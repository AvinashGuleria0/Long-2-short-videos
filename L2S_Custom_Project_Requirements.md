# L2S — Personal AI Clipping & Video Editing Website
## Project Brief and Customization Requirements

**Purpose:** Use this document as the working specification for Antigravity (or another coding agent) to understand the existing project, preserve its current capabilities, and implement the requested upgrades.

---

## 1. Project identity and goal

- The current project/repository is **L2S (Long-to-Short)**.
- Current GitHub repository: https://github.com/AvinashGuleria0/Long-2-short-videos
- The user wants to turn this existing project into **their own personal AI video clipping and editing website**.
- Treat the existing L2S repository as the starting codebase. Do not replace it with the separate NeonClipping repository.
- Keep the existing long-video-to-short-video workflow working while adding the requested features.
- The website should have its own identity and branding (name, logo, visual style). The final name/logo have not yet been provided.
- The user wants a website, not merely a command-line script. Hosting/access requirements still need confirmation (see Open Questions).

## 2. Existing project — baseline from the supplied README

The supplied README describes L2S as a local web application powered by **Bun and Express**. It turns long-form videos into vertical 9:16 shorts and currently uses:

- **Video input:** YouTube downloads through `yt-dlp` (including `cookies.txt` support) and local video uploads.
- **Transcription:** Groq Whisper API (`whisper-large-v3-turbo`) or local `faster-whisper`, with word-level timestamps.
- **Clip segmentation/scoring:** Transcript chunks of approximately 20–90 seconds, scored heuristically using speaking rate, hooks, and engagement markers.
- **AI clip ranking:** Groq or local Ollama (README default: `qwen2.5:7b`).
- **Vertical framing:** OpenCV face detection and automatic cropping, plus manual pan/zoom controls.
- **Rendering:** FFmpeg renders vertical 9:16 MP4 clips with burned-in subtitles.
- **Diagnostics/demo:** Environment and dependency checks (`src/doctor.js`) and demo pipeline (`src/demo.js`).

### Existing setup described by the README

- Bun is recommended; Node.js v18+ is also listed.
- FFmpeg is required.
- `yt-dlp` is required for YouTube downloading.
- Python 3 is used for local faster-whisper and OpenCV features.
- Ollama is optional for local LLM ranking.
- Typical setup: `bun install`, `pip install -r scripts/requirements.txt`, configure `.env`, then `bun run dev`.
- The README's local UI address is `http://localhost:3000`.
- The README says rendered MP4s and subtitle files are saved in `output/`.
- Tests are run with `bun test`.

### Existing source layout described by the README

- `src/server.js` — Express + WebSocket backend.
- `src/pipeline.js` — download, transcription, chunking, ranking, and rendering orchestration.
- `src/downloader.js`, `src/uploader.js` — YouTube download and local uploads.
- `src/transcriber.js` — Groq Whisper and local faster-whisper integration.
- `src/chunker.js`, `src/scorer.js` — transcript segmentation and heuristic scoring.
- `src/llm.js`, `src/ranker.js` — Groq/Ollama AI ranking.
- `src/renderer.js`, `src/subtitles.js` — FFmpeg vertical cropping and subtitle burn-in.
- `src/auth.js`, `src/social.js`, `src/doctor.js`, `src/demo.js` — auth helpers, social utilities, diagnostics, demo mode.
- `scripts/auto_crop.py`, `scripts/face_detect.py`, `scripts/whisper_transcribe.py` — Python helpers.
- `public/index.html`, `public/style.css`, `public/app.js` — frontend.
- `output/` — generated clips and subtitle files.

**Important for the coding agent:** This baseline is taken from the supplied README, not from a fresh code audit. Inspect the actual repository and current implementation before editing. Do not assume every README-described feature is complete or working. Preserve working behavior and report any discrepancy.

---

## 3. Requested feature upgrades

### A. Fully free-position draggable subtitles

The user wants to move subtitles freely around the video, rather than being restricted to a fixed position or vertical-only movement.

Requirements:
- Allow dragging subtitles in **both horizontal (X) and vertical (Y) directions**.
- Allow placement anywhere within the 9:16 video frame: top, middle, bottom, and corners.
- Drag directly on the video preview with a mouse.
- Support touch dragging on touch-screen devices where practical.
- Show the subtitle at its new position immediately in the preview.
- Provide precise X/Y position controls as an alternative to dragging.
- Keep the text within the video frame by default; avoid accidentally dragging it completely off-screen.
- Save/persist the selected position with the clip/project or subtitle style settings.
- Ensure the final rendered MP4 uses the same position shown in the preview.
- Position should be expressed in a resolution-independent way (for example normalized coordinates or percentages), so it remains correct at different preview sizes and output resolutions.
- Include a reset-to-default position action.
- Undo/redo for position changes is desirable.

### B. Editable caption text

The user wants to edit generated captions, not just accept the transcription as-is.

Requirements:
- Let the user edit caption text after AI transcription.
- Support correcting spelling, changing words, adding/removing words, and rewriting a caption.
- Make it possible to edit individual caption segments and, where the existing data model supports it, individual words.
- Preserve or allow adjustment of timing when text is edited.
- Keep edits visible in the preview immediately.
- Ensure edited text is what gets burned into/exported with the final video.
- Do not silently overwrite manual edits when rerunning transcription or regeneration. Warn or provide a deliberate replace/reset action.

### C. Font library and caption styling

The user wants a broad selection of fonts with a range of styles comparable to the variety of fonts available in CapCut.

Requirements:
- Provide a searchable/browsable font library with a wide variety of styles, such as bold, modern, clean sans-serif, serif, condensed, display, handwritten, and cinematic styles.
- Do not claim to include every CapCut font or copy CapCut's proprietary/licensed font files. Use fonts that are legally redistributable, and respect each font's licence.
- Allow users to upload their own `.ttf` and `.otf` font files, subject to file validation and safe handling.
- Caption styling controls should include, where technically feasible:
  - Font family
  - Font size
  - Font weight / bold
  - Italic
  - Text colour
  - Outline/stroke colour and thickness
  - Shadow
  - Background/highlight colour and opacity
  - Alignment and line spacing
- Preview must reflect style changes.
- Exported video must match the preview as closely as possible.
- Make font selection and styling usable on desktop and mobile screens.

### D. AI video enhancer

Add an AI-assisted video enhancement area/tool to the website.

Requested capabilities:
- Upscaling options such as 480p to 720p, 720p to 1080p, and 1080p to 4K, **only where supported by the chosen processing model and source video**.
- Denoising / grain reduction.
- Sharpening and clarity enhancement.
- Frame-rate enhancement/interpolation, such as 30 FPS to 60 FPS, where supported.
- Colour and image adjustments, including brightness, contrast, and saturation.
- Face enhancement where suitable and technically supported.
- Before/after comparison preview.
- Export controls for output resolution, frame rate, and quality.
- Preserve audio and audio/video synchronization during enhancement.
- Do not promise that every low-quality source can be restored perfectly; show realistic processing limits.

Implementation considerations:
- Prefer a modular enhancement pipeline so models/backends can be swapped.
- Support local processing where practical, with optional cloud processing only if deliberately configured by the owner.
- Make hardware requirements clear. AI upscaling and frame interpolation may require a capable GPU, take significant time, or need optional model downloads.
- Do not make paid cloud services mandatory for the basic clipping workflow.
- Show progress, errors, and estimated/actual processing status.
- Keep the existing FFmpeg rendering workflow available as a fallback for ordinary rendering.

### E. Accurate AI Hinglish captions — Roman script only

This requirement is especially important and must be interpreted exactly:

**The user wants spoken Hindi/Hinglish represented using English/Roman letters, mixed naturally with English words. Do not output Hindi in Devanagari script by default.**

Example of desired output:
- Spoken audio: “Hello guys, aaj hum GTA 6 khelne wale hain.”
- Desired caption: `Hello guys aaj hum GTA 6 khelne vale hain`

Requirements:
- Default caption language/style: **Roman Hinglish (English alphabet only)**.
- Recognize Hindi speech and write it phonetically/naturally in Roman letters.
- Preserve English words, product/game names, and technical terms in English spelling.
- Handle mixed Hindi-English speech in the same sentence.
- Prefer consistent, natural Roman Hinglish spellings (examples: `aaj`, `hum`, `khelne`, `vale`, `hain`, `hai`); do not force every Hindi word into formal English translation.
- Do not automatically translate the Hindi meaning into English.
- Do not automatically convert Hindi speech into Devanagari.
- Add punctuation/capitalization where appropriate without changing the speaker's meaning.
- Preserve gaming vocabulary, names, slang, and common English phrases as accurately as possible.
- Provide manual editing because automatic speech recognition can make mistakes.
- Preserve word-level timestamps / synchronization where the transcription engine supports them.
- If a model or transcription provider cannot reliably produce Roman Hinglish, add a post-processing/conversion stage and allow manual correction. Do not claim perfect accuracy.
- The user has not requested a Devanagari output mode. Keep Roman Hinglish as the default and primary behavior.

---

## 4. Integrated editing workflow — desired experience

The intended workflow should feel like one coherent website:

1. User opens their personal L2S website.
2. User pastes a supported YouTube URL or uploads a local video.
3. The existing pipeline downloads/loads the source, transcribes it, finds candidate moments, scores/ranks clips, and creates vertical short candidates.
4. User reviews and selects clips.
5. User adjusts vertical framing using existing auto-crop/face detection and manual pan/zoom controls.
6. User edits caption text, with Roman Hinglish as the default for Hindi-English speech.
7. User chooses a font and caption styling.
8. User drags subtitles freely on the 9:16 preview or enters exact X/Y coordinates.
9. User optionally enhances the video (upscale, denoise, sharpen, frame interpolation, colour/face enhancement).
10. User previews the result.
11. User renders/exports the final MP4.
12. The exported video should match the preview: caption text, font, styling, position, framing, and selected enhancement settings.

The UI should make the distinction clear between:
- Clip generation / clip selection
- Clip editing / caption editing
- Video enhancement
- Final rendering / export

Do not overload the interface. Use a clear, intuitive editor layout.

---

## 5. Personal website, branding, and access

Confirmed:
- This should become the user's own personal website/product, based on their current L2S repository.
- It should have its own branding rather than retaining another project's identity by default.

Not yet decided:
- Final website/product name.
- Logo and colour theme.
- Whether the website should be publicly hosted with a URL or run only on the user's own PC.
- Whether access should be private to the owner or available to other users.
- Hosting provider/domain.
- Whether cloud processing is acceptable, and if so which provider/budget.

Do not expose the user's API keys or secrets in frontend code or commit them to GitHub. Keep secrets in environment variables and provide a safe `.env.example`.

If deployed publicly:
- Add proper authentication and authorization before exposing private video files or processing endpoints.
- Restrict upload size and file types; validate uploads.
- Protect against command injection and unsafe FFmpeg/yt-dlp arguments.
- Avoid exposing local filesystem paths or arbitrary file access.
- Add rate limits and resource limits for expensive processing.
- Make storage, privacy, retention, and deletion behavior explicit.
- Do not assume a local-only app is automatically safe to expose to the public internet.

---

## 6. Engineering and implementation instructions for Antigravity

1. **Inspect before changing:** Read the complete repository, package scripts, frontend, backend, rendering code, subtitle data structures, tests, and configuration.
2. **Use the current repository:** Work in `https://github.com/AvinashGuleria0/Long-2-short-videos`. Do not switch the project base to the separate NeonClipping repository.
3. **Establish a baseline:** Run the existing app and tests if possible. Record current behavior and any existing bugs before modifying it.
4. **Preserve existing features:** YouTube/local upload, transcription, clip segmentation/scoring, AI ranking, auto-crop, manual pan/zoom, subtitle rendering, diagnostics, and demo mode must not regress.
5. **Trace preview-to-export:** For every caption styling/position feature, identify how preview values reach the FFmpeg renderer. Use one shared source of truth for editor settings and export settings.
6. **Use normalized positions:** Store caption positions independently of preview pixel dimensions and map them consistently to output dimensions.
7. **Handle fonts safely:** Validate uploaded font formats, store them safely, and ensure FFmpeg can access the selected font at render time. Respect font licences.
8. **Keep AI providers configurable:** Preserve Groq/local Whisper and Groq/Ollama options where they already work. Keep credentials server-side.
9. **Make enhancement modular:** Isolate enhancement models and processing steps; provide a non-AI fallback and clear error handling.
10. **Avoid fake features:** Do not add UI controls that do nothing. Each control must be connected end-to-end and tested.
11. **Add tests:** Test subtitle text edits, position persistence, preview/export position consistency, font loading, Roman Hinglish output handling, and enhancement job failures/success paths where practical.
12. **Update documentation:** Update README/setup instructions, environment variable examples, dependency/model installation steps, troubleshooting, and feature documentation.
13. **Implement incrementally:** Prefer small working changes over a large untested rewrite. After each major feature, run tests and verify a rendered sample.
14. **Report honestly:** Identify features that are complete, partially implemented, blocked by hardware/model/licensing, or still need manual setup.

### Suggested implementation order

- Phase 0 — Repository audit, baseline run, tests, and architecture map.
- Phase 1 — Caption editor data model and fully free X/Y drag positioning; ensure preview/export consistency.
- Phase 2 — Direct caption text editing and persistence.
- Phase 3 — Font library, custom font upload, styling controls, and rendering support.
- Phase 4 — Roman Hinglish transcription/post-processing and accuracy evaluation with representative audio samples.
- Phase 5 — AI video enhancement pipeline and before/after preview.
- Phase 6 — Personal branding, responsive UI polish, security review, documentation, and deployment (after hosting choice is confirmed).

---

## 7. Acceptance criteria

The work should not be considered complete until these checks pass:

- [ ] Existing L2S workflow still accepts YouTube URLs and local video uploads.
- [ ] Existing transcription, clip candidate generation/ranking, framing, and export still work.
- [ ] A subtitle can be dragged freely left/right/up/down on the 9:16 preview.
- [ ] The subtitle stays within the frame unless the user deliberately changes boundary behavior.
- [ ] The selected X/Y position persists after changing editor panels or reopening the clip/project, as applicable.
- [ ] The rendered MP4 places the subtitle in the same location as the preview.
- [ ] The user can edit generated caption text and export the edited text.
- [ ] Font choices include a broad selection of legally usable font families.
- [ ] The user can upload and use a valid `.ttf` or `.otf` font.
- [ ] Caption size, colour, weight, outline, shadow, and background settings appear correctly in preview and export.
- [ ] Hindi-English mixed speech is output in Roman Hinglish by default, not Devanagari.
- [ ] English words, names, and gaming terms are preserved accurately as far as the transcription system allows.
- [ ] AI enhancement options only appear as available when the required model/backend is installed and supported.
- [ ] Before/after preview and final export use the selected enhancement settings.
- [ ] Audio remains synchronized after enhancement.
- [ ] UI reports processing errors instead of silently failing.
- [ ] Documentation accurately describes setup, dependencies, model downloads, hardware requirements, and limitations.

---

## 8. Open questions for the owner

Do not block the repository audit or local feature development on these questions. Ask the owner when the relevant stage is reached.

1. What is the final personal website name?
2. What logo, colour palette, and visual style should be used?
3. Should the site be local-only on the owner's PC, or publicly hosted with a URL?
4. If hosted, should it be private behind login, or open for other users?
5. What hardware is available for local AI enhancement (CPU/GPU and GPU model)?
6. Is optional paid cloud AI processing acceptable, or should all processing remain local/free?
7. Which languages/accents should Roman Hinglish transcription be tested against? The required default output remains Roman Hinglish.

---

## 9. Source of truth and scope notes

- **Current project baseline:** User-supplied `README.md` for the L2S repository and the repository URL above.
- **User-requested changes:** Requirements explicitly stated in the conversation and consolidated in Section 3.
- **Separate reference project:** NeonClipping (`https://github.com/iamajmeena/neonclipping`) was previously shared as a reference, but the user has now identified L2S (`https://github.com/AvinashGuleria0/Long-2-short-videos`) as their current repository. L2S is the implementation base unless the owner explicitly changes that decision.
- The README describes the intended/current project architecture, but the coding agent must inspect the live source before assuming exact implementation details.
- The user asked for a personal website and a summary/specification file to paste into Antigravity. This document is a requirements brief, not a claim that any code changes have already been made.
