# Lytick Mobile UI Kit

A click-through, hi-fi recreation of the Lytick iOS app. Built from the design system in `../../`, the screenshots in `../../reference/screens/` and the token spec in `../../reference/lytick-design-system.md`.

**Open `index.html` in a browser** to see the kit live. The app is wrapped in an iPhone frame; everything below the status bar is interactive.

## What's inside

| File | Purpose |
|---|---|
| `index.html` | Entry point — loads React, Babel, the iOS frame, components and the demo app |
| `tokens.js` | `LytickTokens(theme)` returns the colors/shadows for that theme. Also exports `LytickData` (sample stocks, holdings, portfolio) and `LytickFormat` (USD / pct helpers) |
| `ios-frame.jsx` | iPhone bezel + status bar + home indicator (starter component) |
| `Components.jsx` | Atomic + composite components — see list below |
| `Screens.jsx` | The five screens — `TicksScreen`, `PortfolioScreen`, `DiscoverScreen`, `SettingsScreen`, `StockDetailScreen`, `AIAnalysisScreen` |
| `App.jsx` | Root — owns theme + tab state, routes between screens |
| `assets/` | Wordmarks and app icon — copies of the brand assets in the parent design system |

## Components in `Components.jsx`

- **Brand:** `<Wordmark>`, `<ScreenHeader>` (title + wordmark, matches every tab).
- **Pills & badges:** `<FilterPill>`, `<RatingBadge>` (BUY/STRONG BUY/HOLD/SELL), `<DeltaPill>` (+/- % with cyan or red).
- **Controls:** `<SegmentedControl>` (two-way toggle), `<TabBar>` (4-tab bottom bar).
- **Charts:** `<Sparkline>` (inline list cell), `<AreaChart>` (portfolio value + P&L), `<CandlestickChart>` (stock detail price history).
- **Containers:** `<Card>` (22-radius pillowy card with optional click), `<Label>` (ALL-CAPS section label), `<SectionLabel>` (with vertical padding).
- **Icons:** `<Icon name="..." />` — inline Lucide-style SVGs. Set includes `candlestick`, `pie`, `search`, `settings`, `chevronLeft/Right`, `star`, `share`, `clock`, `pencil`, `xCircle`, `plus`, `arrowUp/Down`, `moon`, `sun`, `scale`, `drag`, `sparkles`.

## Click-through paths

- **Ticks → Stock detail** — tap any ticker row.
- **Portfolio → Holding detail** — tap any holding card.
- **Discover → Stock detail** — tap any stock row's left side. The **+ Add / ✕ Remove** button toggles the tracked state.
- **Stock detail → AI Analysis** — tap the glowing `AI` button in the top-right.
- **Settings** — toggling **Theme** flips the whole app between dark and light in place.

## Honest gaps

- **Drag-to-reorder** on Ticks rows isn't wired — the drag-handle icon is there but the interaction is faked.
- **The `+ List`** action (create a new watchlist) and the **`+ Add`** transaction sheet on stock detail aren't built.
- **Charts** are static sample data; ranges don't recompute the series.
- **Live data** — everything is from `LytickData` / `LytickSeries` in `tokens.js`. Mutate those constants to change what the demo shows.
- **Icons** are inline Lucide-style SVGs (matching the production app's Ionicons in spirit). See the parent README's `ICONOGRAPHY` section for the swap rationale.
