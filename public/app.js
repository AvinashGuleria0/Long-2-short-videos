// ═══════════════════════════════════════════
// SKATE v2 — Frontend Logic (Overhauled)
// ═══════════════════════════════════════════

// ─── DOM Elements ────────────────────────────
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const els = {
  // Hero / Input
  heroSection: $('#hero-section'),
  form: $('#process-form'),
  sourceInput: $('#source-input'),
  genreSelect: $('#genre-select'),
  qualitySelect: $('#quality-select'),
  generateBtn: $('#generate-btn'),
  stopBtn: $('#stop-btn'),
  inputHint: $('#input-hint'),
  // Save Path
  savePathInput: $('#save-path-input'),
  savePathSet: $('#save-path-set'),
  // Video Info
  videoInfoCard: $('#video-info-card'),
  videoThumb: $('#video-thumb'),
  videoTitle: $('#video-title'),
  videoChannel: $('#video-channel'),
  videoDuration: $('#video-duration'),
  videoViews: $('#video-views'),
  videoInfoClose: $('#video-info-close'),
  // Workspace
  workspaceSection: $('#workspace-section'),
  workspaceVideoContainer: $('#workspace-video-container'),
  workspaceVideoPlaceholder: $('#workspace-video-placeholder'),
  workspaceYtIframe: $('#workspace-yt-iframe'),
  workspaceLocalVideo: $('#workspace-local-video'),
  // Pipeline
  pipelineSection: $('#pipeline-section'),
  pipelineTimer: $('#pipeline-timer'),
  terminal: $('#terminal'),
  clearTerminal: $('#clear-terminal'),
  // Review
  reviewSection: $('#review-section'),
  reviewGrid: $('#review-grid'),
  reviewLanguage: $('#review-language'),
  selectAllBtn: $('#select-all-btn'),
  renderSelectedBtn: $('#render-selected-btn'),
  selectedCount: $('#selected-count'),
  // Results
  resultsSection: $('#results-section'),
  resultsList: $('#results-list'),
  downloadZipBtn: $('#download-zip-btn'),
  newVideoBtn: $('#new-video-btn'),
  // Header Models
  headerLlmSelect: $('#header-llm-select'),
  headerWhisperSelect: $('#header-whisper-select'),
  // Status
  statusSection: $('#status-section'),
  statusGrid: $('#status-grid'),
  recheckBtn: $('#recheck-deps'),
  statusHint: $('#status-hint'),
  // Header
  connectionDot: $('#connection-dot'),
  connectionText: $('#connection-text'),
  cookiesBtn: $('#cookies-btn'),
  cookiesBtnText: $('#cookies-btn-text'),
  cookiesModal: $('#cookies-modal'),
  cookiesCloseBtn: $('#cookies-close'),
  cookiesCancelBtn: $('#cookies-cancel'),
  cookiesSaveBtn: $('#cookies-save'),
  cookiesClearBtn: $('#cookies-clear'),
  cookiesInput: $('#cookies-input'),
  cookiesStatusBanner: $('#cookies-status-banner'),
  // Toast
  toastContainer: $('#toast-container'),
  // Editor Modal
  editorModal: $('#editor-modal'),
  editorCloseBtn: $('#editor-close'),
  editorCancelBtn: $('#editor-cancel'),
  editorSaveBtn: $('#editor-save'),
  editorVideo: $('#editor-video'),
  editorCanvasContainer: $('#editor-canvas-container'),
  editorSubtitleOverlay: $('#editor-subtitle-overlay'),
  editorSubXRange: $('#editor-sub-x-range'),
  editorSubXNum: $('#editor-sub-x-num'),
  editorSubYRange: $('#editor-sub-y-range'),
  editorSubYNum: $('#editor-sub-y-num'),
  editorValSubPos: $('#editor-val-subpos'),
  editorSubUndo: $('#editor-sub-undo'),
  editorSubRedo: $('#editor-sub-redo'),
  editorSubReset: $('#editor-sub-reset'),
  editorCaptionList: $('#editor-caption-list'),
  editorCaptionEditedBadge: $('#editor-caption-edited-badge'),
  editorCaptionAdd: $('#editor-caption-add'),
  editorCaptionReset: $('#editor-caption-reset'),
  editorCaptionPresets: $('#editor-caption-presets'),
  editorFontUploadBtn: $('#editor-font-upload-btn'),
  editorFontUploadInput: $('#editor-font-upload-input'),
  editorFontSearch: $('#editor-font-search'),
  editorFontCategory: $('#editor-font-category'),
  editorFontList: $('#editor-font-list'),
  editorSubSize: $('#editor-sub-size'),
  editorValSubSize: $('#editor-val-sub-size'),
  editorSubBold: $('#editor-sub-bold'),
  editorSubItalic: $('#editor-sub-italic'),
  editorSubAlignGroup: $('#editor-sub-align-group'),
  editorSubColor: $('#editor-sub-color'),
  editorSubHighlight: $('#editor-sub-highlight'),
  editorSubOutlineColor: $('#editor-sub-outline-color'),
  editorSubBgColor: $('#editor-sub-bg-color'),
  editorSubOutlineWidth: $('#editor-sub-outline-width'),
  editorValSubOutline: $('#editor-val-sub-outline'),
  editorSubShadow: $('#editor-sub-shadow'),
  editorValSubShadow: $('#editor-val-sub-shadow'),
  editorSubBgOpacity: $('#editor-sub-bg-opacity'),
  editorValSubBgOpacity: $('#editor-val-sub-bg-opacity'),
  editorSubSpacing: $('#editor-sub-spacing'),
  editorValSubSpacing: $('#editor-val-sub-spacing'),
  editorCompareToggle: $('#editor-compare-toggle'),
  editorEnhanceCaps: $('#editor-enhance-caps'),
  editorEnhanceDenoise: $('#editor-enhance-denoise'),
  editorValDenoise: $('#editor-val-denoise'),
  editorEnhanceSharpen: $('#editor-enhance-sharpen'),
  editorValEnhanceSharpen: $('#editor-val-enhance-sharpen'),
  editorEnhanceFps: $('#editor-enhance-fps'),
  editorEnhanceQuality: $('#editor-enhance-quality'),
  editorEnhanceInterp: $('#editor-enhance-interp'),
  editorEnhanceAiUpscale: $('#editor-enhance-ai-upscale'),
  editorAiUpscaleStatus: $('#editor-ai-upscale-status'),
  editorEnhanceAiFace: $('#editor-enhance-ai-face'),
  editorAiFaceStatus: $('#editor-ai-face-status'),
  editorPlayToggle: $('#editor-play-toggle'),
  editorZoomReset: $('#editor-zoom-reset'),
  editorColorReset: $('#editor-color-reset'),
  editorCaptionDefault: $('#editor-caption-default'),
  editorAiUpscaleGuide: $('#editor-ai-upscale-guide'),
  editorAiFaceGuide: $('#editor-ai-face-guide'),
  aiInstallModal: $('#ai-install-modal'),
  aiInstallClose: $('#ai-install-close'),
  aiInstallDone: $('#ai-install-done'),
  aiInstallRecheck: $('#ai-install-recheck'),
  editorStart: $('#editor-start'),
  editorEnd: $('#editor-end'),
  editorZoom: $('#editor-zoom'),
  editorExposure: $('#editor-exposure'),
  editorContrast: $('#editor-contrast'),
  editorSaturation: $('#editor-saturation'),
  editorSharpen: $('#editor-sharpen'),
  editorCaptionsToggle: $('#editor-captions-toggle'),
  editorValLength: $('#editor-val-length'),
  editorValZoom: $('#editor-val-zoom'),
  editorValExposure: $('#editor-val-exposure'),
  editorValContrast: $('#editor-val-contrast'),
  editorValSaturation: $('#editor-val-saturation'),
  editorValSharpen: $('#editor-val-sharpen'),
  editorValRatio: $('#editor-val-ratio'),
  editorValCaptions: $('#editor-val-captions'),
  // Volume Controls
  volumeToggle: $('#volume-toggle'),
  volumeSlider: $('#volume-slider'),
  // Ratio & Quality Selector
  ratioSelector: $('#ratio-selector'),
  editorQualitySelect: $('#editor-quality-select'),
  // Advanced Options (now in workspace)
  advDescription: $('#adv-description'),
  timestampRows: $('#timestamp-rows'),
  btnAddTs: $('#btn-add-ts'),
  // Publish Section
  publishSection: $('#publish-section'),
  btnConnectIg: $('#btn-connect-ig'),
  btnConnectYt: $('#btn-connect-yt'),
  igStatus: $('#ig-status'),
  ytStatus: $('#yt-status'),
  btnPublish: $('#btn-publish'),
};

// ─── State ───────────────────────────────────
let selectedClips = new Set();
let allClips = [];
let renderedFiles = [];
let pipelineTimerInterval = null;
let pipelineStartTime = null;
let detectedLanguage = 'unknown';
let videoInfoTimeout = null;
let currentEditorRatio = '1:1';
let editorReRenderIndex = -1;
let customOutputDir = '';
let currentVideoTitle = '';

// ─── WebSocket ───────────────────────────────
let socket = null;
let reconnectTimeout = null;

function connectWebSocket() {
  socket = new WebSocket(`ws://${window.location.host}/ws`);

  socket.onopen = () => {
    els.connectionDot.className = 'status-dot connected';
    els.connectionText.textContent = 'Connected';
  };

  socket.onclose = () => {
    els.connectionDot.className = 'status-dot disconnected';
    els.connectionText.textContent = 'Disconnected';
    clearTimeout(reconnectTimeout);
    reconnectTimeout = setTimeout(connectWebSocket, 3000);
  };

  socket.onerror = () => {
    els.connectionDot.className = 'status-dot disconnected';
    els.connectionText.textContent = 'Error';
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    handleMessage(data);
  };
}

connectWebSocket();

// ─── Message Handler ─────────────────────────
function handleMessage(data) {
  switch (data.type) {
    case 'log':
      appendLog(data.msg, data.level || 'info');
      break;

    case 'step':
      updateStep(data.step, data.status);
      // When download completes, switch to local video
      if (data.step === 'download' && data.status === 'done') {
        switchToLocalVideo();
      }
      break;

    case 'language':
      detectedLanguage = data.language || 'unknown';
      break;

    case 'clips_ready':
      allClips = data.clips || [];
      saveWorkspaceState();
      detectedLanguage = data.language || detectedLanguage;
      showReviewSection(allClips);
      break;

    case 'render_done':
      renderedFiles = data.files || [];
      showResultsSection(renderedFiles);
      saveWorkspaceState();
      break;

    case 're_render_done': {
      const { clipIndex, fileUrl } = data;
      if (fileUrl && clipIndex >= 0) {
        if (renderedFiles[clipIndex]) {
          renderedFiles[clipIndex] = fileUrl;
        }
        const resultCard = els.resultsList.querySelector(`[data-result-index="${clipIndex}"]`);
        if (resultCard) {
          const videoEl = resultCard.querySelector('video');
          if (videoEl) {
            videoEl.src = `${fileUrl}?t=${Date.now()}`;
          }
        }
        showToast(`Clip ${clipIndex + 1} re-rendered!`, 'success');
        appendLog(`✅ Clip ${clipIndex + 1} re-rendered successfully`, 'success');
      }
      break;
    }

    case 'done':
      stopTimer();
      setProcessingState(false);
      break;

    case 'stopped':
      stopTimer();
      setProcessingState(false);
      appendLog('Pipeline stopped.', 'warning');
      showToast('Pipeline cancelled', 'info');
      break;

    case 'error':
      appendLog(`Error: ${data.msg}`, 'error');
      setProcessingState(false);
      stopTimer();
      if (data.step) updateStep(data.step, 'error');
      showToast('Pipeline error occurred', 'error');
      break;

    case 'connection_update': {
      const { platform, connected, username } = data;
      if (connected) {
        setPlatformConnected(platform, username);
      } else {
        setPlatformDisconnected(platform);
      }
      break;
    }

    case 'publish_progress': {
      const { clipIndex, total, status, result } = data;
      updatePublishProgress(clipIndex, total, status, result);
      break;
    }

    case 'publish_done': {
      const { summary } = data;
      els.btnPublish.disabled = false;
      els.btnPublish.classList.remove('loading');
      updatePublishButton();
      if (summary) {
        if (summary.success > 0) {
          showToast(`Published ${summary.success} clip(s) successfully!`, 'success');
        } else {
          showToast(`Publishing completed with ${summary.failed} failure(s)`, 'error');
        }
      }
      break;
    }
  }
}

// ─── Terminal Logging ────────────────────────
function appendLog(msg, level = 'info') {
  const line = document.createElement('div');
  line.className = `terminal-line terminal-${level}`;
  line.textContent = msg;
  els.terminal.appendChild(line);
  els.terminal.scrollTop = els.terminal.scrollHeight;
}

els.clearTerminal.addEventListener('click', () => {
  els.terminal.innerHTML = '<div class="terminal-line terminal-muted">Terminal cleared.</div>';
});

// ─── Pipeline Steps ──────────────────────────
function updateStep(stepId, status) {
  const stepEl = $(`.step[data-step="${stepId}"]`);
  if (!stepEl) return;

  stepEl.classList.remove('active', 'done', 'error');
  stepEl.classList.add(status);

  const statusText = stepEl.querySelector('.step-status');
  const labels = { active: 'PROCESSING', done: 'COMPLETED', error: 'FAILED' };
  statusText.textContent = labels[status] || 'WAITING';
}

