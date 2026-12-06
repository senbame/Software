# Screenshot-based Defects

| ID | Severity | Defect | Fix description | Commit ID | Retest result |
|---|---|---|---|---|---|
| D-04 | Medium | Hero name breaks mid-word at 360 px width. | Reduced the mobile hero-name font size and changed wrapping to break only at word boundaries. | 9108cde | pending owner check |
| D-05 | Medium | Duplicate role text is visible: an animated role line and a static goal copy appear together. | Removed the static goal copy and kept one role element, which uses the localized role text and remains static under reduced motion. | 8060498 | pending owner check |
| D-06 | High | Mobile navigation is expanded or not controlled by the Menu button. | Kept the mobile nav collapsed by default, added aria-expanded/aria-controls behavior, Escape close, and close-after-link-selection. Desktop navigation remains inline. | 8060498 | pending owner check |
| D-07 | Medium | Navigation, language, footer and action controls have touch targets shorter than 44 px. | Added 44 px minimum height, inline-flex alignment, padding and visible gaps for the affected controls. | b24471a | pending owner check |
| D-08 | High | 404 assets and home link break on nested URLs. | Added `<base href="/">` to the 404 page head for domain-root-relative CSS, JS, fonts and links. | b3c5380 | pending owner check |
| D-09 | Medium | Missing i18n keys were not detected by the key script. | Added `projects.view`, `title.plans`, `meta.plans` and extended key validation to inspect HTML/JS references. | b3c5380 | pending owner check |
| D-10 | High | `.htaccess` had no HTTPS redirect. | Added Apache HTTPS 301 rewrite rules while retaining the existing 404 document rule. | b3c5380 | pending owner check |
| D-11 | Medium | smart-speaker project card linked to the wrong repository target. | Changed only the smart-speaker card link to the `smart-speaker` folder inside the Machine-Learning repository. | b3c5380 | pending owner check |
| D-12 | Medium | Focus outlines were clipped on clip-path controls. | Added inset focus indicators and `scroll-padding-top: 6rem` for clipped controls and sticky-header offset. | 6b4a0da | pending owner check |
| D-13 | Medium | Visible KK label conflicted with requested KZ label. | Changed the visible button text and accessible name for the Kazakh locale to KZ. | b3c5380 | pending owner check |
| D-14 | Medium | English hard-coded labels remained on Activities, Plans and aria labels. | Moved Activity values, Next heading and education/profile aria labels into i18n dictionaries and removed the ineffective marquee aria-label. | f458a0c | pending owner check |
| D-15 | Medium | Subjects page lacked the fallback status element present on other pages. | Added `p.i18n-fallback` with `role="status"` to the Subjects page. | f458a0c | pending owner check |
