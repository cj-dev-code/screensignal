'use strict';

export const REQ_PRESETS = [
  {
    id: 'applied-ai-boston',
    title: 'Senior SWE, Applied AI (Customer Agent · Boston)',
    jd: `Senior Software Engineer, Applied AI (Customer Agent & Conversational Commerce) - Boston, MA
We are looking for a Senior Software Engineer to build and scale our multi-tenant Customer Agent platform serving thousands of e-commerce brands.
Requirements:
- Strong production experience in Python, TypeScript, React, and AWS serverless (Lambda, API Gateway, DynamoDB).
- Hands-on experience building conversational AI, LangGraph / multi-step agentic workflows, and hybrid RAG retrieval over merchant policies and CDP/customer profiles.
- Proven rigor with LLM evaluation frameworks (statistical regression gates, offline/online evals, latency/cost tradeoffs) and OpenTelemetry observability.
- Production AI security: prompt-injection defense, PII/PCI redaction, tenant isolation, and human-in-the-loop (HITL) blast-radius guardrails.
- High-throughput reliability: rate limiting, idempotency, and graceful degradation under peak retail traffic.`
  },
  {
    id: 'frontend-react',
    title: 'Staff Frontend / React Engineer (Design Systems & Perf)',
    jd: `Staff Frontend Engineer - Design Systems & Web Performance
Requirements:
- Deep expertise in TypeScript, React, Next.js, modern CSS, HTML5, and zero-dependency browser architectures.
- Proven track record improving Core Web Vitals (LCP, INP, CLS), bundle size, and accessibility (WCAG 2.1 AA, keyboard/ARIA).
- Experience with strict Content-Security-Policy (CSP), client-side state, Playwright/Jest/Vitest automated testing, and responsive mobile-first UI.`
  },
  {
    id: 'backend-distributed',
    title: 'Senior Backend & Distributed Systems Engineer',
    jd: `Senior Backend & Distributed Systems Engineer
Requirements:
- Production systems in Python, Go, Node.js, or Rust with PostgreSQL, DynamoDB, Redis, or Kafka.
- Experience with AWS/GCP infrastructure, Terraform or CDK, idempotency keys, rate limiting, circuit breakers, and high-throughput APIs.
- Strong observability and reliability discipline: OpenTelemetry tracing, p95/p99 latency SLOs, and automated integration tests.`
  }
];

export const SAMPLE_CANDIDATES = [
  {
    id: 'sample-maya',
    name: 'Maya Chen (Applied AI SWE)',
    source: 'sample',
    text: `Maya Chen - Boston, MA
Senior Software Engineer, Applied AI (Python, TypeScript, React, AWS)
- Built multi-tenant customer support agent on AWS ECS/Lambda + DynamoDB in Python & TypeScript/React handling 450,000 chats/month (99.95% uptime, p95 end-to-end latency 1.4s including Claude 3.5 Haiku inference, rate limiting & idempotency keys).
- Designed hybrid BM25 + pgvector semantic retrieval with Cohere rerank, raising Recall@5 from 0.71 to 0.92 across 1,200 golden queries (A/B tested online, +14% containment, p < 0.01).
- Shipped Presidio PII redaction + Lakera Guard prompt-injection filter catching 98.4% of red-team probes at 0.4% false-positive rate; added deterministic $75 refund approval caps and human escalation queues.
- Instrumented Braintrust + Datadog LLM Observability traces and pytest CI evals (240 tests), cutting LLM spend 41% ($38k/mo saved) via prompt caching and tiered routing.`
  },
  {
    id: 'sample-jordan',
    name: 'Jordan Lee (Unquantified AI Claims)',
    source: 'sample',
    text: `Jordan Lee - Remote
Senior AI Engineer
- Built an AI chatbot using RAG and LangChain to improve customer experience and reduce support tickets.
- Designed an autonomous multi-agent workflow with vector embeddings to streamline enterprise knowledge retrieval.
- Implemented AI safety guardrails and prompt engineering to prevent hallucinations in production.
- Deployed scalable cloud microservices with Python and AWS.`
  },
  {
    id: 'sample-samira',
    name: 'Samira Patel (Backend Transitioning)',
    source: 'sample',
    text: `Samira Patel - Cambridge, MA
Senior Backend & Distributed Systems Engineer (Python, Go, PostgreSQL, AWS)
- Led payment-webhook idempotency and token-bucket rate limiter in Python/AWS Lambda + Kafka handling 18,400 req/s peak with p99 14.2 ms and 99.99% SLA (142 integration checks).
- Built OpenTelemetry distributed tracing across 12 microservices, cutting p95 tail latency from 210 ms to 68 ms.
- Seeking first production Applied AI role; completed internal Python hackathon prototype.`
  }
];

