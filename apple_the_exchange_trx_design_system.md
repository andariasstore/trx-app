---
name: "Apple The Exchange TRX — Design System"
description: "Mobile-first retail shopping design system for Apple The Exchange TRX (en-MY, MYR), pairing crisp Apple-inspired light and dark surfaces with Inter and JetBrains Mono."
---

## Overview

The **Apple The Exchange TRX (Apple TRX)** design system delivers a premium, calm, and high-clarity retail shopping experience tailored for mobile-first web shoppers in Malaysia (`en-MY`, `MYR`). The visual direction blends **Corporate / Modern** precision with **Minimalism**: generous breathing room, crisp typographic hierarchy, and restrained use of brand accent color so product photography and key actions lead every screen.

- **Audience:** Retail customers browsing flagship Apple hardware, audio, accessories, flash sales, and trade-in offers at The Exchange TRX.
- **Theme Polarity:** Light mode by default (`#F2F2F7` canvas with `#FFFFFF` elevated product cards), with a full `class`-driven dark mode token set (`#000000` canvas with `#1C1C1E` surface cards) defined for runtime parity.

## Colors

The color system pairs a clean iOS-inspired neutral surface hierarchy with a focused **Primary Blue** (`#0066CC` light / `#0A84FF` dark) for interactive actions and active navigation states. **Brand Rose** (`#E1306C`) is reserved for promotional badges such as Flash Sale tags, while **Brand Success** (`#248A3D`) and **Error** (`#D70015` / `#FF453A`) communicate status only.

- **Primary:** Interactive CTAs, active bottom navigation items, and focus indicators.
- **Surfaces:** Step outward from `background` (`#F2F2F7`) to `surface-container-lowest` (`#FFFFFF`) for cards and category tiles.
- **Accessibility:** All foreground `on-*` roles are paired with their matching container or surface to clear WCAG 2.1 AA contrast.

```yaml
colors:
  accent: "#1C1C1E"
  on-accent: "#FFFFFF"
  rose: "#E1306C"
  success: "#248A3D"
  on-success: "#0A0A0A"
  light:
    primary: "#0066CC"
    on-primary: "#FFFFFF"
    primary-container: "#0055B3"
    on-primary-container: "#FFFFFF"
    secondary: "#6C6C70"
    on-secondary: "#FFFFFF"
    secondary-container: "#E5E5EA"
    on-secondary-container: "#1C1C1E"
    tertiary: "#248A3D"
    on-tertiary: "#0A0A0A"
    tertiary-container: "#D1F2D9"
    on-tertiary-container: "#0A3D17"
    error: "#D70015"
    on-error: "#FFFFFF"
    error-container: "#FFD9DC"
    on-error-container: "#7A000C"
    background: "#F2F2F7"
    on-background: "#1C1C1E"
    surface: "#F2F2F7"
    surface-dim: "#E5E5EA"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F2F7"
    surface-container: "#E5E5EA"
    surface-container-high: "#D1D1D6"
    surface-container-highest: "#C7C7CC"
    on-surface: "#1C1C1E"
    surface-variant: "#E5E5EA"
    on-surface-variant: "#636366"
    outline: "#8E8E93"
    outline-variant: "#D1D1D6"
    inverse-surface: "#1C1C1E"
    inverse-on-surface: "#F2F2F7"
    inverse-primary: "#66B2FF"
  dark:
    primary: "#0A84FF"
    on-primary: "#1F1F1F"
    primary-container: "#0055B3"
    on-primary-container: "#FFFFFF"
    secondary: "#AEAEB2"
    on-secondary: "#1C1C1E"
    secondary-container: "#2C2C2E"
    on-secondary-container: "#E5E5EA"
    tertiary: "#30D158"
    on-tertiary: "#003913"
    tertiary-container: "#1E6F34"
    on-tertiary-container: "#D1F2D9"
    error: "#FF453A"
    on-error: "#242424"
    error-container: "#7A000C"
    on-error-container: "#FFD9DC"
    background: "#000000"
    on-background: "#F2F2F7"
    surface: "#1C1C1E"
    surface-dim: "#1C1C1E"
    surface-bright: "#3A3A3C"
    surface-container-lowest: "#1C1C1E"
    surface-container-low: "#2C2C2E"
    surface-container: "#3A3A3C"
    surface-container-high: "#48484A"
    surface-container-highest: "#636366"
    on-surface: "#F2F2F7"
    surface-variant: "#2C2C2E"
    on-surface-variant: "#AEAEB2"
    outline: "#8E8E93"
    outline-variant: "#38383A"
    inverse-surface: "#F2F2F7"
    inverse-on-surface: "#1C1C1E"
    inverse-primary: "#0066CC"
```

## Typography

Typography pairs **Inter** across all display, headline, title, body, and label roles with **JetBrains Mono** for tabular MYR prices, quantities, and order references. Display and large headline levels include `-mobile` counterparts (`30px` and `22px`) to maintain proportion inside the `390px` mobile shell.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 41px
    letterSpacing: -0.4px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.4px
  headline-lg-mobile:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 25px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: -0.1px
  title-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: -0.05px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: -0.1px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: -0.1px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a **Fluid Grid** inside a centered mobile-first shell (`max-width: 390px`, `flex-col`, with `main` owning vertical scroll). Page margins are `16px`, vertical section gaps are `24px`–`28px`, and category/product grids use `8px`–`12px` gutters. Interactive touch targets must be at least `44px` in height/width.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 28px
  page-margin: 16px
```

## Elevation & Depth

Hierarchy is established primarily through **Tonal layers** (`background` `#F2F2F7` vs. `surface-container-lowest` `#FFFFFF` cards) paired with **subtle ambient shadows** (`0 2px 8px rgba(0,0,0,0.08)` on cards and `0 1px 2px rgba(0,0,0,0.06)` on subtle controls) and `1px` `outline-variant` dividers on sticky chrome. Avoid heavy drop shadows or unnecessary nested borders.

## Shapes

Corners are smooth and consistent: category tiles and inputs use `12px`, product cards use `16px`, the hero banner carousel uses `20px` on its bottom corners (`rounded-b-xl`), and buttons/badges use full pill (`9999px`) radii.

```yaml
rounded:
  sm: 10px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, purposeful, and respects `prefers-reduced-motion`. Interactive state changes land in `120ms`, surface transitions decelerate smoothly over `220ms`, and the hero banner carousel transitions over `600ms` with a `5000ms` autoplay interval. Animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  banner:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Confident, warm, and concise—clear product specs and direct retail calls to action without marketing fluff.
- **Capitalisation:** Title Case for section headings and navigation labels (`Flash Sale`, `Popular at TRX`, `New Arrivals`, `Picked for You`, `Live Chat`); Sentence case for promotional descriptions and supporting copy.
- **Currency & Locale:** Format all prices in Malaysian Ringgit (`MYR` / `RM`, e.g., `RM 4,999`) using `tabular-nums` and `JetBrains Mono` (`mono-md` / `mono-sm`).
- **Accessibility:** Provide meaningful `alt` text on all product and campaign images, and `aria-label` on icon-only header and carousel controls.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Carousel** → `@components/carousel.html` — `carousel-default`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