function resetSteps() {
  $$('.step').forEach(el => {
    el.classList.remove('active', 'done', 'error');
    el.querySelector('.step-status').textContent = 'WAITING';
  });
}

// ─── Timer ───────────────────────────────────
function startTimer() {
  pipelineStartTime = Date.now();
  els.pipelineTimer.textContent = '00:00';
  clearInterval(pipelineTimerInterval);
  pipelineTimerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - pipelineStartTime) / 1000);
    const mins = String(Math.floor(elapsed / 60)).padStart(2, '0');
    const secs = String(elapsed % 60).padStart(2, '0');
    els.pipelineTimer.textContent = `${mins}:${secs}`;
  }, 1000);
}

function stopTimer() {
  clearInterval(pipelineTimerInterval);
}

// ─── Processing State ────────────────────────
function setProcessingState(isProcessing) {
  if (isProcessing) {
    els.generateBtn.classList.add('hidden');
    els.stopBtn.classList.add('visible');
    els.sourceInput.disabled = true;
    els.genreSelect.disabled = true;
  } else {
    els.generateBtn.classList.remove('hidden');
    els.stopBtn.classList.remove('visible');
    els.sourceInput.disabled = false;
    els.genreSelect.disabled = false;
  }
}

// ─── Save Path ───────────────────────────────
els.savePathSet.addEventListener('click', async () => {
  const dirPath = els.savePathInput.value.trim();
  if (!dirPath) return;

  try {
    const res = await fetch('/api/set-output-dir', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dirPath }),
    });
    const data = await res.json();
    if (data.success) {
      customOutputDir = data.path;
      els.savePathInput.value = data.path;
      showToast(`Save path set: ${data.path}`, 'success');
    } else {
      showToast(data.error || 'Invalid path', 'error');
    }
  } catch (err) {
    showToast('Failed to set save path', 'error');
  }
});

// ─── Video Info Fetch & Workspace ────────────
els.sourceInput.addEventListener('input', () => {
  clearTimeout(videoInfoTimeout);
  const url = els.sourceInput.value.trim();

  if (!url || !isYouTubeUrl(url)) {
    return;
  }

  videoInfoTimeout = setTimeout(() => {
    fetchVideoInfo(url);
    showWorkspaceWithEmbed(url);
  }, 800);
});

// Also handle paste event for instant response
els.sourceInput.addEventListener('paste', (e) => {
  setTimeout(() => {
    const url = els.sourceInput.value.trim();
    if (url && isYouTubeUrl(url)) {
      fetchVideoInfo(url);
      showWorkspaceWithEmbed(url);
    }
  }, 100);
});

function isYouTubeUrl(url) {
  return /^https?:\/\/(www\.)?(youtube\.com|youtu\.be|m\.youtube\.com)/.test(url);
}