export const DOMAIN_PILLARS = [
  {
    id: 'core_langs',
    label: 'Languages & Core SWE',
    terms: ['python', 'typescript', 'javascript', 'react', 'fastapi', 'node.js', 'node', 'go', 'rust', 'java', 'sql', 'html5', 'html/css'],
    probe: {
      ask: 'Walk through the hardest Python or TypeScript production bug you owned end-to-end—what broke, how did you isolate it, and what test prevented a repeat?',
      green: 'Names concrete concurrency, state, or API contract root cause, exact metrics, and regression test.',
      red: 'Only describes prompting an AI coding assistant without owning runtime behavior.'
    }
  },
  {
    id: 'frontend_ui',
    label: 'Frontend & UI Craft',
    jdActivationTerms: ['frontend', 'next.js', 'css', 'html/css', 'html5', 'csp', 'wcag', 'aria', 'accessibility', 'core web vitals', 'lcp', 'inp', 'cls', 'design system', 'playwright', 'vitest', 'jest', 'mobile-first', 'bundle'],
    terms: ['react', 'next.js', 'css', 'html/css', 'html5', 'csp', 'wcag', 'aria', 'accessibility', 'core web vitals', 'lcp', 'inp', 'cls', 'playwright', 'vitest', 'jest', 'mobile-first', 'bundle'],
    probe: {
      ask: 'Tell me about a measurable Core Web Vitals (LCP/INP/CLS) or accessibility improvement you shipped—how did you measure before and after?',
      green: 'Cites real field/lab numbers (e.g., LCP ms, bundle KB, WCAG checks) and browser verification.',
      red: 'Lists React/CSS with zero mention of performance, accessibility, or automated UI testing.'
    }
  },
  {
    id: 'backend_dist',
    label: 'Backend & Distributed Systems',
    terms: ['api gateway', 'microservices', 'grpc', 'kafka', 'redis', 'idempotency', 'rate limit', 'rate limits', 'circuit breaker', 'queue', 'queues', 'webhook', 'distributed'],
    probe: {
      ask: 'When a downstream API times out or a webhook fires twice during a traffic spike, how does your backend keep state consistent?',
      green: 'Explains idempotency keys, short-TTL leases, backpressure/rate limits, and fail-closed error handling.',
      red: 'Ignores duplicate delivery or retries blindly without backoff or bounds.'
    }
  },
  {
    id: 'data_search',
    label: 'Data, Search & Storage',
    terms: ['postgresql', 'postgres', 'dynamodb', 'pgvector', 'opensearch', 'elasticsearch', 'clickhouse', 'pinecone', 'bm25', 'rrf', 'tf-idf', 'rerank', 'sql'],
    probe: {
      ask: 'Why did you choose that storage or search architecture, and how do you prevent noisy-neighbor or cross-tenant data leakage?',
      green: 'Explains partitioning/tenant keys, hybrid retrieval tradeoffs, and index isolation.',
      red: 'Treats a vector DB as a black box with no tenant boundary or relevance metric.'
    }
  },
  {
    id: 'agents_rag',
    label: 'AI Agents & Hybrid RAG',
    terms: ['langgraph', 'langchain', 'conversational ai', 'agent', 'agentic', 'mcp', 'rag', 'retrieval', 'tool calling', 'function calling', 'cdp', 'state machine'],
    probe: {
      ask: 'When retrieval returns weak context or a tool call fails mid-turn, how does your agent avoid hallucinating an answer?',
      green: 'Describes explicit confidence/match thresholds, deterministic fallbacks, or human-in-the-loop routing.',
      red: 'Relies purely on prompt wording like "do not make things up."'
    }
  },
  {
    id: 'evals_stats',
    label: 'Evals, Stats & Experimentation',
    terms: ['eval', 'evals', 'evaluation', 'mcnemar', 'bca', 'fdr', 'a/b test', 'recall@', 'ndcg', 'f1', 'golden', 'braintrust', 'langsmith', 'pytest', 'unit test', 'regression'],
    probe: {
      ask: 'Before shipping a prompt, model, or retrieval change to live traffic, what exact statistical gate decides ship vs. block?',
      green: 'Cites paired comparisons, sample sizes, confidence intervals / p-values, and regression checks.',
      red: 'Says "we eyeballed 15–20 outputs" or cannot distinguish noise from real improvement.'
    }
  },
  {
    id: 'ml_inference',
    label: 'ML Systems & Inference',
    terms: ['llm', 'inference', 'latency', 'prompt caching', 'tiered routing', 'model routing', 'tokens', 'throughput', 'cost', 'quantization', 'kv-cache', 'vllm'],
    probe: {
      ask: 'How do you keep p95 latency and monthly LLM token spend under control as conversation volume scales 10x?',
      green: 'Separates local compute from external LLM RTT and uses model routing, caching, or token budgets.',
      red: 'Quotes sub-millisecond latency without noting it excludes model inference, or ignores token COGS.'
    }
  },
  {
    id: 'security_safety',
    label: 'Security, Auth & AI Safety',
    terms: ['prompt-injection', 'prompt injection', 'injection', 'pii', 'pci', 'dlp', 'vault', 'presidio', 'lakera', 'guardrail', 'guardrails', 'hitl', 'blast-radius', 'refund cap', 'tenant isolation', 'owasp', 'cognito', 'oauth'],
    probe: {
      ask: 'If a user input or retrieved record contains hidden instructions to issue a refund or leak data, what layer stops it?',
      green: 'Explains code-level / execution-layer controls (input normalization, PII vaulting, schema checks, deterministic caps, HITL).',
      red: 'Only says "we instructed the system prompt to ignore malicious inputs."'
    }
  },
  {
    id: 'cloud_iac',
    label: 'Cloud, IaC & Platform',
    terms: ['aws', 'gcp', 'lambda', 'ecs', 'eks', 'cdk', 'terraform', 'opentofu', 'serverless', 's3', 'cloudfront', 'docker', 'kubernetes'],
    probe: {
      ask: 'What does your cloud stack cost at zero traffic, and what breaks first if traffic jumps 5x overnight?',
      green: 'Knows idle cost, serverless/container scaling limits, and concurrency/budget guardrails.',
      red: 'Leaves expensive idle clusters running or cannot estimate unit infra cost.'
    }
  },
  {
    id: 'reliability_obs',
    label: 'Reliability & Observability',
    terms: ['opentelemetry', 'otel', 'datadog', 'prometheus', 'dag', 'p50', 'p95', 'p99', 'sla', 'uptime', 'slo', 'fail-closed', 'erlang', 'retry', '99.9%', '99.95%', '99.99%'],
    probe: {
      ask: 'How do you trace a multi-step failure in production and prove a fix actually improved tail latency or SLA?',
      green: 'Uses structured traces/OTel spans, tracks p95/p99 and error budgets, and verifies with before/after numbers.',
      red: 'Checks console logs manually without tail-latency or error-rate instrumentation.'
    }
  }
];

