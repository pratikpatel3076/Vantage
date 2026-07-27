# Vantage Design System

> Category: Institutional Data-Room
> A restrained, enterprise-grade interface for startup evaluation, funding readiness scoring, investor matching, proposal optimization, and ecosystem intelligence. The visual language prioritizes trust, clarity, hierarchy, and analytical precision.

## 1. Visual Theme & Atmosphere

Vantage should feel like a serious review environment used by universities, incubators, investors, and government bodies.

- Visual style: institutional dashboard, report-like layout, clean data surfaces, minimal ornamentation
- Color stance: neutral-first with disciplined blue accents and restrained status colors
- Design intent: make the platform feel credible, reviewable, and decision-oriented

The interface should communicate:

- financial trust
- analytical rigor
- proposal clarity
- institutional confidence
- ecosystem connectivity

## 2. Color

- Primary: `#1D4ED8` — primary action, active states, emphasis
- Secondary: `#334155` — supporting structure, inactive nav, deep UI contrast
- Success: `#059669` — approved funding, strong readiness, positive evaluation
- Warning: `#D97706` — incomplete data, medium risk, missing proposal sections
- Danger: `#DC2626` — critical issues, high risk, failed validation
- Surface: `#FFFFFF` — cards, panels, clean content surfaces
- Background: `#F8FAFC` — page background and workspace canvas
- Text: `#0F172A` — headings, strong emphasis, primary copy
- Subtle Text: `#475569` — supporting labels, metadata, secondary copy
- Border: `#E2E8F0` — dividers, inputs, card outlines
- Neutral: `#CBD5E1` — muted separators, inactive UI elements
- Muted Surface: `#F1F5F9` — table headers, soft panel sections

Guidelines:

- Favor `#1D4ED8` for primary CTAs and active navigation.
- Use `#0F172A` and `#475569` for readable hierarchy.
- Use status colors only where they communicate meaning.
- Keep backgrounds light and surfaces clean to preserve analytical clarity.
- Avoid decorative gradients unless they are extremely subtle and serve a functional emphasis.

## 3. Typography

- Scale: disciplined dashboard hierarchy with strong numeric readability
- Families:
  - primary = `Inter`
  - body = `Inter`
  - mono = `JetBrains Mono`
- Weights: 400, 500, 600, 700

Typography rules:

- Headings should feel precise, institutional, and calm.
- Body text should be highly legible and scan-friendly.
- Financial metrics, scores, percentages, and readiness indicators should use mono or tabular numerals where possible.
- Avoid decorative, playful, or overly stylized fonts.
- Use typography to create hierarchy, not decoration.

## 4. Spacing & Grid

- Spacing scale: 8pt baseline grid
- Layout grid: 12-column desktop grid, responsive collapse on tablet and mobile
- Section spacing should remain generous to support dashboard readability
- Use consistent internal padding across cards, panels, forms, and charts

Spacing intent:

- prioritize clarity over density
- allow whitespace to separate data groups
- avoid cramped layouts in evaluation and analytics views
- keep page rhythm predictable and report-like

## 5. Layout & Composition

- Use a dashboard-first structure with persistent navigation
- Keep the primary user journey visible:
  1. submit idea
  2. evaluate with AI
  3. review funding readiness
  4. match opportunities
  5. improve proposal
  6. track analytics

Composition rules:

- place important scores near the top
- show key funding indicators before detailed analytics
- separate input areas from AI output panels
- keep forms on one side and insights on the other where appropriate
- maintain a clear visual hierarchy from summary to detail
- prefer structured blocks, sections, and tables over decorative compositions

Recommended app structure:

- top navigation for search, alerts, and profile
- left sidebar for major modules
- main content area with cards, tables, charts, and insight panels
- floating AI assistant for contextual help

## 6. Components

### Buttons
- Primary button: filled with `#1D4ED8`
- Secondary button: white surface with border and subtle text
- Success action button: use `#059669` only for approve/apply/complete states
- Destructive button: use `#DC2626` sparingly and only for irreversible actions
- Button styling should be simple, compact, and confident

### Inputs
- Use clear labels, helper text, and strong focus states
- Inputs should feel structured and reliable
- Validation messages must be specific and actionable
- Prefer clear borders and subtle fills over decorative input chrome

