# Lytick Design System

> _"Track stocks, read news, and get AI insights."_

This folder is the design system for **Lytick**, an AI-powered portfolio and stock-analysis mobile app. Everything an agent (or human) needs to build a well-branded Lytick artifact — colors, type, components, copy, iconography, sample screens — lives here.

---

## What is Lytick?

Lytick is a modern, AI-driven investing and portfolio app. It combines traditional portfolio tracking and technical analysis with an AI layer that reads news and market data and summarizes it for the user. The brand promise is **overview, insight, speed** — the user opens the app and immediately knows where their money stands and what's moving the market.

**Product surfaces**
- **Mobile app** (iOS + Android, Expo/React Native). The only surface. There is no marketing site or web app in scope.
- Tabs: **Ticks** (watchlist), **Portfolio** (holdings + P&L), **Explore** (Discover stocks by index/rating), **Settings**.
- Languages: **English, Dansk, Español**.

**Audience**
- The _modern investor_ — beginners and lightly seasoned investors who want an overview without spreadsheets.
- The _busy investor_ — no time for long financial news; wants an AI-generated TL;DR on why a stock is moving.
- The _visual investor_ — values clean dark Bloomberg-style design and color-coded clarity (cyan / red / amber).

**USPs**
1. **AI Analysis** — instant AI-generated stock summaries combining news + technicals.
2. **All-in-one** — portfolio, news, analyst consensus and technical analysis in one clean interface.
3. **Multilingual** — DA / EN / ES fully supported.

---

## Sources used to build this system

All of these were provided as uploads and are preserved in `reference/` for context. **Do not assume the reader of this README has the originals** — pull what you need from `reference/` directly.

| File | What it is |
|---|---|
| `reference/lytick-design-system.md` | Canonical color + typography tokens, sourced from `src/constants/theme.ts` in the Expo codebase |
| `reference/marketing-copy.md` | App Store / Google Play description in Danish, English, Spanish (the source of truth for tone) |
| `reference/screens/01–12.png` | iOS app screenshots — Ticks, Portfolio (value + P&L + holdings), TSLA detail, Discover, Settings, AAPL stock detail, AI Analysis (4 pages) |

**Not provided** (would help the next iteration): the actual codebase, Figma file, app icon at multiple sizes, sample slide deck. Where the code reference is the source of truth (`src/constants/theme.ts`), this README quotes it directly.

---

## Index — what's in this folder

| Path | Purpose |
|---|---|
| `README.md` | You are here. Brand context + content + visual + iconography fundamentals |
| `SKILL.md` | Agent-Skills-compatible entry point — read this first if you're an agent |
| `colors_and_type.css` | All design tokens as CSS variables. Drop this into any HTML artifact |
| `assets/` | Logos, icons, wordmarks. Use these — never re-trace |
| `assets/icons/` | Lucide-icon subset matched to the app's icon usage |
| `reference/` | Original uploads — design system doc, marketing copy, screenshots |
| `preview/` | Small HTML "specimen cards" that populate the Design System tab |
| `ui_kits/mobile/` | React components reconstructing the mobile app screens |
| `ui_kits/mobile/index.html` | Click-through demo of the mobile UI kit (iOS frame) |

---

## CONTENT FUNDAMENTALS

### Tone

**Professional but encouraging.** Lytick is positioned alongside Bloomberg Terminal and pro trading platforms, but its audience includes beginners — so the writing is clean and direct, never glib or chatty. AI features are described as practical tools ("Lytick's AI reads the latest news...") rather than magical.

**You-voice, not we-voice, in product copy.** Marketing uses _you_ ("Take control of your investments", "Track your favorite stocks"). The app surface uses task-oriented labels: _Ticks_, _Portfolio_, _Explore_, _Settings_, _My ticks_, _+ List_, _+ Add_, _Remove_.

**Confident but legally cautious.** Every long-form description ends with a disclaimer: _"Lytick is an information service and does not constitute investment advice. All investing involves risk."_ This goes on AI analysis screens and marketing copy.

