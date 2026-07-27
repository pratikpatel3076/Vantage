# Vantage — Institutional Startup & Funding Intelligence Platform
## Technical Documentation & Hackathon Master Guide

---

## 1. Project Overview

### What Vantage Is
**Vantage** is an enterprise-grade **Institutional Startup & Funding Intelligence Platform**. It ingests startup pitch proposals, executes automated AI-driven financial and operational readiness evaluations via Groq Llama-3.3-70B, computes explainable 0–100 readiness scores, provides 4-dimensional diagnostic breakdowns (Strengths, Weaknesses, Risks, Recommendations), and executes deterministic matching against seeded Indian government funding schemes, grants, incubators, accelerators, angel networks, and VCs.

### Problem Solved
Early-stage founders suffer from asymmetric information, opaque funding criteria, and high rejection rates due to missing critical proposal elements (e.g., unit economics, pilot traction, IP validation). Simultaneously, institutional evaluators (universities, incubators, government scheme managers, VCs) spend hundreds of hours manually screening incomplete startup proposals.

### Why AI & Deterministic Matching Are Required
Traditional solutions rely either on manual human reviewer bottlenecks or simple keyword filters. AI LLMs (specifically Llama-3.3-70B via Groq) provide semantic evaluation of problem-solution fit, market sizing, team completeness, and execution risk. Rule-based deterministic algorithms then match evaluated startups against funding opportunities using multi-parameter criteria (sector alignment, developmental stage, ticket size range).

### Key Differentiators
1. **Explainable AI Evaluation**: Produces structured JSON output containing 0–100 readiness scores alongside explicit reasoning (Strengths, Weaknesses, Investment Risks, Actionable Recommendations).
2. **Interactive Pitch Optimization Loop**: Founders can refine their pitch text based on AI suggestions and re-submit for instant re-evaluation.
3. **Deterministic Scheme Matching**: Computes match compatibility against real Indian government schemes (e.g., SISFS, CGSS, BIRAC BIG, NIDHI-PRAYAS) and seed funds.
4. **Institutional Data-Room UI**: Designed specifically for investor/analyst review rather than consumer SaaS marketing.

### User Roles & Flow
- **Innovators / Founders**: Submit startup pitch data → View AI readiness evaluation → Inspect scheme matches → Refine pitch text and re-score.
- **Analysts / Incubator Managers / Investors**: Access macro dashboard → Monitor aggregate ecosystem analytics → Inspect sector distribution and score histograms → Filter and explore seeded fund opportunities.

### System Architecture & Tech Stack
```
+-------------------------------------------------------------------+
|                        VANTAGE FRONTEND                           |
|  React 18 + Vite + TailwindCSS + Lucide Icons + React Router DOM  |
+-------------------------------------------------------------------+
                                  | HTTP / JSON API
                                  v
+-------------------------------------------------------------------+
|                        VANTAGE BACKEND                            |
|        Node.js + Express REST API (Controller / Middleware)       |
+-------------------------------------------------------------------+
              |                                     |
              v                                     v
+---------------------------+         +-----------------------------+
|    GROQ LLAMA-3.3-70B     |         |      MONGODB DATABASE       |
| AI Evaluator (Groq SDK)   |         | Startups, Evaluations,      |
| Structured JSON Response  |         | Funding Opportunities       |
+---------------------------+         +-----------------------------+
```

---

## 2. Complete File Walkthrough

### Client Architecture

#### 1. `client/index.html`
- **Purpose**: HTML5 entry point loading Google Fonts (`Inter`, `JetBrains Mono`) and root DOM mounting container.
- **Dependencies**: React App via `/src/main.jsx`.

#### 2. `client/tailwind.config.js`
- **Purpose**: Central design system configuration mapping custom font families (`heading`, `sans`, `mono`) and institutional color tokens (`brand.blue`, `brand.slate`, `brand.green`, etc.).

#### 3. `client/src/index.css`
- **Purpose**: Base CSS stylesheet incorporating Tailwind directives, CSS variables (`--color-primary`, `--font-mono`), custom scrollbars, and institutional component utilities (`.vantage-card`, `.vantage-btn-primary`, `.vantage-btn-secondary`, `.vantage-input`, `.vantage-badge-*`, `.vantage-progress-*`).

#### 4. `client/src/main.jsx`
- **Purpose**: React application bootstrap file mounting `<App />` into the DOM root under `React.StrictMode`.

#### 5. `client/src/App.jsx`
- **Purpose**: Root application layout component establishing client-side routing (`/`, `/results/:id`, `/investor`), persistent `<Navbar />`, and data-room footer.

