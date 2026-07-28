# Vantage — Design System (Editorial / Analyst-Report Direction)

## Philosophy

Vantage evaluates whether a startup is fundable. The UI should read like the output of a
serious financial analyst — not a SaaS dashboard, not a hackathon demo, not a game. Every
decision below optimizes for **restraint and typographic discipline** over decoration.
If a component needs an animation, a shadow, or a color to communicate, it can have one.
If it's there because it "looks premium," cut it.

Reference register: a research report or investment memo — generous whitespace, a serif
headline voice, monospace for anything numeric, functional color only.

---

## 1. Typography

Three typefaces, each with one job. Do not introduce a fourth.

| Role | Font | Where it's used |
|---|---|---|
| Display / Headlines | **Fraunces** | Page titles, hero text, section headers, card titles |
| UI / Body / Labels | **Inter** | Body copy, form labels, buttons, nav, small text |
| Data / Numeric | **Space Mono** | Scores, currency figures, IDs, table numerals, timestamps |

**Google Fonts import** (add to `index.html` `<head>`, remove any Press Start 2P import):
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
```

### Type scale

| Token | Font | Size | Weight | Line-height | Use |
|---|---|---|---|---|---|
| `display-hero` | Fraunces | 2.75rem (44px) | 600 | 1.1 | Landing page hero headline only |
| `heading-1` | Fraunces | 2rem (32px) | 600 | 1.15 | Page titles |
| `heading-2` | Fraunces | 1.5rem (24px) | 500 | 1.2 | Section / card titles |
| `heading-3` | Inter | 1.125rem (18px) | 600 | 1.3 | Sub-section labels |
| `body` | Inter | 1rem (16px) | 400 | 1.6 | Paragraph text, descriptions |
| `body-small` | Inter | 0.875rem (14px) | 400 | 1.5 | Helper text, captions |
| `eyebrow` | Inter | 0.75rem (12px) | 600 | 1.4 | Small-caps labels above headings — uppercase, letter-spacing 0.08em |
| `data-hero` | Space Mono | 4rem (64px) | 700 | 1.0 | The readiness score itself — the single largest element on `/results` |
| `data-medium` | Space Mono | 1.75rem (28px) | 700 | 1.2 | Dashboard stat blocks (total proposals, avg ask, etc.) |
| `data-inline` | Space Mono | 0.9375rem (15px) | 400 | 1.4 | Table cells, inline figures, IDs |

**Rule:** never use Fraunces for numbers, never use Space Mono for prose. This contrast is
what makes the "editorial + data intelligence" identity legible — don't blur it.

---

## 2. Color

Warm, restrained, functional. No bright saturated primary/secondary pair. No gradients.

| Token | Hex | Use |
|---|---|---|
| `bg-page` | `#FAF8F4` | Page background — warm ivory, not white |
| `bg-surface` | `#FFFFFF` | Card / panel background |
| `ink` | `#1C1B19` | Primary text |
| `ink-muted` | `#6B6560` | Secondary text, captions, placeholders |
| `border` | `#E4DFD6` | Hairline borders, dividers |
| `accent` | `#1F3D5C` | Primary interactive color — links, primary buttons, active nav, focus states |
| `accent-hover` | `#16293F` | Accent darkened ~15% for hover states |
| `positive` | `#3A6B4A` | High scores, matched opportunities, score-increase deltas |
| `risk` | `#A6432E` | Weaknesses, low scores, score-decrease deltas |
| `caution` | `#B08A2E` | Mid-range scores, warnings (use sparingly) |

**Functional rule:** color must mean the same thing everywhere. `positive` green only ever
means "good/matched/up." `risk` rust only ever means "weakness/low/down." Never use either
decoratively (e.g. don't make a button `positive` green just because it's the "go" button —
use `accent` for all primary actions, reserve the functional colors for data/verdicts).

---

## 3. Spacing

8px base unit. Use only these steps — no arbitrary values:

```
4, 8, 12, 16, 24, 32, 48, 64, 96   (px)
```

Cards/sections default to 24px internal padding. Page-level vertical rhythm between major
sections: 48-64px. Don't crowd — editorial reads as premium partly *because* of empty space.

---

## 4. Shape, borders, elevation

- **Border radius:** cards/panels 12px, buttons/inputs 8px, small tags/chips 6px. No
  `rounded-full` except a small status dot indicator if used.
- **Borders:** 1px solid `border` token on cards, used *alongside* a soft shadow (not
  instead of) — editorial supports gentle depth, unlike brutalism's flat rule.
- **Shadow (default card):** `0 1px 2px rgba(28,27,25,0.04), 0 4px 12px rgba(28,27,25,0.04)`
- **Shadow (hover/elevated):** `0 2px 4px rgba(28,27,25,0.06), 0 8px 24px rgba(28,27,25,0.08)`
- No glow effects, no colored shadows, no neumorphism.

---

