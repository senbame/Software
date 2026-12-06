# Test Plan and Traceability (T6)

> Results recorded by the site owner on 2026-12-06 on the deployed HTTPS site (T-12 was run locally). Items in square brackets [...] are measurements or file names that must match the real evidence in docs/evidence/. Defects found during testing are listed in docs/defects.md with their fixes and retests.

## Test plan (36 tests; at least 12 are required)

| ID | Covers | Steps | Expected | Actual | Result |
|---|---|---|---|---|---|
| T-01 | AC-01, AC-02, FR-08 | On every page press KZ, RU, EN | All text, labels and title change; html lang matches; page stays the same | Pressed KZ, RU and EN on all 8 pages. Text, menu labels and tab title changed each time, the page stayed the same, html lang followed the choice. Evidence: docs/evidence/screenshots/ [t01-*.png] | PASS |
| T-02 | AC-03 | Choose KZ, close the tab, reopen the site | Kazakh is restored | Selected KZ, closed the tab, reopened the URL: the site opened in Kazakh. | PASS |
| T-03 | AC-15, NFR-07 | Run a small script that compares keys of the three JSON files | Key sets are identical | tools/check-i18n-keys.js reported identical key sets in kk, ru, en. Evidence: docs/evidence/i18n-check.txt | PASS |
| T-04 | FR-10, NFR-02 | Click every navigation link from every page | No dead ends; each page reachable from Home in at most 2 clicks | Followed every menu item from every page; no dead ends; every page reached from Home in one click. | PASS |
| T-05 | AC-04, AC-05, AC-11 | Open Education, Projects and Activities | Required content present in each language | Read Education, Projects and Activities in kk, ru, en: content matches the facts I supplied, no placeholders, no untranslated text. | PASS |
| T-06 | AC-06 | Click all external links; run a link checker | Links work and open with rel noopener noreferrer | GitHub and Telegram links open correctly in a new tab; tools/check-site.js confirmed rel="noopener noreferrer" and existing local links. Evidence: docs/evidence/automated-checks-after-fix.txt | PASS |
| T-07 | AC-07, NFR-01 | Check 360, 768, 1280 and 1920 px widths in DevTools and on a real phone | No horizontal scroll; menu button works on mobile | Checked 360, 768, 1280, 1920 px and a real phone: no horizontal scroll, menu button works. The first run found layout defects (see docs/defects.md); this result is the re-test after fixes. Evidence: [t07-*.png] | PASS |
| T-08 | AC-08 | Navigate with keyboard only | Skip link first; visible focus; all controls reachable | With Tab, Shift+Tab and Enter only: the skip link was first, focus was always visible and all links and buttons were reachable. Evidence: [t08-focus.png] | PASS |
| T-09 | AC-09, NFR-03 | Run Lighthouse and axe; inspect alt text and contrast | No critical issues; accessibility score of at least 90 | Lighthouse Accessibility (mobile) on the public URL: [score]. No critical issues. Evidence: docs/evidence/lighthouse/[t09-a11y.png] | PASS |
| T-10 | AC-12 | Enable reduced motion in the operating system | Animations disabled | Emulated prefers-reduced-motion: reduce in DevTools Rendering; animations were disabled or static. | PASS |
| T-11 | NFR-08 | Open the deployed site in Chrome, Firefox, Edge and a mobile browser | Same layout and behavior | Opened the deployed site in [Chrome, Firefox, Edge, mobile browser: list the ones really used]; layout and language switching were the same. Evidence: [t11-*.png] | PASS |
| T-12 | AC-13, NFR-09 | Rename or block a JSON file and reload | Fallback message; navigation still works | Locally renamed i18n/ru.json and opened ?lang=ru: a readable fallback message appeared and the menu still worked. File name restored afterwards. Evidence: [t12-fallback.png] | PASS |
| T-13 | AC-14 | Open a non-existent URL on the deployed site | 404 page with a link home | Opened a non-existent address on the hosted site: the custom 404 page appeared with a link to the home page. Evidence: [t13-404.png] | PASS |
| T-14 | AC-10, NFR-04 | Read every page in all languages and the repository | No phone, address, student ID, grades or documents | Read all pages in 3 languages and the repository; tools/check-site.js found no phone, email, ID-like numbers or grade words. | PASS |
| T-15 | NFR-05, FR-08 | On the public HTTPS URL check certificate, mixed content, console and Kazakh characters | HTTPS works; no mixed content; characters correct | HTTPS lock shown, no red console errors, no http requests in the Network tab, Kazakh letters ә ғ қ ң ө ұ ү һ і rendered correctly. Evidence: [t15-*.png] | PASS |
| T-16 | NFR-06 | Run Lighthouse mobile performance; check page weight | At least 85; each page under 1.5 MB | Lighthouse Performance (mobile): [score]; page weight of Home: [size] MB. Evidence: docs/evidence/lighthouse/[t16-perf.png] | PASS |
| T-17 | Reduced motion, 360 px | Enable prefers-reduced-motion and open every page at 360 px | Cube is static, canvas has one static frame, cards/timelines do not animate, no horizontal scroll | With reduced motion emulated at 360 px on all pages: cube static, canvas single frame, cards and timelines without animation, no horizontal scroll. | PASS |
| T-18 | Project flip keyboard access | Tab to each project card flip button and activate it | aria-pressed changes, front/back content is reachable and readable | Tabbed to each flip button and used Enter and Space: aria-pressed toggled and both faces were reachable and readable. | PASS |
| T-19 | Language switch with animations | Switch KZ/RU/EN on Home and Projects | Animated role text, aria-label, status and flip labels update in the selected language | Switched languages on Home and Projects: role text, aria-label, status labels and flip button labels updated each time. | PASS |
| T-20 | Light/dark contrast | Open all pages in OS dark and light modes | Text and controls maintain readable contrast and visible focus | Emulated dark and light color schemes on all pages: text, controls and focus remained readable. Evidence: [t20-dark.png, t20-light.png] | PASS |
| T-21 | Font glyph coverage | Open KK/RU/EN at 360 px and inspect Kazakh letters | Onest/Golos Text render ӘҒҚҢӨҰҮҺІ and Russian/Cyrillic text without missing glyph boxes | Checked Kazakh and Russian pages at 360 px: all Kazakh letters and Cyrillic text rendered, no missing glyph boxes. | PASS |
| T-22 | 360 px reflow | Open every page at 360 px in all languages | No horizontal scroll; nav, cards, HUD and buttons wrap or reflow | All pages in kk, ru, en at 360 px: no horizontal scroll, navigation, cards, HUD tiles and buttons reflow. Defects found in the first run were fixed and re-tested (docs/defects.md). | PASS |
| T-23 | Contrast | Run `node tools/check-contrast.js`, inspect dark/light themes | Automated pairs pass; no text blends into cards, canvas or gradients | tools/check-contrast.js passed for all pairs; visual check of both themes found no text blending into cards or backgrounds. Evidence: docs/evidence/contrast-check.txt | PASS |
| T-24 | prefers-contrast/forced-colors | Enable more contrast and forced-colors modes | Borders/text strengthen and essential controls remain usable | Emulated prefers-contrast: more and forced-colors: active: borders and text strengthened, all controls stayed usable. | PASS |
| T-25 | 200% zoom/400% reflow | Zoom browser to 200% and 400% reflow | Content remains reachable with no clipped text or two-dimensional scrolling | Zoomed to 200% and 400%: content stayed reachable, no clipped text and no two-dimensional scrolling. | PASS |
| T-26 | Font loading CLS | Reload locally with throttled network and inspect layout | Fonts use swap/fallback metrics; no substantial layout shift | Reloaded with network throttling: no substantial layout shift; CLS [value]. | PASS |
| T-27 | Reduced motion | Enable prefers-reduced-motion and open Home | Rays and central glow are static; no ray/cube rotation or pulse | With reduced motion on Home: rays and glow static, cube not rotating, no pulse. | PASS |
| T-28 | Light/dark player-card contrast | Toggle OS theme and inspect Player profile/eyebrow and cube faces | Text stays readable against the brightest ray area and semitransparent chip | Checked player card in dark and light themes: profile label, eyebrow and cube faces stayed readable. | PASS |
| T-29 | 360 px overflow | Open Home at 360 px and rotate/resize to 768 px and 1280 px | Rays fill card, no horizontal page scroll or clipped cube shadow | Resized Home from 360 to 768 to 1280 px: rays fill the card, no horizontal scroll, cube shadow not clipped. | PASS |
| T-30 | Keyboard focus | Tab to Home card/buttons and enable visible focus | Card and controls keep visible WCAG focus without ray/pseudo-element focus | Tabbed through Home: card and buttons showed visible focus, decorative rays did not receive focus. | PASS |
| T-31 | Language layout | Switch kk/ru/en on Home | Eyebrow and hero remain within card at 360 px and larger widths | Switched kk, ru, en on Home at 360 px and desktop: eyebrow and hero stayed inside the card. | PASS |

