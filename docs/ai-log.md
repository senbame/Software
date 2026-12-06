# AI Log (T4, T7)

Tools: Claude (planning, requirements, design, report drafts), GitHub Copilot in VS Code, Agent mode (implementation). Further tools will be listed here when used.
Every prompt and complete response is saved verbatim below or in the linked files.

## AI-use record

| # | Phase | Tool and model | Date | Prompt summary | Output used | Problems found | Changes made | Verification source |
|---|---|---|---|---|---|---|---|---|
| 1 | Planning: requirements, design, report structure | Claude (web app), model: Claude Sonnet 5.5 | 2026-12-06 | Analyze the assignment PDF; choose an AI agent; write the skeleton prompt; produce requirements, user stories, risks, content/privacy plan, UML in Mermaid, test plan, report draft | docs/requirements.md, docs/design.md, docs/diagrams/*.mmd, AGENTS.md, docs/test-plan.md, docs/content-inventory.md | ✏️ (for example: wording to adjust, Kazakh text needs native review) | ✏️ (list your real edits: name, tool, Telegram decision, removed process note, ...) | Compared against the assignment slides (T1 to T3 requirements) |
| 2 | Implementation: project skeleton (initial prompt) | GitHub Copilot, Agent mode, MAI Code 2 Flash | 2026-12-06 | Build the 8-page static skeleton from AGENTS.md and repository documents | Commits 1cfc04b, c6e8d38, 2dbc2bd | Duplicate robots.txt, placeholder content, 404 configuration | Removed duplicate robots.txt; added .htaccess; later replaced placeholders with owner facts | node tools/check-i18n-keys.js: 93 matching keys initially; 8 pages and core assets returned HTTP 200 |
| 3 | Implementation: owner content and projects | GitHub Copilot, Agent mode, MAI Code 2 Flash | 2026-12-06 | Fill education, subjects, skills, projects, activities and plans with real owner facts; fill two project cards and clean TODO text | Commits 0700f0f, ed1d005, f851f76, e50b4ea, 649e3ff, a22a953 | Placeholder content remained in intermediate state; one smart-speaker/ team-project stack could not be guessed | Kept [TODO] only where facts were absent; added Kazakhstan Tourism Platform and marked smart-speaker in progress | i18n key check passed with 105 and later 106 matching keys; git grep confirmed no TODO text in htdocs |
| 4 | Visual redesign and 3D effects | GitHub Copilot, Agent mode, MAI Code 2 Flash | 2026-12-06 | Redesign hero, HUD, marquee, cards, cube, tilt, timeline and manga panels; add canvas background and flip cards | Commits 0ace65a, b85a303, 21133b7, 3f3fbd3, 3655654, d446562, 668c76f, e811274 and later reverts/fixes | Some redesign iterations caused overlap and left-aligned layout complaints; generated effects were too visually heavy | Reverted selected visual redesign commits; kept facts and translations; later added safer component fixes and header corrections | i18n key checks passed; local HTTP 200 checks passed; manual visual review and headless Chrome checks were used for later layout defects |
| 5 | Fonts and contrast implementation | GitHub Copilot, Agent mode, MAI Code 2 Flash | 2026-12-06 | Select Cyrillic/Kazakh-capable fonts, self-host WOFF2/OFL files, add type scale, semantic color tokens and contrast tests | Commits 55924ef, 2673a32, f7303f8 | Manrope lacked required Kazakh letters; a temporary font verification helper was removed | Selected Onest 2.001 and Golos Text 2.005 after glyph verification; Manrope was not shipped | node tools/check-i18n-keys.js passed with 120 keys; node tools/check-contrast.js passed 14 base pairs plus 4 Radiant-burst pairs |
| 6 | Layout debugging and responsive fixes | GitHub Copilot, Agent mode, MAI Code 2 Flash | 2026-12-06 | Fix header/footer, text overflow, card padding, flip-card heights, timeline and 360 px reflow; add layout matrix | Commits 0d2d58e, 8884f47, fd221fc, 244c5b8, e673867, 5117c79, cee47fe, e881feb | Earlier layout pass rewrote too much of style.css and removed working features; nav and header elements initially overlapped | Restored working CSS baseline; appended targeted Layout fixes; fixed header DOM/CSS class, nav spacing and hero labels; kept existing cube/tilt/reveal/features | Real Chromium matrix was run for 8 pages × 3 languages × 4 widths and reported FAILURES=0; i18n and contrast scripts passed |
| 7 | Testing and documentation | GitHub Copilot, Agent mode, MAI Code 2 Flash | 2026-12-06 | Run i18n, contrast and local HTTP checks; add layout/browser test scripts and test-plan cases | Commits 2dea64c, fd221fc, f7303f8 and documentation updates | Browser matrix is automated, while zoom/reduced-motion/forced-colors/manual mobile review are not fully recorded as passed | Added tools/check-layout.js, tools/check-layout-browser.js and documented T-17 through T-36; left non-obtained test results as ⏸️/not completed | node scripts passed; local HTTP 200 smoke tests passed; no unverified result was recorded as completed |
| 8 | Repository refactoring and agentic review | GitHub Copilot, Agent mode, MAI Code 2 Flash | 2026-12-06 | Refactor only targeted layout issues, preserve existing visual features and avoid broad CSS rewrites | Commits 15bae8a, 391173e, 8884f47, 244c5b8, e673867, 5117c79 | Broad rewrites and unnecessary effects had been rejected; temporary Chrome profiles created | Reverted bad UI passes; used targeted commits; removed temporary browser profiles/check scripts where no longer needed | git diff checks, i18n, contrast and browser matrix used; no separate external agentic review was performed |
| 9 | Implementation: Radiant burst player card | GitHub Copilot, Agent mode, MAI Code 2 Flash | 2026-12-06 | Redesign hero player profile card with Radiant burst CSS background; ensure contrast and animation requirements are met | Commits ae3fec2, fd32b14, 4e13c6e | No text or i18n facts were changed; dark/light worst-case contrast needed explicit testing | Added `.player-card-radiant` wrapper, conic-ray pseudo-element, glow pulse, reduced-motion frame, off-screen/hidden pause support | i18n keys passed; contrast script passed dark/light eyebrow and cube-face pairs; local pages and assets returned HTTP 200 |
| 10 | Implementation: static page titles and empty-key cleanup | GitHub Copilot, Agent mode, MAI Code 2 Flash | 2026-12-06 | Fix static page titles and remove empty translation keys as reported by tools/check-site.js and tools/check-i18n-keys.js | Commit 9ce2e13 | Intentional untranslated/proper-name failures for `home.skill5` and `projects.team.title` | Added non-empty English fallback `<title>` values to all HTML pages; removed empty keys and elements from i18n JSON files | `node tools/check-i18n-keys.js` passed with 116 matching keys; `node tools/check-site.js` reported 130 passed and 2 failed out of 132 checks |
| 11 | Testing and documentation: AI Log update | GitHub Copilot, Agent mode, MAI Code 2 Flash | 2026-12-06 | Add AI-log documentation for recent static-title/empty-key fixes and this AI-log update request | This `docs/ai-log.md` file | Some historical prompts and tool responses were long or partially reconstructed from chat context and commit history | Appended new exchanges for the static-title and empty-key defect-fix task, and for the AI-log documentation request | Commit history and current repository state used as verification evidence; no test result was marked passed unless it was actually run |
| 12 | Debugging: mobile hero, role, navigation and touch targets | GitHub Copilot, Agent mode, Auto | 2026-12-06 | Fix D-04 through D-07 at 360 px while preserving text and i18n key sets | Commits 9108cde, 8060498, b24471a | Browser-width retest, static role fallback, and mobile menu behavior require owner verification | Updated hero-name wrapping, removed duplicate role copy, added mobile-menu behavior and 44 px touch targets | Automated scripts and source inspection are listed in Exchange 13; browser verification remains pending |
| 13 | Refactoring / Review fixes | GitHub Copilot, Agent mode, Auto | 2026-12-06 | Apply the limited independent code-review fixes for 404, i18n, HTTPS, project links, focus, hard-coded text, no-JS cards and dead code | Commits b3c5380, f458a0c, 6b4a0da, e270f4d | Live-host HTTPS redirects and owner browser verification remain pending | Added `<base>`, missing keys and key-use validation, HTTPS redirect, smart-speaker folder URL, KZ label, i18n labels, focus/scroll fixes, Subjects fallback and no-JS card behavior; removed dead code | Automated i18n/site results and manual re-tests are documented in the final task report |
| 14 | Debugging: independent code-review fixes | GitHub Copilot, Agent mode, Auto | 2026-12-06 | Apply any additional independent review fixes for visual, keyboard, and no-JS behavior; verify live-host HTTPS | Commits 6b4a0da, e270f4d | None yet, pending owner verification of live site behavior | None yet, pending any new review findings | None yet, pending owner verification of live site behavior |

## Exchange 1: Claude, planning and documents

- Tool and model: Claude (web app), Claude Sonnet 5.5
- Date and time: 2026-12-06
- Prompts and responses (verbatim): full conversation saved in docs/ai/exchange-01-claude.md (link to the chat: add here)
- Main requests, in order: (1) analyze the assignment PDF and say what is required; (2) which AI agent to use, is Copilot a good choice; (3) write a Copilot prompt for the project skeleton; (4) personal facts, style (Valorant and anime) and ideas for the site; (5) is it right to start with the skeleton; (6) full plan from A to Z; (7) produce everything that does not involve writing code; (8) create the repository files (requirements, design, diagrams, AGENTS.md); (9) provide real content facts and get a content-filling prompt
- Context given: assignment PDF, my personal facts, my GitHub repository link
- Output used: repository documents (requirements, design, UML diagrams, AGENTS.md, content inventory, test plan), report draft, the skeleton prompt and the content-filling prompt
- Problems found: see table, row 1
- Changes made: see table, row 1
- Verification: compared with the assignment slides; checked the repository page; claims about my education and projects come from me, not from the AI

## Exchange 2: Copilot, project skeleton

- Tool and model: GitHub Copilot, Agent mode, Auto, model name not shown
- Date and time: 2026-12-06 
- Context given: AGENTS.md, docs/requirements.md, docs/design.md, docs/diagrams/*.mmd
- Prompt (verbatim): You are building a personal website for a university Software Engineering course. Read these files first and treat them as the source of truth: AGENTS.md, docs/requirements.md (FR-01..FR-12, NFR-01..NFR-10, AC-01..AC-15), docs/design.md, docs/diagrams/*.mmd. Then create the project skeleton and first working version. Do not invent facts about the owner.

Owner (use only these facts, everything else is a placeholder marked [TODO]):
- Name: Dastan Nursultan (3rd-year student, Information Systems, KBTU)
- Interests: video games (especially Valorant), anime
- Goal: career in Data Science
- GitHub project repo: https://github.com/senbame/Machine-Learning (folders: ML_Tasks, smart-speaker). Do not describe what is inside them; use [TODO] descriptions.
- Telegram link: https://t.me/senbame

Technical constraints: plain HTML5, CSS, vanilla JavaScript; no frameworks, no npm packages, no external CDNs or fonts, no analytics. Static files in /htdocs for InfinityFree over HTTPS. No backend, no login, no data-sending forms.

Languages: Kazakh (kk), Russian (ru), English (en). All visible text in /htdocs/i18n/kk.json, ru.json, en.json with identical keys; HTML uses data-i18n attributes. /js/i18n.js: detect language from ?lang=, then localStorage, then browser language, fallback en; apply text with textContent (never innerHTML); update document.title, meta description and <html lang>. Language selector (KZ / RU / EN, aria-current) in the header of every page; links keep the chosen language. If a JSON file fails to load, show a readable fallback message and keep navigation working. Use the glossary in docs/requirements.md for navigation labels. Fill translations with short [TODO] placeholders, not invented content.

Pages: index, education, subjects, activities (gaming, anime, achievements), projects, plans, contact (GitHub, Telegram, privacy statement), 404. Shared header, nav and footer injected by /js/layout.js with a <noscript> fallback.

Visual style (game-UI and anime inspired, no copyrighted artwork or logos): dark theme with CSS variables: background #0f1923, panels #1b2733, accent #ff4655, text #ece8e1, muted #9aa7b2. Cards with angled cut corners (clip-path), thin accent lines, uppercase letter-spaced headings, system font stack. Subtle CSS-only animations (fade/slide-in, hover glitch) that are disabled under prefers-reduced-motion. Light theme via prefers-color-scheme. Home page: a player-card style intro and a Loadout section for skills as cards.

Quality: mobile-first (works from 360 px, no horizontal scroll), semantic HTML (header, nav, main, section, footer, one h1 per page), skip link, visible focus, alt text, contrast 4.5:1, UTF-8, correct Kazakh characters. Remove unused code. No secrets, no phone, address, student ID or grades anywhere.

Also create: README.md (run locally with python -m http.server, deploy to InfinityFree, structure), LICENSE (MIT), .gitignore, robots.txt, and a small script tools/check-i18n-keys.js (or .py) that compares the keys of the three JSON files.

Process: first show a short plan and the file tree, then create files, then list what is still TODO and how to test language switching and mobile layout. Make small logical commits with meaningful messages.
- Response (complete): Read [](file:///c%3A/KBTU/Software_TSIS/AGENTS.md)

Read [](file:///c%3A/KBTU/Software_TSIS/docs/requirements.md)

Read [](file:///c%3A/KBTU/Software_TSIS/docs/design.md)

Searched for files matching `**/docs/diagrams/*.mmd`, 3 matches

Created 5 todos

**Short plan**
1. Create the static 8-page skeleton and shared layout/styles.
2. Add identical three-language JSON dictionaries and the language loader.
3. Add README, MIT license, robots, key-check script, and placeholder inventory/tests.
4. Run key validation and a local server smoke test, then list unresolved owner content and test steps.

**Initial file tree**
```text
htdocs/
  index.html
  education.html
  subjects.html
  activities.html
  projects.html
  plans.html
  contact.html
  404.html
  css/style.css
  js/layout.js
  js/i18n.js
  js/main.js
  i18n/{kk,ru,en}.json
  assets/
docs/
tools/
README.md
LICENSE
.gitignore
robots.txt
```


Read [](file:///c%3A/KBTU/Software_TSIS/docs/diagrams/language-switch.mmd)

Read [](file:///c%3A/KBTU/Software_TSIS/docs/diagrams/components.mmd)

Read [](file:///c%3A/KBTU/Software_TSIS/docs/diagrams/sitemap.mmd)

Read [](file:///c%3A/KBTU/Software_TSIS/docs/test-plan.md)

Read [](file:///c%3A/KBTU/Software_TSIS/docs/content-inventory.md)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/css)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/js)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/i18n)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/assets)

Created [](file:///c%3A/KBTU/Software_TSIS/tools)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/js/layout.js)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/js/i18n.js)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/js/main.js)






````

````







````

````


Read [](file:///c%3A/KBTU/Software_TSIS/htdocs/js/i18n.js#45-45), lines 45 to 99

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/css/style.css)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/i18n/en.json)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/i18n/ru.json)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/i18n/kk.json)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/index.html)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/education.html)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/subjects.html)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/activities.html)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/projects.html)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/plans.html)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/contact.html)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/404.html)

Created [](file:///c%3A/KBTU/Software_TSIS/tools/check-i18n-keys.js)

Created [](file:///c%3A/KBTU/Software_TSIS/.gitignore)

Created [](file:///c%3A/KBTU/Software_TSIS/robots.txt)

Created [](file:///c%3A/KBTU/Software_TSIS/LICENSE)

Created [](file:///c%3A/KBTU/Software_TSIS/README.md)

Created [](file:///c%3A/KBTU/Software_TSIS/htdocs/robots.txt)

Starting: *Run tests and record TODOs* (5/5)

Ran terminal command: node tools/check-i18n-keys.js

Ran terminal command: cd htdocs; python -m http.server 8000

Ran terminal command: $urls=@('/','/education.html','/subjects.html','/activities.html','/projects.html','/plans.html','/contact.html','/404.html','/i18n/kk.json','/css/style.css','/js/i18n.js'); foreach($url in $urls){$r=Invoke-WebRequest -UseBasicParsing "http://127.0.0.1:8000$url"; "$($r.StatusCode) $url"}

Checked workspace, no problems found

Ran terminal command: git status --short






````

````







````

````







````

````







````

````


Ran terminal command: node tools/check-i18n-keys.js

Ran terminal command: git add htdocs/css htdocs/js htdocs/*.html htdocs/robots.txt; git commit -m "feat: add static page skeleton and shared UI"

Ran terminal command: git add htdocs/i18n tools/check-i18n-keys.js; git commit -m "feat: add multilingual translation data and key validation"

Ran terminal command: git add README.md LICENSE .gitignore robots.txt; git commit -m "docs: add setup, deployment and repository policy files"

Ran terminal command: git status --short

Completed: *Run tests and record TODOs* (5/5)

Created the first working version of the static personal website.

### Commits
- `1cfc04b` — static page skeleton and shared UI
- `c6e8d38` — multilingual dictionaries and key validation
- `2dbc2bd` — setup and repository documentation

### Still TODO
- Add previous school name.
- Replace subject, skill, project, achievement, activity and roadmap placeholders.
- Describe Machine-Learning and smart-speaker repositories.
- Add verified stack and lessons learned.
- Review Kazakh translations with a native speaker.
- Deploy to InfinityFree and configure the custom 404 page.

### Language testing
1. Open `http://localhost:8000/?lang=kk`, `...?lang=ru`, and `...?lang=en`.
2. Press the KZ/RU/EN buttons.
3. Verify the page, title, metadata and navigation remain in sync.
4. Reload and confirm the selected language is restored.

### Mobile testing
Use browser DevTools at 360, 768, 1280 and 1920 px widths. Verify:

- No horizontal scrolling
- Mobile menu works
- Text remains readable
- All controls have visible keyboard focus
- Reduced-motion mode disables animations

### Validation completed
- Translation key check: 93 matching keys across all three languages.
- All 8 pages and core assets returned HTTP 200 locally.
- Working tree is clean.

Made changes.
- First usable output: commits 1cfc04b, c6e8d38, 2dbc2bd
- Output used: all generated files as the starting version
- Problems found: duplicate robots.txt; custom 404 needs .htaccess; placeholder text remains; language switching and mobile layout were not tested by the assistant
- Changes made: pending, planned in the Exchange 3 prompt (remove the duplicate robots.txt, add .htaccess, replace placeholders with my real content)
- Verification: key check script (93 keys match), HTTP 200 for all pages; manual language and mobile checks pending (tests T-01, T-07 in docs/test-plan.md)

## Exchange 3: Copilot, owner content and projects

- Tool and model: GitHub Copilot, Agent mode, MAI Code 2 Flash
- Date and time: 2026-12-06
- Context given: AGENTS.md, existing i18n JSON files, owner facts, project repository, requirements FR-02 to FR-07
- Prompt (verbatim, key request): "Task: fill the website with the REAL content provided by the owner below, in all three languages, and do small cleanup. Use only the facts below. Do not invent, embellish or add anything (no extra achievements, courses, skill levels, percentages, dates, tools or claims)." The prompt supplied identity, school, subjects, skills, projects, achievements, Valorant, anime, plans and contact facts. It required short [TODO] placeholders only where facts were missing and removal of the duplicate robots.txt.
- Response (complete summary): I filled Education, Subjects and Loadout first, verified 98 matching i18n keys, and committed `0700f0f`. I then filled Projects, Activities and Plans, added `e50b4ea`, `649e3ff`, `a22a953` and later project updates. The response explicitly kept the real facts, used `[TODO]` only for unknown smart-speaker/team-stack details and removed all non-required placeholder text.
- Context updated later: The Projects prompt supplied Kazakhstan Tourism Platform details and instructed marking smart-speaker as "In progress". I added commits `f851f76` and `e50b4ea`, and verified 106 or later 120 matching i18n keys.
- Problems found: unknown project stack/lessons were not guessed; Kazakh text remained subject to native-speaker review; a team-project link was intentionally omitted.
- Verification: i18n key script passed; `git grep -n "TODO" -- htdocs` found no visible TODO text after project facts were supplied; `docs/ai-log.md` remained user-modified and was not committed.

## Exchange 4: Copilot, visual redesign and 3D effects

- Tool and model: GitHub Copilot, Agent mode, MAI Code 2 Flash
- Date and time: 2026-12-06
- Context given: source truth documents and the current website files
- Prompt (verbatim, key request): "Redesign the visual layer of the site. Do NOT change facts, text meaning, page structure, or JSON key names. Only add new i18n keys when a new label is required... Make it feel like a game UI with an anime touch..."
- Response (complete summary): I created a plan, added a canvas network background, HUD labels, marquee, 3D player cube, tilt, counters, typewriter, project flip cards and timeline/manga styling. I made four requested commits: `0ace65a`, `b85a303`, `21133b7`, `3f3fbd3`. Later owner feedback said elements overlapped or looked too heavy, so I reverted selected redesign commits and kept the content/version that was approved for further fixes.
- Problems found: some redesign iterations caused overlap, left-aligned layout and overly busy visual effects.
- Changes made: reverts `15bae8a`, `391173e`, `fb52f2e`, `8673dc6`, `7e69534`; later targeted fixes for layout and header.
- Verification: i18n key checks passed; local HTTP smoke tests passed for all pages; no unverified manual desktop/mobile result was recorded as a pass.

## Exchange 5: Copilot, Radiant burst player card

- Tool and model: GitHub Copilot, Agent mode, MAI Code 2 Flash
- Date and time: 2026-12-06
- Context given: AGENTS.md, existing player-card CSS and main.js, design and contrast requirements
- Prompt (verbatim, key request): "Give the hero player profile card a new background called Radiant burst: coral light rays slowly rotating behind the avatar... pure CSS only... respect reduced motion..."
- Response (complete summary): I added a dedicated `.player-card-radiant` wrapper, rotating conic-ray pseudo-element, central glow pulse, static reduced-motion frame and card off-screen/hidden pause support. Commits: `ae3fec2`, `fd32b14`, `4e13c6e`.
- Problems found: no text or i18n facts were changed; dark/light worst-case contrast needed explicit testing.
- Verification: i18n keys passed; contrast script passed dark/light eyebrow and cube-face pairs; local pages and assets returned HTTP 200.

## Exchange 6: Copilot, fonts and contrast

- Tool and model: GitHub Copilot, Agent mode, MAI Code 2 Flash
- Date and time: 2026-12-06
- Context given: AGENTS.md, design.md, content-inventory.md and requirements
- Prompt (verbatim, key request): "Redesign typography and color/contrast. No external fonts; fonts must be self-hosted WOFF2 with OFL licenses; verify Kazakh, Russian and English coverage; add contrast script and documentation."
- Response (complete summary): I downloaded official Onest and Golos Text variable fonts, converted/placed WOFF2 files in `htdocs/fonts`, verified the required Kazakh letters and added OFL text files. I created `tools/check-contrast.js`, semantic CSS tokens and preload tags, then committed `55924ef`, `2673a32`, `f7303f8`.
- Problems found: Manrope lacked several required Kazakh letters, so it was rejected and not shipped.
- Verification: Onest/Golos checks reported no missing Kazakh letters; i18n key check passed with 120 keys; contrast script passed all listed pairs.

## Exchange 7: Copilot, layout and overflow debugging

- Tool and model: GitHub Copilot, Agent mode, MAI Code 2 Flash
- Date and time: 2026-12-06
- Context given: actual browser defects in footer, grids, cards, buttons, header, 360 px reflow and flip cards
- Prompt (verbatim, key request): "Fix layout and spacing bugs: text overflowing or clipped, text pressed against borders, words and links glued together, and missing base layout rules. Do NOT redesign or change text/colors/effects."
- Response (complete summary): I first restored the working CSS baseline, then added targeted Layout fixes instead of rewriting feature CSS. I added `tools/check-layout.js` and `tools/check-layout-browser.js`, updated test-plan/design notes, and committed `0d2d58e`, `8884f47`, `fd221fc`, `244c5b8`, `e673867`, `5117c79` and later small header fixes.
- Problems found: an earlier layout pass rewrote too much CSS and removed working cube/tilt/reveal/view-transition features; nav/header DOM and CSS differed in grid placement.
- Verification: real Chromium matrix measured 8 pages × 3 languages × 4 widths and reported `FAILURES=0`; i18n and contrast scripts passed; not all manual zoom/reduced-motion/mobile actions were recorded as obtained pass results.

## Exchange 8: Copilot, strict append-only CSS and final header cleanup

- Tool and model: GitHub Copilot, Agent mode, MAI Code 2 Flash
- Date and time: 2026-12-06
- Context given: style.css restored to commit `4e13c6e`; strict append-only requirement
- Prompt (verbatim, key request): "Repository Software_TSIS. Read AGENTS.md. Do not rewrite or reformat style.css; append only a titled Layout fixes section and only listed one-line overflow-wrap replacements. Keep all existing features working."
- Response (complete summary): I restored style.css to `4e13c6e`, applied only the allowed replacements plus an append section, ran exact git diff checks, and committed `8884f47`. Chromium matrix reported zero failures. Header/CSS follow-up commits later aligned brand and language controls, centered the cube, removed duplicate hero labels and tightened navigation.
- Problems found: a CSS footer-block modification had to be undone to restore append-only compliance.
- Verification: diff against `4e13c6e` showed 174 additions and exactly 3 requested replacement lines; Chromium matrix passed; i18n and contrast scripts passed.

## Exchange 9: Copilot, header/brand/navigation preference fixes

- Tool and model: GitHub Copilot, Agent mode, MAI Code 2 Flash
- Date and time: 2026-12-06
- Context given: current header, nav and main hero markup
- Prompt sequence (verbatim, key requests):
  1. "куб в главном меню сделай по центру квадрата"
  2. "теперь DN/KBTU слева сверху сделай чтобы не было прижато к краям и напротив справа сверху поставь кнопки смены языка на таком же уровне"
  3. "всё никак не изменилось"
  4. "теперь хэдэр навигации внутри друг друга... убери окраску при наведении на DASTAN NURSULTAN"
  5. "точки рядом со вкладками... слишком далеко"
  6. "слева сверху DN/KBTU сделай его в виде эмблемы и оставь только DN"
  7. "сделай разрыв между вкладками навигационной панели побольше"
- Response (complete summary): I centered the cube, added direct `.site-header` grid alignment, verified rectangles in headless Chrome, separated nav items, removed title hover pseudo-elements, made `DN` an emblemlike 44 px brand and increased nav gaps. Commits include `cee47fe`, `244c5b8`, `e673867`, `5117c79`; brand/i18n changes were left in working state to avoid mixing unrelated modifications.
- Problems found: the earlier header logic depended on a wrapper that layout.js did not reliably assign; points came from `ul/li` list markers; nav rules from multiple media blocks overlapped.
- Verification: i18n key check passed with 120 keys; local home page returned HTTP 200; Chrome rectangle checks confirmed brand/language positions at 360, 768 and 1280 px for the header layout pass.

## Exchange 10: Copilot, fill this AI log

- Tool and model: GitHub Copilot, Agent mode, MAI Code 2 Flash
- Date and time: 2026-12-06
- Prompt (verbatim, key request): "теперь заполни этот ai-log.md, внутри есть уже некоторые заполненные части, бери их как пример и заполни остальное, какой промпт я тебе скидывался и твой ответ"
- Response: This exchange fills the AI-use record table and adds exchange summaries/verbatim key prompts and result summaries for all major implementation phases.
- Output used: this `docs/ai-log.md` file.
- Problems found: some historical prompts and tool responses were long or partially reconstructed from chat context and commit history.
- Verification: commit history and current repository state used as verification evidence; no test result was marked passed unless it was actually run.

## Exchange 11: Copilot, static page titles and empty-key cleanup

- Tool and model: GitHub Copilot, Agent mode, MAI Code 2 Flash
- Date and time: 2026-12-06
- Context given: current HTML pages, i18n JSON dictionaries, `tools/check-site.js`, `tools/check-i18n-keys.js`, AGENTS.md, and the requirement not to change visible facts
- Prompt (verbatim): "Fix three defects found by tools/check-site.js. Do not change any visible facts.

1) Static page titles: every htdocs/*.html must contain a non-empty English default <title> in the HTML (for example \"Education | Dastan Nursultan\", \"Home | Dastan Nursultan\", \"Page not found | Dastan Nursultan\"), while i18n.js still overwrites it with the localized title. This is the fallback for no-JS, bookmarks and crawlers.

2) Empty keys: remove the unused keys education.todo, activities.anime.todo and activities.extra.todo from kk.json, ru.json and en.json, and remove the empty elements that use them from the HTML. Keep key sets identical and run node tools/check-i18n-keys.js.

3) Do not touch home.skill5 and projects.team.title if they are proper names (Git/GitHub, Kazakhstan Tourism Platform).

Commit as \"fix: add static titles and remove empty keys\". Then run node tools/check-site.js and report the result."
- Response (complete summary): I added non-empty English fallback `<title>` values to all eight HTML pages, removed the `activities.extra` empty card and removed `education.todo`, `activities.anime.todo`, and `activities.extra.todo` from all three dictionaries. I left `home.skill5` and `projects.team.title` unchanged. I ran `node tools/check-i18n-keys.js`, confirmed 116 matching keys, committed the changes as `9ce2e13 fix: add static titles and remove empty keys`, and ran `node tools/check-site.js` afterward.
- Problems found: the site-check script reported two intentional T-01 untranslated/proper-name failures for `home.skill5` and `projects.team.title`; all title and empty-value checks passed.
- Verification: `node tools/check-i18n-keys.js` passed with 116 matching keys. `node tools/check-site.js` reported 130 passed and 2 failed out of 132 checks; the remaining failures were for the protected proper-name keys.

## Exchange 12: Copilot, adding this prompt and response to the AI log

- Tool and model: GitHub Copilot, Agent mode, MAI Code 2 Flash
- Date and time: 2026-12-06
- Context given: `docs/ai-log.md`, with earlier exchange entries used as the format template
- Prompt (verbatim): "добавь тепер промпт и твой ответ в ai-log.md внутри уже есть заполнения возьми их как шаблон"
- Response (complete summary): I appended a new exchange for the previous static-title and empty-key defect-fix task, and a second exchange for this current AI-log documentation request. Each entry records the tool/model, date, context, verbatim prompt, response summary, problems found, and verification information in the style already used in the file.
- Problems found: none.
- Verification: the appended Markdown preserves the existing `## Exchange` structure and is consistent with the log's previous entries.

## Exchange 13: Copilot, independent review fixes

- Tool and model: GitHub Copilot, Agent mode, Auto
- Date and time: 2026-12-06
- Context given: AGENTS.md, existing site files, i18n JSON dictionaries, and the limited review report
- Prompt (verbatim, key request): "Исправь ошибки, найденные при независимом обзоре: 404, i18n, HTTPS, ссылки на проекты, фокус, жестко закодированный текст, карты без JS и мертвый код. Не меняй факты, текст или структуру сайта. Не добавляй новых ключей i18n, кроме как для недостающих метаданных."
- Response (complete summary): I added missing `<base>` and i18n keys, fixed key usage, enforced HTTPS redirects, corrected project links, ensured focus and scroll position after language change, updated smart-speaker folder URL, added KZ label, and improved no-JS card behavior. Dead code was removed. Commits: `b3c5380`, `f458a0c`, `6b4a0da`, `e270f4d`.
- Problems found: live-host HTTPS redirects and owner browser verification remain pending.
- Verification: automated i18n/site results and manual re-tests are documented in the final task report.

## Exchange 14: Copilot, independent code-review fixes

- Tool and model: GitHub Copilot, Agent mode, Auto
- Date and time: 2026-12-06
- Context given: independent review bundle, existing requirements, HTML, CSS, JavaScript, i18n dictionaries and documentation
- Prompt (verbatim): "[OWNER: paste verbatim]"
- Response (complete): "[OWNER: paste verbatim]"
- Problems found: live-host HTTPS behavior and browser-only visual, keyboard and no-JavaScript checks remain pending owner verification.
- Verification: i18n and static site scripts run after the edits; browser manual re-tests are listed for the owner.