**Localized, not translated.** The Danish copy reads native-Danish (en moderne investor, Wall Street, kursmål) — it isn't a mechanical translation of the English. Match that bar when adding new languages.

### Casing

- **Sentence case for everything in-product.** Buttons: `My ticks`, `+ List`, `+ Add`, `Show ▼`. Headings: `Portfolio value`, `Total portfolio value`, `Holdings`.
- **ALL CAPS for small section labels** inside cards: `HOLDING`, `PRICE`, `WAC`, `TODAY`, `UNREALIZED`, `TOTAL RETURN`, `NASDAQ US`, `HOLDINGS`, `TRANSACTIONS`. These are 12px tracked.
- **ALL CAPS for rating pills**: `BUY`, `SELL`, `HOLD`, `STRONG BUY`.
- **Ticker symbols stay upper-case** in their original casing — `AAPL`, `TSLA`, `NVDA`. Never recase.
- Marketing headings sometimes use sentence-case section titles in **bold** with **emoji prefixes** (see Iconography → Emoji).

### Vocabulary

| Use this | Not this |
|---|---|
| **Ticks** | Watchlist (used internally as the brand term for tracked stocks) |
| **My ticks** | Favorites, Saved |
| **WAC** _(Weighted Average Cost)_ | Avg. cost basis |
| **Unrealized** / **Realized** | Open / closed P&L |
| **AI Analysis** | Smart insights, AI brief |
| **Portfolio value** | Net worth |
| **Period change / Period high / Period low** | Range, total |
| **Rating: Buy / Hold / Sell / Strong Buy** | Recommend, Rate |

### Examples

> **Hero (marketing):** Take control of your investments with Lytick — the ultimate portfolio management and stock analysis app, powered by artificial intelligence.

> **Empty-state hint (settings, currency):** Portfolio value is converted to this currency.

> **Action label (discover, search):** Search by symbol, e.g. AAPL, NOVO-B.CO.

> **AI section label:** MARKET OVERVIEW · STOCK ANALYSIS · TECHNICAL ANALYSIS · CONCLUSION

> **Disclaimer:** Lytick is an information service and does not constitute investment advice. All investing involves risk.

### Emoji

Used sparingly and **only in marketing / settings / section dividers**, never inside data UI. The marketing description uses 🤖 📊 📈 🎯 🌍 🌙 as section prefixes (one emoji per feature block). The Settings screen uses 🇺🇸 🇪🇸 🇩🇰 flags for languages, ☀️ 🌙 ⚙️ for theme, 🇺🇸 🇪🇺 🇩🇰 for currencies. Inside the data UI (Ticks, Portfolio, charts) **no emoji at all** — it would feel unprofessional.

---

## VISUAL FOUNDATIONS

### The vibe in one line

> A professional trading terminal that fits in your pocket — dark navy canvas, a single electric cyan accent, large bold tabular numerals, generous corner radius.

### Colors

Two themes, _dark primary_. See `colors_and_type.css` for full tokens.

- **Background scale** (dark): `#0D1B2A` app → `#132236` card → `#1E3248` input/border
- **Text scale** (dark): `#E8F0F8` primary → `#8A9BB0` secondary → `#4A6080` muted
- **Brand accent (cyan):** `#00D4FF` (pressed `#00AACC`) — used for the active tab, BUY pills, links, chart line, the cyan half of the wordmark
- **Signal colors** (theme-independent):
  - Cyan `#00D4FF` — Buy / active / link
  - Green `#22C55E` — positive P&L deltas (USD / %), P&L chart fill
  - Red `#FF4D6A` — Sell / loss / destructive
  - Amber `#FFB800` — Hold / neutral / warning

> **Note:** the design-system doc names cyan as "positiv", but the actual app uses **green for P&L** (gains in USD/%) and reserves **cyan for BUY-rating and active/link**. Both are present and both are documented above.

### Typography

