'use strict';

import * as pdfjsLib from './pdf.min.mjs';
import {
  REQ_PRESETS,
  SAMPLE_CANDIDATES,
  analyzeCandidate,
  inferCandidateName,
  exportShortlistCsv,
  normalizeResumeText
} from './engine.mjs?v=20261230-1';

pdfjsLib.GlobalWorkerOptions.workerSrc = './pdf.worker.min.mjs';

const STORAGE_KEY = 'screensignal_reqs_v2';

let savedReqs = [];
let activeReqId = '';
let candidates = [];
let selectedId = '';

function loadReqsFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return REQ_PRESETS.map(r => ({ ...r }));
}

function persistReqs() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedReqs));
  } catch {}
}

function getActiveReq() {
  return savedReqs.find(r => r.id === activeReqId) || savedReqs[0];
}

function renderReqControls() {
  const sel = document.getElementById('req-select');
  sel.replaceChildren();
  for (const r of savedReqs) {
    const opt = document.createElement('option');
    opt.value = r.id;
    opt.textContent = r.title;
    if (r.id === activeReqId) opt.selected = true;
    sel.append(opt);
  }
  const active = getActiveReq();
  document.getElementById('req-title-input').value = active.title;
  document.getElementById('jd-input').value = active.jd;
}

function rescoreAll() {
  const jd = document.getElementById('jd-input').value;
  candidates = candidates.map(c => ({
    ...c,
    analysis: analyzeCandidate(jd, c.text, c.name)
  }));
  candidates.sort((a, b) => b.analysis.score - a.analysis.score);
  if (!candidates.some(c => c.id === selectedId)) {
    selectedId = candidates[0]?.id || '';
  }
  renderShortlist();
  renderSelectedDetail();
}

function makeEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function renderShortlist() {
  const out = document.getElementById('shortlist-out');
  out.replaceChildren();
  if (!candidates.length) {
    out.append(makeEl('p', 'sub', 'No candidates loaded yet. Drop PDFs above or click "Load 3 Sample Candidates".'));
    return;
  }
  const tbl = document.createElement('table');
  const thead = document.createElement('thead');
  const hr = document.createElement('tr');
  ['#', 'Candidate', 'Source', 'Evidence Density', 'JD Pillars', 'Proofs / Flags'].forEach(h => hr.append(makeEl('th', '', h)));
  thead.append(hr);
  const tbody = document.createElement('tbody');

  candidates.forEach((c, idx) => {
    const a = c.analysis;
    const tr = document.createElement('tr');
    tr.className = 'cand-row' + (c.id === selectedId ? ' selected' : '');
    tr.addEventListener('click', () => {
      selectedId = c.id;
      renderShortlist();
      renderSelectedDetail();
    });
    tr.append(
      makeEl('td', '', String(idx + 1)),
      makeEl('td', '', c.name),
      makeEl('td', '', c.source)
    );
    const tdV = document.createElement('td');
    tdV.append(makeEl('span', a.verdictClass, a.evidenceLabel));
    tr.append(
      tdV,
      makeEl('td', '', `${a.matchedPillars}/${a.totalActivePillars}`),
      makeEl('td', '', `${a.proofs.length} proofs / ${a.buzzwords.length} flags`)
    );
    tbody.append(tr);
  });

  tbl.append(thead, tbody);
  out.append(tbl);
}

