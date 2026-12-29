# ScreenSignal — Client-Side Resume Evidence Extractor & Phone-Screen Probe Kit

**Live App:** [https://screensignal.cjhq.dev](https://screensignal.cjhq.dev)

ScreenSignal is a zero-backend, single-page utility that runs 100% in your browser under strict Content Security Policy (`script-src 'self'`). Paste single-candidate resume text—or drop local PDF/TXT files parsed client-side via self-hosted `PDF.js`—to extract quantified proof anchors, flag unbacked claims, export/import saved Job Description rubrics as JSON, and generate 4 candidate-specific phone-screen probes.

## Run Offline in 1 Command

```bash
git clone https://github.com/cj-dev-code/screensignal.git
cd screensignal
python3 -m http.server 8000
# Open http://localhost:8000
```

## Verify Zero-Upload & Strict CSP

1. Open Browser DevTools -> **Network** tab (`Fetch/XHR` + `All`).
2. Paste resume text or drop a local PDF file.
3. Confirm **zero** outbound network requests leave your browser—all PDF parsing (`pdf.worker.min.mjs`) and text analysis (`engine.mjs`) execute locally in memory, and saved Reqs persist only in your browser `localStorage` (with 1-click JSON export/import).

## Run Unit Tests

```bash
node tests/test_engine.mjs
```

## Known Limitations & Non-Goals

- **Lexical/Regex Matching Only (No Embeddings or LLMs):** `engine.mjs` uses deterministic domain taxonomies and quantitative proof patterns so it works offline with zero API keys or data egress. It can miss non-standard phrasing or reward keyword-heavy resumes—always pair extracted cues with human judgment.
- **Multi-Column PDF Quirks:** `PDF.js` line grouping works cleanly on single-column resumes, but complex multi-column tables or graphics-embedded text can reorder lines.
- **Intentional Non-Goals:** No ATS OAuth integrations (Greenhouse/Lever/Ashby), no cloud sync backend, and no external LLM API calls—keeping candidate PII strictly inside the user's browser session.
