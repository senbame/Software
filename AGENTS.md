# AGENTS.md

## Project Scope

Build and maintain a static, accessible personal portfolio for a KBTU student. This repository contains no personal data by default; replace placeholders only after facts are supplied and reviewed.

## Commands

- Run locally: `python -m http.server 8000 --directory htdocs`
- Deploy: upload the contents of `htdocs/` to the InfinityFree `htdocs/` directory.
- Validate JSON: `python -m json.tool htdocs/i18n/kk.json`

Repeat JSON validation for `ru.json` and `en.json`.

## Code Conventions

- Plain HTML5, CSS, and vanilla JavaScript only.
- No build step, framework, npm dependency, CDN, tracking script, secret, or backend.
- Keep visible text in `htdocs/i18n/*.json` and apply it through `data-i18n*` attributes.
- Keep shared layout behavior in `js/layout.js` and translation behavior in `js/i18n.js`.
- Use semantic HTML, one h1 per page, skip links, visible focus styles, alt text, and sufficient contrast.
- Use system fonts or locally stored assets only.

## Rules

- Never fabricate personal facts, grades, IDs, addresses, phone numbers, or achievements.
- Mark unknown content with concise `[TODO: ...]` placeholders.
- Do not add dependencies without explicit approval.
- Preserve Kazakh, Russian, and English JSON key parity.
- Preserve language choice across pages through query parameters and `localStorage`.
- Preserve graceful JSON-load fallback behavior.

## Acceptance Criteria Checklist

- [ ] All pages use semantic HTML and have one h1.
- [ ] Every image has meaningful alt text.
- [ ] Skip link and keyboard focus are usable.
- [ ] Navigation works at 360px and desktop widths.
- [ ] KZ/RU/EN switching updates title, description, HTML language, and content.
- [ ] Language preference and `?lang=` behavior are verified.
- [ ] JSON-load failure shows a readable fallback.
- [ ] No personal facts or third-party components are fabricated or added.
- [ ] InfinityFree upload contains only deployable `htdocs/` content.