function extractYouTubeVideoId(url) {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

function showWorkspaceWithEmbed(url) {
  els.workspaceSection.classList.add('visible');

  const videoId = extractYouTubeVideoId(url);
  if (videoId) {
    // Show YouTube embed
    els.workspaceVideoPlaceholder.style.display = 'none';
    els.workspaceLocalVideo.style.display = 'none';
    els.workspaceYtIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=0&rel=0&modestbranding=1`;
    els.workspaceYtIframe.style.display = 'block';
  }
}

function switchToLocalVideo() {
  // After pipeline download, switch from iframe to local video
  els.workspaceYtIframe.style.display = 'none';
  els.workspaceYtIframe.src = '';
  els.workspaceLocalVideo.src = '/api/raw_video';
  els.workspaceLocalVideo.style.display = 'block';
  els.workspaceVideoPlaceholder.style.display = 'none';
}

async function fetchVideoInfo(url) {
  try {
    const res = await fetch('/api/video-info', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url }),
    });

    if (!res.ok) return;
    const info = await res.json();

    currentVideoTitle = info.title || 'Unknown';
    els.videoThumb.src = info.thumbnail || '';
    els.videoTitle.textContent = info.title || 'Unknown';
    els.videoChannel.textContent = info.channel || '';
    els.videoDuration.textContent = formatDuration(info.duration || 0);
    els.videoViews.textContent = info.viewCount ? `${formatNumber(info.viewCount)} views` : '';
    els.videoInfoCard.classList.add('visible');
  } catch (e) {
    // Silently fail — video info is optional
  }
}

els.videoInfoClose.addEventListener('click', () => {
  els.videoInfoCard.classList.remove('visible');
});

// ─── Form Submit (Generate) ──────────────────
els.generateBtn.addEventListener('click', async (e) => {
  e.preventDefault();
  const source = els.sourceInput.value.trim();
  const genre = els.genreSelect.value;

  if (!source) return;

  // Collect advanced options
  const description = els.advDescription.value.trim();
  const timestamps = getTimestamps();
  
  let clipMode = document.querySelector('input[name="clip-mode"]:checked')?.value || 'add';
  if (timestamps.length > 0 && !description) {
    clipMode = 'only';
    const onlyRadio = document.querySelector('input[name="clip-mode"][value="only"]');
    if (onlyRadio) onlyRadio.checked = true;
  }

  // Reset UI
  setProcessingState(true);
  resetSteps();
  els.terminal.innerHTML = '';
  els.reviewSection.classList.remove('visible');
  els.resultsSection.classList.remove('visible');
  els.publishSection.classList.remove('visible');
  els.pipelineSection.classList.add('visible');
  selectedClips.clear();
  allClips = [];
  renderedFiles = [];

  startTimer();

  // Collect model and quality preferences
  const [llmProvider, llmModel] = (els.headerLlmSelect?.value || 'groq:openai/gpt-oss-20b').split(':');
  const [whisperProvider, whisperModel] = (els.headerWhisperSelect?.value || 'groq:whisper-large-v3-turbo').split(':');
  const quality = els.qualitySelect?.value || '1080p';

  try {
    const res = await fetch('/api/process', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source,
        genre,
        quality,
        description,
        timestamps,
        clipMode,
        llmProvider,
        llmModel,
        whisperProvider,
        whisperModel,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to start pipeline');
    }
  } catch (err) {
    appendLog(`Failed to start: ${err.message}`, 'error');
    setProcessingState(false);
    stopTimer();
    showToast(err.message, 'error');
  }
});

// Prevent form default submit
els.form.addEventListener('submit', (e) => {
  e.preventDefault();
  els.generateBtn.click();
});

// ─── Stop Pipeline ───────────────────────────
els.stopBtn.addEventListener('click', async () => {
  try {
    await fetch('/api/stop', { method: 'POST' });
  } catch (e) {
    appendLog('Failed to stop pipeline', 'error');
  }
});

// ─── Review Section ──────────────────────────
function showReviewSection(clips) {
  els.reviewSection.classList.add('visible');
  els.reviewGrid.innerHTML = '';
  selectedClips.clear();

  // Language badge
  if (detectedLanguage && detectedLanguage !== 'unknown') {
    els.reviewLanguage.innerHTML = `<span class="language-badge">🌐 ${detectedLanguage}</span>`;
  }

  // Auto-select all clips
  clips.forEach((_, i) => selectedClips.add(i));

  clips.forEach((clip, i) => {
    const card = document.createElement('div');
    card.className = 'clip-card selected';
    card.innerHTML = `
      <div class="clip-card-header">
        <div class="clip-card-badges">
          <span class="badge badge-score">★ ${clip.score || 0}</span>
          <span class="badge badge-duration">${clip.duration || 0}s</span>
          ${clip.language && clip.language !== 'unknown' ? `<span class="badge badge-lang">${clip.language}</span>` : ''}
          ${clip.source === 'description' ? '<span class="badge badge-source-desc">📝 Description</span>' : ''}
          ${clip.source === 'timestamp' ? '<span class="badge badge-source-ts">⏱️ Manual</span>' : ''}
          ${clip.source === 'ai' ? '<span class="badge badge-source">🤖 AI</span>' : ''}
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button class="btn-edit-clip" data-index="${i}">✏️ Edit</button>
          <div class="clip-check">
            <svg class="clip-check-icon" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
      <div class="clip-card-title">${escapeHtml(clip.title || 'Untitled')}</div>
      <div class="clip-card-text">${escapeHtml(clip.text || '')}</div>
      <div class="clip-card-score-bar">
        <div class="clip-card-score-fill" style="width: ${Math.min(100, (clip.score || 0) * 10)}%"></div>
      </div>
    `;

    card.addEventListener('click', (e) => {
      if (e.target.closest('.btn-edit-clip')) return;
      toggleClipSelection(card, i);
    });
    
    card.querySelector('.btn-edit-clip').addEventListener('click', (e) => {
      e.stopPropagation();
      openEditor(i);
    });

    els.reviewGrid.appendChild(card);
  });

  updateSelectedCount();
  els.reviewSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function toggleClipSelection(card, index) {
  if (selectedClips.has(index)) {
    selectedClips.delete(index);
    card.classList.remove('selected');
  } else {
    selectedClips.add(index);
    card.classList.add('selected');
  }
  updateSelectedCount();
}

function updateSelectedCount() {
  els.selectedCount.textContent = selectedClips.size;
  els.renderSelectedBtn.disabled = selectedClips.size === 0;
}

// Select All
els.selectAllBtn.addEventListener('click', () => {
  const cards = els.reviewGrid.querySelectorAll('.clip-card');
  const allSelected = selectedClips.size === allClips.length;

  if (allSelected) {
    selectedClips.clear();
    cards.forEach(c => c.classList.remove('selected'));
    els.selectAllBtn.textContent = 'Select All';
  } else {
    allClips.forEach((_, i) => selectedClips.add(i));
    cards.forEach(c => c.classList.add('selected'));
    els.selectAllBtn.textContent = 'Deselect All';
  }
  updateSelectedCount();
});

// ─── Render Selected ─────────────────────────
els.renderSelectedBtn.addEventListener('click', async () => {
  if (selectedClips.size === 0) return;

  els.renderSelectedBtn.disabled = true;
  appendLog(`Rendering ${selectedClips.size} clips...`, 'info');

    try {
      const selectedIndicesArr = Array.from(selectedClips);
      const selectedClipsData = selectedIndicesArr.map(i => allClips[i]);

      const res = await fetch('/api/render', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ selectedIndices: selectedIndicesArr, selectedClipsData, customOutputDir }),
      });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Render failed');
  } catch (err) {
    appendLog(`Render failed: ${err.message}`, 'error');
    els.renderSelectedBtn.disabled = false;
    showToast('Render failed', 'error');
  }
});

// ─── Results Section ─────────────────────────
function showResultsSection(files) {
  els.resultsSection.classList.add('visible');
  els.publishSection.classList.add('visible');
  els.resultsList.innerHTML = '';

  if (files.length === 0) {
    const selected = Array.from(selectedClips).map(i => allClips[i]).filter(Boolean);
    selected.forEach((clip, i) => {
      els.resultsList.appendChild(createResultCard(clip, null, i));
    });
  } else {
    const selected = Array.from(selectedClips).map(i => allClips[i]).filter(Boolean);
    files.forEach((fileUrl, i) => {
      const clip = selected[i] || allClips[i] || {};
      els.resultsList.appendChild(createResultCard(clip, fileUrl, i));
    });
  }

  showToast(`${Math.max(files.length, selectedClips.size)} clips ready!`, 'success');
  els.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ─── Sanitize filename ───────────────────────
function sanitizeFilename(name) {
  return name
    .replace(/[<>:"/\\|?*]/g, '')
    .replace(/\s+/g, '_')
    .replace(/[^\w\-_.]/g, '')
    .slice(0, 80) || 'clip';
}

function createResultCard(clip, videoUrl, index) {
  const card = document.createElement('div');
  card.className = 'result-card';
  card.setAttribute('data-result-index', index);

  const clipTitle = clip.title || `Clip ${index + 1}`;
  const safeFilename = sanitizeFilename(clipTitle);

  const videoHtml = videoUrl
    ? `<video src="${videoUrl}?t=${Date.now()}" controls playsinline preload="metadata"></video>`
    : `<div class="result-video-placeholder">
        <div>
          <div style="font-size:2rem;margin-bottom:8px">🎬</div>
          <div>Clip ${index + 1}</div>
          <div style="font-size:0.7rem;margin-top:4px;color:var(--text-muted)">${clip.duration || 0}s • ${clip.start || 0}s–${clip.end || 0}s</div>
        </div>
       </div>`;

  card.innerHTML = `
    <div class="result-video-wrap">
      ${videoHtml}
    </div>
    <div class="result-social">
      <div class="result-social-header">
        <div class="result-title">${escapeHtml(clipTitle)}</div>
        <div class="result-badges">
          <span class="badge badge-score">★ ${clip.score || 0}</span>
          <span class="badge badge-duration">${clip.duration || 0}s</span>
          ${clip.language && clip.language !== 'unknown' ? `<span class="badge badge-lang">${clip.language}</span>` : ''}
          ${clip.source === 'description' ? '<span class="badge badge-source-desc">📝 Description</span>' : ''}
          ${clip.source === 'timestamp' ? '<span class="badge badge-source-ts">⏱️ Manual</span>' : ''}
          ${clip.source === 'ai' ? '<span class="badge badge-source">🤖 AI</span>' : ''}
        </div>
      </div>

      <div class="social-block">
        <div class="social-block-label">
          <span>📝 Caption</span>
          <button class="copy-btn" data-copy="${escapeAttr(clip.caption || '')}">Copy</button>
        </div>
        <div class="social-block-content">${escapeHtml(clip.caption || 'No caption generated')}</div>
      </div>

      <div class="social-block">
        <div class="social-block-label">
          <span>📄 Description</span>
          <button class="copy-btn" data-copy="${escapeAttr(clip.description || '')}">Copy</button>
        </div>
        <div class="social-block-content">${escapeHtml(clip.description || 'No description generated')}</div>
      </div>

      <div class="social-block">
        <div class="social-block-label">
          <span># Hashtags</span>
          <button class="copy-btn" data-copy="${escapeAttr(clip.hashtags || '')}">Copy</button>
        </div>
        <div class="social-block-hashtags">${escapeHtml(clip.hashtags || 'No hashtags generated')}</div>
      </div>

      <div class="result-actions">
        <button class="btn-edit-rerender" data-result-index="${index}">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M11.5 1.5l3 3L5 14H2v-3l9.5-9.5z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          Edit & Re-render
        </button>
        ${videoUrl
          ? `<a href="${videoUrl}" download="${safeFilename}.mp4" class="btn-download">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2v8m0 0l2.5-2.5M8 10L5.5 7.5M3 12h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Download
            </a>
            <button class="btn-upload-yt" data-clip-index="${index}" title="Upload to YouTube">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29.94 29.94 0 001 12a29.94 29.94 0 00.46 5.58 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2A29.94 29.94 0 0023 12a29.94 29.94 0 00-.46-5.58z" stroke="currentColor" stroke-width="1.5"/><path d="M9.75 15.02l5.75-3.27-5.75-3.27v6.54z" fill="currentColor"/></svg>
              YT
            </button>
            <button class="btn-upload-ig" data-clip-index="${index}" title="Upload to Instagram">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="1.5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/></svg>
              IG
            </button>`
          : `<span style="font-size:0.78rem;color:var(--text-muted)">Install FFmpeg + yt-dlp for real clips</span>`
        }
      </div>
    </div>
  `;

  // Attach copy handlers
  card.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const text = btn.getAttribute('data-copy');
      copyToClipboard(text, btn);
    });
  });

  // Attach edit & re-render handler
  const editBtn = card.querySelector('.btn-edit-rerender');
  if (editBtn) {
    editBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const resultIdx = parseInt(editBtn.getAttribute('data-result-index'), 10);
      editorReRenderIndex = resultIdx;
      const selectedArr = Array.from(selectedClips);
      let clipIndex = selectedArr[resultIdx];
      if (clipIndex === undefined || !allClips[clipIndex]) {
        clipIndex = resultIdx;
      }
      openEditor(clipIndex);
    });
  }

  // Attach per-clip upload handlers
  const ytBtn = card.querySelector('.btn-upload-yt');
  if (ytBtn) {
    ytBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(ytBtn.getAttribute('data-clip-index'), 10);
      publishSingleClip(idx, 'youtube');
    });
  }

  const igBtn = card.querySelector('.btn-upload-ig');
  if (igBtn) {
    igBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(igBtn.getAttribute('data-clip-index'), 10);
      publishSingleClip(idx, 'instagram');
    });
  }

  return card;
}

// ─── Per-Clip Publish ────────────────────────
async function publishSingleClip(index, platform) {
  if (!platformConnections[platform]) {
    showToast(`${platform} not connected. Connect it first in the Publish section.`, 'warning');
    return;
  }

  const selectedArr = Array.from(selectedClips);
  const clip = allClips[selectedArr[index]] || allClips[index] || {};
  const fileUrl = renderedFiles[index];
  if (!fileUrl) {
    showToast('No rendered file for this clip', 'error');
    return;
  }

  showToast(`Uploading to ${platform}...`, 'info');

  try {
    const res = await fetch('/api/publish-clip', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clip, fileUrl, platform, workflow: {} }),
    });
    const data = await res.json();
    if (!data.success) {
      showToast(data.message || `Failed to upload to ${platform}`, 'error');
    }
  } catch (err) {
    showToast(`Upload failed: ${err.message}`, 'error');
  }
}

// ─── Download All (.ZIP) ─────────────────────
if (els.downloadZipBtn) {
  els.downloadZipBtn.addEventListener('click', () => {
    if (renderedFiles.length === 0) {
      showToast('No rendered files to download', 'error');
      return;
    }
    showToast('Preparing ZIP package...', 'info');
    window.location.href = '/api/download-zip';
  });
}

// ─── Model Preferences Loader ────────────────
async function loadAvailableModels() {
  try {
    const res = await fetch('/api/models');
    if (!res.ok) return;
    const data = await res.json();

    if (els.headerLlmSelect) {
      els.headerLlmSelect.innerHTML = `
        <optgroup label="Groq Cloud (Lightning Fast)">
          ${(data.groqModels || []).map(m => `<option value="groq:${m.id}">${m.label}</option>`).join('')}
        </optgroup>
        <optgroup label="Local Ollama">
          ${(data.ollamaModels || []).map(m => `<option value="ollama:${m.id}">${m.label}</option>`).join('')}
        </optgroup>
      `;

      // Set active selection
      const currentLlmVal = `${data.current.provider}:${data.current.llmModel}`;
      if (els.headerLlmSelect.querySelector(`option[value="${currentLlmVal}"]`)) {
        els.headerLlmSelect.value = currentLlmVal;
      }
    }

    if (els.headerWhisperSelect) {
      els.headerWhisperSelect.innerHTML = (data.whisperModels || []).map(m =>
        `<option value="${m.provider}:${m.id}">${m.label}</option>`
      ).join('');

      const currentWhisperVal = `${data.current.whisperProvider}:${data.current.whisperModel}`;
      if (els.headerWhisperSelect.querySelector(`option[value="${currentWhisperVal}"]`)) {
        els.headerWhisperSelect.value = currentWhisperVal;
      }
    }
  } catch (err) {
    console.warn('Could not load models list:', err);
  }
}

// Save model preferences when changed in header
if (els.headerLlmSelect) {
  els.headerLlmSelect.addEventListener('change', async () => {
    const [provider, llmModel] = els.headerLlmSelect.value.split(':');
    await fetch('/api/set-models', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provider, llmModel })
    });
    showToast(`LLM set to ${llmModel} (${provider})`, 'success');
  });
}

if (els.headerWhisperSelect) {
  els.headerWhisperSelect.addEventListener('change', async () => {
    const [whisperProvider, whisperModel] = els.headerWhisperSelect.value.split(':');
    await fetch('/api/set-models', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ whisperProvider, whisperModel })
    });
    showToast(`Whisper set to ${whisperModel} (${whisperProvider})`, 'success');
  });
}

// Load models on boot
loadAvailableModels();

// ─── New Video ───────────────────────────────
els.newVideoBtn.addEventListener('click', () => {
  els.sourceInput.value = '';
  els.videoInfoCard.classList.remove('visible');
  els.workspaceSection.classList.remove('visible');
  els.pipelineSection.classList.remove('visible');
  els.reviewSection.classList.remove('visible');
  els.resultsSection.classList.remove('visible');
  els.publishSection.classList.remove('visible');
  els.terminal.innerHTML = '<div class="terminal-line terminal-muted">Ready for a new video...</div>';
  // Reset workspace video
  els.workspaceYtIframe.style.display = 'none';
  els.workspaceYtIframe.src = '';
  els.workspaceLocalVideo.style.display = 'none';
  els.workspaceLocalVideo.src = '';
  els.workspaceVideoPlaceholder.style.display = 'flex';
  resetSteps();
  selectedClips.clear();
  allClips = [];
  renderedFiles = [];
  currentVideoTitle = '';
  stopTimer();
  els.heroSection.scrollIntoView({ behavior: 'smooth' });
  els.sourceInput.focus();
});

// ─── System Status ───────────────────────────
async function checkStatus() {
  els.statusGrid.innerHTML = '<div class="status-card loading"><span class="status-card-label">Checking dependencies...</span></div>';

  try {
    const res = await fetch('/api/status');
    const data = await res.json();

    els.statusGrid.innerHTML = '';
    let allOk = true;

    const names = { ffmpeg: 'FFmpeg', ytdlp: 'yt-dlp', ollama: 'Ollama', groq: 'Groq Cloud' };

    Object.entries(data).forEach(([key, info]) => {
      // Don't show non-service keys
      if (!info || typeof info.installed !== 'boolean') return;

      const card = document.createElement('div');
      card.className = 'status-card';

      const iconSvg = info.installed
        ? '<svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>';

      card.innerHTML = `
        <div class="status-card-icon ${info.installed ? 'ok' : 'missing'}">${iconSvg}</div>
        <div class="status-card-info">
          <span class="status-card-label">${names[key] || key}</span>
          <span class="status-card-version">${info.version}</span>
        </div>
      `;
      els.statusGrid.appendChild(card);
    });

    const hasTools = data.ffmpeg?.installed && data.ytdlp?.installed && (data.groq?.installed || data.ollama?.installed);
    els.statusHint.textContent = hasTools
      ? '✅ All required tools ready — full AI pipeline is active!'
      : '⚠️ Missing FFmpeg, yt-dlp, or an LLM (Groq or Ollama).';

  } catch (err) {
    els.statusGrid.innerHTML = '<div class="status-card loading" style="color:var(--accent-red)"><span class="status-card-label">Could not reach server</span></div>';
  }
}

els.recheckBtn.addEventListener('click', checkStatus);
checkStatus();

// ─── YouTube Cookies Modal ───────────────────
async function refreshCookieStatus() {
  try {
    const res = await fetch('/api/cookies/status');
    const data = await res.json();
    if (data.configured) {
      els.cookiesBtn.classList.add('active');
      els.cookiesBtnText.textContent = data.hasYoutubeAuth
        ? `Cookies (${data.count})`
        : `Cookies (${data.count}, no login)`;
      els.cookiesStatusBanner.className = `cookies-status-banner ${data.hasYoutubeAuth ? 'ok' : 'warn'}`;
      els.cookiesStatusBanner.textContent = data.hasYoutubeAuth
        ? `✅ ${data.count} cookies saved (YouTube login detected).`
        : `⚠️ ${data.count} cookies saved, but no YouTube login cookies (SAPISID/__Secure-1PSID) found — you may still hit bot checks.`;
    } else {
      els.cookiesBtn.classList.remove('active');
      els.cookiesBtnText.textContent = 'Cookies';
      els.cookiesStatusBanner.className = 'cookies-status-banner';
      els.cookiesStatusBanner.textContent = 'No custom YouTube cookies saved yet.';
    }
  } catch (e) {
    els.cookiesStatusBanner.textContent = 'Could not check cookie status.';
  }
}

function openCookiesModal() {
  refreshCookieStatus();
  els.cookiesModal.classList.add('visible');
}

function closeCookiesModal() {
  els.cookiesModal.classList.remove('visible');
}

els.cookiesBtn?.addEventListener('click', openCookiesModal);
els.cookiesCloseBtn?.addEventListener('click', closeCookiesModal);
els.cookiesCancelBtn?.addEventListener('click', closeCookiesModal);
els.cookiesModal?.addEventListener('click', (e) => {
  if (e.target === els.cookiesModal) closeCookiesModal();
});

els.cookiesSaveBtn?.addEventListener('click', async () => {
  const raw = els.cookiesInput.value.trim();
  if (!raw) {
    showToast('Paste JSON or Netscape cookies first.', 'error');
    return;
  }
  els.cookiesSaveBtn.disabled = true;
  try {
    const res = await fetch('/api/cookies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cookies: raw }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to save cookies');
    els.cookiesInput.value = '';
    await refreshCookieStatus();
    showToast(`Saved ${data.count} cookies${data.hasYoutubeAuth ? ' (YouTube login detected)' : ''}!`, 'success');
    closeCookiesModal();
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    els.cookiesSaveBtn.disabled = false;
  }
});

els.cookiesClearBtn?.addEventListener('click', async () => {
  try {
    await fetch('/api/cookies', { method: 'DELETE' });
    els.cookiesInput.value = '';
    await refreshCookieStatus();
    showToast('Saved cookies cleared.', 'info');
  } catch (err) {
    showToast('Failed to clear cookies.', 'error');
  }
});

refreshCookieStatus();

// ─── Utility Functions ───────────────────────
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function escapeAttr(str) {
  return str.replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function formatDuration(seconds) {
  if (!seconds || seconds <= 0) return '0:00';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function formatNumber(num) {
  if (num >= 1e9) return (num / 1e9).toFixed(1) + 'B';
  if (num >= 1e6) return (num / 1e6).toFixed(1) + 'M';
  if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
  return String(num);
}

function copyToClipboard(text, button) {
  navigator.clipboard.writeText(text).then(() => {
    const original = button.textContent;
    button.textContent = 'Copied!';
    button.classList.add('copied');
    setTimeout(() => {
      button.textContent = original;
      button.classList.remove('copied');
    }, 1500);
  }).catch(() => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);

    button.textContent = 'Copied!';
    button.classList.add('copied');
    setTimeout(() => {
      button.textContent = 'Copy';
      button.classList.remove('copied');
    }, 1500);
  });
}

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  toast.innerHTML = `<span class="toast-icon">${icons[type] || 'ℹ️'}</span><span>${escapeHtml(message)}</span>`;

  els.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'toastOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ─── Logo click → reset ──────────────────────
$('#logo').addEventListener('click', () => {
  els.newVideoBtn.click();
});

// --- Editor Modal Logic ----------------------
let editingClipIndex = -1;
let currentClipData = null;

function openEditor(index) {
  editingClipIndex = index;
  currentClipData = allClips[index];
  
  const start = currentClipData.editStart ?? currentClipData.start ?? 0;
  const end = currentClipData.editEnd ?? currentClipData.end ?? 0;
  
  currentClipData.zoom = currentClipData.zoom ?? 1.0;
  currentClipData.panX = currentClipData.panX ?? 0;
  currentClipData.panY = currentClipData.panY ?? 0;
  currentClipData.brightness = currentClipData.brightness ?? 0.0;
  currentClipData.contrast = currentClipData.contrast ?? 1.0;
  currentClipData.exposure = currentClipData.exposure ?? 0.0;
  currentClipData.saturation = currentClipData.saturation ?? 1.0;
  currentClipData.sharpen = currentClipData.sharpen ?? 0.0;
  currentClipData.aspectRatio = currentClipData.aspectRatio ?? '9:16';
  // Default captions to true for animated AI subtitles
  currentClipData.captionsEnabled = currentClipData.captionsEnabled ?? true;
  currentClipData.subX = currentClipData.subX ?? 0.5;
  currentClipData.subY = currentClipData.subY ?? 0.66;
  if (!currentClipData.originalWords) {
    currentClipData.originalWords = JSON.parse(JSON.stringify(currentClipData.words || []));
  }
  currentClipData.words = JSON.parse(JSON.stringify(currentClipData.words || []));
  currentClipData.captionsManuallyEdited = Boolean(currentClipData.captionsManuallyEdited);
  currentClipData.captionStyle = {
    ...DEFAULT_CAPTION_STYLE,
    ...(currentClipData.captionStyle || {}),
  };
  currentClipData.quality = currentClipData.quality ?? (els.qualitySelect?.value || '1080p');

  loadFontLibrary().then(() => renderFontPickerList());
  syncCaptionStyleControlsFromClip();
  applyCaptionStyleToPreview();
  initWorkingCaptionSegments();
  renderCaptionEditorList();
  resetSubPosHistory(currentClipData.subX, currentClipData.subY);
  applySubtitlePosition(currentClipData.subX, currentClipData.subY);
  updateSubtitleOverlayContent();

  currentClipData.enhance = {
    denoise: 0,
    sharpen: 0,
    targetFps: 0,
    exportQuality: 'high',
    frameInterp: false,
    aiUpscale: false,
    aiFace: false,
    ...(currentClipData.enhance || {}),
  };

  if (els.editorQualitySelect) {
    els.editorQualitySelect.value = ['720p', '1080p', '4k'].includes(currentClipData.quality) ? currentClipData.quality : '1080p';
  }

  loadEnhancerCapabilities();
  syncEnhancerControlsFromClip();

  els.editorStart.min = 0;
  els.editorStart.max = currentClipData.end + 10;
  els.editorStart.value = start;
  
  els.editorEnd.min = 0;
  els.editorEnd.max = currentClipData.end + 10;
  els.editorEnd.value = end;

  els.editorZoom.value = currentClipData.zoom;
  els.editorContrast.value = currentClipData.contrast;
  els.editorExposure.value = currentClipData.exposure;
  els.editorSaturation.value = currentClipData.saturation;
  els.editorSharpen.value = currentClipData.sharpen;

  // Set captions toggle
  els.editorCaptionsToggle.checked = currentClipData.captionsEnabled;
  els.editorValCaptions.textContent = currentClipData.captionsEnabled ? 'ON' : 'OFF';

  // Set aspect ratio
  currentEditorRatio = currentClipData.aspectRatio;
  setEditorRatio(currentEditorRatio);

  // Enable audio
  els.editorVideo.src = '/api/raw_video';
  els.editorVideo.volume = parseFloat(els.volumeSlider.value);
  els.editorVideo.muted = false;

  els.editorVideo.addEventListener('loadedmetadata', () => {
    els.editorVideo.currentTime = start;
    updateEditorLabels();
    els.editorVideo.play().catch(err => console.warn('Autoplay prevented:', err));
  }, { once: true });

  els.editorModal.classList.add("visible");
}

function closeEditor() {
  els.editorModal.classList.remove("visible");
  els.editorVideo.pause();
  els.editorVideo.removeAttribute('src');
  editingClipIndex = -1;
  currentClipData = null;
  editorReRenderIndex = -1;
}

// ─── Aspect Ratio Logic ─────────────────────
function setEditorRatio(ratio) {
  currentEditorRatio = ratio;
  
  els.ratioSelector.querySelectorAll('.ratio-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-ratio') === ratio);
  });

  const ratioMap = {
    '9:16': '9/16',
    '16:9': '16/9',
    '1:1': '1/1',
  };
  els.editorCanvasContainer.style.aspectRatio = ratioMap[ratio] || '1/1';
  
  if (els.editorValRatio) {
    els.editorValRatio.textContent = ratio;
  }
  if (currentClipData) {
    requestAnimationFrame(() => {
      applySubtitlePosition(currentClipData.subX ?? DEFAULT_SUB_X, currentClipData.subY ?? DEFAULT_SUB_Y, true);
    });
  }
}

// Ratio selector click handlers
els.ratioSelector.querySelectorAll('.ratio-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const ratio = btn.getAttribute('data-ratio');
    setEditorRatio(ratio);
  });
});

// ─── Captions Toggle & Position ─────────────
const DEFAULT_SUB_X = 0.5;
const DEFAULT_SUB_Y = 0.66;
let subPosHistory = [];
let subPosHistoryIndex = -1;

function clampSubCoord(val, min = 0.02, max = 0.98) {
  const n = Number(val);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function getSubBounds() {
  const container = els.editorCanvasContainer;
  const overlay = els.editorSubtitleOverlay;
  if (!container || !overlay || container.clientWidth === 0 || container.clientHeight === 0) {
    return { minX: 0.05, maxX: 0.95, minY: 0.05, maxY: 0.95 };
  }
  const halfW = Math.min(0.45, (overlay.offsetWidth / 2 + 4) / container.clientWidth);
  const halfH = Math.min(0.45, (overlay.offsetHeight / 2 + 4) / container.clientHeight);
  return {
    minX: Math.max(0.02, halfW),
    maxX: Math.min(0.98, 1 - halfW),
    minY: Math.max(0.02, halfH),
    maxY: Math.min(0.98, 1 - halfH),
  };
}

function applySubtitlePosition(subX, subY, clampToFrame = true) {
  let x = clampSubCoord(subX);
  let y = clampSubCoord(subY);
  if (clampToFrame) {
    const b = getSubBounds();
    x = clampSubCoord(x, b.minX, b.maxX);
    y = clampSubCoord(y, b.minY, b.maxY);
  }
  if (currentClipData) {
    currentClipData.subX = x;
    currentClipData.subY = y;
  }
  const pctX = Math.round(x * 100);
  const pctY = Math.round(y * 100);

  if (els.editorSubtitleOverlay) {
    els.editorSubtitleOverlay.style.left = `${x * 100}%`;
    els.editorSubtitleOverlay.style.top = `${y * 100}%`;
    els.editorSubtitleOverlay.style.display = els.editorCaptionsToggle?.checked ? 'block' : 'none';
  }
  if (els.editorSubXRange) els.editorSubXRange.value = pctX;
  if (els.editorSubXNum) els.editorSubXNum.value = pctX;
  if (els.editorSubYRange) els.editorSubYRange.value = pctY;
  if (els.editorSubYNum) els.editorSubYNum.value = pctY;
  if (els.editorValSubPos) els.editorValSubPos.textContent = `${pctX}% , ${pctY}%`;
}

function resetSubPosHistory(x, y) {
  subPosHistory = [{ x, y }];
  subPosHistoryIndex = 0;
  updateSubHistoryButtons();
}

function pushSubPosHistory(x, y) {
  const curr = subPosHistory[subPosHistoryIndex];
  if (curr && Math.abs(curr.x - x) < 0.002 && Math.abs(curr.y - y) < 0.002) return;
  subPosHistory = subPosHistory.slice(0, subPosHistoryIndex + 1);
  subPosHistory.push({ x, y });
  subPosHistoryIndex = subPosHistory.length - 1;
  updateSubHistoryButtons();
}

function updateSubHistoryButtons() {
  if (els.editorSubUndo) els.editorSubUndo.disabled = subPosHistoryIndex <= 0;
  if (els.editorSubRedo) els.editorSubRedo.disabled = subPosHistoryIndex >= subPosHistory.length - 1;
}

function groupWordsForPreview(words) {
  if (!words || words.length === 0) return [];
  const groups = [];
  let currentStart = words[0].start;
  let currentEnd = words[0].end;
  let currentWords = [];
  let currentLength = 0;

  for (const w of words) {
    const text = (w.word || '').trim();
    if (!text) continue;
    const newLength = currentLength + text.length + (currentLength > 0 ? 1 : 0);
    const dur = w.end - currentStart;
    if ((newLength > 42 || dur > 3.5) && currentLength > 0) {
      groups.push({ start: currentStart, end: currentEnd, words: currentWords });
      currentStart = w.start;
      currentEnd = w.end;
      currentWords = [w];
      currentLength = text.length;
    } else {
      currentWords.push(w);
      currentEnd = w.end;
      currentLength = newLength;
    }
  }
  if (currentWords.length > 0) {
    groups.push({ start: currentStart, end: currentEnd, words: currentWords });
  }
  return groups;
}

function updateSubtitleOverlayContent() {
  const overlay = els.editorSubtitleOverlay;
  if (!overlay || !currentClipData) return;
  const enabled = els.editorCaptionsToggle?.checked ?? true;
  overlay.style.display = enabled ? 'block' : 'none';
  if (!enabled) return;

  const words = currentClipData.words || [];
  const groups = groupWordsForPreview(words);
  const t = els.editorVideo?.currentTime || 0;
  const activeGroup = groups.find(g => t >= g.start && t <= g.end) || groups[0];

  if (!activeGroup || activeGroup.words.length === 0) {
    overlay.innerHTML = '<span class="sub-word-active">Sample</span> Caption';
    return;
  }

  const activeColor = currentClipData?.captionStyle?.highlightColor || '#ffff00';
  overlay.innerHTML = activeGroup.words
    .map((w) => {
      const text = escapeHtml((w.word || '').trim());
      const isActive = t >= w.start && t <= w.end;
      return isActive ? `<span class="sub-word-active" style="color:${activeColor}">${text}</span>` : text;
    })
    .join(' ');
}

els.editorVideo.addEventListener('timeupdate', updateSubtitleOverlayContent);

els.editorCaptionsToggle.addEventListener('change', () => {
  const enabled = els.editorCaptionsToggle.checked;
  els.editorValCaptions.textContent = enabled ? 'ON' : 'OFF';
  updateSubtitleOverlayContent();
});

// Dragging the subtitle overlay with pointer events (mouse + touch)
let isDraggingSubtitle = false;
let subDragStartX = 0;
let subDragStartY = 0;
let subInitialX = DEFAULT_SUB_X;
let subInitialY = DEFAULT_SUB_Y;

if (els.editorSubtitleOverlay) {
  els.editorSubtitleOverlay.addEventListener('pointerdown', (e) => {
    if (!currentClipData) return;
    e.stopPropagation();
    e.preventDefault();
    isDraggingSubtitle = true;
    subDragStartX = e.clientX;
    subDragStartY = e.clientY;
    subInitialX = currentClipData.subX ?? DEFAULT_SUB_X;
    subInitialY = currentClipData.subY ?? DEFAULT_SUB_Y;
    els.editorSubtitleOverlay.classList.add('dragging');
    els.editorSubtitleOverlay.setPointerCapture?.(e.pointerId);
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDraggingSubtitle || !currentClipData) return;
    const container = els.editorCanvasContainer;
    if (!container || container.clientWidth === 0 || container.clientHeight === 0) return;
    const dx = (e.clientX - subDragStartX) / container.clientWidth;
    const dy = (e.clientY - subDragStartY) / container.clientHeight;
    applySubtitlePosition(subInitialX + dx, subInitialY + dy, true);
  });

  const endSubDrag = () => {
    if (!isDraggingSubtitle || !currentClipData) return;
    isDraggingSubtitle = false;
    els.editorSubtitleOverlay?.classList.remove('dragging');
    pushSubPosHistory(currentClipData.subX, currentClipData.subY);
  };
  window.addEventListener('pointerup', endSubDrag);
  window.addEventListener('pointercancel', endSubDrag);
}

// Numeric & slider X/Y controls
function handleSubAxisInput(axis, rawPct, recordHistory = false) {
  if (!currentClipData) return;
  const pct = clampSubCoord(Number(rawPct) / 100, 0.02, 0.98);
  const nextX = axis === 'x' ? pct : (currentClipData.subX ?? DEFAULT_SUB_X);
  const nextY = axis === 'y' ? pct : (currentClipData.subY ?? DEFAULT_SUB_Y);
  applySubtitlePosition(nextX, nextY, true);
  if (recordHistory) {
    pushSubPosHistory(currentClipData.subX, currentClipData.subY);
  }
}

els.editorSubXRange?.addEventListener('input', (e) => handleSubAxisInput('x', e.target.value, false));
els.editorSubXRange?.addEventListener('change', (e) => handleSubAxisInput('x', e.target.value, true));
els.editorSubXNum?.addEventListener('change', (e) => handleSubAxisInput('x', e.target.value, true));
els.editorSubYRange?.addEventListener('input', (e) => handleSubAxisInput('y', e.target.value, false));
els.editorSubYRange?.addEventListener('change', (e) => handleSubAxisInput('y', e.target.value, true));
els.editorSubYNum?.addEventListener('change', (e) => handleSubAxisInput('y', e.target.value, true));

els.editorSubUndo?.addEventListener('click', () => {
  if (subPosHistoryIndex <= 0) return;
  subPosHistoryIndex--;
  const pos = subPosHistory[subPosHistoryIndex];
  applySubtitlePosition(pos.x, pos.y, false);
  updateSubHistoryButtons();
});

els.editorSubRedo?.addEventListener('click', () => {
  if (subPosHistoryIndex >= subPosHistory.length - 1) return;
  subPosHistoryIndex++;
  const pos = subPosHistory[subPosHistoryIndex];
  applySubtitlePosition(pos.x, pos.y, false);
  updateSubHistoryButtons();
});

els.editorSubReset?.addEventListener('click', () => {
  applySubtitlePosition(DEFAULT_SUB_X, DEFAULT_SUB_Y, true);
  if (currentClipData) pushSubPosHistory(currentClipData.subX, currentClipData.subY);
});

// ─── Inline Caption Text & Timing Editor ────
let workingCaptionSegments = [];

function buildWordsForPreviewSegment(newText, segStart, segEnd, existingWords = []) {
  const tokens = String(newText || '').trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];
  const start = Math.max(0, Number(segStart) || 0);
  const end = Math.max(start + 0.1, Number(segEnd) || start + 1);

  if (Array.isArray(existingWords) && existingWords.length === tokens.length && existingWords.length > 0) {
    const oldStart = existingWords[0].start;
    const oldEnd = existingWords[existingWords.length - 1].end;
    const oldDur = oldEnd - oldStart;
    const newDur = end - start;
    return tokens.map((token, idx) => {
      const orig = existingWords[idx];
      if (oldDur > 0.01) {
        const relStart = (orig.start - oldStart) / oldDur;
        const relEnd = (orig.end - oldStart) / oldDur;
        return {
          word: token,
          start: Number((start + relStart * newDur).toFixed(3)),
          end: Number((start + relEnd * newDur).toFixed(3)),
        };
      }
      const step = newDur / tokens.length;
      return {
        word: token,
        start: Number((start + idx * step).toFixed(3)),
        end: Number((start + (idx + 1) * step).toFixed(3)),
      };
    });
  }

  const step = (end - start) / tokens.length;
  return tokens.map((token, idx) => ({
    word: token,
    start: Number((start + idx * step).toFixed(3)),
    end: Number((start + (idx + 1) * step).toFixed(3)),
  }));
}

function initWorkingCaptionSegments() {
  const words = currentClipData?.words || [];
  workingCaptionSegments = groupWordsForPreview(words).map(g => ({
    start: g.start,
    end: g.end,
    text: g.words.map(w => (w.word || '').trim()).join(' '),
    words: g.words,
  }));
}

function syncWorkingSegmentsToClip(markEdited = true) {
  if (!currentClipData) return;
  const flattened = [];
  for (const seg of workingCaptionSegments) {
    seg.words = buildWordsForPreviewSegment(seg.text, seg.start, seg.end, seg.words);
    flattened.push(...seg.words);
  }
  currentClipData.words = flattened;
  if (markEdited) {
    currentClipData.captionsManuallyEdited = true;
  }
  if (els.editorCaptionEditedBadge) {
    els.editorCaptionEditedBadge.style.display = currentClipData.captionsManuallyEdited ? 'inline-block' : 'none';
  }
  updateSubtitleOverlayContent();
}

function renderCaptionEditorList() {
  const list = els.editorCaptionList;
  if (!list || !currentClipData) return;

  if (els.editorCaptionEditedBadge) {
    els.editorCaptionEditedBadge.style.display = currentClipData.captionsManuallyEdited ? 'inline-block' : 'none';
  }

  if (workingCaptionSegments.length === 0) {
    list.innerHTML = '<div style="font-size:0.75rem;color:var(--text-muted);padding:6px 2px;">No captions yet. Click "+ Add" to create one.</div>';
    return;
  }

  list.innerHTML = '';
  workingCaptionSegments.forEach((seg, idx) => {
    const item = document.createElement('div');
    item.className = 'caption-segment-item';

    const meta = document.createElement('div');
    meta.className = 'caption-segment-meta';

    const startInput = document.createElement('input');
    startInput.type = 'number';
    startInput.step = '0.1';
    startInput.min = '0';
    startInput.className = 'caption-time-input';
    startInput.value = Number(seg.start).toFixed(2);
    startInput.title = 'Segment start (seconds)';

    const arrow = document.createElement('span');
    arrow.textContent = '→';

    const endInput = document.createElement('input');
    endInput.type = 'number';
    endInput.step = '0.1';
    endInput.min = '0.1';
    endInput.className = 'caption-time-input';
    endInput.value = Number(seg.end).toFixed(2);
    endInput.title = 'Segment end (seconds)';

    const spacer = document.createElement('span');
    spacer.className = 'caption-seg-spacer';

    const seekBtn = document.createElement('button');
    seekBtn.type = 'button';
    seekBtn.className = 'caption-seg-btn';
    seekBtn.textContent = '▶';
    seekBtn.title = 'Jump preview to this caption';
    seekBtn.addEventListener('click', () => {
      if (els.editorVideo && els.editorVideo.readyState >= 1) {
        els.editorVideo.currentTime = seg.start;
      }
      updateSubtitleOverlayContent();
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'caption-seg-btn';
    delBtn.textContent = '🗑';
    delBtn.title = 'Delete this caption segment';
    delBtn.addEventListener('click', () => {
      workingCaptionSegments.splice(idx, 1);
      syncWorkingSegmentsToClip(true);
      renderCaptionEditorList();
    });

    startInput.addEventListener('change', () => {
      const val = Math.max(0, parseFloat(startInput.value) || 0);
      seg.start = val;
      if (seg.end <= val) seg.end = Number((val + 0.5).toFixed(2));
      endInput.value = Number(seg.end).toFixed(2);
      syncWorkingSegmentsToClip(true);
    });

    endInput.addEventListener('change', () => {
      const val = Math.max(seg.start + 0.1, parseFloat(endInput.value) || seg.start + 0.5);
      seg.end = val;
      endInput.value = Number(seg.end).toFixed(2);
      syncWorkingSegmentsToClip(true);
    });

    meta.append(startInput, arrow, endInput, spacer, seekBtn, delBtn);

    const textarea = document.createElement('textarea');
    textarea.className = 'caption-seg-text';
    textarea.rows = 1;
    textarea.value = seg.text;
    textarea.placeholder = 'Enter caption text...';
    textarea.addEventListener('input', () => {
      seg.text = textarea.value;
      syncWorkingSegmentsToClip(true);
    });
    textarea.addEventListener('focus', () => {
      item.classList.add('active');
      if (els.editorVideo && els.editorVideo.readyState >= 1) {
        els.editorVideo.currentTime = seg.start;
        updateSubtitleOverlayContent();
      }
    });
    textarea.addEventListener('blur', () => {
      item.classList.remove('active');
    });

    item.append(meta, textarea);
    list.appendChild(item);
  });
}

els.editorCaptionAdd?.addEventListener('click', () => {
  if (!currentClipData) return;
  const lastEnd = workingCaptionSegments.length > 0
    ? workingCaptionSegments[workingCaptionSegments.length - 1].end
    : (parseFloat(els.editorStart?.value) || 0);
  const start = Number(lastEnd.toFixed(2));
  const end = Number((start + 2.0).toFixed(2));
  workingCaptionSegments.push({
    start,
    end,
    text: 'New caption',
    words: [],
  });
  syncWorkingSegmentsToClip(true);
  renderCaptionEditorList();
});

els.editorCaptionReset?.addEventListener('click', () => {
  if (!currentClipData) return;
  if (currentClipData.captionsManuallyEdited) {
    const confirmed = window.confirm('Restore original AI transcription? Your manual caption edits will be replaced.');
    if (!confirmed) return;
  }
  currentClipData.words = JSON.parse(JSON.stringify(currentClipData.originalWords || []));
  currentClipData.captionsManuallyEdited = false;
  initWorkingCaptionSegments();
  renderCaptionEditorList();
  updateSubtitleOverlayContent();
  showToast('Captions restored to original', 'info');
});

// ─── Font Library & Caption Styling ─────────
const DEFAULT_CAPTION_STYLE = {
  fontFamily: 'Montserrat',
  fontSize: 90,
  bold: true,
  italic: false,
  align: 'center',
  textColor: '#ffffff',
  highlightColor: '#ffff00',
  outlineColor: '#000000',
  outlineWidth: 8,
  shadow: 6,
  bgColor: '#000000',
  bgOpacity: 0,
  letterSpacing: 0,
};

const CAPTION_PRESETS = {
  hormozi: {
    fontFamily: 'Anton',
    fontSize: 96,
    bold: true,
    italic: false,
    textColor: '#ffffff',
    highlightColor: '#ffff00',
    outlineColor: '#000000',
    outlineWidth: 10,
    shadow: 6,
    bgOpacity: 0,
    letterSpacing: 1,
  },
  minimal: {
    fontFamily: 'Inter',
    fontSize: 72,
    bold: true,
    italic: false,
    textColor: '#ffffff',
    highlightColor: '#a78bfa',
    outlineColor: '#000000',
    outlineWidth: 4,
    shadow: 3,
    bgOpacity: 0,
    letterSpacing: 0,
  },
  neon: {
    fontFamily: 'Orbitron',
    fontSize: 80,
    bold: true,
    italic: false,
    textColor: '#e0f2fe',
    highlightColor: '#22d3ee',
    outlineColor: '#0f172a',
    outlineWidth: 8,
    shadow: 8,
    bgOpacity: 0,
    letterSpacing: 2,
  },
  cinema: {
    fontFamily: 'Playfair Display',
    fontSize: 82,
    bold: false,
    italic: true,
    textColor: '#fef3c7',
    highlightColor: '#fbbf24',
    outlineColor: '#000000',
    outlineWidth: 5,
    shadow: 6,
    bgOpacity: 0,
    letterSpacing: 1,
  },
  box: {
    fontFamily: 'Montserrat',
    fontSize: 78,
    bold: true,
    italic: false,
    textColor: '#ffffff',
    highlightColor: '#facc15',
    outlineColor: '#000000',
    outlineWidth: 4,
    shadow: 0,
    bgColor: '#000000',
    bgOpacity: 0.75,
    letterSpacing: 0,
  },
};

let fontCatalog = { curated: [], custom: [] };
let fontsLoadedOnce = false;
const injectedGoogleFonts = new Set();
const injectedCustomFonts = new Set();

function ensureGoogleFontCSS(family) {
  if (!family || injectedGoogleFonts.has(family)) return;
  injectedGoogleFonts.add(family);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:ital,wght@0,400;0,700;0,900;1,400;1,700&display=swap`;
  document.head.appendChild(link);
}

function ensureCustomFontFace(customFont) {
  if (!customFont?.family || injectedCustomFonts.has(customFont.family)) return;
  injectedCustomFonts.add(customFont.family);
  const styleEl = document.createElement('style');
  styleEl.textContent = `@font-face { font-family: "${customFont.family}"; src: url("${customFont.url}"); font-display: swap; }`;
  document.head.appendChild(styleEl);
}

async function loadFontLibrary(force = false) {
  if (fontsLoadedOnce && !force) return;
  try {
    const res = await fetch('/api/fonts');
    if (!res.ok) return;
    fontCatalog = await res.json();
    fontsLoadedOnce = true;
    (fontCatalog.custom || []).forEach(ensureCustomFontFace);
    (fontCatalog.curated || []).forEach(f => ensureGoogleFontCSS(f.family));
  } catch (err) {
    console.warn('Could not load font library:', err);
  }
}

function renderFontPickerList() {
  const list = els.editorFontList;
  if (!list) return;
  const query = (els.editorFontSearch?.value || '').trim().toLowerCase();
  const category = els.editorFontCategory?.value || 'all';
  const activeFamily = currentClipData?.captionStyle?.fontFamily || DEFAULT_CAPTION_STYLE.fontFamily;

  const combined = [...(fontCatalog.custom || []), ...(fontCatalog.curated || [])];
  const filtered = combined.filter(f => {
    const matchesQuery = !query || f.family.toLowerCase().includes(query);
    const matchesCat = category === 'all' || f.category === category;
    return matchesQuery && matchesCat;
  });

  if (filtered.length === 0) {
    list.innerHTML = '<div style="grid-column:1/-1;font-size:0.75rem;color:var(--text-muted);padding:6px;">No matching fonts found.</div>';
    return;
  }

  list.innerHTML = '';
  filtered.forEach(f => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'font-option-btn' + (f.family.toLowerCase() === activeFamily.toLowerCase() ? ' active' : '');
    btn.innerHTML = `<span class="font-option-name" style="font-family:'${escapeHtml(f.family)}', sans-serif;">${escapeHtml(f.family)}</span><span class="font-option-cat">${escapeHtml(f.category)}</span>`;
    btn.addEventListener('click', () => {
      if (!currentClipData) return;
      currentClipData.captionStyle.fontFamily = f.family;
      if (f.url) ensureCustomFontFace(f);
      else ensureGoogleFontCSS(f.family);
      renderFontPickerList();
      applyCaptionStyleToPreview();
    });
    list.appendChild(btn);
  });
}

function hexToRgba(hex, opacity) {
  const clean = String(hex || '#000000').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean.padEnd(6, '0').slice(0, 6);
  const r = parseInt(full.slice(0, 2), 16) || 0;
  const g = parseInt(full.slice(2, 4), 16) || 0;
  const b = parseInt(full.slice(4, 6), 16) || 0;
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

function applyCaptionStyleToPreview() {
  const overlay = els.editorSubtitleOverlay;
  if (!overlay || !currentClipData) return;
  const s = currentClipData.captionStyle || DEFAULT_CAPTION_STYLE;
  const containerH = els.editorCanvasContainer?.clientHeight || 426;
  const previewPx = Math.max(10, Math.round((Number(s.fontSize) || 90) * (containerH / 1920)));

  overlay.style.fontFamily = `"${s.fontFamily}", "Arial Black", sans-serif`;
  overlay.style.fontSize = `${previewPx}px`;
  overlay.style.fontWeight = s.bold === false ? '400' : '900';
  overlay.style.fontStyle = s.italic ? 'italic' : 'normal';
  overlay.style.textAlign = s.align || 'center';
  overlay.style.color = s.textColor || '#ffffff';
  overlay.style.letterSpacing = `${s.letterSpacing || 0}px`;

  const ow = Math.max(0, Math.round((Number(s.outlineWidth ?? 8)) * (containerH / 1920) * 1.4));
  const oc = s.outlineColor || '#000000';
  const sh = Math.max(0, Math.round((Number(s.shadow ?? 6)) * (containerH / 1920) * 1.5));

  const shadows = [];
  if (ow > 0) {
    shadows.push(
      `${-ow}px ${-ow}px 0 ${oc}`,
      `${ow}px ${-ow}px 0 ${oc}`,
      `${-ow}px ${ow}px 0 ${oc}`,
      `${ow}px ${ow}px 0 ${oc}`
    );
  }
  if (sh > 0) {
    shadows.push(`0px ${sh}px ${sh * 1.5}px rgba(0, 0, 0, 0.85)`);
  }
  overlay.style.textShadow = shadows.length > 0 ? shadows.join(', ') : 'none';

  const bgOp = Number(s.bgOpacity ?? 0);
  overlay.style.backgroundColor = bgOp > 0.01 ? hexToRgba(s.bgColor || '#000000', bgOp) : 'transparent';

  updateSubtitleOverlayContent();
}

function syncCaptionStyleControlsFromClip() {
  if (!currentClipData) return;
  const s = currentClipData.captionStyle || DEFAULT_CAPTION_STYLE;
  if (els.editorSubSize) els.editorSubSize.value = s.fontSize;
  if (els.editorValSubSize) els.editorValSubSize.textContent = `${s.fontSize}px`;
  if (els.editorSubBold) els.editorSubBold.classList.toggle('active', s.bold !== false);
  if (els.editorSubItalic) els.editorSubItalic.classList.toggle('active', Boolean(s.italic));
  els.editorSubAlignGroup?.querySelectorAll('[data-align]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-align') === (s.align || 'center'));
  });
  if (els.editorSubColor) els.editorSubColor.value = s.textColor || '#ffffff';
  if (els.editorSubHighlight) els.editorSubHighlight.value = s.highlightColor || '#ffff00';
  if (els.editorSubOutlineColor) els.editorSubOutlineColor.value = s.outlineColor || '#000000';
  if (els.editorSubBgColor) els.editorSubBgColor.value = s.bgColor || '#000000';
  if (els.editorSubOutlineWidth) els.editorSubOutlineWidth.value = s.outlineWidth ?? 8;
  if (els.editorValSubOutline) els.editorValSubOutline.textContent = String(s.outlineWidth ?? 8);
  if (els.editorSubShadow) els.editorSubShadow.value = s.shadow ?? 6;
  if (els.editorValSubShadow) els.editorValSubShadow.textContent = String(s.shadow ?? 6);
  const bgPct = Math.round((s.bgOpacity ?? 0) * 100);
  if (els.editorSubBgOpacity) els.editorSubBgOpacity.value = bgPct;
  if (els.editorValSubBgOpacity) els.editorValSubBgOpacity.textContent = `${bgPct}%`;
  if (els.editorSubSpacing) els.editorSubSpacing.value = s.letterSpacing ?? 0;
  if (els.editorValSubSpacing) els.editorValSubSpacing.textContent = `${s.letterSpacing ?? 0}px`;
}

