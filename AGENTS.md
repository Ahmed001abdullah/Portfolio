# AGENTS.md

## Project overview
This repository is a static, single-page portfolio site for Ahmed Abdullah. It is intentionally dependency-free and runs directly from the browser with plain HTML, CSS, and JavaScript.

## Key files
- [README.md](README.md) — local run instructions, deployment notes, and personalization checklist.
- [index.html](index.html) — page structure and content.
- [css/style.css](css/style.css) — layout, theming, motion, and responsive styling.
- [js/script.js](js/script.js) — navigation, theme switching, scroll effects, reveal animations, and particle canvas behavior.
- [imgs/](imgs/) — project and profile images.
- [CV/](CV/) — résumé material; keep the legacy PDF for reference but do not link it unless updated.

## Working conventions
- Keep the site as a lightweight static portfolio. Avoid introducing frameworks, bundlers, or package dependencies unless the project explicitly requires them.
- Prefer small, targeted edits that preserve the current visual design and interaction patterns.
- Match the existing vanilla JavaScript approach. Reuse the current patterns for DOM queries, event listeners, and `IntersectionObserver`-based reveals rather than rewriting the site in a library.
- Maintain accessibility: semantic HTML, meaningful alt text, `aria-label` values for controls, focus states, and reduced-motion respect.
- Respect the existing theme system: color themes are defined via CSS custom properties in [css/style.css](css/style.css).
- Keep external links safe with `target="_blank"` and `rel="noopener noreferrer"` when opening external destinations.

## Local workflow
- For quick verification, open [index.html](index.html) directly in a browser, or run:
  - `python -m http.server 8000`
  - then visit `http://localhost:8000`
- This project does not include a test suite or build step. Validate changes visually in the browser after editing.

## Content and publishing guidance
- Before changing personal or portfolio content, check the details in [README.md](README.md) and avoid stale resume or project links.
- Do not add a download link to the outdated résumé unless it has been replaced with a current PDF.
- Verify live project links before publishing or updating them.
- If content changes affect the portfolio narrative, keep the existing brand voice and structure consistent with the current page sections.

## Safe editing patterns
- Update the HTML structure only when it matches the current section hierarchy and visual intent.
- Keep CSS changes scoped to the corresponding sections or utility classes rather than rewriting large portions of the stylesheet.
- When modifying JavaScript, preserve existing motion preferences, mobile menu behavior, and theme persistence in `localStorage`.
- Avoid removing the `reduced-motion` guardrails or breaking the current responsive navigation behavior.

## Recommended review checklist
- Page still loads without console errors.
- Navigation, theme toggle, and mobile menu still work.
- Scroll reveal effects and canvas animation still behave correctly.
- The portfolio remains readable and responsive across common viewport sizes.
- External links still point to valid destinations.