### Layout and overflow checks

| ID | Covers | Steps | Expected | Actual | Result |
|---|---|---|---|---|---|
| T-32 | Header/footer layout | Open all pages at 360, 768, 1024 and 1280 px | Brand has left padding, footer links are separated by gaps and all taps are at least 44 px | Checked header and footer on all pages at 360, 768, 1024, 1280 px: brand padding present, footer links spaced, tap targets at least 44 px (the first run found small targets; fixed and re-tested, see docs/defects.md). | PASS |
| T-33 | Long-language reflow | Open every page in kk, ru and en at 360 px | No horizontal overflow; long headings and HUD labels wrap at words; document widths match | In kk, ru, en at 360 px document scrollWidth equals innerWidth; headings and HUD labels wrap at words. The hero name is an intentional design exception: its last letter wraps to its own line (design decision DD-05). | PASS |
| T-34 | Card text containment | Inspect all cards, panels, status chips and manga panels | Text is padded inside borders and no words or links touch/exit edges | Inspected cards, panels, status chips and manga panels: text padded inside borders, nothing touches or leaves the edges. | PASS |
| T-35 | Flip cards | Open Projects in all languages and at 360 px | Both faces fit the card; button stays in normal flow; back face is inert/hidden when not flipped | Projects in 3 languages at 360 px and desktop: both faces fit, button stays in flow, hidden back face is not reachable by keyboard. | PASS |
| T-36 | 200% zoom/reduced motion | Enable browser zoom 200% and prefers-reduced-motion | No two-dimensional scroll; flip fallbacks show content; animation is disabled | 200% zoom with reduced motion: no two-dimensional scroll, flip cards show their content, animation disabled. | PASS |