### Cards / Panels
- Use subtle rounding, white surfaces, and thin borders
- Keep card titles short and data-centric
- Separate summary cards from deep analysis cards
- Treat cards as information containers, not visual embellishments

### Score Widgets
- Circular gauges, progress bars, and ranked score cards should be a core visual pattern
- Use color to encode readiness, risk, and recommendation status
- Scores must be easy to compare at a glance
- Keep score presentations compact and report-oriented

### Tables / Lists
- Use for investor matches, grants, incubators, and funding schemes
- Maintain clear row spacing and compact metadata
- Highlight match scores, eligibility, and application status clearly
- Tables should feel like internal review tools, not consumer dashboards

### AI Insight Blocks
- Use callout cards for recommendations, missing data, and proposal improvements
- Treat these as authoritative but explainable outputs
- Include confidence, rationale, and next-step guidance where applicable
- Keep AI outputs visually distinct but not theatrical

## 7. Motion & Interaction

- Use subtle, purposeful motion to reinforce the AI-driven feel
- Default transitions: 150–250ms
- Keep easing smooth and restrained

Interaction principles:

- hover states should gently raise clarity, not spectacle
- focus-visible states must be obvious and accessible
- loading states should use skeletons or simple placeholders
- evaluation progress should feel active without becoming distracting
- success states may include restrained motion, but never overdo it

Motion should support understanding, not entertainment.

## 8. Voice & Brand

- Tone: precise, credible, modern, and action-oriented
- Microcopy should be direct and informative
- Use startup and finance language without becoming jargon-heavy
- The platform should sound intelligent, not verbose

Brand voice examples:

- “Funding readiness improved”
- “Proposal needs stronger financial projections”
- “High match with relevant investors”
- “Eligible for government schemes”
- “AI analysis completed”

Avoid vague marketing language. Every label should help the user act.

## 9. Core Product Areas

The design system must support these unchanged core functions:

- AI evaluation of startup ideas
- funding readiness scoring
- innovation and risk assessment
- proposal improvement recommendations
- investor, grant, incubator, and accelerator matching
- government funding scheme discovery
- analytics and funding intelligence dashboards
- unified review flow for innovators and funding organizations

These functional areas should remain central to every screen and interaction.

## 10. Recommended Screen Patterns

### Landing Page
- strong hero section
- concise platform value proposition
- trust-building metrics and feature highlights
- clear CTA to evaluate a startup idea

### Dashboard
- funding readiness summary
- innovation score
- investor matches
- government scheme eligibility
- proposal completion
- risk analysis

### AI Evaluation Page
- left side: startup inputs, business model, financial details, pitch deck upload
- right side: AI-generated insights, score breakdown, weaknesses, and next steps

### Investor Match Page
- searchable investor cards
- match score
- sector tags
- ticket size
- location / stage fit
- save and apply actions

### Proposal Builder
- checklist-driven completion view
- section-by-section progress
- missing content prompts
- AI rewrite assistance

### Analytics Page
- readiness trend
- approval probability
- proposal quality score
- sector-wise opportunity distribution
- funding ecosystem insights

## 11. Accessibility

Accessibility is mandatory, not optional.

- maintain strong contrast for all text and UI controls
- avoid relying on color alone to communicate status
- ensure keyboard navigation across all interactive elements
- provide meaningful labels for icons and buttons
- use readable text sizes for dense dashboard content
- ensure charts and gauges have textual equivalents
- avoid low-contrast grays for essential information

## 12. Anti-patterns

- Do not use playful, gimmicky, or consumer-app visuals
- Do not overload screens with too many simultaneous accent colors
- Do not use dark backgrounds as the default platform theme
- Do not hide important funding metrics inside decorative layouts
- Do not make AI outputs feel uncertain, vague, or purely cosmetic
- Do not sacrifice readability for visual novelty
- Do not introduce unnecessary animation in analytical workflows
- Do not change the product name or core funding workflow

## 13. Final Design Principle

Vantage should look like an institutional funding intelligence platform: clear enough for students, credible enough for investors, and strong enough for universities, incubators, and government organizations.

The design must consistently reinforce one idea:

**AI helps turn startup ideas into investment-ready opportunities.**