// Font search & filter
els.editorFontSearch?.addEventListener('input', renderFontPickerList);
els.editorFontCategory?.addEventListener('change', renderFontPickerList);

// Custom font upload
els.editorFontUploadBtn?.addEventListener('click', () => els.editorFontUploadInput?.click());
els.editorFontUploadInput?.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const dataBase64 = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Failed to read font file'));
      reader.readAsDataURL(file);
    });
    const res = await fetch('/api/fonts/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileName: file.name, dataBase64 }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Font upload failed');
    await loadFontLibrary(true);
    if (currentClipData) {
      currentClipData.captionStyle.fontFamily = data.font.family;
      applyCaptionStyleToPreview();
    }
    renderFontPickerList();
    showToast(`Uploaded font "${data.font.family}"`, 'success');
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    e.target.value = '';
  }
});

// Quick Presets
els.editorCaptionPresets?.querySelectorAll('[data-preset]').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!currentClipData) return;
    const preset = CAPTION_PRESETS[btn.getAttribute('data-preset')];
    if (!preset) return;
    currentClipData.captionStyle = { ...DEFAULT_CAPTION_STYLE, ...currentClipData.captionStyle, ...preset };
    ensureGoogleFontCSS(currentClipData.captionStyle.fontFamily);
    syncCaptionStyleControlsFromClip();
    renderFontPickerList();
    applyCaptionStyleToPreview();
  });
});

