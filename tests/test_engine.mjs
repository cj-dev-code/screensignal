import assert from 'node:assert/strict';
import {
  REQ_PRESETS,
  SAMPLE_CANDIDATES,
  analyzeCandidate,
  formatHmHandoffNote,
  exportShortlistCsv,
  normalizeResumeText
} from '../engine.mjs';

const maya = analyzeCandidate(REQ_PRESETS[0].jd, SAMPLE_CANDIDATES[0].text, SAMPLE_CANDIDATES[0].name);
assert.equal(maya.evidenceLabel, 'High Quantified Proof');
assert.ok(!maya.questions.some(q => q.pillar === 'Frontend & UI Craft' || /Core Web Vitals/i.test(q.ask)));

const jordan = analyzeCandidate(REQ_PRESETS[0].jd, SAMPLE_CANDIDATES[1].text, SAMPLE_CANDIDATES[1].name);
assert.equal(jordan.evidenceLabel, 'Low Quantified Proof');
assert.ok(jordan.buzzwords.length >= 3);
assert.ok(jordan.questions[0].ask.includes('without numbers'));

const samira = analyzeCandidate(REQ_PRESETS[0].jd, SAMPLE_CANDIDATES[2].text, SAMPLE_CANDIDATES[2].name);
assert.equal(samira.evidenceLabel, 'Mixed Proof — Probe Gaps');

const feResume = `Elena Rostova - Boston, MA
Staff Frontend Engineer (TypeScript, React, Next.js, CSS, HTML5)
- Improved Core Web Vitals across 12M monthly sessions: cut LCP from 2.9s to 1.4s and INP to 65 ms with zero CLS regressions.
- Shipped WCAG 2.1 AA design system components with keyboard/ARIA support and 94/94 Playwright + Vitest tests under strict CSP.`;
const fe = analyzeCandidate(REQ_PRESETS[1].jd, feResume, 'Elena Rostova');
assert.equal(fe.evidenceLabel, 'High Quantified Proof');

const messy = normalizeResumeText('ﬁlter ﬂow archi-\ntected • 42/42 blocked');
assert.ok(messy.includes('filter flow architected'));

const handoff = formatHmHandoffNote('Maya Chen', maya);
assert.ok(!/screensignal|100\/100/i.test(handoff));

const csv = exportShortlistCsv([{ name: '=CMD|calc', source: 'x.pdf', analysis: maya }]);
assert.ok(csv.includes("'=CMD|calc"));

console.log(JSON.stringify({ ok: true, tests: 5 }, null, 2));
