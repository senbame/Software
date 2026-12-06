PROMPT:
You are a code reviewer. Review this static personal website against the attached requirements (FR, NFR, AC IDs), AGENTS.md and design.md. Check four areas: (1) requirements coverage and missing acceptance criteria, (2) security (XSS through translations, external links, secrets, mixed content, HTTPS), (3) accessibility (WCAG 2.2 AA, keyboard, contrast, alt text, lang attribute), (4) maintainability (duplication, unused code, naming, i18n key consistency). For every finding give: file and line, severity, explanation, a suggested fix, and the requirement ID it affects. Do not invent issues; if unsure, say so.
Answer:
I'll start by reading the uploaded files that aren't in my context yet (requirements.md and review-bundle.txt).

Now the i18n files. I'll compare key sets programmatically and cross-check them against keys used in the HTML and JS.

I'm nearly done reading: all 17 bundled files plus requirements and AGENTS.md. Next I'm running contrast calculations and a few last checks, then I'll write up the findings.

I've reviewed the 17 bundled files against requirements.md and AGENTS.md. It is a static read: I did not open the site in a browser. The contrast ratios and the i18n key comparison were computed from the bundle.

## Scope and caveats

- **`design.md` was not uploaded**, so nothing is checked against it.
- **README.md, `docs/content-inventory.md`, `docs/test-plan.md`, the key-comparison script and the font files are not in the bundle.** NFR-07, NFR-10 and the "linked tests pass" rule can't be verified.
- **Line numbers (`L####`) are line numbers in `review-bundle.txt`**, CSS included.
- **Possible encoding problem (unsure):** the bundle shows `Â·` and `Ð”Ð°ÑÑ‚Ð°Ð½` for the middle dot and the ru/kk text, for example L1065 and L2124. That is UTF-8 read as Windows-1252. It is probably a bundling artifact, but please confirm the real files are clean UTF-8, because FR-08 and AC-01 depend on it.

## Top issues

1. The smart-speaker card links to the Machine-Learning repo (C-01).
2. The 404 page breaks on nested URLs, including its own "home" link (C-02).
3. Three i18n keys are used in the HTML but defined in none of the dictionaries (C-03).
4. HTTPS is not enforced (S-01).
5. Focus outlines are clipped on buttons and the brand link (A-03).

## Requirement coverage (by static reading)

| ID | Status | Notes |
|---|---|---|
| FR-01 | Partial | Name and role only, no intro sentence (C-08) |
| FR-02 | Met | School name needs the owner's decision (C-08) |
| FR-03 | Partial | Descriptions sit inside `<h2>` (A-08) |
| FR-04 | Partial | No extracurricular section (C-08) |
| FR-05 | Not met | C-01, C-05 |
| FR-06 | Met, but | Page title and meta keys missing (C-03) |
| FR-07 | Met | |
| FR-08 | Not met | C-03, C-04, C-09 |
| FR-09 | Met, with risk | C-06 |
| FR-10 | Mostly met | `subjects.html` differs (C-07) |
| FR-11 | Partial | C-02 |
| FR-12 | Met | |

- **AC-01 to AC-04, AC-10 to AC-12:** met by reading. AC-01's "KZ" does not match the visible "KK" (A-01).
- **AC-05:** not met (C-01, C-05).
- **AC-06:** the markup is correct, but one URL is wrong (C-01).
- **AC-07:** plausible, not run.
- **AC-08:** partial (A-03, A-04).
- **AC-09:** vacuously true, because the site has no `<img>` and the SVGs are `aria-hidden`.
- **AC-13, AC-14:** partial (C-02, C-07).
- **AC-15:** met. All three files have 116 identical keys and no empty values. But AC-15 cannot catch the missing keys in C-03.

## 1. Requirements coverage and robustness

**C-01 · High · `projects.html` L2207.** The smart-speaker card's GitHub link points to `.../senbame/Machine-Learning`, which looks like a copy-paste of the ML card (L2200). *Fix:* use the real repo URL. I don't know it and AGENTS.md says not to invent, so ask the owner. *Affects:* FR-05, AC-05, AC-06.

