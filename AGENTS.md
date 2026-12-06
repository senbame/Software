# AGENTS.md

## Project
Multilingual (kk, ru, en) static personal website of a KBTU Information Systems student. Hosted on InfinityFree. Course: Software Engineering, TSIS #01.

## Scope
Pages: index, education, subjects, activities, projects, plans, contact, 404. No backend, no login, no analytics, no forms that send data.

## Commands
- Run locally: cd htdocs && python -m http.server 8000, then open http://localhost:8000
- Check translation keys: run the key comparison script (docs or tools folder)
- Deploy: upload the contents of htdocs to InfinityFree htdocs via File Manager or FTP

## Conventions
- Plain HTML5, CSS and vanilla JavaScript. No new dependencies or external CDNs without approval.
- All user-facing text lives in i18n/kk.json, ru.json and en.json with identical keys; HTML uses data-i18n attributes.
- Insert translations with textContent, never innerHTML.
- Semantic HTML, one h1 per page, alt text for images, visible focus, WCAG 2.2 AA contrast.
- Respect prefers-reduced-motion. Mobile-first layout from 360 px.
- Small commits with meaningful messages.

## Rules
- Never invent facts about the owner; use placeholders and ask.
- Never add phone, address, student ID, grades, documents or secrets.
- Every image, icon and font needs a recorded source and license in docs/content-inventory.md.
- No official Valorant or anime artwork.

## Acceptance criteria
See docs/requirements.md: FR-01 to FR-12, NFR-01 to NFR-10, AC-01 to AC-15. A change is done only when its linked tests in docs/test-plan.md pass.
