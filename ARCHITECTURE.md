# Architecture & Handoff Document — AI-Powered Startup Funding Intelligence Platform

> **System Name:** Vantage (AI Funding Readiness & Scheme Matching Engine)  
> **Target Stack:** MERN (MongoDB, Express, React, Node.js) + Groq API (`llama-3.3-70b-versatile`)  
> **Design Theme:** Retro Arcade / Vantage high-contrast dark theme (`design.md`)

---

## 1. Directory Structure

```
.
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx           # Arcade-themed header & navigation
│   │   ├── pages/
│   │   │   ├── SubmissionPage.jsx   # / landing page, preset launcher & pitch submission form
│   │   │   ├── ResultsPage.jsx      # /results/:id demopath: score, feedback & resubmit loop
│   │   │   └── InvestorDashboard.jsx# /investor analytics dashboard & scheme directory
│   │   ├── App.jsx                  # React Router definition
│   │   ├── main.jsx                 # Client entry point
│   │   └── index.css                # Vantage design system tokens, fonts & animations
│   ├── index.html                   # HTML template with Google Fonts (Press Start 2P, Space Mono)
│   ├── vite.config.js               # Dev server port 3000 with /api proxy to localhost:5000
│   └── package.json
│
├── server/
│   ├── models/
│   │   ├── Startup.js               # Startup proposal schema
│   │   ├── Evaluation.js            # AI readiness evaluation schema
│   │   └── FundingOpportunity.js   # Seeded funding scheme schema
│   ├── routes/
│   │   ├── startupRoutes.js         # POST /api/startups, GET /:id, GET /:id/matches
│   │   ├── opportunityRoutes.js     # GET /api/opportunities
│   │   └── analyticsRoutes.js       # GET /api/analytics/overview
│   ├── services/
│   │   ├── groqService.js           # Groq API Llama-3.3-70B integration & fallback engine
│   │   └── matchingService.js       # Deterministic rule-based matching engine
│   ├── seed/
│   │   └── seedOpportunities.js     # 12 real Indian schemes seeder
│   ├── testGroqEndToEnd.js          # Standalone Step 2 verification script
│   ├── server.js                    # Express app entry point & MongoDB auto-seeder
│   └── package.json
│
├── .env.example                     # Sample environment file
├── DESIGN.md                        # Primary design system spec
└── ARCHITECTURE.md                  # Handoff doc (this file)
```

---

## 2. Environment Variables

Create `.env` inside `/server` (or root):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/startup_intelligence
GROQ_API_KEY=gsk_your_groq_api_key_here
```

---

## 3. Data Schema Summaries

### `Startup` (`server/models/Startup.js`)
* `founderName`: String (required)
* `email`: String (required)
* `startupName`: String (required)
* `sector`: Enum [`Fintech`, `Healthtech`, `Edtech`, `Agritech`, `SaaS`, `DeepTech`, `Climate`, `Consumer`, `Other`]
* `stage`: Enum [`Idea`, `Prototype/POC`, `MVP`, `Early Revenue`, `Growth`]
* `description`: String (required pitch text)
* `fundingAskLakhs`: Number (required, in ₹ Lakhs)
* `teamSize`: Number (required)
* `createdAt`: Date (default: `Date.now`)

### `Evaluation` (`server/models/Evaluation.js`)
* `startupId`: ObjectId (Ref: `Startup`)
* `readinessScore`: Number (0-100)
* `strengths`: [String] (3-5 items)
* `weaknesses`: [String] (3-5 items)
* `risks`: [String] (2-4 items)
* `improvementSuggestions`: [String] (3-5 items)
* `summary`: String (one sentence verdict)
* `rawModelResponse`: String (stored for debugging)
* `createdAt`: Date

### `FundingOpportunity` (`server/models/FundingOpportunity.js`)
* `name`: String
* `type`: Enum [`Grant`, `Government Scheme`, `Incubator`, `Accelerator`, `VC`, `Angel Network`]
* `sectorFocus`: [String] (or `["All"]`)
* `stageFocus`: [String]
* `ticketSizeMinLakhs`: Number
* `ticketSizeMaxLakhs`: Number
* `region`: String (e.g. `"Pan-India"`, `"Telangana/AP"`)
* `description`: String

---

## 4. API Endpoints

| Method | Route | Description |
|---|---|---|
| `POST` | `/api/startups` | Creates proposal, calls Groq AI evaluation synchronously, saves evaluation, returns `{ startup, evaluation }` |
| `GET` | `/api/startups/:id` | Fetches startup proposal and its latest AI evaluation |
| `GET` | `/api/startups/:id/matches` | Computes ranked matching opportunities with `whyMatched` reason strings |
| `GET` | `/api/opportunities` | Fetches all 12 seeded Indian funding opportunities |
| `GET` | `/api/analytics/overview` | Aggregates sector count, avg readiness score, score distribution buckets, and stage breakdown |
| `POST` | `/api/test-groq` | Step 2 verification endpoint testing Groq API call against a hardcoded payload |
| `GET` | `/api/health` | System & DB connection health check |

---

## 5. Core Architectural Decisions

1. **AI Layer Isolation & Resiliency (`groqService.js`)**:
   - Strictly server-side execution via Express using `groq-sdk` with `llama-3.3-70b-versatile`.
   - Uses strict JSON output mode (`response_format: { type: "json_object" }`).
   - Implements strict JSON cleaning and parsing with 1 automatic retry attempt on malformed response.
   - Fallback engine: If `GROQ_API_KEY` is omitted or unpopulated, a deterministic rule engine produces realistic evaluations so the hackathon demo path never fails.

2. **Deterministic Matching Engine (`matchingService.js`)**:
   - Zero LLM calls for matching (conserves API rate limits).
   - Rules: Sector overlap, Stage overlap, and Ticket Size fit (exact range or within 20% tolerance).
   - Generates human-readable template strings for `whyMatched` (e.g., *"Matches on sector (Fintech) and stage (MVP); your ₹25L ask fits perfectly within their ₹10–₹50L range."*).

3. **Visible Improvement Loop**:
   - On `/results/:id`, an inline "Improve Pitch & Resubmit" drawer lets evaluators edit their pitch or apply suggestions.
   - Submitting an improved pitch triggers a new evaluation, demonstrating immediate score movement (e.g., score increases from 62 -> 88).

4. **Design System Alignment (`DESIGN.md`)**:
   - Palette: Primary `#2A3FE5`, Secondary `#F4B9B0`, Success `#16A34A`, Warning `#D97706`, Danger `#DC2626`, Surface `#000000`.
   - Typography: Google Fonts `Press Start 2P` for arcade headers and `Space Mono` for data tables/metrics.

---

## 6. How to Run Locally

### Backend:
```bash
cd server
npm install
npm run seed     # optional, auto-seeds on initial boot if DB empty
npm run dev      # runs Express on port 5000
```

### Frontend:
```bash
cd client
npm install
npm run dev      # runs Vite on port 3000 (proxies /api to port 5000)
```

---

## 7. Known Edge Cases & Rough Edges

- If local MongoDB service is offline, the backend log will display a connection warning, but the Express server will boot up and handle requests.
- Seed data contains 12 real Indian funding schemes (SISFS, CGSS, BIRAC BIG, NIDHI-PRAYAS, T-Hub, 100X.VC, etc.).
