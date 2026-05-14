---
name: lytick-design
description: Use this skill to generate well-branded interfaces and assets for Lytick, the AI-powered portfolio and stock-analysis mobile app, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files (`colors_and_type.css`, `assets/`, `ui_kits/mobile/`, `reference/`).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

Key things to remember when designing for Lytick:
- **Dark theme is primary.** Always start in dark mode (`#0D1B2A` bg).
- **One accent color.** Cyan `#00D4FF` — and only cyan. Don't introduce purples, pinks, decorative gradients.
- **Color = signal, not decoration.** Green = gain, red = loss, amber = hold, cyan = buy / active.
- **Inter only.** Bold for hero numerals and tickers, SemiBold for ALL-CAPS labels.
- **Big radii (22px on cards), pill segments (999px), soft dark shadows.**
- **No imagery, no photography, no glassmorphism, no decorative gradients.** Data-first.
- **Sentence case in product copy, ALL CAPS for small labels, tickers stay upper-case.**
- **Use Lucide icons** in HTML artifacts (substituted for Ionicons in the RN app).
- **Mobile-only.** Design for iPhone 14 Pro (393×852pt).

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