// Individual style controls
els.editorSubSize?.addEventListener('input', (e) => {
  if (!currentClipData) return;
  currentClipData.captionStyle.fontSize = Number(e.target.value);
  if (els.editorValSubSize) els.editorValSubSize.textContent = `${e.target.value}px`;
  applyCaptionStyleToPreview();
});
els.editorSubBold?.addEventListener('click', () => {
  if (!currentClipData) return;
  currentClipData.captionStyle.bold = currentClipData.captionStyle.bold === false;
  els.editorSubBold.classList.toggle('active', currentClipData.captionStyle.bold);
  applyCaptionStyleToPreview();
});
els.editorSubItalic?.addEventListener('click', () => {
  if (!currentClipData) return;
  currentClipData.captionStyle.italic = !currentClipData.captionStyle.italic;
  els.editorSubItalic.classList.toggle('active', currentClipData.captionStyle.italic);
  applyCaptionStyleToPreview();
});
els.editorSubAlignGroup?.querySelectorAll('[data-align]').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!currentClipData) return;
    currentClipData.captionStyle.align = btn.getAttribute('data-align');
    els.editorSubAlignGroup.querySelectorAll('[data-align]').forEach(b => b.classList.toggle('active', b === btn));
    applyCaptionStyleToPreview();
  });
});
els.editorSubColor?.addEventListener('input', (e) => {
  if (!currentClipData) return;
  currentClipData.captionStyle.textColor = e.target.value;
  applyCaptionStyleToPreview();
});
els.editorSubHighlight?.addEventListener('input', (e) => {
  if (!currentClipData) return;
  currentClipData.captionStyle.highlightColor = e.target.value;
  applyCaptionStyleToPreview();
});
els.editorSubOutlineColor?.addEventListener('input', (e) => {
  if (!currentClipData) return;
  currentClipData.captionStyle.outlineColor = e.target.value;
  applyCaptionStyleToPreview();
});
els.editorSubBgColor?.addEventListener('input', (e) => {
  if (!currentClipData) return;
  currentClipData.captionStyle.bgColor = e.target.value;
  applyCaptionStyleToPreview();
});
els.editorSubOutlineWidth?.addEventListener('input', (e) => {
  if (!currentClipData) return;
  currentClipData.captionStyle.outlineWidth = Number(e.target.value);
  if (els.editorValSubOutline) els.editorValSubOutline.textContent = e.target.value;
  applyCaptionStyleToPreview();
});
els.editorSubShadow?.addEventListener('input', (e) => {
  if (!currentClipData) return;
  currentClipData.captionStyle.shadow = Number(e.target.value);
  if (els.editorValSubShadow) els.editorValSubShadow.textContent = e.target.value;
  applyCaptionStyleToPreview();
});
els.editorSubBgOpacity?.addEventListener('input', (e) => {
  if (!currentClipData) return;
  currentClipData.captionStyle.bgOpacity = Number(e.target.value) / 100;
  if (els.editorValSubBgOpacity) els.editorValSubBgOpacity.textContent = `${e.target.value}%`;
  applyCaptionStyleToPreview();
});
els.editorSubSpacing?.addEventListener('input', (e) => {
  if (!currentClipData) return;
  currentClipData.captionStyle.letterSpacing = Number(e.target.value);
  if (els.editorValSubSpacing) els.editorValSubSpacing.textContent = `${e.target.value}px`;
  applyCaptionStyleToPreview();
});