function renderSelectedDetail() {
  const sel = candidates.find(c => c.id === selectedId);
  const res = sel ? sel.analysis : analyzeCandidate(document.getElementById('jd-input').value, '');

  const kpiStrip = document.getElementById('kpi-strip');
  kpiStrip.replaceChildren();
  const card1 = makeEl('div', 'card');
  card1.append(
    makeEl('div', 'kpi-label', sel ? `${sel.name} Evidence Tier` : 'Evidence Tier'),
    makeEl('div', 'kpi', `${res.proofs.length} Proofs`),
    makeEl('span', res.verdictClass, res.evidenceLabel)
  );

  const card2 = makeEl('div', 'card');
  card2.append(
    makeEl('div', 'kpi-label', 'Active JD Pillars'),
    makeEl('div', 'kpi', `${res.matchedPillars} / ${res.totalActivePillars}`),
    makeEl('div', 'sub', 'Matched across pillars in saved JD')
  );

  const card3 = makeEl('div', 'card');
  card3.append(
    makeEl('div', 'kpi-label', 'Verified Proof Anchors'),
    makeEl('div', 'kpi', String(res.proofs.length)),
    makeEl('div', 'sub', 'Latency, sample size, stats, cost, caveats')
  );

  const card4 = makeEl('div', 'card');
  card4.append(
    makeEl('div', 'kpi-label', 'Unbacked / Hype Flags'),
    makeEl('div', 'kpi', String(res.buzzwords.length)),
    makeEl('div', 'sub', 'Vague hype + unquantified AI claims')
  );
  kpiStrip.append(card1, card2, card3, card4);

  const briefOut = document.getElementById('brief-out');
  briefOut.replaceChildren();
  const pre = document.createElement('pre');
  pre.id = 'brief-pre';
  pre.textContent = res.brief;
  briefOut.append(pre);

  const covOut = document.getElementById('coverage-out');
  covOut.replaceChildren();
  if (res.empty) {
    covOut.append(makeEl('p', 'sub', res.brief));
  } else {
    if (res.jdKeywordsMatched.length || res.jdKeywordsMissing.length) {
      covOut.append(makeEl('p', 'sub',
        `JD Keyword Alignment — Matched (${res.jdKeywordsMatched.length}): ${res.jdKeywordsMatched.join(', ') || 'None'} · Missing / Probe (${res.jdKeywordsMissing.length}): ${res.jdKeywordsMissing.join(', ') || 'None'}`
      ));
    }
    const tbl = document.createElement('table');
    const thead = document.createElement('thead');
    const hr = document.createElement('tr');
    ['Active JD Pillar', 'Status', 'Matched Resume Signals'].forEach(h => hr.append(makeEl('th', '', h)));
    thead.append(hr);
    const tbody = document.createElement('tbody');
    for (const c of res.coverage) {
      const tr = document.createElement('tr');
      const td2 = document.createElement('td');
      td2.append(makeEl('span', c.statusClass, c.status));
      tr.append(
        makeEl('td', '', c.label),
        td2,
        makeEl('td', '', c.resHits.length ? c.resHits.join(', ') : 'No matching terms found')
      );
      tbody.append(tr);
    }
    tbl.append(thead, tbody);
    covOut.append(tbl);
  }

  const evOut = document.getElementById('evidence-out');
  evOut.replaceChildren();
  const left = makeEl('div', 'probe-card');
  left.append(makeEl('h3', '', `Verified Production Proof (${res.proofs.length})`));
  if (res.proofs.length) {
    const ul = document.createElement('ul');
    ul.className = 'ev-list';
    res.proofs.forEach(p => ul.append(makeEl('li', '', `${p.label}: ${p.snippet}`)));
    left.append(ul);
  } else {
    left.append(makeEl('p', 'sub', 'No quantitative latency, sample-size, statistical, or cost proof detected.'));
  }

  const right = makeEl('div', 'probe-card');
  right.append(makeEl('h3', '', `Unquantified Claims & Buzzwords (${res.buzzwords.length})`));
  if (res.buzzwords.length) {
    const ul = document.createElement('ul');
    ul.className = 'ev-list';
    res.buzzwords.forEach(b => ul.append(makeEl('li', '', `${b.label}: "${b.snippet}"`)));
    right.append(ul);
  } else {
    right.append(makeEl('p', 'sub', 'Zero unquantified AI claims or hype phrases flagged.'));
  }
  evOut.append(left, right);

  const qOut = document.getElementById('questions-out');
  qOut.replaceChildren();
  if (!res.questions.length) {
    qOut.append(makeEl('p', 'sub', 'Select or upload a resume to generate calibrated phone-screen probes.'));
  } else {
    for (const q of res.questions) {
      const box = makeEl('div', 'probe-card');
      box.append(
        makeEl('h3', '', `${q.pillar} (${q.reason})`),
        makeEl('div', 'probe-meta', `Ask Verbatim: "${q.ask}"`),
        makeEl('div', 'probe-meta', `Green Flag (Pass to HM): ${q.green}`),
        makeEl('div', 'probe-meta', `Red Flag (Likely Wrapper): ${q.red}`)
      );
      qOut.append(box);
    }
  }
}

