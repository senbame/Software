# Test Plan and Traceability (T6)

> Legend: ✅ ready; ✏️ owner must verify or fill in; ⏳ fill in only after the work is really done. Do not record results that were not obtained.

## Test plan (32 tests; at least 12 are required)

| ID | Covers | Steps | Expected | Actual | Result |
|---|---|---|---|---|---|
| T-01 | AC-01, AC-02, FR-08 | On every page press KZ, RU, EN | All text, labels and title change; html lang matches; page stays the same | ⏳ | ⏳ |
| T-02 | AC-03 | Choose KZ, close the tab, reopen the site | Kazakh is restored | ⏳ | ⏳ |
| T-03 | AC-15, NFR-07 | Run a small script that compares keys of the three JSON files | Key sets are identical | ⏳ | ⏳ |
| T-04 | FR-10, NFR-02 | Click every navigation link from every page | No dead ends; each page reachable from Home in at most 2 clicks | ⏳ | ⏳ |
| T-05 | AC-04, AC-05, AC-11 | Open Education, Projects and Activities | Required content present in each language | ⏳ | ⏳ |
| T-06 | AC-06 | Click all external links; run a link checker | Links work and open with rel noopener noreferrer | ⏳ | ⏳ |
| T-07 | AC-07, NFR-01 | Check 360, 768, 1280 and 1920 px widths in DevTools and on a real phone | No horizontal scroll; menu button works on mobile | ⏳ | ⏳ |
| T-08 | AC-08 | Navigate with keyboard only | Skip link first; visible focus; all controls reachable | ⏳ | ⏳ |
| T-09 | AC-09, NFR-03 | Run Lighthouse and axe; inspect alt text and contrast | No critical issues; accessibility score of at least 90 | ⏳ | ⏳ |
| T-10 | AC-12 | Enable reduced motion in the operating system | Animations disabled | ⏳ | ⏳ |
| T-11 | NFR-08 | Open the deployed site in Chrome, Firefox, Edge and a mobile browser | Same layout and behavior | ⏳ | ⏳ |
| T-12 | AC-13, NFR-09 | Rename or block a JSON file and reload | Fallback message; navigation still works | ⏳ | ⏳ |
| T-13 | AC-14 | Open a non-existent URL on the deployed site | 404 page with a link home | ⏳ | ⏳ |
| T-14 | AC-10, NFR-04 | Read every page in all languages and the repository | No phone, address, student ID, grades or documents | ⏳ | ⏳ |
| T-15 | NFR-05, FR-08 | On the public HTTPS URL check certificate, mixed content, console and Kazakh characters | HTTPS works; no mixed content; characters correct | ⏳ | ⏳ |
| T-16 | NFR-06 | Run Lighthouse mobile performance; check page weight | At least 85; each page under 1.5 MB | ⏳ | ⏳ |
| T-17 | Reduced motion, 360 px | Enable prefers-reduced-motion and open every page at 360 px | Cube is static, canvas has one static frame, cards/timelines do not animate, no horizontal scroll | ⏳ | ⏳ |
| T-18 | Project flip keyboard access | Tab to each project card flip button and activate it | aria-pressed changes, front/back content is reachable and readable | ⏳ | ⏳ |
| T-19 | Language switch with animations | Switch KZ/RU/EN on Home and Projects | Animated role text, aria-label, status and flip labels update in the selected language | ⏳ | ⏳ |
| T-20 | Light/dark contrast | Open all pages in OS dark and light modes | Text and controls maintain readable contrast and visible focus | ⏳ | ⏳ |
| T-21 | Font glyph coverage | Open KK/RU/EN at 360 px and inspect Kazakh letters | Onest/Golos Text render ӘҒҚҢӨҰҮҺІ and Russian/Cyrillic text without missing glyph boxes | ⏳ | ⏳ |
| T-22 | 360 px reflow | Open every page at 360 px in all languages | No horizontal scroll; nav, cards, HUD and buttons wrap or reflow | ⏳ | ⏳ |
| T-23 | Contrast | Run `node tools/check-contrast.js`, inspect dark/light themes | Automated pairs pass; no text blends into cards, canvas or gradients | ⏳ | ⏳ |
| T-24 | prefers-contrast/forced-colors | Enable more contrast and forced-colors modes | Borders/text strengthen and essential controls remain usable | ⏳ | ⏳ |
| T-25 | 200% zoom/400% reflow | Zoom browser to 200% and 400% reflow | Content remains reachable with no clipped text or two-dimensional scrolling | ⏳ | ⏳ |
| T-26 | Font loading CLS | Reload locally with throttled network and inspect layout | Fonts use swap/fallback metrics; no substantial layout shift | ⏳ | ⏳ |
| T-27 | Reduced motion | Enable prefers-reduced-motion and open Home | Rays and central glow are static; no ray/cube rotation or pulse | ⏳ | ⏳ |
| T-28 | Light/dark player-card contrast | Toggle OS theme and inspect Player profile/eyebrow and cube faces | Text stays readable against the brightest ray area and semitransparent chip | ⏳ | ⏳ |
| T-29 | 360 px overflow | Open Home at 360 px and rotate/resize to 768 px and 1280 px | Rays fill card, no horizontal page scroll or clipped cube shadow | ⏳ | ⏳ |
| T-30 | Keyboard focus | Tab to Home card/buttons and enable visible focus | Card and controls keep visible WCAG focus without ray/pseudo-element focus | ⏳ | ⏳ |
| T-31 | Language layout | Switch kk/ru/en on Home | Eyebrow and hero remain within card at 360 px and larger widths | ⏳ | ⏳ |