**Inter only**, four weights (400 / 500 / 600 / 700), via `@expo-google-fonts/inter`. Chosen for legible numerals at small sizes (kursalkohol) and a neutral professional voice. **Tabular-nums** wherever numbers stack (portfolio rows, transactions). Hero numerals (portfolio value, ticker price) are **Bold 44px** with `letter-spacing: -0.01em`. ALL-CAPS labels use **SemiBold 12px** with `letter-spacing: 0.08em`.

### Backgrounds

- **Flat dark navy.** No images, no gradients, no patterns, no grain on the app background. The depth comes from elevation (card lighter than bg) not from texture.
- The wordmark in the top-right of every tab acts as a watermark — it's the closest thing to a "background motif".
- Charts have **a soft fill under the line** (`rgba(0,212,255,0.12)` for price, `rgba(34,197,94,0.12)` for P&L) — that's the only place gradients appear, and they're vertical fades to transparent.

### Cards

- Background `#132236`, border `#1E3248` 1px, radius **22px** (large), padding 16–20px.
- **Shadow:** very soft, large, dark — `0 8px 24px rgba(0,0,0,0.50)` in dark mode; `0 6px 18px rgba(0,0,0,0.08)` in light. Cards are big and pillowy, not crisp.
- Cards stack vertically with `gap: 16px`. No section dividers between cards; the gap is the divider.

### Pills / Chips / Segmented controls

- **Pill radius**: 999px (fully rounded). Height ~36–44px.
- **Filled cyan pill** = active selection (background `#00D4FF`, text `#0D1B2A`). Used for the selected tab in a segmented control, primary buttons.
- **Outlined cyan pill** = secondary action with cyan accent (background transparent, 1.5px cyan border, cyan text). E.g. `+ List`.
- **Translucent cyan pill** = data badge (cyan with ~14% alpha bg, cyan text). E.g. `+0.18%` deltas on rows.
- **Outlined chip on dark** = inactive segment (transparent bg, faint border `#1E3248`, secondary text).

### Buttons

- Primary = filled cyan pill, dark navy text, bold SemiBold.
- Secondary = outlined cyan pill, cyan text.
- Destructive = outlined red pill, red text (e.g. `✕ Remove` in Discover).
- Icon-only = circular 44px button, secondary text, transparent bg.

### Borders

- 1px (default) — card borders, separators.
- 1.5–2px — emphasized outline state (selected segment, focused input, AI-active button glow).
- Borders are usually the same color as the input bg (`#1E3248`) so the card edge is barely visible; the structure comes from elevation, not from outline.

### Shadows + glow

- **Outer shadow** — soft and dark on cards (see above).
- **Inner shadow** — not used.
- **Glow** — used very sparingly: the AI button in the stock detail header glows cyan when active (a soft `box-shadow: 0 0 16px rgba(0,212,255,.45)`). Not used anywhere else.

### Transparency + blur

- Lytick **does not use backdrop blur**. There are no glassmorphic effects.
- Translucent colors are used purely for pill/badge backgrounds (cyan at 12–14% alpha over navy reads as a subtle data badge, not as "glass").

### Iconography color

- Tab-bar icons: cyan when active, muted blue-gray (`#4A6080`) when inactive.
- Inline data icons (clock, share, star): cyan or secondary text color, never decorative.

### Corner radii

- **Pills:** 999px
- **Cards:** 22px (large) — this is the signature radius
- **Inputs / segment items:** 14–18px
- **Small chips:** 6–10px

### Borders + dividers

- Tab bar has a 1px top border (`#1E3248`).
- Inside a card, sub-sections are separated by 1px lines of the same border color, with vertical padding.
- No vertical dividers in row layouts — alignment via flex/grid `gap` instead.

### Layout rules

- Mobile-only product. Design canvas is **iPhone 14 Pro 393×852pt** (use 1170×2532 @3x for screenshots).
- The screen layout is consistent across tabs:
  - **Header row** — left: large screen title (`Portfolio`, `Ticks`, `Discover`, `Settings`); right: `Lytick` wordmark watermark.
  - 1px hairline under the header.
  - **Filter row** — segmented pills (e.g. `All` / `My ticks`).
  - **Scrolling content** — cards with 16px vertical gap, 16px horizontal padding.
  - **Tab bar** (fixed bottom, 4 tabs).