async function extractPdfText(arrayBuffer) {
  const doc = await pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer), isEvalSupported: false }).promise;
  let fullText = '';
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const tc = await page.getTextContent();
    let prevY = null;
    let line = '';
    for (const item of tc.items) {
      const y = item.transform ? item.transform[5] : null;
      if (prevY !== null && y !== null && Math.abs(y - prevY) > 4) {
        fullText += line.trim() + '\n';
        line = '';
      }
      line += item.str + (item.hasEOL ? '\n' : ' ');
      prevY = y;
    }
    if (line.trim()) fullText += line.trim() + '\n';
  }
  return normalizeResumeText(fullText);
}

async function ingestFiles(fileList) {
  const status = document.getElementById('ingest-status');
  const files = Array.from(fileList || []);
  if (!files.length) return;
  status.textContent = `Parsing ${files.length} file(s) locally...`;
  const jd = document.getElementById('jd-input').value;

  for (const f of files) {
    try {
      let rawText = '';
      if (f.name.toLowerCase().endsWith('.pdf') || f.type === 'application/pdf') {
        rawText = await extractPdfText(await f.arrayBuffer());
      } else {
        rawText = normalizeResumeText(await f.text());
      }
      if (!rawText) continue;
      const inferred = inferCandidateName(rawText, f.name.replace(/\.(pdf|txt)$/i, ''));
      const id = 'file-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
      const analysis = analyzeCandidate(jd, rawText, inferred);
      candidates.push({ id, name: inferred, source: f.name, text: rawText, analysis });
      selectedId = id;
    } catch (err) {
      status.textContent = `Could not parse ${f.name}: ${err.message}`;
    }
  }
  rescoreAll();
  status.textContent = `Loaded ${files.length} file(s) locally — ${candidates.length} candidate(s) ranked.`;
}

