'use strict';

const el = id => document.getElementById(id);
const storageKey = 'hk-public-housing.language';
const stateKey = 'hk-public-housing.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  scheduleYear: '2025-26',
  householdSize: 2,
  grossIncome: 22000,
  netAssets: 280000,
  deductMpf: true,
  mpfEarners: 1,
  allElderly: false
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeInput(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeInput(DEFAULT_STATE);
    return normalizeInput(parsed);
  } catch {
    return normalizeInput(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatHkd(amount) {
  return 'HK$' + Math.round(amount).toLocaleString('en-US');
}

function svgEl(tag, attrs = {}) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

function renderMeter(svg, ratio, pass) {
  if (!svg) return;
  const W = 240;
  const H = 10;
  const clamped = Math.max(0, Math.min(1, ratio));
  const fillColor = !pass ? '#a63429' : ratio >= 0.9 ? '#9a5b13' : '#2f5746';
  const track = svgEl('rect', { x: 0, y: 0, width: W, height: H, rx: 5, fill: '#ebe8dd' });
  const bar = svgEl('rect', {
    x: 0, y: 0, width: (clamped * W).toFixed(1), height: H, rx: 5, fill: fillColor
  });
  svg.replaceChildren(track, bar);
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'hk-public-housing', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

function renderLimitsTable() {
  const tbody = el('limitsTableBody');
  if (!tbody) return;
  const table = PRH_LIMITS[state.scheduleYear];
  const rows = [];
  for (let n = 1; n <= 10; n++) {
    const row = table[n];
    const tr = document.createElement('tr');
    const c1 = document.createElement('td');
    c1.textContent = n === 10 ? '10+' : String(n);
    const c2 = document.createElement('td');
    c2.textContent = formatHkd(row.income);
    const c3 = document.createElement('td');
    c3.textContent = formatHkd(row.asset);
    const c4 = document.createElement('td');
    c4.textContent = formatHkd(row.asset * 2);
    tr.append(c1, c2, c3, c4);
    rows.push(tr);
  }
  tbody.replaceChildren(...rows);
}

function renderScheme(prefix, res, assessedIncome, netAssets, t) {
  const statusMap = {
    eligible: t.statusEligible,
    income_over: t.statusIncomeOver,
    asset_over: t.statusAssetOver,
    both_over: t.statusBothOver
  };
  const pill = el(prefix + 'Status');
  pill.dataset.status = res.status;
  pill.textContent = statusMap[res.status];

  el(prefix + 'IncFraction').textContent = `${formatHkd(assessedIncome)} / ${formatHkd(res.incomeLimit)}`;
  renderMeter(el(prefix + 'IncBar'), res.incomeRatio, res.incomePass);
  const incDiffEl = el(prefix + 'IncDiff');
  incDiffEl.classList.toggle('over', !res.incomePass);
  incDiffEl.textContent = res.incomePass
    ? t.leftAmount.replace('{amt}', formatHkd(res.incomeHeadroom))
    : t.overAmount.replace('{amt}', formatHkd(Math.abs(res.incomeHeadroom)));

  el(prefix + 'AstFraction').textContent = `${formatHkd(netAssets)} / ${formatHkd(res.assetLimit)}`;
  renderMeter(el(prefix + 'AstBar'), res.assetRatio, res.assetPass);
  const astDiffEl = el(prefix + 'AstDiff');
  astDiffEl.classList.toggle('over', !res.assetPass);
  astDiffEl.textContent = res.assetPass
    ? t.leftAmount.replace('{amt}', formatHkd(res.assetHeadroom))
    : t.overAmount.replace('{amt}', formatHkd(Math.abs(res.assetHeadroom)));
}

function render() {
  const t = messages[currentLang()];
  const result = evaluateEligibility(state);
  state = result.config;

  el('assessedIncomeValue').textContent = formatHkd(result.assessedIncome);
  el('mpfBadge').textContent = state.deductMpf
    ? t.mpfSaved.replace('{mpf}', formatHkd(result.mpfDeduction))
    : t.mpfOff;
  el('scheduleBadge').textContent = state.scheduleYear === '2026-27' ? t.schedule2026 : t.schedule2025;
  el('prhElderlyTag').hidden = !state.allElderly;

  renderScheme('prh', result.prh, result.assessedIncome, state.netAssets, t);
  renderScheme('hos', result.hos, result.assessedIncome, state.netAssets, t);

  // Household size buttons
  for (const btn of document.querySelectorAll('[data-size]')) {
    const size = Number(btn.dataset.size);
    const active = size === 6 ? state.householdSize >= 6 : state.householdSize === size;
    btn.setAttribute('aria-pressed', String(active));
  }
  const subRow = el('subSizeRow');
  subRow.hidden = state.householdSize < 6;
  for (const btn of document.querySelectorAll('[data-sub-size]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.subSize) === state.householdSize));
  }

  // Inputs sync
  const incomeInput = el('income');
  if (document.activeElement !== incomeInput) incomeInput.value = String(state.grossIncome);
  el('incomeRange').value = String(Math.min(90000, state.grossIncome));

  const assetsInput = el('assets');
  if (document.activeElement !== assetsInput) assetsInput.value = String(state.netAssets);
  el('assetsRange').value = String(Math.min(1600000, state.netAssets));

  // Toggles
  el('mpfToggle').setAttribute('aria-pressed', String(state.deductMpf));
  el('elderlyToggle').setAttribute('aria-pressed', String(state.allElderly));

  const earnersRow = el('mpfEarnersRow');
  earnersRow.hidden = !state.deductMpf;
  const maxEarners = Math.min(4, state.householdSize);
  for (const btn of document.querySelectorAll('[data-earners]')) {
    const n = Number(btn.dataset.earners);
    btn.disabled = n > maxEarners;
    btn.setAttribute('aria-pressed', String(n === state.mpfEarners));
  }

  // Schedule selector inside Help
  for (const btn of document.querySelectorAll('[data-schedule]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.schedule === state.scheduleYear));
  }
  renderLimitsTable();
}

// Event wiring
for (const btn of document.querySelectorAll('[data-size]')) {
  btn.onclick = () => {
    const n = Number(btn.dataset.size);
    const nextSize = n === 6 ? (state.householdSize >= 6 ? state.householdSize : 6) : n;
    state = normalizeInput({ ...state, householdSize: nextSize });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-sub-size]')) {
  btn.onclick = () => {
    state = normalizeInput({ ...state, householdSize: Number(btn.dataset.subSize) });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-earners]')) {
  btn.onclick = () => {
    state = normalizeInput({ ...state, mpfEarners: Number(btn.dataset.earners) });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-schedule]')) {
  btn.onclick = () => {
    state = normalizeInput({ ...state, scheduleYear: btn.dataset.schedule });
    saveState();
    render();
  };
}

function updateIncome(next) {
  state = normalizeInput({ ...state, grossIncome: Math.max(0, next) });
  saveState();
  render();
}

el('incomeDown').onclick = () => updateIncome(state.grossIncome - 1000);
el('incomeUp').onclick = () => updateIncome(state.grossIncome + 1000);
el('income').oninput = () => {
  const v = Number(el('income').value);
  if (Number.isFinite(v) && v >= 0) updateIncome(v);
};
el('income').onblur = () => { el('income').value = String(state.grossIncome); };
el('incomeRange').oninput = () => updateIncome(Number(el('incomeRange').value));

function updateAssets(next) {
  state = normalizeInput({ ...state, netAssets: Math.max(0, next) });
  saveState();
  render();
}

el('assetsDown').onclick = () => updateAssets(state.netAssets - 20000);
el('assetsUp').onclick = () => updateAssets(state.netAssets + 20000);
el('assets').oninput = () => {
  const v = Number(el('assets').value);
  if (Number.isFinite(v) && v >= 0) updateAssets(v);
};
el('assets').onblur = () => { el('assets').value = String(state.netAssets); };
el('assetsRange').oninput = () => updateAssets(Number(el('assetsRange').value));

el('mpfToggle').onclick = () => {
  state = normalizeInput({ ...state, deductMpf: !state.deductMpf });
  saveState();
  render();
};

el('elderlyToggle').onclick = () => {
  state = normalizeInput({ ...state, allElderly: !state.allElderly });
  saveState();
  render();
};

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  const res = evaluateEligibility(state);
  const statusMap = {
    eligible: t.statusEligible,
    income_over: t.statusIncomeOver,
    asset_over: t.statusAssetOver,
    both_over: t.statusBothOver
  };
  const text = t.summaryTemplate
    .replace('{schedule}', state.scheduleYear)
    .replace('{size}', state.householdSize === 10 ? '10+' : String(state.householdSize))
    .replace('{elderly}', state.allElderly ? ` (${t.elderlyDoubleBadge})` : '')
    .replace('{gross}', formatHkd(state.grossIncome))
    .replace('{mpf}', formatHkd(res.mpfDeduction))
    .replace('{assessed}', formatHkd(res.assessedIncome))
    .replace('{assets}', formatHkd(state.netAssets))
    .replace('{prhStatus}', statusMap[res.prh.status])
    .replace('{prhInc}', `${formatHkd(res.assessedIncome)}/${formatHkd(res.prh.incomeLimit)}`)
    .replace('{prhAst}', `${formatHkd(state.netAssets)}/${formatHkd(res.prh.assetLimit)}`)
    .replace('{hosStatus}', statusMap[res.hos.status])
    .replace('{hosInc}', `${formatHkd(res.assessedIncome)}/${formatHkd(res.hos.incomeLimit)}`)
    .replace('{hosAst}', `${formatHkd(state.netAssets)}/${formatHkd(res.hos.assetLimit)}`);

  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
    } else {
      showToast(t.copyFallback);
    }
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeInput(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeInput(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();