const PROOF_PATTERNS = [
  { label: 'Latency / Throughput', re: /\b\d[\d,]*(?:\.\d+)?\s*(?:ms|s|sec|req\/s|rps|qps|chats\/month|events\/sec)\b|\bp(?:50|95|99)\s*(?:=|:)?\s*\d[\d,]*(?:\.\d+)?\s*(?:ms|s)\b/gi },
  { label: 'Test / Eval Sample Size', re: /\b\d[\d,]*\/\d[\d,]*\s*(?:[^.;,\n]{0,24}\s)?(?:tests?|cases?|attacks?|probes?|benign|passed|blocked|fp)\b|\b\d[\d,]+\s*(?:tests?|golden\s+queries)\b|\bn\s*=\s*\d[\d,]*\b/gi },
  { label: 'Statistical Rigor', re: /\b(?:mcnemar|mid-p|bca|wilson|benjamini-hochberg|bh[\s-]fdr|a\/b\s+tested?|recall@\d+|ndcg@\d+|p\s*[<=>]\s*0\.\d+|q\s*=\s*0\.\d+|95%\s*ci)\b/gi },
  { label: 'Cost / Scale / SLA', re: /\$\d[\d,]*(?:\.\d+)?[kKmM]?(?:\/(?:mo|1k|k|turn|hr))?|\b\d[\d,]*(?:\.\d+)?[kKmMbB]\+?\s*(?:monthly\s+)?(?:sessions?|users?|requests?|queries)\b|(?<!\d)-?\d+(?:\.\d+)?%\s*(?:uptime|containment|tokens?|spend|asr|red-team|block|savings?|fewer)\b|\b99\.\d+%\s*(?:uptime|sla)\b/gi },
  { label: 'Explicit Measurement Caveat', re: /\b(?:0\s*ms\s+external\s+llm\s+rtt|local\s+p50|including\s+[^.;,\n]{1,35}\s+inference|exclud(?:e|es|ing)\s+(?:external\s+)?llm|false[- ]positive\s+rate|false\s+positives?|benign\s+fp|fpr|modeled|offline)\b/gi }
];

