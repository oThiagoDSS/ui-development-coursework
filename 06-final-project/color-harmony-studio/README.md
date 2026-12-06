# Color Harmony Studio

![Status](https://img.shields.io/badge/Status-Completed-brightgreen?style=flat-square)
![Dependencies](https://img.shields.io/badge/Dependencies-Zero%20(Vanilla)-brightgreen?style=flat-square)
![Languages](https://img.shields.io/badge/i18n-EN%20%7C%20PT--BR-blue?style=flat-square)

## Project Overview
**Color Harmony Studio** is an interactive front-end utility built to help developers and UI design students generate harmonious color palettes, verify WCAG text contrast ratios in real time, preview colors on realistic interface components, and export ready-to-use CSS custom properties.

* **Author:** Thiago Santos
* **Course:** User Interface Development — Systems Analysis and Development (ADS, CEUB)
* **Delivery Date:** December 08, 2026

---

## UI Wireframe & Prototype (`assets/`)

Before writing code, the interface layout and user flow were sketched as a structural UI prototype to ensure clear top-to-bottom visual hierarchy (controls first, generated swatches second, live preview and CSS export below):

<div align="center">
  <img width="800" alt="Color Harmony Studio UI Prototype Sketch" src="./assets/ui-prototype-sketch.png" />
  <p><em>Initial UI prototype sketch mapping the generator, palette swatches, live preview, and export sections.</em></p>
</div>

---

## Core Features & Architecture

### 1. Color Wheel Mathematics & Harmony Modes (`script.js`)
* **Color Space Conversions:** Implements pure mathematical conversions between **HEX**, **RGB**, and **HSL** (`hexToRgb`, `rgbToHsl`, `hslToRgb`, `hslToHex`) with safe angle wrapping (`0–360°`) and channel clamping (`0–100%`).
* **Four Harmony Algorithms:**
  * **Complementary (`180°`):** Base hue paired with its direct opposite plus light/dark variants.
  * **Analogous (`±15°`, `±30°`):** Adjacent hues on the color wheel for cohesive palettes.
  * **Triadic (`120°`, `240°`):** Three evenly spaced hues across the spectrum.
  * **Monochromatic:** Single hue across five lightness levels.
* **Input Flexibility:** Supports native `<input type="color">`, validated 6-character HEX text input (`normalizeHex`), and balanced random color generation.

### 2. Automatic WCAG Contrast & Accessibility
* **Relative Luminance Engine:** Computes sRGB gamma-corrected relative luminance (`getRelativeLuminance`) and exact contrast ratios (`1:1` to `21:1`) to automatically assign high-contrast white (`#FFFFFF`) or black (`#000000`) text on every generated swatch.
* **Non-Color Indicators:** Every swatch explicitly displays its role in text (*Primary*, *Secondary*, *Accent*), contrast ratio, and a checkmark/thick outline when active. Invalid inputs use a dashed `3px` border alongside `role="alert"` messages.
* **Keyboard & Screen Reader Support:** Includes a skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), `aria-pressed` toggle states, `role="status"` live announcements, visible `:focus-visible` outlines, and `44px` minimum touch targets.

### 3. Live UI Preview & CSS Export
* **Dynamic CSS Custom Properties:** Selecting any swatch updates `--preview-*` variables on `document.documentElement.style`, recoloring a miniature UI (navbar, badge, card, primary and outline buttons) in real time.
* **One-Click CSS Export:** Generates clean `:root` CSS variables with English comments and copies them via the Clipboard API (with an `execCommand` textarea fallback).

### 4. Internationalization (i18n) & Theme Persistence
* **Bilingual Interface:** Instant switching between **English** (default) and **Brazilian Portuguese** via `data-i18n` attributes without reloading the page or resetting the active palette.
* **Light & Dark Themes:** Dedicated light and dark color tokens persisted safely via `localStorage` inside `try/catch` blocks, plus `@media (prefers-reduced-motion: reduce)` support.

---

## Repository Files

* [`index.html`](./index.html) — Semantic HTML5 markup and bilingual `data-i18n` structure.
* [`styles.css`](./styles.css) — Mobile-first CSS (`320px+`), Flexbox/Grid layouts, breakpoints at `600px` and `900px`, and theme tokens.
* [`script.js`](./script.js) — Color math, WCAG luminance calculations, DOM rendering, clipboard handling, and translation dictionary.
* [`assets/`](./assets/) — UI design sketch (`ui-prototype-sketch.png`).
