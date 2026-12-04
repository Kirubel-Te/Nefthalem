---
name: "Sanctuary Hymnal"
description: "A calm, warm, and reverent mobile-first design system for a choir's member song repository, pairing deep navy and warm gold accents with hymnal-inspired serif lyric typography."
---

## Overview

Sanctuary Hymnal is designed for choir members reading lyrics during rehearsals and services. The visual language is calm, warm, reverent, modern, and clean—avoiding both corporate rigidity and playful clutter. Generous whitespace, soft off-white surfaces in daylight, and deep twilight navy in dark mode ensure comfortable long-form reading without eye strain.

- **Audience:** Choir members browsing, searching, and reading song lyrics on mobile devices.
- **Style:** Clean, editorial minimalism with tactile card surfaces, subtle borders, and gentle serif lyric typography reminiscent of a printed hymnal.

## Colors

The palette anchors on **Deep Navy** (`#1B3764`) for authority, headers, and primary headings, paired with **Warm Gold** (`#FFCA42`) used sparingly for active indicators, favorite hearts, and key calls to action. Gold text is never placed on white surfaces; navy text (`#1B3764`) is always used on gold backgrounds.

- **Light Mode:** Soft off-white (`#F6F8FC`) page canvas with pure white (`#FFFFFF`) cards, subtle borders (`#DCE3F0`), deep navy headings (`#1B3764`), and softer gray-blue body text (`#4C5F7C`).
- **Dark Mode:** Deep twilight navy (`#0F1A2E`) page canvas, elevated card surfaces (`#172A47`), navigation bars and sheets in `#1B3764`, crisp off-white primary text (`#F6F8FC`), muted slate secondary text (`#A9B7CE`), and `#2A4066` dividers. Pure black and pure white are avoided.

```yaml
colors:
  navy: "#1B3764"
  gold: "#FFCA42"
  accent: "#FFCA42"
  on-accent: "#1B3764"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  light:
    primary: "#1B3764"
    on-primary: "#FFFFFF"
    surface: "#F6F8FC"
    on-surface: "#1B3764"
    surface-container: "#FFFFFF"
    on-surface-container: "#1B3764"
    surface-elevated: "#FFFFFF"
    on-surface-elevated: "#1B3764"
    on-surface-variant: "#4C5F7C"
    outline: "#DCE3F0"
    chip: "#EDF0FF"
    on-chip: "#1B3764"
  dark:
    primary: "#FFCA42"
    on-primary: "#1B3764"
    surface: "#0F1A2E"
    on-surface: "#F6F8FC"
    surface-container: "#172A47"
    on-surface-container: "#F6F8FC"
    surface-elevated: "#1B3764"
    on-surface-elevated: "#F6F8FC"
    on-surface-variant: "#A9B7CE"
    outline: "#2A4066"
    chip: "#1E314B"
    on-chip: "#F6F8FC"
```

## Typography

A dual-font strategy separates interface navigation from the reading experience. **Inter** handles all UI chrome, search, metadata, and navigation with crisp legibility at small sizes. **Lora** brings a gentle, reverent hymnal serif to song lyrics and featured song titles.

```yaml
typography:
  headline-lg:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  lyric-lg:
    fontFamily: "Lora"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  lyric-md:
    fontFamily: "Lora"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
```

## Layout & Spacing

Designed mobile-first for a **390px** phone viewport with a single-column fluid layout and 16px horizontal page margins. All interactive touch targets—including category chips, heart favorite toggles, search controls, and bottom navigation tabs—maintain a minimum height/hit area of **44px** for effortless one-handed use.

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

Hierarchy is established through tonal surface contrast and subtle 1px borders (`outline`) rather than heavy drop shadows. In light mode, pure white cards (`#FFFFFF`) sit cleanly over the soft off-white canvas (`#F6F8FC`) with a `1px` border and a whisper-soft ambient shadow (`0 2px 8px rgba(27, 55, 100, 0.04)`). In dark mode, elevation steps outward from `#0F1A2E` (canvas) to `#172A47` (cards) to `#1B3764` (top bar, bottom nav, and sheets) with `#2A4066` hairlines.

## Shapes

Generous, friendly rounded corners soften the interface without feeling playful. Cards and search inputs use `16px` (`lg`) or `12px` (`md`) corner radii, while category chips and badges use `full` (`9999px`) pills.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are calm, unhurried, and respectful of `prefers-reduced-motion`. Interactive taps (favorite hearts, filter chips, tab switches) respond within `150ms` using `ease-out` curves, while theme transitions smoothly cross-fade surface colors.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, welcoming, and reverent—never overly casual or bureaucratic.
- **Capitalisation:** Sentence case for greetings and search placeholders (`Welcome back, Elena`, `Search songs or lyrics`), Title Case for song titles and section headers (`Recently Added`, `My Favorites`).
- **Terminology:** Use "Songs", "Lyrics", "Favorites", and "Hymns". Avoid technical terms like "Repository" or "Database" in member-facing UI.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** keep gold (`#FFCA42`) sparing—reserve it for the active tab indicator bar, favorited heart icons, key CTAs, and subtle highlight accents.
- **Do** use simple outlined line icons (Material Symbols Outlined) across navigation and cards, using filled state only for an active favorited heart.
- **Do** ensure every touch target is at least `44px` tall.
- **Don't** place gold text on white or light off-white backgrounds; always pair gold fills with deep navy (`#1B3764`) text.
- **Don't** use pure `#000000` or pure `#FFFFFF` in dark mode.