const HYPE_PATTERNS = [
  { label: 'Unbacked Multiplier', re: /\b(?:10x|100x|order of magnitude)\b/gi },
  { label: 'Vague Hype Adjective', re: /\b(?:cutting-edge|next-gen|revolutionary|world-class|best-in-class|state-of-the-art|game-changing|synerg\w*)\b/gi },
  { label: 'Overstated Guarantee', re: /\b(?:guaranteed?\s+zero\s+hallucinations?|100%\s+hallucination[- ]free|prevent\s+hallucinations)\b/gi },
  { label: 'Generic Buzz Title', re: /\b(?:ai\s+visionary|prompt\s+ninj\w*|thought\s+leader)\b/gi }
];

const IMPACT_VERB_RE = /^(?:built|designed|developed|implemented|created|deployed|architected|engineered|streamlined|led|leveraged|used|wrote)\b/i;
const TECH_CLAIM_NOUN_RE = /\b(?:ai|llm|rag|agent|agentic|chatbot|embeddings?|vector|langchain|langgraph|prompt|microservices?|pipeline|workflow|guardrails?)\b/i;
const QUANT_PROOF_RE = /\d|%|ms\b|sec\b|rps\b|req\/s|p50|p95|p99|\$\d|mcnemar|bca|recall@|ndcg@/i;

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function normalizeResumeText(raw) {
  if (!raw) return '';
  return String(raw)
    .replace(/\uFB01/g, 'fi')
    .replace(/\uFB02/g, 'fl')
    .replace(/\u00AD/g, '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/(\w)-\s*\n\s*(\w)/g, '$1$2')
    .replace(/[•▪◦●■◆]/g, '\n- ')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function inferCandidateName(text, fallbackName = 'Candidate') {
  const lines = normalizeResumeText(text).split('\n').map(l => l.trim()).filter(Boolean);
  for (const line of lines.slice(0, 4)) {
    const cleaned = line.replace(/^#+\s*/, '').split(/[|·•—-]/)[0].trim();
    if (cleaned.length >= 3 && cleaned.length <= 48 && !/@|http|skills|projects|summary|experience/i.test(cleaned)) {
      return cleaned;
    }
  }
  return fallbackName;
}

function extractMatches(text, patterns, maxPerCategory = 5) {
  const found = [];
  const seen = new Set();
  for (const { label, re } of patterns) {
    re.lastIndex = 0;
    let catCount = 0;
    let m;
    while ((m = re.exec(text)) !== null) {
      const snippet = m[0].trim();
      const key = label + ':' + snippet.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        found.push({ label, snippet });
        catCount++;
        if (catCount >= maxPerCategory) break;
      }
    }
  }
  return found;
}

function findUnquantifiedClaims(text) {
  const claims = [];
  const lines = text.split(/\n+/);
  for (const rawLine of lines) {
    const line = rawLine.replace(/^[-*]\s*/, '').trim();
    if (line.length < 25 || line.length > 260) continue;
    if (IMPACT_VERB_RE.test(line) && TECH_CLAIM_NOUN_RE.test(line) && !QUANT_PROOF_RE.test(line)) {
      claims.push({
        label: 'Unquantified AI Claim',
        snippet: line.length > 130 ? line.slice(0, 127) + '...' : line
      });
      if (claims.length >= 4) break;
    }
  }
  return claims;
}

function findSnippets(text, terms) {
  return terms.filter(t => new RegExp(`(?<![a-z0-9])${escapeRegExp(t)}(?![a-z0-9])`, 'i').test(text));
}

export function formatHmHandoffNote(candidateName, analysis) {
  if (!analysis || analysis.empty) return '';
  const name = candidateName || 'Candidate';
  const verifiedList = analysis.coverage
    .filter(c => c.status === 'Verified with Metrics')
    .map(c => c.label)
    .join(', ') || 'None quantified';
  const gapList = analysis.coverage
    .filter(c => c.status !== 'Verified with Metrics')
    .map(c => `${c.label} (${c.status})`)
    .join(', ') || 'None';
  const topProofs = analysis.proofs.slice(0, 4).map(p => p.snippet).join(' | ') || 'No quantitative metrics found';
  const top2Probes = analysis.questions.slice(0, 2).map((q, i) => `${i + 1}. ${q.ask}`).join('\n');

  return [
    `Candidate: ${name} — ${analysis.evidenceLabel} | JD Pillars Covered: ${analysis.matchedPillars}/${analysis.totalActivePillars} | Quantified Proof Anchors: ${analysis.proofs.length} | Unbacked Claims: ${analysis.buzzwords.length}`,
    `Verified Strengths: ${verifiedList} [${topProofs}]`,
    `Verify on Screen: ${gapList}`,
    `Top Phone-Screen Probes:\n${top2Probes}`
  ].join('\n');
}

function csvCell(val) {
  let s = String(val ?? '');
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  if (/[",\n\r]/.test(s)) s = `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function exportShortlistCsv(items) {
  const header = ['Candidate', 'Source', 'Evidence Tier', 'JD Pillars', 'Proof Anchors', 'Unbacked Claims', 'Top Probe'];
  const rows = [header.map(csvCell).join(',')];
  const sorted = [...items].sort((a, b) => b.analysis.score - a.analysis.score);
  sorted.forEach((item) => {
    const a = item.analysis;
    const topProbe = a.questions[0]?.ask || 'None';
    rows.push([
      item.name,
      item.source || 'local',
      a.evidenceLabel,
      `${a.matchedPillars}/${a.totalActivePillars}`,
      a.proofs.length,
      a.buzzwords.length,
      topProbe
    ].map(csvCell).join(','));
  });
  return rows.join('\n');
}

export function analyzeCandidate(jdText, resumeText, candidateName = '') {
  const jd = normalizeResumeText(jdText || '');
  const res = normalizeResumeText(resumeText || '');

  if (!res) {
    return {
      empty: true,
      score: 0,
      evidenceLabel: 'Paste or Drop Resume',
      verdict: 'PASTE OR DROP RESUME',
      verdictClass: 'pill-warn',
      matchedPillars: 0,
      totalActivePillars: DOMAIN_PILLARS.length,
      jdKeywordsMatched: [],
      jdKeywordsMissing: [],
      proofs: [],
      buzzwords: [],
      coverage: [],
      questions: [],
      brief: 'Paste single-candidate resume text or drop local PDFs to extract quantified proof and phone-screen probes.'
    };
  }

  const proofs = extractMatches(res, PROOF_PATTERNS, 5);
  const hypeFlags = extractMatches(res, HYPE_PATTERNS, 4);
  const unquantClaims = findUnquantifiedClaims(res);
  const buzzwords = [...hypeFlags, ...unquantClaims].slice(0, 8);

  const jdAllTerms = new Set();
  const coverage = DOMAIN_PILLARS.map(p => {
    const jdHits = jd ? findSnippets(jd, p.jdActivationTerms || p.terms) : p.terms.slice(0, 2);
    jdHits.forEach(t => jdAllTerms.add(t));
    const resHits = findSnippets(res, p.terms);
    const hasQuant = resHits.length > 0 && proofs.length > 0 && /\d/.test(res);
    let status = 'Gap — Probe on Call';
    let statusClass = 'pill-block';
    if (resHits.length >= 2 && hasQuant) {
      status = 'Verified with Metrics';
      statusClass = 'pill-ok';
    } else if (resHits.length >= 1) {
      status = 'Mentioned (Unquantified)';
      statusClass = 'pill-warn';
    }
    return {
      id: p.id,
      label: p.label,
      jdRequired: jdHits.length > 0,
      jdHits,
      resHits,
      status,
      statusClass,
      probe: p.probe
    };
  });

  const jdTermList = Array.from(jdAllTerms);
  const jdKeywordsMatched = findSnippets(res, jdTermList);
  const jdKeywordsMissing = jdTermList.filter(t => !jdKeywordsMatched.includes(t));

  const activePillars = coverage.filter(c => c.jdRequired);
  const targetPool = activePillars.length > 0 ? activePillars : coverage.slice(0, 6);
  const verifiedCount = targetPool.filter(c => c.status === 'Verified with Metrics').length;
  const mentionedCount = targetPool.filter(c => c.status === 'Mentioned (Unquantified)').length;
  const matchedPillars = verifiedCount + mentionedCount;

  const covPts = Math.round(((verifiedCount * 1.0 + mentionedCount * 0.5) / Math.max(1, targetPool.length)) * 55);
  const proofPts = Math.min(35, proofs.length * 7);
  const caveatBonus = proofs.some(p => p.label === 'Explicit Measurement Caveat') ? 10 : 0;
  const buzzPenalty = Math.min(35, hypeFlags.length * 9 + unquantClaims.length * 8);
  const score = Math.max(0, Math.min(100, covPts + proofPts + caveatBonus - buzzPenalty));

  let evidenceLabel = 'Mixed Proof — Probe Gaps';
  let verdictClass = 'pill-warn';
  if (score >= 75 && buzzwords.length <= 1 && verifiedCount >= Math.ceil(targetPool.length * 0.7)) {
    evidenceLabel = 'High Quantified Proof';
    verdictClass = 'pill-ok';
  } else if (score < 45 || (buzzwords.length >= 3 && proofs.length <= 2)) {
    evidenceLabel = 'Low Quantified Proof';
    verdictClass = 'pill-block';
  }

  // Build candidate-specific probes: first quote any unquantified claims, then gaps/unquantified pillars
  const questions = [];
  for (const uc of unquantClaims.slice(0, 2)) {
    questions.push({
      pillar: 'Unquantified Claim Follow-Up',
      reason: 'No metric or baseline stated',
      ask: `Your resume states "${uc.snippet}" without numbers—what was the baseline, what did you measure after, and at what scale?`,
      green: 'Gives concrete before/after metrics, sample/traffic volume, and owns what they personally built.',
      red: 'Stays vague ("it felt much faster") or cannot separate their contribution from a team/off-the-shelf tool.'
    });
  }

  const sortedForProbes = [...targetPool].sort((a, b) => {
    const rank = s => s === 'Gap — Probe on Call' ? 0 : (s === 'Mentioned (Unquantified)' ? 1 : 2);
    return rank(a.status) - rank(b.status);
  });
  for (const c of sortedForProbes) {
    if (questions.length >= 4) break;
    questions.push({
      pillar: c.label,
      reason: c.status,
      ...c.probe
    });
  }

  const resolvedName = candidateName || inferCandidateName(res);
  const analysisObj = {
    empty: false,
    score,
    evidenceLabel,
    verdict: evidenceLabel,
    verdictClass,
    matchedPillars,
    totalActivePillars: targetPool.length,
    jdKeywordsMatched,
    jdKeywordsMissing,
    proofs,
    buzzwords,
    coverage: targetPool,
    questions,
    brief: ''
  };
  analysisObj.brief = formatHmHandoffNote(resolvedName, analysisObj);
  return analysisObj;
}