- The wordmark in the header is always present, always the same size — a brand anchor.

### Animation + interaction

- Tab switches: instant, no slide transition.
- Pill / segmented control selection: instant color change (no morph).
- Chart line draws in on first render (subtle, ~600ms).
- Press states: **slight opacity drop** (~0.7) and a faint scale (~0.97) on tap. No bounces, no springs.
- Hover states are not a concern (mobile-only product). On a web prototype, lighten the bg by ~6% and keep text the same.

### Imagery

The app is data-first — there is **no photography, no illustration, no avatars**. The only "image" is the wordmark watermark. Treat the absence of imagery as a design choice; don't add stock photos.

---

## ICONOGRAPHY

### What the app uses

The Expo app uses **`@expo/vector-icons`** (specifically `Ionicons`). The tab bar shows:

| Tab | Icon (Ionicons) |
|---|---|
| Ticks | `stats-chart` / candlestick variant |
| Portfolio | `pie-chart` |
| Explore | `search` |
| Settings | `settings` (gear) |

Inline UI uses additional icons: clock (price history), star (favorite), share (`share-social`), chevron-back, chevron-forward, sort-arrows, pencil (edit transaction), X (remove transaction).

### What we ship in this design system

Because `@expo/vector-icons` is React-Native-only, **we substitute with [Lucide](https://lucide.dev)** for HTML artifacts — same line weight, same minimal style, same monoline aesthetic. The mapping is:

| App (Ionicons / RN) | This system (Lucide) |
|---|---|
| `stats-chart` | `candlestick-chart` |
| `pie-chart` | `pie-chart` |
| `search` | `search` |
| `settings` | `settings` |
| `chevron-back` / `forward` | `chevron-left` / `chevron-right` |
| `share-social` | `share-2` |
| `star` | `star` |
| `time` (clock) | `clock` |
| `pencil` | `pencil` |
| `close-circle` / `X` | `x` |
| `arrow-up` / `down` | `arrow-up` / `arrow-down` |
| `add` | `plus` |

> **Flagged substitution:** the production app uses Ionicons; this design system uses Lucide for parity reasons. If pixel-perfect production-app screenshots are needed, swap to Ionicons. Both are monoline, 2px stroke, rounded — visually compatible.

Lucide is loaded from CDN: `https://unpkg.com/lucide@latest/dist/umd/lucide.min.js`.

### SVG vs PNG

- **Logos and wordmarks:** PNG in `assets/`. The wordmark is intentionally rasterized because the candlestick stems on the `t`/`i`/`k` are a custom typographic flourish — re-tracing as SVG would risk drift.
- **Icons:** SVG via Lucide CDN.
- **App icon:** PNG, `assets/lytick_icon.png` — candlestick chart on dark navy with a cyan checkmark.

### Emoji as iconography

Yes, but only in **Settings** (language flags 🇺🇸 🇪🇸 🇩🇰, theme glyphs ☀️ 🌙 ⚙️, currency flags 🇺🇸 🇪🇺 🇩🇰) and **marketing** (section prefixes 🤖 📊 📈 🎯 🌍 🌙). Never in the data UI.

### Unicode glyphs

A few places use plain Unicode instead of an icon:
- `+ List`, `+ Add` — literal plus character with a space, not an icon. Keeps the button text-first.
- `A→Z` sort — literal arrow.
- `Show ▼` — literal down-triangle for the disclosure summary.
- `↑ BUY`, `↓ SELL` — up/down arrows inside transaction-type chips.

---

## Quick start (HTML)

```html
<link rel="stylesheet" href="colors_and_type.css">
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<body>
  <h1>Portfolio</h1>
  <p class="label">Total portfolio value</p>
  <div class="display num">53,394 USD</div>
  <script>lucide.createIcons();</script>
</body>
```

For a full mobile-app preview, open `ui_kits/mobile/index.html`.
