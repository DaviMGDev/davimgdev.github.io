---
version: alpha
name: Davi Pixel Terminal Design System
description: A dark-first, ink-monochrome terminal design system — pixel bitmap display type, VT323 body, 4px grid, 0 radius, hairlines and hard offset shadows. One bright element per screen, everything else quiet.
colors:
  background: "#0B0C0E"
  surface: "#111215"
  surface-raised: "#191A1F"
  line: "#2B2D33"
  hairline: "rgba(237,237,240,0.11)"
  text-primary: "#EDEDF0"
  text-secondary: "#A4A6AD"
  text-muted: "#7C7F87"
  ink: "#EDEDF0"
  on-ink: "#0B0C0E"
  frame-shadow: "#232529"
  backdrop: "rgba(4,5,6,0.72)"
  scanline: "rgba(255,255,255,0.018)"
typography:
  display:
    fontFamily: "Press Start 2P, monospace"
    fontSize: "clamp(25px, 3.1vw, 38px)"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0em
    usage: "The name. One instance per page."
  section:
    fontFamily: "Press Start 2P, monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
    usage: "Section titles, sentence case."
  dialog-title:
    fontFamily: "Press Start 2P, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "VT323, monospace"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.5
    usage: "Paragraphs and lead copy."
  card-title:
    fontFamily: "VT323, monospace"
    fontSize: 25px
    fontWeight: 400
    lineHeight: 1.15
  small:
    fontFamily: "VT323, monospace"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.35
    usage: "Descriptions, list rows, link labels."
  meta:
    fontFamily: "VT323, monospace"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.35
    usage: "Section numbers, prompts, window bars, captions, footer."
rounded:
  none: 0px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  2xl: 32px
  3xl: 40px
  4xl: 48px
  5xl: 64px
  6xl: 72px
  grid-unit: 4px
components:
  nav:
    height: 64px
    backgroundColor: "{colors.background}"
    borderBottom: "1px solid {colors.hairline}"
    link:
      textColor: "{colors.text-secondary}"
      hover: "{colors.text-primary}"
    icon-button:
      size: 36px
      border: "1px solid {colors.hairline}"
  button-primary:
    height: 44px
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.none}"
    border: "2px solid {colors.ink}"
    hover: "transparent background, {colors.text-primary} text"
    press: "scale 0.985"
  button-ghost:
    height: 44px
    backgroundColor: transparent
    textColor: "{colors.text-primary}"
    border: "2px solid {colors.line}"
    hover: "{colors.text-secondary} border, {colors.surface} background"
  portrait-frame:
    border: "2px solid {colors.text-secondary}"
    rounded: "{rounded.none}"
    shadow: "10px 10px 0 {colors.frame-shadow}"
    caption: "1px top hairline, meta type"
  stack-row:
    padding: "10px 0"
    columns: "132px key + fluid value"
    borderBottom: "1px solid {colors.hairline}"
  project-card:
    backgroundColor: "{colors.surface}"
    border: "2px solid {colors.line}"
    borderHover: "{colors.text-muted}"
    rounded: "{rounded.none}"
    window-bar: "40px, 1px bottom hairline, {colors.surface-raised}"
    bodyPadding: 24px
    shot: "16/9, object-fit cover"
  dialog:
    backgroundColor: "{colors.surface}"
    border: "2px solid {colors.text-secondary}"
    rounded: "{rounded.none}"
    width: "min(560px, 100vw - 32px)"
---

# Davi Pixel Terminal Design System

## Overview

A terminal at night, kept tidy. The page is monochrome ink on near-black, set in bitmap type, and every surface is a hard-edged rectangle: 0 radius, 1px hairlines, 2px frames, hard offset shadows with zero blur. Colour is not used as decoration — contrast is the accent. The richness lives in two or three moments per page (a dithered portrait, real product screenshots) while navigation, buttons, borders and labels stay quiet.

The tone is exact, dry and a little playful: a man page that respects you. No glow, no gradient, no blur, no pill.

## Colors

One ink-tinted neutral ramp. Everything on the page — background, surfaces, lines, text — comes from it.

- **Background `#0B0C0E`** — the canvas. Dark is the authored default.
- **Surface `#111215`** — cards, dialog, framed content.
- **Raised `#191A1F`** — window bars and inline chrome inside a surface.
- **Line `#2B2D33`** — the 2px structural border: cards, buttons, frames.
- **Hairline** — text colour at 11% opacity, for row separators and interior edges. Never a lighter grey token.
- **Text `#EDEDF0` / Secondary `#A4A6AD` / Muted `#7C7F87`** — three roles only. Primary for titles and values, secondary for paragraphs, muted for meta, section numbers, prompts and captions.
- **Ink `#EDEDF0`** — the accent, used as a fill: the primary action, the active language, the focus ring. On ink, the text is `#0B0C0E`.
- **Frame shadow `#232529`** — the hard offset shadow under framed objects.

Light theme is a real second set, not an inversion: background `#F4F4F2`, surface `#FFFFFF`, raised `#ECEDEA`, line `#C6C8C4`, hairline `#131518` at 13%, text `#131518` / `#4E5259` / `#6F737A`, ink `#131518` on `#F7F7F5`.