// ─── Progress Saver (Auto-Save & Restore) ──
const WORKSPACE_STORAGE_KEY = 'l2s_workspace_state_v1';

function saveWorkspaceState() {
  try {
    if (!Array.isArray(allClips) || allClips.length === 0) return;
    const payload = {
      url: els.urlInput?.value || '',
      allClips,
      selectedIndices: Array.from(selectedClips || []),
      renderedFiles: Array.isArray(renderedFiles) ? renderedFiles : [],
      savedAt: Date.now(),
    };
    localStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.warn('Could not save workspace state:', err);
  }
}

function restoreWorkspaceState() {
  try {
    const raw = localStorage.getItem(WORKSPACE_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || !Array.isArray(saved.allClips) || saved.allClips.length === 0) return;

    if (saved.url && els.urlInput) els.urlInput.value = saved.url;
    allClips = saved.allClips;
    selectedClips = new Set(Array.isArray(saved.selectedIndices) ? saved.selectedIndices : allClips.map((_, i) => i));
    if (typeof showReviewSection === 'function') {
      showReviewSection(allClips);
    }
    if (Array.isArray(saved.renderedFiles) && saved.renderedFiles.length > 0 && typeof showResultsSection === 'function') {
      renderedFiles = saved.renderedFiles;
      showResultsSection(renderedFiles);
    }
    showToast(`Restored ${allClips.length} clips from your last session`, 'info');
  } catch (err) {
    console.warn('Could not restore workspace state:', err);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(restoreWorkspaceState, 150);
});
function syncPlayToggleBtn() {
  if (!els.editorPlayToggle || !els.editorVideo) return;
  els.editorPlayToggle.textContent = els.editorVideo.paused ? '▶ Play' : '⏸ Pause';
}

els.editorVideo.addEventListener('play', syncPlayToggleBtn);
els.editorVideo.addEventListener('pause', syncPlayToggleBtn);

els.editorPlayToggle?.addEventListener('click', () => {
  if (!els.editorVideo) return;
  if (els.editorVideo.paused) {
    els.editorVideo.play().catch(() => {});
  } else {
    els.editorVideo.pause();
  }
});

els.editorZoomReset?.addEventListener('click', () => {
  if (!currentClipData) return;
  els.editorZoom.value = '1.0';
  currentClipData.zoom = 1.0;
  currentClipData.panX = 0;
  currentClipData.panY = 0;
  updateEditorLabels();
  showToast('Zoom & pan reset to default', 'info');
});

els.editorColorReset?.addEventListener('click', () => {
  if (!currentClipData) return;
  els.editorExposure.value = '0';
  els.editorContrast.value = '1.0';
  els.editorSaturation.value = '1.0';
  els.editorSharpen.value = '0.0';
  updateEditorLabels();
  showToast('Colors reset to default', 'info');
});

els.editorCaptionDefault?.addEventListener('click', () => {
  if (!currentClipData) return;
  currentClipData.captionStyle = { ...DEFAULT_CAPTION_STYLE };
  ensureGoogleFontCSS(currentClipData.captionStyle.fontFamily);
  syncCaptionStyleControlsFromClip();
  renderFontPickerList();
  applyCaptionStyleToPreview();
  showToast('Caption style reset to default', 'info');
});

// ─── Video Enhancer & Before/After Preview ──
let isCompareBeforeMode = false;
let enhancerCapsLoaded = false;

function openAiInstallModal() {
  els.aiInstallModal?.classList.add('visible');
}

function closeAiInstallModal() {
  els.aiInstallModal?.classList.remove('visible');
}

els.aiInstallClose?.addEventListener('click', closeAiInstallModal);
els.aiInstallDone?.addEventListener('click', closeAiInstallModal);
els.editorAiUpscaleGuide?.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openAiInstallModal(); });
els.editorAiFaceGuide?.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openAiInstallModal(); });

els.aiInstallRecheck?.addEventListener('click', async () => {
  await loadEnhancerCapabilities(true);
  showToast('Enhancer capabilities re-checked', 'info');
});