### Layout and overflow checks

| ID | Covers | Steps | Expected | Actual | Result |
|---|---|---|---|---|---|
| T-32 | Header/footer layout | Open all pages at 360, 768, 1024 and 1280 px | Brand has left padding, footer links are separated by gaps and all taps are at least 44 px | ⏳ | ⏳ |
| T-33 | Long-language reflow | Open every page in kk, ru and en at 360 px | No horizontal overflow; long headings and HUD labels wrap at words; document widths match | ⏳ | ⏳ |
| T-34 | Card text containment | Inspect all cards, panels, status chips and manga panels | Text is padded inside borders and no words or links touch/exit edges | ⏳ | ⏳ |
| T-35 | Flip cards | Open Projects in all languages and at 360 px | Both faces fit the card; button stays in normal flow; back face is inert/hidden when not flipped | ⏳ | ⏳ |
| T-36 | 200% zoom/reduced motion | Enable browser zoom 200% and prefers-reduced-motion | No two-dimensional scroll; flip fallbacks show content; animation is disabled | ⏳ | ⏳ |

Automated checks: T-03 (script), T-06 (link checker), T-09 and T-16 (Lighthouse, axe). Manual checks: the rest.

## Requirements traceability matrix

| Acceptance criterion | Requirement | Story | Test | Result |
|---|---|---|---|---|
| AC-01 | FR-08, FR-09 | US-01 | T-01 | ⏳ |
| AC-02 | FR-09 | US-01 | T-01 | ⏳ |
| AC-03 | FR-09 | US-01 | T-02 | ⏳ |
| AC-04 | FR-02 | US-02 | T-05 | ⏳ |
| AC-05 | FR-05 | US-03 | T-05 | ⏳ |
| AC-06 | FR-05, NFR-05 | US-03 | T-06 | ⏳ |
| AC-07 | NFR-01 | US-04 | T-07 | ⏳ |
| AC-08 | NFR-03 | US-05 | T-08 | ⏳ |
| AC-09 | NFR-03 | US-05 | T-09 | ⏳ |
| AC-10 | FR-07, NFR-04 | US-06 | T-14 | ⏳ |
| AC-11 | FR-04 | US-07 | T-05 | ⏳ |
| AC-12 | FR-12 | US-07 | T-10 | ⏳ |
| AC-13 | NFR-09 | US-08 | T-12 | ⏳ |
| AC-14 | FR-11 | US-08 | T-13 | ⏳ |
| AC-15 | NFR-07 | US-09 | T-03 | ⏳ |

Requirements without their own acceptance criterion are covered directly: NFR-02 by T-04, NFR-06 by T-16, NFR-08 by T-11, NFR-10 by the content inventory audit, FR-01, FR-03 and FR-06 by T-05 and T-01.
