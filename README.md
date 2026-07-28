# Vantage

**From Idea to Investment with Artificial Intelligence**

AI-powered funding readiness evaluator and scheme-matching engine for Indian startups, founders, and researchers. Vantage evaluates a startup pitch using an LLM, scores its funding readiness, explains its strengths/weaknesses/risks, and matches it against real Indian government schemes, grants, incubators, and investors — with data-driven analytics for the funding ecosystem side too.

Built as a solo MERN-stack submission for the NSRIT fintech-themed hackathon.

---

## What it does

1. **Evaluate** — submit a startup pitch (sector, stage, funding ask, description) and get an AI-generated readiness score out of 100
2. **Explain** — see explicit strengths, weaknesses, risks, and actionable improvement suggestions behind that score
3. **Improve & resubmit** — revise the pitch and watch the score move, with a visible delta
4. **Match** — get ranked funding opportunities (grants, government schemes, incubators, accelerators, VCs, angel networks) with a clear "why this matched" reason
5. **Analyze** — an aggregate analytics dashboard for the ecosystem side: sector breakdown, score distribution, average funding ask, across all submitted proposals

## Why it's different

Most matching tools show you a list; Vantage shows you the *reasoning*. The readiness score isn't a black box — every result comes with named strengths, weaknesses, and risks pulled from your actual pitch, plus a matching engine that explains exactly which criteria (sector, stage, funding range) drove each recommendation.

---

## Tech stack

- **Frontend:** React + Vite, Tailwind CSS
- **Backend:** Node.js + Express
- **Database:** MongoDB (Atlas)
- **AI evaluation:** Groq API, `llama-3.3-70b-versatile` — structured JSON-mode evaluation with a deterministic rule-based fallback for resilience
- **Matching:** rule-based scoring engine (sector overlap, stage overlap, funding-ask range) against a seeded dataset of real Indian funding opportunities

## Seeded funding data

Twelve real Indian schemes and investors, including Startup India Seed Fund Scheme (SISFS), Credit Guarantee Scheme for Startups (CGSS), Atal Innovation Mission, NIDHI-PRAYAS (DST), BIRAC BIG Grant, T-Hub, CIIE.CO (IIM Ahmedabad), Indian Angel Network, LetsVenture, 100X.VC, and NASSCOM 10000 Startups.

---

## Getting started

### Prerequisites

- Node.js (v18+)
- A MongoDB connection string (local or [Atlas free tier](https://www.mongodb.com/cloud/atlas))
- A free [Groq API key](https://console.groq.com)

### Setup

```bash
# Clone the repo
git clone https://github.com/pratikpatel3076/Vantage.git
cd Vantage

# Backend
cd server
npm install
cp .env.example .env   # fill in MONGODB_URI and GROQ_API_KEY
npm run dev

# Frontend (in a separate terminal)
cd client
npm install
npm run dev
```

The backend runs on `http://localhost:5000`, the frontend on the Vite dev server URL printed in the terminal (typically `http://localhost:5173`).

On first run, the backend automatically seeds the funding opportunities collection if it's empty.

### Environment variables

`server/.env`:
```
MONGODB_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
PORT=5000
```

---

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/startups` | Submit a proposal, triggers AI evaluation |
| `GET` | `/api/startups/:id` | Fetch a startup and its evaluation |
| `GET` | `/api/startups/:id/matches` | Get ranked funding opportunity matches |
| `GET` | `/api/opportunities` | List all seeded funding opportunities |
| `GET` | `/api/analytics/overview` | Aggregate stats across all submitted proposals |

---

## Project structure

```
vantage/
├── client/          # React frontend
│   └── src/
│       ├── pages/       # SubmissionPage, ResultsPage, InvestorDashboard
│       └── components/  # Navbar, shared UI
├── server/          # Express backend
│   ├── models/          # Startup, Evaluation, FundingOpportunity
│   ├── routes/           # API route handlers
│   ├── services/         # groqService (AI evaluation), matchingService
│   └── seed/              # Funding opportunity seed data
└── DESIGN.md        # Design system reference
```

---

## Roadmap / known limitations

- No authentication — single-session use, by design for the hackathon scope
- Matching is rule-based, not a second AI pass, to conserve API quota and keep results explainable
- Investor-side interaction is currently read-only analytics; two-way investor tooling (browsing/filtering individual proposals) is a planned next step
- No AI-assisted pitch rewriting yet — the AI currently critiques, the founder still edits manually

---

## License

Built for educational/hackathon purposes.