## 5. Component patterns

**Navbar:** `bg-surface`, 1px bottom border, logo/wordmark in Fraunces 600, nav links in
Inter 500, generous horizontal padding (32-48px), no heavy box around it.

**Hero / landing intro:** Fraunces `display-hero` headline, Inter `body` subtext below at
reduced opacity (`ink-muted`), no background image, no parallax, no 3D. Whitespace does
the premium work here.

**Demo preset cards:** flat `bg-surface` panels, 1px border, `heading-3` title + `body-small`
metadata line below (sector · stage · amount) in `ink-muted`. Hover: border color shifts to
`accent`, subtle shadow lift — no scale transform.

**Submission form:** labels in `eyebrow` style above each field, inputs with 1px `border`,
8px radius, `accent` border + subtle shadow ring on focus (no glow). Character counter in
`body-small`/`ink-muted`, updates live.

**Score reveal (the centerpiece of `/results`):** treat the score as a headline stat, not a
gauge or gamified dial. Layout: `eyebrow` label ("READINESS SCORE") above a `data-hero`
numeral (e.g. "72"), with "/100" in `data-medium` beside it at reduced opacity, and the
one-line AI `summary` verdict directly below in `heading-2` Fraunces italic. Color the
numeral using the functional scale: ≥75 `positive`, 50-74 `ink` (neutral, not yet earned
green), <50 `risk`.

**Score delta (resubmit loop):** small inline element beside the score — a `data-inline`
figure with a ▲/▼ glyph, colored `positive`/`risk` per direction. E.g. "▲ +8" in green.

**Strengths / Weaknesses / Risks / Suggestions:** styled as editorial sidebar notes, not
colorful cards. Each section: `eyebrow` label (uppercase, small-caps), a thin 2px left
border in the section's functional color (`positive` for strengths, `risk` for weaknesses/
risks, `accent` for suggestions), list items in `body` with generous line-height.

**Matched opportunities:** render as an editorial index/list, not a card grid — each row:
opportunity name (`heading-3`), type + region as `body-small` `ink-muted` metadata, ticket
range in `data-inline`, the "why matched" reasoning in `body-small` below, thin `border`
divider between rows. No boxes, no drop shadows per row — let the list breathe as a single
continuous column.

**Investor analytics dashboard:** stat blocks (total proposals, avg score, avg ask, active
schemes) as `eyebrow` label + `data-medium` numeral, arranged in a clean grid with generous
gaps — no card borders needed here, whitespace alone separates them. Sector breakdown and
score histogram keep functional coloring (bars can use `accent`, with `positive`/`risk`
only where representing a value judgment, e.g. a histogram bucket labeled "76-100" can lean
`positive`-tinted).

---

## 6. Motion (restrained — communicate state, don't decorate)

- **Score count-up:** numeral animates from 0 to final value over ~800ms, ease-out. This
  is the one "moment" worth investing animation budget in.
- **Page/content transitions:** 200ms fade + 8px upward translate on load. No scroll-
  triggered effects, no parallax, nothing scroll-jacked.
- **Hover states:** border-color shift and/or subtle shadow lift, 150ms ease. No scale
  transforms, no glow, no bounce.
- **Buttons:** background darken to `accent-hover` on hover, 120ms. No shine/shimmer effects.

No 3D. No parallax. No scroll-jacking. If it's not in this list, don't add it without
checking first.

---

## 7. Icons

Use `lucide-react` (already available), 1.5px stroke weight, consistent size (16px inline,
20px standalone), colored `ink-muted` by default or the relevant functional color when
paired with a score/status. No filled icons, no emoji anywhere in the UI.

---

## 8. Do / Don't

**Do:** whitespace, hairline borders, one accent + two functional colors, serif headlines
paired with mono numerals, subtle shadow depth, restrained motion tied to real state changes.

**Don't:** pixel/arcade fonts, neon or glowing colors, gradients, rounded-full buttons,
parallax, 3D models, scroll-jacking, more than one serif or more than one sans typeface,
decorative animation with no informational purpose, emoji, drop shadows on every element
indiscriminately.

---

## 9. Implementation notes for whoever builds this

- Tailwind is the single styling system. Add every token above (`colors`, `fontFamily`,
  `borderRadius`, `boxShadow`) into `tailwind.config.js` under `theme.extend` — do not
  reintroduce standalone CSS custom properties in `index.css` for these values.
- `index.css` should contain only: the Google Fonts `@import` (or rely on the `<link>` tags
  in `index.html`), the three `@tailwind` directives, and any `@keyframes` needed for the
  count-up/fade animations. Nothing else.
- Before writing any component, re-verify `tailwind.config.js`'s `content` array actually
  globs every file that will use these classes (`./src/**/*.{js,jsx}`) — this was the
  suspected root cause of the earlier full-page unstyled render bug. Confirm it's correct
  before, not after, building the new UI on top of it.