**C-02 · High · `404.html` L2008, L2013, L2016, `.htaccess` L2001.** `ErrorDocument 404 /404.html` serves the page at whatever URL was requested. All assets (`css/`, `js/`, `fonts/`, `i18n/`) and the "Back to home" link (`index.html`) are relative. For a URL like `/a/b` they resolve to `/a/css/style.css` and `/a/index.html`. The page is then unstyled and has no header, and the home link leads to another 404. A single-level miss like `/nope.html` works. *Fix:* add `<base href="/">` in the 404 `<head>`, or use root-absolute paths. The site is served from the domain root, so this is safe. *Affects:* FR-11, AC-14.

**C-03 · High · `projects.html` L2200 and L2207, `plans.html` L2166, `i18n/*.json`.**
- `projects.view`, `title.plans` and `meta.plans` are used in the HTML but defined in none of the three dictionaries.
- "View on GitHub" therefore stays English in ru and kk. The Plans page title stays English, and its meta description stays empty.
- `i18n.js` L1617-1619 skips missing keys silently.
- AC-15 passes because all three files are consistently missing them.

*Fix:* add the keys in all three files. The glossary already has "View on GitHub / Смотреть на GitHub / GitHub-та қарау". Extend the key script to also assert that keys used in the HTML and JS are a subset of the keys defined. *Affects:* FR-08, AC-15.

**C-04 · Medium · hard-coded English UI text.**
- `activities.html` L2031: "Role / Duelist / Agent / Jett / Rank / Ascendant 1". The translated key `activities.gaming.todo` exists in all three languages but is unused.
- `plans.html` L2179: `<h2>Next</h2>`.
- Aria-labels: `education.html` L2072 "Education details", `index.html` L2131 "Profile statistics", L2137 marquee label.

*Fix:* wire these through `data-i18n` or `data-i18n-aria`. *Affects:* FR-08, AGENTS.md ("all user-facing text in JSON").

**C-05 · Medium · `projects.html` L2204-2217.**
- The smart-speaker card has no stack or lessons learned, which FR-05 requires.
- The Kazakhstan Tourism card has no GitHub link (comment at L2214). AC-05 says "each card".
- Stack and link sit on the back face, hidden behind a toggle. That makes AC-05's "shows" ambiguous.

*Fix:* add the missing fields (ask the owner for real content). If the team repo is private, show visible text saying so. Show the link on the front face, or reword AC-05 to "after details are opened". *Affects:* FR-05, AC-05.

**C-06 · Medium · `layout.js` L1665.** `localStorage.getItem` is unguarded. `i18n.js` L1554 wraps the same call in try/catch. If storage is blocked, the script throws before the header and footer are built, and there is no navigation or language switcher. This is low-likelihood but high-impact. *Fix:* add a try/catch, or better, remove the duplicated language logic (M-03). *Affects:* NFR-09, FR-09, FR-10.

**C-07 · Medium · `subjects.html` L2232, `i18n.js` L1592 and L1636-1642.**
- Subjects is the only page without the `<p data-i18n-fallback>` element, so the fallback message can never show there.
- The fallback text is English only and has no `role="status"`.

*Fix:* add the element to Subjects and give it `role="status"`. The unused `fallback` key (M-02) could be replaced by a static three-language text in the HTML. *Affects:* NFR-09, AC-13, FR-10.