async function loadEnhancerCapabilities(force = false) {
  if (enhancerCapsLoaded && !force) return;
  try {
    const res = await fetch('/api/enhancer/capabilities');
    if (!res.ok) return;
    const caps = await res.json();
    enhancerCapsLoaded = true;

    const gpuText = caps.gpu ? `${caps.gpu.name} (${Math.round(caps.gpu.vramMB / 1024)} GB VRAM)` : 'CPU Mode (no NVIDIA GPU detected)';
    if (els.editorEnhanceCaps) {
      els.editorEnhanceCaps.textContent = `Hardware: ${gpuText} • FFmpeg: ${caps.backends.ffmpeg ? 'Ready' : 'Missing'}`;
    }

    if (els.editorEnhanceAiUpscale) {
      els.editorEnhanceAiUpscale.disabled = !caps.backends.realesrgan;
      const wrap = els.editorEnhanceAiUpscale.closest('label');
      if (!caps.backends.realesrgan) {
        if (els.editorAiUpscaleStatus) els.editorAiUpscaleStatus.textContent = '(Not installed)';
        if (els.editorAiUpscaleGuide) els.editorAiUpscaleGuide.style.display = 'inline';
        wrap?.classList.add('disabled');
        if (wrap) wrap.onclick = (e) => { if (els.editorEnhanceAiUpscale.disabled) { e.preventDefault(); openAiInstallModal(); } };
      } else {
        if (els.editorAiUpscaleStatus) els.editorAiUpscaleStatus.textContent = '(Ready)';
        if (els.editorAiUpscaleGuide) els.editorAiUpscaleGuide.style.display = 'none';
        wrap?.classList.remove('disabled');
        if (wrap) wrap.onclick = null;
      }
    }
    if (els.editorEnhanceAiFace) {
      els.editorEnhanceAiFace.disabled = !caps.backends.gfpgan;
      const wrap = els.editorEnhanceAiFace.closest('label');
      if (!caps.backends.gfpgan) {
        if (els.editorAiFaceStatus) els.editorAiFaceStatus.textContent = '(Not installed)';
        if (els.editorAiFaceGuide) els.editorAiFaceGuide.style.display = 'inline';
        wrap?.classList.add('disabled');
        if (wrap) wrap.onclick = (e) => { if (els.editorEnhanceAiFace.disabled) { e.preventDefault(); openAiInstallModal(); } };
      } else {
        if (els.editorAiFaceStatus) els.editorAiFaceStatus.textContent = '(Ready)';
        if (els.editorAiFaceGuide) els.editorAiFaceGuide.style.display = 'none';
        wrap?.classList.remove('disabled');
        if (wrap) wrap.onclick = null;
      }
    }
  } catch (err) {
    if (els.editorEnhanceCaps) {
      els.editorEnhanceCaps.textContent = 'Enhancer running in FFmpeg fallback mode.';
    }
  }
}

function syncEnhancerControlsFromClip() {
  if (!currentClipData) return;
  const e = currentClipData.enhance || {};
  const denoisePct = Math.round((e.denoise || 0) * 100);
  const sharpenPct = Math.round((e.sharpen || 0) * 100);
  if (els.editorEnhanceDenoise) els.editorEnhanceDenoise.value = denoisePct;
  if (els.editorValDenoise) els.editorValDenoise.textContent = `${denoisePct}%`;
  if (els.editorEnhanceSharpen) els.editorEnhanceSharpen.value = sharpenPct;
  if (els.editorValEnhanceSharpen) els.editorValEnhanceSharpen.textContent = `${sharpenPct}%`;
  if (els.editorEnhanceFps) els.editorEnhanceFps.value = String(e.targetFps || 0);
  if (els.editorEnhanceQuality) els.editorEnhanceQuality.value = e.exportQuality || 'high';
  if (els.editorEnhanceInterp) els.editorEnhanceInterp.checked = Boolean(e.frameInterp);
  if (els.editorEnhanceAiUpscale && !els.editorEnhanceAiUpscale.disabled) {
    els.editorEnhanceAiUpscale.checked = Boolean(e.aiUpscale);
  }
  if (els.editorEnhanceAiFace && !els.editorEnhanceAiFace.disabled) {
    els.editorEnhanceAiFace.checked = Boolean(e.aiFace);
  }
  isCompareBeforeMode = false;
  if (els.editorCompareToggle) els.editorCompareToggle.textContent = '👁 After';
}

els.editorCompareToggle?.addEventListener('click', () => {
  isCompareBeforeMode = !isCompareBeforeMode;
  els.editorCompareToggle.textContent = isCompareBeforeMode ? '👁 Before' : '👁 After';
  updateEditorLabels();
});

// Center-column compact tabs (Trim & Crop / Color / Enhancer)
document.querySelectorAll('#editor-center-tabs .editor-tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.getAttribute('data-tab');
    document.querySelectorAll('#editor-center-tabs .editor-tab-btn').forEach(b => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.editor-tab-panel').forEach(p => p.classList.toggle('active', p.getAttribute('data-tab-panel') === tab));
  });
});

els.editorEnhanceDenoise?.addEventListener('input', (e) => {
  if (!currentClipData) return;
  currentClipData.enhance.denoise = Number(e.target.value) / 100;
  if (els.editorValDenoise) els.editorValDenoise.textContent = `${e.target.value}%`;
});

els.editorEnhanceSharpen?.addEventListener('input', (e) => {
  if (!currentClipData) return;
  currentClipData.enhance.sharpen = Number(e.target.value) / 100;
  if (els.editorValEnhanceSharpen) els.editorValEnhanceSharpen.textContent = `${e.target.value}%`;
  updateEditorLabels();
});

els.editorEnhanceFps?.addEventListener('change', (e) => {
  if (!currentClipData) return;
  currentClipData.enhance.targetFps = Number(e.target.value);
});

els.editorEnhanceQuality?.addEventListener('change', (e) => {
  if (!currentClipData) return;
  currentClipData.enhance.exportQuality = e.target.value;
});

els.editorEnhanceInterp?.addEventListener('change', (e) => {
  if (!currentClipData) return;
  currentClipData.enhance.frameInterp = e.target.checked;
});

els.editorEnhanceAiUpscale?.addEventListener('change', (e) => {
  if (!currentClipData) return;
  currentClipData.enhance.aiUpscale = e.target.checked;
});

els.editorEnhanceAiFace?.addEventListener('change', (e) => {
  if (!currentClipData) return;
  currentClipData.enhance.aiFace = e.target.checked;
});

// ─── Volume Controls ────────────────────────
els.volumeToggle.addEventListener('click', () => {
  const vid = els.editorVideo;
  vid.muted = !vid.muted;
  const iconOn = els.volumeToggle.querySelector('.vol-icon-on');
  const iconOff = els.volumeToggle.querySelector('.vol-icon-off');
  if (vid.muted) {
    iconOn.style.display = 'none';
    iconOff.style.display = 'block';
  } else {
    iconOn.style.display = 'block';
    iconOff.style.display = 'none';
  }
});

els.volumeSlider.addEventListener('input', () => {
  els.editorVideo.volume = parseFloat(els.volumeSlider.value);
  if (els.editorVideo.muted && parseFloat(els.volumeSlider.value) > 0) {
    els.editorVideo.muted = false;
    els.volumeToggle.querySelector('.vol-icon-on').style.display = 'block';
    els.volumeToggle.querySelector('.vol-icon-off').style.display = 'none';
  }
});

function updateEditorLabels() {
  if (!currentClipData) return;

  const start = parseFloat(els.editorStart.value);
  const end = parseFloat(els.editorEnd.value);
  let len = end - start;
  if (len < 0) len = 0;
  els.editorValLength.textContent = `${len.toFixed(1)}s`;

  const zoom = parseFloat(els.editorZoom.value);
  els.editorValZoom.textContent = `${zoom.toFixed(1)}x`;

  const bright = 0.0;
  const contrast = parseFloat(els.editorContrast.value);
  const exposure = parseFloat(els.editorExposure.value);
  const saturation = parseFloat(els.editorSaturation.value);
  const sharpen = parseFloat(els.editorSharpen.value);
  
  els.editorValContrast.textContent = contrast.toFixed(2);
  els.editorValExposure.textContent = exposure.toFixed(2);
  els.editorValSaturation.textContent = saturation.toFixed(2);
  els.editorValSharpen.textContent = sharpen.toFixed(2);

  const cssBright = 1 + bright + exposure;
  const enhanceSharpen = currentClipData?.enhance?.sharpen || 0;
  const clarityContrast = contrast + enhanceSharpen * 0.12;
  if (isCompareBeforeMode) {
    els.editorVideo.style.filter = 'none';
  } else {
    els.editorVideo.style.filter = `brightness(${cssBright}) contrast(${clarityContrast}) saturate(${saturation})`;
  }

  const panX = currentClipData.panX ?? 0;
  const panY = currentClipData.panY ?? 0;
  els.editorVideo.style.transform = `translate(-50%, -50%) translate(${panX}px, ${panY}px) scale(${zoom})`;
}

// Drag logic for Canvas Video
let isDraggingCanvas = false;
let startDragX = 0;
let startDragY = 0;
let initialPanX = 0;
let initialPanY = 0;

els.editorCanvasContainer.addEventListener('mousedown', (e) => {
  isDraggingCanvas = true;
  startDragX = e.clientX;
  startDragY = e.clientY;
  initialPanX = currentClipData.panX ?? 0;
  initialPanY = currentClipData.panY ?? 0;
  e.preventDefault();
});

window.addEventListener('mousemove', (e) => {
  if (!isDraggingCanvas || !currentClipData) return;
  const deltaX = e.clientX - startDragX;
  const deltaY = e.clientY - startDragY;
  
  currentClipData.panX = initialPanX + deltaX;
  currentClipData.panY = initialPanY + deltaY;
  updateEditorLabels();
});

window.addEventListener('mouseup', () => {
  isDraggingCanvas = false;
});

// Responsive Trimming (Scrubbing)
els.editorStart.addEventListener('input', () => {
  const start = parseFloat(els.editorStart.value);
  if (els.editorVideo.readyState >= 1) {
    els.editorVideo.currentTime = start;
  }
  updateEditorLabels();
});

// Editor Event Listeners
[els.editorEnd, els.editorZoom, els.editorExposure, els.editorContrast, els.editorSaturation, els.editorSharpen].forEach(el => {
  if(el) el.addEventListener("input", updateEditorLabels);
});

els.editorCloseBtn.addEventListener("click", closeEditor);
els.editorCancelBtn.addEventListener("click", closeEditor);

els.editorSaveBtn.addEventListener("click", async () => {
  if (editingClipIndex >= 0 && currentClipData) {
    const start = parseFloat(els.editorStart.value);
    const end = parseFloat(els.editorEnd.value);
    if (start >= end) {
      showToast("Start time must be before end time", "error");
      return;
    }

    allClips[editingClipIndex].editStart = start;
    allClips[editingClipIndex].editEnd = end;
    allClips[editingClipIndex].duration = Math.round(end - start);
    allClips[editingClipIndex].zoom = parseFloat(els.editorZoom.value);
    allClips[editingClipIndex].panX = currentClipData.panX;
    allClips[editingClipIndex].panY = currentClipData.panY;
    
    const containerHeight = els.editorCanvasContainer.clientHeight || 320;
    allClips[editingClipIndex].normPanX = currentClipData.panX / containerHeight;
    allClips[editingClipIndex].normPanY = currentClipData.panY / containerHeight;
    
    allClips[editingClipIndex].brightness = 0.0;
    allClips[editingClipIndex].contrast = parseFloat(els.editorContrast.value);
    allClips[editingClipIndex].exposure = parseFloat(els.editorExposure.value);
    allClips[editingClipIndex].saturation = parseFloat(els.editorSaturation.value);
    allClips[editingClipIndex].sharpen = parseFloat(els.editorSharpen.value);
    allClips[editingClipIndex].aspectRatio = currentEditorRatio;
    allClips[editingClipIndex].captionsEnabled = els.editorCaptionsToggle.checked;
    allClips[editingClipIndex].subX = currentClipData.subX ?? DEFAULT_SUB_X;
    allClips[editingClipIndex].subY = currentClipData.subY ?? DEFAULT_SUB_Y;
    allClips[editingClipIndex].words = JSON.parse(JSON.stringify(currentClipData.words || []));
    allClips[editingClipIndex].originalWords = JSON.parse(JSON.stringify(currentClipData.originalWords || []));
    allClips[editingClipIndex].captionsManuallyEdited = Boolean(currentClipData.captionsManuallyEdited);
    allClips[editingClipIndex].captionStyle = { ...(currentClipData.captionStyle || DEFAULT_CAPTION_STYLE) };
    if (currentClipData.captionsManuallyEdited) {
      allClips[editingClipIndex].text = allClips[editingClipIndex].words.map(w => w.word).join(' ').trim();
    }
    allClips[editingClipIndex].enhance = { ...(currentClipData.enhance || {}) };
    allClips[editingClipIndex].quality = els.editorQualitySelect ? els.editorQualitySelect.value : '1080p';
    saveWorkspaceState();
    
    const cards = els.reviewGrid.querySelectorAll(".clip-card");
    if (cards[editingClipIndex]) {
      const durBadge = cards[editingClipIndex].querySelector(".badge-duration");
      if (durBadge) durBadge.textContent = `${allClips[editingClipIndex].duration}s`;
      const cardText = cards[editingClipIndex].querySelector(".clip-card-text");
      if (cardText && allClips[editingClipIndex].captionsManuallyEdited) {
        cardText.textContent = allClips[editingClipIndex].text;
      }
    }

    if (editorReRenderIndex >= 0) {
      const reRenderIdx = editorReRenderIndex;
      showToast("Re-rendering clip...", "info");
      const clipData = allClips[editingClipIndex];
      closeEditor();
      
      try {
        const res = await fetch('/api/re-render', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ clipIndex: reRenderIdx, clipData }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Re-render failed');
      } catch (err) {
        appendLog(`Re-render failed: ${err.message}`, 'error');
        showToast('Re-render failed: ' + err.message, 'error');
      }
    } else {
      showToast("Clip settings saved!", "success");
      closeEditor();
    }
  }
});