No hue gradients, no coloured shadows, no glows, no radial washes. The only texture is a 1px scanline every 4px at 1.8% opacity, fixed over the viewport.

## Theming

Three modes, cycled from the header and persisted:

- **Dark (default)** — the ramp above, applied before any script runs.
- **Light** — the light ramp.
- **Auto** — follows `prefers-color-scheme`, resolved in CSS so there is no flash.

`data-theme` on `<html>` carries the mode; every colour is a custom property.

## Typography

Two families, both bitmap, both monospaced.

- **Press Start 2P** — display only: the name (one instance), section titles at 13px, the dialog title at 12px. Never for body, never for buttons, never in a paragraph.
- **VT323** — everything else. 19px body, 25px card titles, 16px small, 15px meta.

Rules: sentence case everywhere; no uppercase tracked labels; no letter-spacing except 0.02em on the `DMG` mark. No italics, no weights above 400 (the face has one). Hierarchy comes from size and colour. Digits are tabular (`font-variant-numeric: tabular-nums`), and font smoothing is off so the bitmaps stay crisp.

One 4px block cursor ends the name and the footer: the only looping element on the page (1.05s, `steps(1)`).

## Layout

- **Shell** — 1200px max, 32px gutters (24px under 900px, 20px under 560px).
- **Navigation** — 64px, sticky, hairline bottom border. Wordmark `DMG` in Press Start 2P plus the name in VT323; the name and links collapse into a menu button under 900px.
- **Hero** — `calc(100svh - 64px)`, asymmetric split (copy 1.08 / portrait 0.92) with a 64px gap, content centred. No dead band: if the content is shorter than the viewport it centres, it does not pool at the top.
- **Sections** — hairline top border, 32px above the header, 72px below the content. Header row: numbered marker (`01`, CSS counters), title, optional right-aligned meta.
- **Rows** — 10px vertical padding, one hairline between, one alignment column for keys and labels.
- **Breakpoints** — 1080 (tighten gaps), 900 (stack hero and every two-column block, collapse nav), 560 (full-width buttons, single-column rows, compact meta).

## Depth and shape

- **0 radius everywhere.** No pills, no rounded corners, no exception for buttons or inputs.
- **1px hairlines** for interior separation (table rows, list rows, window bar).
- **2px frames** for anything that is an object: cards, buttons, the portrait, the dialog.
- **Hard offset shadows** only on framed objects: `10px 10px 0` in the frame token — no blur, no spread.
- **Focus** is a 2px outline offset 3px in the ink colour; it must be visible on both themes against any surface.
- Motion never moves layout: transitions cover colour, background, border, opacity and transform only.

## Components

**Primary button** — 44px tall, ink fill, dark text, 2px ink border, 0 radius. Hover inverts to transparent fill with ink text; press scales to 0.985.

**Ghost button** — 44px tall, transparent, 1px line border, primary text; hover lifts the border to secondary and fills with surface.

**Icon button** — 36×36, 1px hairline, 16px stroke-1.5 icon in secondary; used for theme, menu and dialog close.

**Nav link** — VT323 17px in secondary, 1px transparent underline that appears in line colour on hover. The primary action is a text link with a 2px ink underline, never a second filled button.

**Portrait frame** — 2px secondary border, hard offset shadow, `image-rendering: pixelated`, caption bar with a top hairline.

**Stack readout** — two aligned columns per row (132px key, fluid value), lowercase keys in muted, values in primary, hairline between rows. Rendered from data; never a carousel.

**Project card** — surface, 2px line border that lifts to muted on hover, window bar with the real URL in muted mono, 16:9 screenshot, 24px body with title, stack line, description and one text link. The first project is featured (image left, copy right); a leftover odd card goes wide (copy left, image right).

**Dialog** — native `<dialog>`, 2px secondary border, surface fill, no radius, title in Press Start 2P 12px, channel rows separated by hairlines, ghost close button.

## Motion

- One curve: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Hover and focus: 140–160ms. Entrance: 420ms, opacity and 8px rise, 60ms stagger, at most five items, once per page load. Press: 110ms.
- No marquees, no parallax, no scroll-triggered reveals, no cursor trails. Content is visible without JavaScript.
- `prefers-reduced-motion` removes entrances and smooth scrolling.

## Do and Don't

- Do keep exactly one bright object per screen — the portrait or a real screenshot — and keep everything around it neutral.
- Do use the hairline token for interior edges and the line token for object borders; never mix them.
- Do keep the grid: 4px multiples for sizes and spacing, 2px only for nudges inside small controls.
- Do let meta be quiet: numbers and paths in muted VT323, no badges, no ribbons, no pills.
- Don't introduce colour, gradients, glows, blur, rounded corners or drop shadows with spread.
- Don't render body copy in Press Start 2P or use it below 12px.
- Don't hide content behind scroll animations or autoplay motion.
- Don't invent claims: every number or credential on a page must trace to `PRODUCT.md` or `data/`.
