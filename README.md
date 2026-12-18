# Luma Landing Page Clone

A responsive Luma (`https://luma.com/`) landing page built with **React + TypeScript + Vite** using **SCSS Modules**, **BEM naming**, **Design Tokens (`_variables.scss`)**, and **responsive mixins (`_mixins.scss`)**.

## Architecture

- **Design Tokens & Mixins (`src/styles/`)**
  - `_variables.scss`: Colors, gradients, category accents, typography scale, spacing scale, radii, shadows, transitions, z-index layers, and breakpoints (`xs`, `mobile`, `tablet`, `desktop-sm`).
  - `_mixins.scss`: `@include respond-to(...)`, `@include mobile`, `@include tablet`, `@include desktop`, plus container, pill button, gradient text, and carousel mixins.
  - `global.scss`: Reset and base document styles.
- **Section Components (`src/components/`)** — each section is an independent component with its own `*.module.scss` using BEM class names (`.block__element--modifier`):
  - `Header` — Floating top bar with Luma star mark and `Sign In` button.
  - `Hero` — Symmetrical floating event cover cards, brand wordmark, gradient display heading, interactive wavy-underlined examples, and primary/secondary CTAs.
  - `PopularEvents` + `CitySelector` — Interactive city selector popover (5 regions, landmark icons) updating the responsive 6-column desktop / 3-column tablet / swipeable mobile event grid.
  - `MajorEvents` — 4-column desktop / 2-column tablet / stacked bordered list mobile layout using `GlowCard`.
  - `GlobalCommunities` — 3-column desktop / 2-column tablet / horizontal mobile carousel with pointer-tracking hover glow.
  - `BrowseCategories` — 4×3 desktop / 3×4 tablet / 2×6 mobile grid with per-category accent colors and SVG icons.
  - `FooterCta` — Animated dot-matrix `<canvas>` backdrop with gradient headline and pill CTAs.
  - `Footer` — Navigation links, social icons, and legal links.
  - `GlowCard` & `InteractiveModal` — Reusable spotlight card and interactive event/sign-in/create-event dialogs.

## Scripts

```bash
npm install
npm run dev
npm run build
```