// ─── Timestamp Logic ─────────────────────────

// Parse time string "mm:ss" or "h:mm:ss" to seconds
function parseTimeStr(str) {
  if (!str || !str.trim()) return NaN;
  const parts = str.trim().split(':').map(Number);
  if (parts.some(isNaN)) return NaN;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 1) return parts[0];
  return NaN;
}

// Get all valid timestamps as [{start, end}]
function getTimestamps() {
  const rows = els.timestampRows.querySelectorAll('.timestamp-row');
  const result = [];
  rows.forEach(row => {
    const startStr = row.querySelector('.ts-start')?.value;
    const endStr = row.querySelector('.ts-end')?.value;
    const start = parseTimeStr(startStr);
    const end = parseTimeStr(endStr);
    if (!isNaN(start) && !isNaN(end) && end > start) {
      result.push({ start, end });
    }
  });
  return result;
}

// Add timestamp row
let tsCounter = 1;
els.btnAddTs.addEventListener('click', () => {
  const row = document.createElement('div');
  row.className = 'timestamp-row';
  row.setAttribute('data-ts-index', tsCounter++);
  row.innerHTML = `
    <input type="text" class="ts-start" placeholder="0:00" />
    <span class="timestamp-sep">→</span>
    <input type="text" class="ts-end" placeholder="0:30" />
    <button type="button" class="btn-remove-ts" title="Remove">×</button>
  `;
  els.timestampRows.appendChild(row);
  bindRemoveBtn(row.querySelector('.btn-remove-ts'));
  
  // Seek workspace video to help user pick timestamps
  const startInput = row.querySelector('.ts-start');
  startInput.addEventListener('change', () => {
    const time = parseTimeStr(startInput.value);
    if (!isNaN(time) && els.workspaceLocalVideo.readyState >= 1) {
      els.workspaceLocalVideo.currentTime = time;
    }
  });
});

// Remove timestamp row
function bindRemoveBtn(btn) {
  if (!btn) return;
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const row = btn.closest('.timestamp-row');
    if (row) {
      row.style.animation = 'none';
      row.style.opacity = '0';
      row.style.transform = 'translateX(-10px)';
      row.style.transition = 'all 0.2s ease';
      setTimeout(() => row.remove(), 200);
    }
  });
}

// Bind existing remove buttons
els.timestampRows.querySelectorAll('.btn-remove-ts').forEach(bindRemoveBtn);

// ─── Publish Section Logic ───────────────────
let platformConnections = { instagram: false, youtube: false };

// ─── Setup Guide Toggle ─────────────────────
const setupGuideToggle = $('#setup-guide-toggle');
const setupGuidePanel = $('#setup-guide-panel');
if (setupGuideToggle && setupGuidePanel) {
  setupGuideToggle.addEventListener('click', () => {
    setupGuideToggle.classList.toggle('open');
    setupGuidePanel.classList.toggle('open');
  });
}

// ─── Connection Status ──────────────────────
async function checkConnectionStatus() {
  try {
    const res = await fetch('/api/connection-status');
    const data = await res.json();

    if (data.connections) {
      if (data.connections.youtube?.connected) {
        setPlatformConnected('youtube', data.connections.youtube.username);
      }
      if (data.connections.instagram?.connected) {
        setPlatformConnected('instagram', data.connections.instagram.username);
      }
    }
  } catch (e) {
    // Server not ready yet
  }
}

function setPlatformConnected(platform, username) {
  platformConnections[platform] = true;
  const statusEl = platform === 'youtube' ? els.ytStatus : els.igStatus;
  const btnEl = platform === 'youtube' ? els.btnConnectYt : els.btnConnectIg;

  statusEl.textContent = username || 'Connected';
  statusEl.classList.add('connected');
  btnEl.innerHTML = `✓ Connected`;
  btnEl.classList.add('connected');
  updatePublishButton();
}

function setPlatformDisconnected(platform) {
  platformConnections[platform] = false;
  const statusEl = platform === 'youtube' ? els.ytStatus : els.igStatus;
  const btnEl = platform === 'youtube' ? els.btnConnectYt : els.btnConnectIg;

  statusEl.textContent = 'Not Connected';
  statusEl.classList.remove('connected');
  btnEl.innerHTML = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v12M1 7h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> Connect`;
  btnEl.classList.remove('connected');
  updatePublishButton();
}

function updatePublishButton() {
  const anyConnected = platformConnections.instagram || platformConnections.youtube;
  const hasFiles = renderedFiles.length > 0 || selectedClips.size > 0;
  els.btnPublish.disabled = !(anyConnected && hasFiles);
}

checkConnectionStatus();

// Listen for OAuth callback from popup window
window.addEventListener('message', (event) => {
  if (event.data?.type === 'oauth_callback') {
    const { platform, success, username, error } = event.data;
    if (success) {
      setPlatformConnected(platform, username);
      showToast(`${platform.charAt(0).toUpperCase() + platform.slice(1)} connected as ${username}!`, 'success');
    } else {
      showToast(`${platform} auth failed: ${error || 'Unknown error'}`, 'error');
    }
  }
});

// ─── Instagram Connect ──────────────────────
els.btnConnectIg.addEventListener('click', async () => {
  if (platformConnections.instagram) {
    try {
      await fetch('/api/disconnect/instagram', { method: 'POST' });
      setPlatformDisconnected('instagram');
      showToast('Instagram disconnected', 'info');
    } catch (err) {
      showToast('Failed to disconnect Instagram', 'error');
    }
    return;
  }

  try {
    const res = await fetch('/api/connect/instagram', { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      setPlatformConnected('instagram', data.username);
      showToast('Instagram connected!', 'success');
    } else if (data.authUrl) {
      window.open(data.authUrl, '_blank', 'width=600,height=700');
      showToast('Complete login in the popup window', 'info');
    } else if (data.needsSetup) {
      setupGuideToggle?.classList.add('open');
      setupGuidePanel?.classList.add('open');
      showToast(data.message || 'OAuth not configured. See Setup Guide.', 'warning');
    } else {
      showToast(data.message || 'OAuth not configured yet', 'warning');
    }
  } catch (err) {
    showToast('Failed to connect Instagram', 'error');
  }
});

// ─── YouTube Connect ────────────────────────
els.btnConnectYt.addEventListener('click', async () => {
  if (platformConnections.youtube) {
    try {
      await fetch('/api/disconnect/youtube', { method: 'POST' });
      setPlatformDisconnected('youtube');
      showToast('YouTube disconnected', 'info');
    } catch (err) {
      showToast('Failed to disconnect YouTube', 'error');
    }
    return;
  }

  try {
    const res = await fetch('/api/connect/youtube', { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      setPlatformConnected('youtube', data.username);
      showToast('YouTube connected!', 'success');
    } else if (data.authUrl) {
      window.open(data.authUrl, '_blank', 'width=600,height=700');
      showToast('Complete login in the popup window', 'info');
    } else if (data.needsSetup) {
      setupGuideToggle?.classList.add('open');
      setupGuidePanel?.classList.add('open');
      showToast(data.message || 'OAuth not configured. See Setup Guide.', 'warning');
    } else {
      showToast(data.message || 'OAuth not configured yet', 'warning');
    }
  } catch (err) {
    showToast('Failed to connect YouTube', 'error');
  }
});

// ─── Auto-Fill Buttons ──────────────────────
function getFirstClipContent() {
  const selectedArr = Array.from(selectedClips);
  if (selectedArr.length > 0 && allClips[selectedArr[0]]) {
    return allClips[selectedArr[0]];
  }
  if (allClips.length > 0) {
    return allClips[0];
  }
  return null;
}

function autoFillField(fieldId, value, btnId) {
  const field = $(`#${fieldId}`);
  const btn = $(`#${btnId}`);
  if (field && value) {
    field.value = value;
    if (btn) {
      btn.classList.add('filled');
      btn.textContent = '✅ Filled';
      setTimeout(() => {
        btn.textContent = '🤖 AI Fill';
        btn.classList.remove('filled');
      }, 2000);
    }
  } else {
    showToast('No AI content available yet. Generate clips first.', 'warning');
  }
}

$('#btn-autofill-ig-caption')?.addEventListener('click', () => {
  const clip = getFirstClipContent();
  if (clip) {
    const caption = `${clip.caption || ''}\n\n${clip.hashtags || ''}\n\n🔥 Follow for more!`;
    autoFillField('ig-caption', caption.trim(), 'btn-autofill-ig-caption');
  } else {
    showToast('No AI content available. Generate clips first.', 'warning');
  }
});

$('#btn-autofill-ig-tags')?.addEventListener('click', () => {
  const clip = getFirstClipContent();
  autoFillField('ig-hashtags', clip?.hashtags || '#reels #viral #trending', 'btn-autofill-ig-tags');
});

$('#btn-autofill-yt-title')?.addEventListener('click', () => {
  const clip = getFirstClipContent();
  autoFillField('yt-title', clip ? `${clip.title} #Shorts` : '', 'btn-autofill-yt-title');
});

$('#btn-autofill-yt-desc')?.addEventListener('click', () => {
  const clip = getFirstClipContent();
  if (clip) {
    const desc = `${clip.description || ''}\n\n${clip.hashtags || ''}\n\n📌 Subscribe for more content!`;
    autoFillField('yt-description', desc.trim(), 'btn-autofill-yt-desc');
  } else {
    showToast('No AI content available. Generate clips first.', 'warning');
  }
});

$('#btn-autofill-yt-tags')?.addEventListener('click', () => {
  const clip = getFirstClipContent();
  const tags = clip?.hashtags
    ? clip.hashtags.replace(/#/g, '').split(/\s+/).filter(Boolean).join(', ')
    : 'shorts, viral, trending';
  autoFillField('yt-tags', tags, 'btn-autofill-yt-tags');
});

// ─── Publish Progress ───────────────────────
const publishProgressEl = $('#publish-progress');

function updatePublishProgress(clipIndex, total, status, result) {
  if (!publishProgressEl) return;

  let statusRow = publishProgressEl.querySelector(`[data-publish-clip="${clipIndex}"]`);

  if (!statusRow) {
    statusRow = document.createElement('div');
    statusRow.className = 'publish-clip-status';
    statusRow.setAttribute('data-publish-clip', clipIndex);
    statusRow.innerHTML = `
      <span class="clip-label">Clip ${clipIndex + 1}</span>
      <div class="clip-platforms"></div>
    `;
    publishProgressEl.appendChild(statusRow);
  }

  const platformsEl = statusRow.querySelector('.clip-platforms');

  if (status === 'uploading') {
    platformsEl.innerHTML = '';
    if (platformConnections.youtube) {
      platformsEl.innerHTML += `<span class="publish-platform-tag uploading">📺 YouTube — Uploading...</span>`;
    }
    if (platformConnections.instagram) {
      platformsEl.innerHTML += `<span class="publish-platform-tag uploading">📱 Instagram — Uploading...</span>`;
    }
  } else if (status === 'done' || status === 'error') {
    platformsEl.innerHTML = '';
    if (result?.youtube) {
      const ytClass = result.youtube.success ? 'done' : 'error';
      const ytText = result.youtube.success ? `✅ Published` : `❌ ${result.youtube.error || 'Failed'}`;
      platformsEl.innerHTML += `<span class="publish-platform-tag ${ytClass}">📺 YouTube — ${ytText}</span>`;
    }
    if (result?.instagram) {
      const igClass = result.instagram.success ? 'done' : 'error';
      const igText = result.instagram.success ? `✅ Published` : `❌ ${result.instagram.error || 'Failed'}`;
      platformsEl.innerHTML += `<span class="publish-platform-tag ${igClass}">📱 Instagram — ${igText}</span>`;
    }
  }
}

// ─── Publish Clips ──────────────────────────
els.btnPublish.addEventListener('click', async () => {
  if (els.btnPublish.disabled) return;
  els.btnPublish.disabled = true;
  els.btnPublish.classList.add('loading');

  if (publishProgressEl) publishProgressEl.innerHTML = '';

  const workflow = {
    instagram: platformConnections.instagram ? {
      caption: $('#ig-caption')?.value || '{caption}\n\n{hashtags}',
      hashtags: $('#ig-hashtags')?.value || '',
    } : null,
    youtube: platformConnections.youtube ? {
      title: $('#yt-title')?.value || '{title} #Shorts',
      description: $('#yt-description')?.value || '{description}\n\n{hashtags}',
      tags: $('#yt-tags')?.value || 'shorts, viral, trending',
      audience: $('#yt-audience')?.value || 'all',
      visibility: $('#yt-visibility')?.value || 'public',
    } : null,
  };

  try {
    const selectedArr = Array.from(selectedClips).map(i => allClips[i]).filter(Boolean);
    const res = await fetch('/api/publish', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clips: selectedArr,
        files: renderedFiles,
        workflow,
      }),
    });

    const data = await res.json();
    if (data.success) {
      showToast(data.message || 'Publishing started...', 'info');
    } else {
      showToast(data.message || 'Publish failed', 'error');
      els.btnPublish.disabled = false;
      els.btnPublish.classList.remove('loading');
    }
  } catch (err) {
    showToast('Publish failed: ' + err.message, 'error');
    els.btnPublish.disabled = false;
    els.btnPublish.classList.remove('loading');
  }
});
