# L2S (Long-to-Short) — AI-Powered YouTube → Viral Shorts

> Turn long-form videos into viral-ready vertical shorts, entirely on your local machine. Free, no cloud restrictions.

L2S is a local web application powered by **Bun** and **Express** that turns long-form videos into vertical 9:16 shorts. It combines **Groq** (or local **faster-whisper**) for transcription, **Groq** (or local **Ollama**) for AI virality ranking, **OpenCV** for face detection and auto-cropping, and **FFmpeg** for rendering with burned-in subtitles.

---

## Features

- **Download & Upload**: Pulls videos from YouTube using `yt-dlp` with automatic JS runtime detection (`deno`/`node`/`bun` + `--remote-components ejs:github`), multi-tier client & browser-cookie fallbacks, and local video file uploads.
- **YouTube Cookie Manager (UI)**: Built-in **🍪 Cookies** modal in the header to paste cookies in either **JSON** (e.g., Cookie-Editor) or **Netscape** format, with automatic conversion, login-cookie detection, and temp-copy isolation so `yt-dlp` never overwrites your saved `cookies.txt`.
- **Dashboard Redirect & Navigation**: Unknown non-API URLs automatically redirect back to the main dashboard (`/`), and OAuth callback pages include a **Navigate Back to Dashboard** button.
- **Transcribe**: Uses the Groq Whisper API (`whisper-large-v3-turbo`) or a local `faster-whisper` Python fallback for word-level timestamps.
- **Chunk & Score**: Automatically segments transcripts into 20–90 second clips and scores them heuristically based on speaking rate, hooks, and engagement markers.
- **AI Ranking**: Evaluates and ranks top clip candidates using **Groq** or a local **Ollama** model (`qwen2.5:7b` by default).
- **Auto-Crop & Face Detection**: Uses OpenCV (`scripts/auto_crop.py`, `scripts/face_detect.py`) for smart vertical framing alongside manual pan/zoom controls.
- **Render & Subtitles**: Generates final 9:16 MP4 clips with customizable burned-in subtitles using `FFmpeg`.
- **Diagnostics & Demo Mode**: Built-in environment/dependency checks (`src/doctor.js`) and demo pipeline support (`src/demo.js`).

---

## Prerequisites

Make sure the following are installed and available on your system `PATH`:

- **[Bun](https://bun.sh/)** (recommended runtime for `dev`, `start`, and `test`) or **Node.js** (v18+)
- **FFmpeg** (required for video processing and subtitle rendering)
- **yt-dlp** (required for downloading YouTube videos)
- **Python 3** (required for local `faster-whisper` transcription and OpenCV auto-crop/face detection)
- **Ollama** *(optional)* — required only if using local LLM ranking (`LLM_PROVIDER=ollama`)

---

## Installation & Setup

1. **Install JavaScript dependencies:**
   ```bash
   bun install
   ```

2. **Install Python dependencies** *(for auto-crop, face detection, and local Whisper)*:
   ```bash
   pip install -r scripts/requirements.txt
   ```

3. **Configure environment variables:**
   Copy `.env.example` to `.env` and update the values as needed:
   ```env
   PORT=3000

   # LLM Configuration: 'groq' or 'ollama'
   LLM_PROVIDER=groq
   GROQ_API_KEY=your_groq_api_key_here
   GROQ_MODEL=openai/gpt-oss-20b

   # Whisper Configuration: 'groq' or 'local'
   WHISPER_PROVIDER=groq
   WHISPER_MODEL=whisper-large-v3-turbo

   # Local Ollama Fallback / Settings
   OLLAMA_URL=http://localhost:11434
   OLLAMA_MODEL=qwen2.5:7b
   ```

4. **Start the local server:**
   ```bash
   bun run dev
   ```
   On Windows, you can also launch the app using `start.bat` or `start.ps1`.

5. **Open the Web UI:**
   Navigate to `http://localhost:3000` in your browser.

---

## How to Use

1. **Input**: Paste a YouTube URL or upload a local video file in the web interface.
2. **Process**: L2S downloads/loads the video, transcribes the audio, and chunks it into candidate clips.
3. **Review**: Inspect the AI-ranked clips and select the ones you want to export.
4. **Edit**: Adjust framing (auto-crop or manual pan/zoom) and choose your subtitle style.
5. **Render**: Render your final vertical shorts. Output MP4s and subtitle files are saved in the `output/` directory.

### YouTube Cookies (Optional — Bot-Check Bypass & HD/4K)
If YouTube asks to confirm you're not a bot or restricts HD/4K formats:
1. Click **🍪 Cookies** in the top-right header of the web UI.
2. Open YouTube in an **Incognito / Private** browser window, sign in, and export cookies as **JSON** (e.g., via *Cookie-Editor*) or **Netscape** (e.g., via *Get cookies.txt LOCALLY*).
3. Paste the cookies into the modal, click **Save Cookies**, and close the incognito window without logging out.

---

## Testing

Run the test suite with Bun:
```bash
bun test
```

---

## Project Structure

- `src/`
  - `server.js`: Main Express + WebSocket backend server.
  - `pipeline.js`: Orchestrates download, transcription, chunking, ranking, and rendering.
  - `downloader.js` / `uploader.js`: YouTube downloading (`yt-dlp` with multi-tier client/cookie fallbacks) and local file uploads.
  - `cookies.js`: JSON/Netscape cookie converter, JS runtime & EJS detection, and temporary cookie-file isolation.
  - `transcriber.js`: Groq Whisper API and local `faster-whisper` integration.
  - `chunker.js` / `scorer.js`: Transcript segmentation and heuristic engagement scoring.
  - `llm.js` / `ranker.js`: Groq and Ollama LLM integration for virality ranking.
  - `renderer.js` / `subtitles.js`: FFmpeg vertical cropping and subtitle burn-in.
  - `auth.js` / `social.js` / `doctor.js` / `demo.js`: Auth helpers, social utilities, system diagnostics, and demo mode.
- `scripts/`
  - `auto_crop.py` / `face_detect.py`: OpenCV-based face detection and smart vertical cropping.
  - `whisper_transcribe.py`: Local `faster-whisper` transcription script.
  - `requirements.txt`: Python dependencies.
- `public/`: Frontend web interface (`index.html`, `style.css`, `app.js`).
- `output/`: Final rendered vertical shorts and subtitle files.
- `start.bat` / `start.ps1`: Windows startup scripts.