#### 6. `client/src/components/Navbar.jsx`
- **Purpose**: Header navigation component displaying Vantage brand identity, platform version, and navigation links.

#### 7. `client/src/pages/SubmissionPage.jsx`
- **Purpose**: Pitch intake and preset launcher page. Allows users to fill in founder name, startup name, email, sector, stage, funding ask, team size, and pitch description, or 1-click auto-fill benchmark presets.

#### 8. `client/src/pages/ResultsPage.jsx`
- **Purpose**: Detailed evaluation dashboard displaying 0–100 readiness score, 4-grid diagnostic feedback (Strengths, Weaknesses, Risks, Recommendations), interactive pitch re-submission drawer, and matched funding opportunities list.

#### 9. `client/src/pages/InvestorDashboard.jsx`
- **Purpose**: Macro ecosystem intelligence view showing total proposal count, average readiness score, aggregate funding request, sector density breakdown chart, readiness score histogram, and searchable scheme directory.

---

### Server Architecture

#### 10. `server/server.js`
- **Purpose**: Express server entry point configuring CORS, JSON body parser middleware, MongoDB connection via Mongoose, API route mounts, and auto-seeding of funding opportunities on boot.

#### 11. `server/models/Startup.js`
- **Purpose**: Mongoose schema definition for startup submissions (`founderName`, `email`, `startupName`, `sector`, `stage`, `fundingAskLakhs`, `teamSize`, `description`, `createdAt`).

#### 12. `server/models/Evaluation.js`
- **Purpose**: Mongoose schema storing AI-generated evaluation results associated with a startup via `startupId` ObjectId reference.

#### 13. `server/models/FundingOpportunity.js`
- **Purpose**: Mongoose schema defining funding programs (`name`, `type`, `sectorFocus`, `stageFocus`, `ticketSizeMinLakhs`, `ticketSizeMaxLakhs`, `region`, `description`).

#### 14. `server/services/groqService.js`
- **Purpose**: Groq SDK integration service wrapper invoking `llama-3.3-70b-versatile` with system prompt enforcing strict JSON output for startup evaluation.

#### 15. `server/routes/startupRoutes.js`
- **Purpose**: Express router handling startup proposal creation, fetching evaluation details, and computing scheme matches.

#### 16. `server/routes/opportunityRoutes.js`
- **Purpose**: Express router providing access to seeded funding opportunities.

#### 17. `server/routes/analyticsRoutes.js`
- **Purpose**: Express router aggregating platform analytics.

#### 18. `server/seed/seedOpportunities.js`
- **Purpose**: Database seeder script populating 12 Indian government schemes, grants, incubators, and VC programs (e.g., SISFS, CGSS, BIRAC BIG, NIDHI-PRAYAS, T-Hub, 100X.VC).

---

## 3. Component Breakdown

### `<Navbar />`
- **Props**: None.
- **State**: Listens to `useLocation()` for active route matching.
- **Render Logic**: Render sticky top bar, brand logo icon (`Building2`), platform title, version badge, and navigation tabs.

### `<SubmissionPage />`
- **Props**: None.
- **State**: `formData`, `loading`, `loadingStep`, `error`.
- **Logic**: Input change handler, preset auto-filler, client-side validation (character count check `>= 40`), async fetch POST trigger.

### `<ResultsPage />`
- **Props**: None (uses `useParams()` for startup `id`).
- **State**: `data`, `matches`, `loading`, `error`, `isImproving`, `improvedPitch`, `resubmitting`.
- **Render Logic**: Score gauge with tabular mono numerals, 4-grid diagnostic cards, interactive pitch optimization drawer, and matched scheme cards.

### `<InvestorDashboard />`
- **Props**: None.
- **State**: `analytics`, `opportunities`, `loading`, `error`, `selectedType`, `searchQuery`.
- **Render Logic**: Top 4 KPI summary cards, sector distribution bar chart, score histogram, and filterable directory grid.

---

## 4. Key Algorithms & Logic

