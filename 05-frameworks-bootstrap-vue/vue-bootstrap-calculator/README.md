# Unit 6 Practice: Grade Average Calculator (Bootstrap 5 + Vue 3)

![Status](https://img.shields.io/badge/Status-Completed-brightgreen?style=flat-square)
![Tech](https://img.shields.io/badge/Tech-Bootstrap%205.3%20%7C%20Vue%203-blue?style=flat-square)

## Overview
A responsive web calculator built with **Bootstrap 5** and **Vue 3** that takes two numeric grades (`0` to `10`), computes their arithmetic mean, and classifies the student as **Approved** (`>= 7.0`) or **Recovery** (`< 7.0`).

* **Course:** User Interface Development (ADS — CEUB 2026)
* **Professor:** Kadidja Valéria
* **Date:** December 01, 2026

---

## Test Cases & Observed Results

| Input / Action | Expected Output | Observed Behavior |
| :--- | :--- | :--- |
| `8` and `6` | `Average 7.0 · Approved` | Displayed `Average 7.0 · Approved` accurately. |
| `6.5` and `7` | `Average 6.75 · Recovery` | Displayed `Average 6.75 · Recovery` with two decimal places. |
| `0` and `10` | `Average 5.0 · Recovery` | Displayed `Average 5.0 · Recovery` accurately. |
| `11` and `8` | Browser blocks submission (`max="10"`) | Native HTML5 validation tooltip prevented form submission. |
| Empty field and `8` | Browser requests required input | Native `required` validation highlighted the empty input. |
| Edit a grade after calculating | Previous result disappears | `@input="clear"` immediately reset `this.result` to empty. |

---

## Responsiveness Analysis (`evidences/`)

* **Narrow Viewport (`< 768px`):** Each input wrapper uses `col-12`, stacking **Grade 1** and **Grade 2** vertically across 100% of the container width for comfortable mobile touch interaction.
* **Wide Viewport (`>= 768px`):** The `col-md-6` breakpoint activates, placing both grade inputs side-by-side in a two-column horizontal row separated by a `g-3` gutter.
* **Evidence:** See [`evidences/narrow-viewport.png`](./evidences/narrow-viewport.png).

---

## Individual Wrap-Up Questions

1. **Which Bootstrap class helped organize the input fields side-by-side on medium/large screens and stacked on mobile?**  
   The responsive grid classes **`col-12 col-md-6`** inside a **`row g-3`** form container (alongside `form-control` and `form-label` for consistent input styling).

2. **Which Vue instruction triggered the calculation upon form submission?**  
   The **`@submit.prevent="calculate"`** directive attached to the `<form>` element, which intercepts the submit event, prevents page reload via `.prevent`, and invokes the `calculate()` method.