**C-08 · Medium · content coverage (confirm with the owner, don't invent).**
- FR-04 lists extracurricular activities, but `activities.html` has only Valorant, anime and an "achievements" paragraph.
- FR-03 says "completed subjects", but the page says "areas" and has no course names.
- FR-01 needs a short introduction, but the home page has name and role only (`home.eyebrow` and `home.goal` are unused).
- FR-02's school name ("B. Kosynov secondary school") is marked ✏️ in requirements §3.2. Confirm it is an approved choice.

**C-09 · Low · every page `<head>`, e.g. L2008.** `<meta name="description" content="">` is empty in the static HTML and filled only by JS. Page metadata is not translated without JS. Title order is inconsistent: the static title is "Home | Dastan Nursultan", while `title.home` is "Dastan Nursultan | Home" and the other titles are "Page | Name". *Affects:* FR-08.

**C-10 · Medium · missing or weak acceptance criteria.**
- FR-03, FR-06, FR-08 (metadata), FR-10 and FR-12 have no AC.
- No AC covers NFR-02 (two clicks), NFR-05 (HTTPS), NFR-06 (measurable Lighthouse run), NFR-08 or NFR-10.
- AC-01 tests only kk.
- AC-06 covers only the project link, not the contact and footer links.
- AC-08 has no "no keyboard trap" or "focus not obscured" check.
- AC-09 is vacuous today and should say "if images exist".
- AC-14 should test a nested URL (see C-02).
- AC-15 should include the used-keys-subset check (see C-03).

**C-11 · Low / unverifiable.**
- **NFR-06:** there is no Lighthouse data in the bundle. A full-screen animated canvas plus `backdrop-filter` on many large surfaces (L536-539 and the sticky header L141) are plausible mobile performance risks.
- **NFR-01:** `body { overflow-x: hidden }` (L118) satisfies "no horizontal scrolling" by hiding overflow. Check that nothing is clipped at 360 px.
- **NFR-10:** two self-hosted variable fonts are preloaded (Onest, Golos Text). I can't see their files or license entries. Check that they contain the Kazakh letters ә ғ қ ң ө ұ ү һ і. Also consider `format("woff2")` instead of the legacy `"woff2-variations"` hint (L5, L13). I'm unsure how all browsers treat it.

## 2. Security

**S-01 · Medium · `.htaccess` L2001.** The file contains only the ErrorDocument line. NFR-05 says "HTTPS only", but there is no redirect. *Fix:*
```apache
RewriteEngine On
RewriteCond %{HTTPS} !=on
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```
Test on the live host. If InfinityFree terminates TLS at a proxy and this loops, key the condition on `X-Forwarded-Proto` instead. I'm unsure of their setup. *Affects:* NFR-05.

**S-02 · Low · all pages.** There is no Content-Security-Policy. The site has no inline scripts, no inline `style=` attributes and no external resources, so a strict policy is cheap:
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'none'">
```
Test it on the live host, because I don't know whether free hosting injects its own scripts. `X-Content-Type-Options` and `Referrer-Policy` headers could go in `.htaccess` if `mod_headers` is allowed (unsure). *Affects:* NFR-05.

**S-03 · Verified, no finding.**
- **XSS through translations:** none. Translations go through `textContent` or `setAttribute` only (`i18n.js` L1604, L1611, L1617-1619, L1639). A grep found no `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `eval` or `document.write` in any JS or HTML.
- **Language input:** `?lang=` and the stored value are whitelisted (L1559-1562), so the fetch path `i18n/${code}.json` can't be steered.
- **External links:** all `target="_blank"` links carry `rel="noopener noreferrer"`. These are `contact.html` L2051-2052, `projects.html` L2200 and L2207, and `layout.js` L1771-1779.
- **Mixed content and CDNs:** no `http://` URLs, `@import` or CDN references anywhere. Only two `url()` references, both to local fonts.
- **Secrets:** none in the bundle. I can't check repository history, `.gitignore` or FTP credentials.

## 3. Accessibility

**A-01 · Medium · `layout.js` L1726-1727.** The language button's visible text is "KK" but its accessible name is "KZ". That fails WCAG 2.5.3 Label in Name (A) for speech-control users, and the name is not localized. AC-01 also says "press KZ". *Fix:* show "KZ" visibly, or drop the `aria-label`. *Affects:* NFR-03, AC-01.

**A-02 · Medium · `layout.js` L1689, key `brand`.** The home link's text is "DN" in all languages, so its accessible name is just "DN". *Fix:* keep "DN" visible with `aria-hidden`, and add a visually-hidden "Dastan Nursultan, home" span. That needs a `.visually-hidden` class, which the CSS doesn't have. *Affects:* NFR-03.

**A-03 · Medium · CSS L347 and L882.** `.button` and `.brand` use `clip-path`, which also clips outlines. The `:focus-visible` outline (L133) and `outline-offset: 2px` (L821) are drawn outside the box, so they are clipped. What remains on `.button` is the hover/focus background change, which has only a 1.70:1 change between `--accent` and `--accent-strong`. On `.brand` it is a border colour change. This affects the hero buttons, the flip toggles and the brand link. *Fix:* use an inset outline (`outline-offset: -4px`) on clip-pathed elements, or move the clip-path to a pseudo-element. *Affects:* NFR-03, AC-08, AGENTS.md ("visible focus").

**A-04 · Medium · CSS L137-145.** WCAG 2.2 adds 2.4.11 Focus Not Obscured (AA). The header is sticky (72 px, two rows when the mobile menu is open), and the CSS has no `scroll-padding-top` or `scroll-margin`. Focused elements and anchors such as `contact.html#privacy` can land under the header. *Fix:* `html { scroll-padding-top: 6rem; }` and test with the mobile menu open. *Affects:* NFR-03.

**A-05 · Medium · CSS L382, L641, L274, L292, `background.js`.** WCAG 2.2.2 Pause, Stop, Hide (A): the marquee, the spinning cube, the rotating rays and the particle canvas all run automatically for more than 5 seconds with no on-page control. The marquee pauses only on mouse hover (L384). `prefers-reduced-motion` is honored, which meets AC-12, but it is an OS setting and not a page control. *Fix:* remove the marquee (it duplicates the Loadout section), and add a pause toggle or stop the other animations after a few seconds. *Affects:* NFR-03.

**A-06 · Medium · `projects.html` L2200, L2207 and L2214.** The back faces are hard-coded as `aria-hidden="true" inert`, and the toggle works only with JS. If `main.js` doesn't run, the stack, lessons and GitHub links are permanently unreachable. JS already sets these attributes (`main.js` L1953-1957). *Fix:* remove them from the markup, and hide the toggle without the `js` class (`html:not(.js) .flip-card-toggle { display:none }`). *Affects:* NFR-09, AC-05.

**A-07 · Low · `index.html` L2137.** `aria-label` on a plain `div` is ignored, because naming generic elements is prohibited in ARIA 1.2. It is also English only. *Fix:* remove it, or make the list real `<ul>` content.

**A-08 · Low · headings.**
- `subjects.html` L2234-2240 puts whole description sentences inside `<h2>`.
- `plans.html` L2172-2179 uses "01"…"07" as headings.
- Index skills (L2143-2148) are full sentences in `<h3>`.

Heading navigation is noisy. *Fix:* split each into a short title and a `<p>` description. *Affects:* FR-03, NFR-03.

**A-09 · Low · `main.js` L1937-1960.** The flip button changes both its label and `aria-pressed`, so a screen reader says "Back to front, toggle button, pressed". Use a fixed label with `aria-expanded`, or change the label without `aria-pressed`.

**A-10 · Low · `<html lang="en">` on every page; `i18n.js` L1600.** `lang` is corrected only after the JSON loads, so kk/ru visitors briefly (or without JS) get the wrong value. AC-01 passes after load.

**A-11 · Low · `background.js` L1418.** The reduced-motion preference is read once. There is no `change` listener, so toggling the OS setting needs a reload.

**A-12 · Contrast, no failures found.** Computed ratios (my calculation, not a tool):

| Pair | Ratio |
|---|---|
| Dark theme: accent on panel (timeline `h2`) | 4.52:1 |
| Dark theme: on-accent on accent (buttons, marquee, active language) | 5.29:1 |
| Dark theme: muted text on panel | 6.17:1 |
| Dark theme: text-muted on surface | 7.94:1 |
| Dark theme: border vs background (non-text) | 4.05:1 |
| Light theme: accent on white | 6.43:1 |
| Light theme: border vs background (non-text) | 3.33:1 |

I did not test text over the translucent surfaces on top of the canvas or the hover states. Run axe or Lighthouse for those.

Positives: the skip link is first in focus order, each page has one `h1`, landmarks are present, targets are 44 px, and the CSS handles forced-colors and prefers-contrast.

## 4. Maintainability

**M-01 · Medium · dead code (NFR-07).**
- `main.js` L1883-1924: the typewriter can never run. `typewriterValues` is built from one key (L1893), so `length < 2` always returns early (L1897).
- `main.js` L1931-1935 plus CSS L664-689 and L739: the glitch effect. No page uses `data-glitch` (grep returned 0), and the brand's `data-text` is set while its text is still empty.
- `main.js` L1862-1865: `strong.textContent = finalText` is a no-op.
- `background.js` L1490: unused `accent` constant, plus a per-frame `getComputedStyle`.

**M-02 · Low · i18n hygiene.**
- Five defined keys are unused: `fallback`, `home.eyebrow`, `home.goal`, `home.initials`, `activities.gaming.todo`.
- Seven `subjects.todoN` keys and two `*.todo` keys use "todo" naming for finished-looking content. Rename them, for example `subjects.web`.
- `menu-index` shows "01 //" on all six inner pages (L2029, L2049, L2071, L2170, L2195, L2232), so the numbering is meaningless.

**M-03 · Medium · duplicated language logic.** `layout.js` L1665-1666 and `i18n.js` L1550-1566 each pick the language, and they disagree. `layout.js` ignores the browser language and has no try/catch. A first-time ru-browser visitor gets `lang=en` links and an English "current" button until the JSON loads. *Fix:* let `i18n.js` own language, link and button state, and have `layout.js` only build DOM.

**M-04 · Medium · CSS layering.**
- Selectors are redefined across the file: `.hud-tile strong` and `.status-chip` (L377-379 and L393-395), `.marquee` colour three times (L381, L563, L590), the header grid (L146-198 and L457-477), and `.footer-inner` and `.skill-icon`.
- The flip-card block appears three times (L720-757, L909-943).
- There are three `prefers-reduced-motion` blocks (L324, L595, L739).
- The block at L949-959 silently overrides the `clamp()` padding set at L838.
- The flip overrides at L742-743 are overridden by later rules (L783, L919-935). Check visually that reduced-motion flip behaves as intended.

*Fix:* consolidate into one rule per selector.

**M-05 · Low · HTML boilerplate.** The head, preloads, English-only `<noscript>` nav and script tags are copied across 8 pages. `index.html` is formatted multi-line and the others are minified. Any font or script change needs 8 edits. If you add a small generator script, get approval first (AGENTS.md: no new dependencies).

**M-06 · Low · `background.js`.**
- `matchMedia` runs inside the per-particle loop every frame (L1493). Hoist it.
- `accent + '55'` (L1467, L1479) assumes a 6-digit hex token. It works today but breaks if the token becomes `rgb()` or `color-mix()`.
- Resizing clears the canvas (L1440). In reduced-motion mode nothing redraws it (L1518), so the background disappears after a resize or rotation.

**M-07 · Low · `i18n.js`.**
- `cache: 'no-store'` (L1594) refetches the JSON on every page view (NFR-06). Use the default cache or a versioned URL.
- `updateLinks` keeps only the filename (L1575), which breaks if the site moves into a subfolder.
- `href.startsWith('http')` also matches any relative name starting with "http".
- The `mailto` check (L1571) is unused.
- `attachLanguageHandlers` is bound twice (L1633 and L1653). The guard makes it harmless but redundant.

**M-08 · Low · `main.js` L1927 and `projects.html` L2202.** The flip button's label is set both by `data-i18n` (the generic loop in `i18n.js`) and by `setFlipText`. It works only because of listener order. Let `main.js` own it and remove `data-i18n` from the button.

**M-09 · Verified.** The dictionaries pass AC-15 (116/116/116, identical keys, no empty values). Terminology matches the glossary, for example nav, skip link, 404 and privacy.

## Other notes

- **Unverifiable claims (R-04):** "Ascendant 1", "team of 3", "Angular 17+", the plan statuses ("Studying", "Practicing") and the achievements text can't be checked from the bundle. Make sure the owner has signed off.
- **Wording:** `activities.anime.gurrenlagann` says "true masculine spirit" (and its ru/kk equivalents). That conflicts with the neutral-wording mitigation in requirements §3.3. This is a judgment call, so it is the owner's decision.
- **Kazakh text:** I did not judge Kazakh quality. The glossary already requires a native-speaker check.

If you'd like, I can turn this into a Markdown or Word report, or a prioritized fix checklist.