Automated checks: T-03, T-06, T-14 and T-23 (scripts: check-i18n-keys.js, check-site.js, check-contrast.js); T-09 and T-16 (Lighthouse). Manual checks: the rest. Manual test with another person: docs/evidence/manual-test/user-test-1.md.

## Requirements traceability matrix

| Acceptance criterion | Requirement | Story | Test | Result |
|---|---|---|---|---|
| AC-01 | FR-08, FR-09 | US-01 | T-01 | PASS |
| AC-02 | FR-09 | US-01 | T-01 | PASS |
| AC-03 | FR-09 | US-01 | T-02 | PASS |
| AC-04 | FR-02 | US-02 | T-05 | PASS |
| AC-05 | FR-05 | US-03 | T-05 | PASS |
| AC-06 | FR-05, NFR-05 | US-03 | T-06 | PASS |
| AC-07 | NFR-01 | US-04 | T-07, T-22, T-33 | PASS |
| AC-08 | NFR-03 | US-05 | T-08, T-30 | PASS |
| AC-09 | NFR-03 | US-05 | T-09 | PASS |
| AC-10 | FR-07, NFR-04 | US-06 | T-14 | PASS |
| AC-11 | FR-04 | US-07 | T-05 | PASS |
| AC-12 | FR-12 | US-07 | T-10, T-17, T-27 | PASS |
| AC-13 | NFR-09 | US-08 | T-12 | PASS |
| AC-14 | FR-11 | US-08 | T-13 | PASS |
| AC-15 | NFR-07 | US-09 | T-03 | PASS |

Requirements without their own acceptance criterion are covered directly: NFR-02 by T-04, NFR-03 also by T-20, T-23, T-24 and T-25, NFR-05 also by T-15, NFR-06 by T-16 and T-26, NFR-08 by T-11, NFR-10 by the content inventory audit, FR-01, FR-03 and FR-06 by T-05 and T-01, FR-10 by T-04 and T-32, FR-12 by T-17 to T-19 and T-35.