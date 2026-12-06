# Screenshot-based Defects

| ID | Severity | Defect | Fix description | Commit ID | Retest result |
|---|---|---|---|---|---|
| D-04 | Medium | Hero name breaks mid-word at 360 px width. | Reduced the mobile hero-name font size and changed wrapping to break only at word boundaries. | 9108cde | pending owner check |
| D-05 | Medium | Duplicate role text is visible: an animated role line and a static goal copy appear together. | Removed the static goal copy and kept one role element, which uses the localized role text and remains static under reduced motion. | 8060498 | pending owner check |
| D-06 | High | Mobile navigation is expanded or not controlled by the Menu button. | Kept the mobile nav collapsed by default, added aria-expanded/aria-controls behavior, Escape close, and close-after-link-selection. Desktop navigation remains inline. | 8060498 | pending owner check |
| D-07 | Medium | Navigation, language, footer and action controls have touch targets shorter than 44 px. | Added 44 px minimum height, inline-flex alignment, padding and visible gaps for the affected controls. | b24471a | pending owner check |