function copyText(text, statusEl, msg) {
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    document.body.removeChild(ta);
    statusEl.textContent = ok ? msg : 'Ready below — select & copy manually.';
  };
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => { statusEl.textContent = msg; }).catch(fallback);
  } else {
    fallback();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  savedReqs = loadReqsFromStorage();
  activeReqId = savedReqs[0].id;
  renderReqControls();

  document.getElementById('req-select').addEventListener('change', (e) => {
    activeReqId = e.target.value;
    renderReqControls();
    rescoreAll();
  });

  document.getElementById('toggle-jd-btn').addEventListener('click', () => {
    document.getElementById('jd-drawer').classList.toggle('hidden');
  });

  document.getElementById('save-req-btn').addEventListener('click', () => {
    const title = document.getElementById('req-title-input').value.trim() || 'Untitled Req';
    const jd = document.getElementById('jd-input').value;
    const idx = savedReqs.findIndex(r => r.id === activeReqId);
    if (idx >= 0) savedReqs[idx] = { ...savedReqs[idx], title, jd };
    persistReqs();
    renderReqControls();
    rescoreAll();
    document.getElementById('ingest-status').textContent = `Saved "${title}" locally.`;
  });

  document.getElementById('new-req-btn').addEventListener('click', () => {
    const id = 'req-' + Date.now();
    savedReqs.unshift({ id, title: 'New Custom Req', jd: '' });
    activeReqId = id;
    persistReqs();
    renderReqControls();
    document.getElementById('jd-drawer').classList.remove('hidden');
    rescoreAll();
  });

  document.getElementById('del-req-btn').addEventListener('click', () => {
    if (savedReqs.length <= 1) return;
    savedReqs = savedReqs.filter(r => r.id !== activeReqId);
    activeReqId = savedReqs[0].id;
    persistReqs();
    renderReqControls();
    rescoreAll();
  });

  document.getElementById('export-reqs-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(savedReqs, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'screensignal-reqs.json';
    a.click();
    URL.revokeObjectURL(url);
    document.getElementById('ingest-status').textContent = `Exported ${savedReqs.length} saved req(s) as JSON.`;
  });

  const importReqsInput = document.getElementById('import-reqs-input');
  document.getElementById('import-reqs-btn').addEventListener('click', () => importReqsInput.click());
  importReqsInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!Array.isArray(parsed) || !parsed.length) throw new Error('Expected non-empty JSON array of reqs');
      const valid = parsed.filter(r => r && typeof r.id === 'string' && typeof r.title === 'string' && typeof r.jd === 'string')
        .map(r => ({ id: r.id, title: r.title, jd: r.jd }));
      if (!valid.length) throw new Error('No valid {id, title, jd} entries found');
      savedReqs = valid;
      activeReqId = savedReqs[0].id;
      persistReqs();
      renderReqControls();
      rescoreAll();
      document.getElementById('ingest-status').textContent = `Imported ${valid.length} req(s) locally.`;
    } catch (err) {
      document.getElementById('ingest-status').textContent = `Req import failed: ${err.message}`;
    } finally {
      importReqsInput.value = '';
    }
  });

  const dropzone = document.getElementById('dropzone');
  const pdfInput = document.getElementById('pdf-input');
  dropzone.addEventListener('click', () => pdfInput.click());
  dropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pdfInput.click(); }
  });
  dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    ingestFiles(e.dataTransfer?.files);
  });
  pdfInput.addEventListener('change', (e) => ingestFiles(e.target.files));

  // Paste drawer is visible by default for single-candidate prep; no toggle button needed.

  document.getElementById('audit-btn').addEventListener('click', () => {
    const text = normalizeResumeText(document.getElementById('resume-input').value);
    if (!text) return;
    const customName = document.getElementById('paste-name-input').value.trim();
    const name = customName || inferCandidateName(text, `Pasted Candidate ${candidates.length + 1}`);
    const id = 'paste-' + Date.now();
    candidates.push({ id, name, source: 'pasted', text, analysis: analyzeCandidate(document.getElementById('jd-input').value, text, name) });
    selectedId = id;
    rescoreAll();
    document.getElementById('ingest-status').textContent = `Added ${name} to shortlist.`;
  });

  document.getElementById('load-samples-btn').addEventListener('click', () => {
    const existingIds = new Set(candidates.map(c => c.id));
    for (const s of SAMPLE_CANDIDATES) {
      if (!existingIds.has(s.id)) {
        candidates.push({ ...s, analysis: analyzeCandidate(document.getElementById('jd-input').value, s.text, s.name) });
      }
    }
    rescoreAll();
    document.getElementById('ingest-status').textContent = 'Loaded 3 sample candidates.';
  });

  document.getElementById('clear-list-btn').addEventListener('click', () => {
    candidates = [];
    selectedId = '';
    rescoreAll();
    document.getElementById('ingest-status').textContent = 'Cleared shortlist.';
  });

  document.getElementById('export-csv-btn').addEventListener('click', () => {
    if (!candidates.length) return;
    const csv = exportShortlistCsv(candidates);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'shortlist-ranking.csv';
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('copy-brief-btn').addEventListener('click', () => {
    const pre = document.getElementById('brief-pre');
    if (pre) copyText(pre.textContent, document.getElementById('copy-status'), 'Copied HM handoff note to clipboard.');
  });

  // Load 3 samples by default so first visit shows a working ranked shortlist immediately
  for (const s of SAMPLE_CANDIDATES) {
    candidates.push({ ...s, analysis: analyzeCandidate(document.getElementById('jd-input').value, s.text, s.name) });
  }
  rescoreAll();
});