### Scheme Matching Algorithm (`startupRoutes.js`)
```javascript
const matches = opportunities.map(opp => {
  let score = 0;
  let reasons = [];

  // Sector Match (40 pts)
  if (opp.sectorFocus.includes('All') || opp.sectorFocus.includes(startup.sector)) {
    score += 40;
    reasons.push(`Sector fit (${startup.sector})`);
  }

  // Stage Match (30 pts)
  if (opp.stageFocus.includes(startup.stage)) {
    score += 30;
    reasons.push(`Stage fit (${startup.stage})`);
  }

  // Ticket Size Fit (30 pts)
  if (startup.fundingAskLakhs >= opp.ticketSizeMinLakhs && startup.fundingAskLakhs <= opp.ticketSizeMaxLakhs) {
    score += 30;
    reasons.push(`Ask within range (₹${opp.ticketSizeMinLakhs}L-₹${opp.ticketSizeMaxLakhs}L)`);
  }

  return {
    opportunity: opp,
    matchScore: score,
    isExactMatch: score === 100,
    whyMatched: reasons.join(" • ")
  };
}).filter(m => m.matchScore >= 40)
  .sort((a, b) => b.matchScore - a.matchScore);
```

---

## 5. API Flow Matrix

| Endpoint | Method | Purpose | Input Payload | Output Response | Frontend Caller |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/api/startups` | `POST` | Submit startup pitch & run AI evaluation | `{ founderName, email, startupName, sector, stage, fundingAskLakhs, teamSize, description }` | `{ startup, evaluation }` | `<SubmissionPage />`, `<ResultsPage />` |
| `/api/startups/:id` | `GET` | Fetch startup details & AI evaluation | URL param `:id` | `{ startup, evaluation }` | `<ResultsPage />` |
| `/api/startups/:id/matches` | `GET` | Calculate scheme matches for startup | URL param `:id` | Array of match objects | `<ResultsPage />` |
| `/api/opportunities` | `GET` | Fetch fund directory | None | Array of `FundingOpportunity` | `<InvestorDashboard />` |
| `/api/analytics/overview` | `GET` | Fetch aggregate stats & histograms | None | `{ totalStartups, avgReadinessScore, avgFundingAskLakhs, sectorStats, scoreDistribution }` | `<InvestorDashboard />` |

---

## 6. AI Module & Prompt Engineering

### Groq Llama-3.3-70B Evaluator Architecture
- **Model**: `llama-3.3-70b-versatile`
- **Temperature**: `0.2` (Low temperature for deterministic, analytical consistency).
- **Response Format**: `json_object` mode enforced.

### System Prompt Definition
```text
You are an expert venture analyst and startup evaluator for top institutional funds and Indian government grant bodies (such as Startup India, BIRAC, DST).
Evaluate the startup pitch proposal strictly and return ONLY a valid JSON object with the following exact keys:
{
  "readinessScore": <number between 0 and 100>,
  "summary": "<2-sentence executive summary>",
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "weaknesses": ["<weakness 1>", "<weakness 2>", "<weakness 3>"],
  "risks": ["<risk 1>", "<risk 2>"],
  "improvementSuggestions": ["<suggestion 1>", "<suggestion 2>", "<suggestion 3>"]
}
Do not include markdown code block formatting or backticks around the JSON output.
```

---

## 7. Hackathon Q&A & Interview Cheat Sheet

### Q1: Why did you choose Groq with Llama-3.3-70B over OpenAI GPT-4o?
> **Answer**: Groq's LPU architecture delivers sub-500ms inference latency for 70B parameter models at zero marginal latency overhead. Llama-3.3-70B matches GPT-4 benchmarks on structured analysis tasks while giving us open-weights predictability and high throughput.

### Q2: How do you prevent AI hallucinations in startup scoring?
> **Answer**: We enforce three layers of defense:
> 1. Low temperature (`0.2`) to suppress creative divergence.
> 2. Strict JSON schema instruction with native API `json_object` enforcement.
> 3. Server-side JSON parsing validation with a deterministic rule-based evaluation fallback if API response fails or key validation checks fail.

### Q3: Is scheme matching done by the LLM or code?
> **Answer**: Scheme matching is executed via **deterministic rule-based code** in the Express backend, NOT by the LLM. This ensures 100% explainable, non-hallucinatory eligibility matching based on exact sector, stage, and ticket-size bounds.

---

## 8. Project Roadmap

### High Impact
1. **DPIIT Registration Verification API Integration**: Connect pitch intake with Startup India DPIIT API to auto-verify startup recognition status.
2. **Pitch Deck PDF Parser Service**: Add pdf-parse / OCR pipeline to extract financial projections and pitch slides automatically.

### Medium Impact
3. **Exportable PDF Investment Data-Room Report**: Generate institutional PDF evaluation reports for download by investors and incubator boards.
4. **WebSocket Live Evaluation Streaming**: Stream step-by-step evaluation stages to the frontend using Server-Sent Events (SSE).
