# Agentic Review (T7)

Reviewer: Independent code review, date 2026-12-06. Input: review-bundle.txt, docs/requirements.md, AGENTS.md. The reviewer performed a static read and did not open the site in a browser.

| Finding id | Summary | Decision | Reason | Evidence |
|---|---|---|---|---|
| C-02 | 404 page breaks on nested URLs because relative assets and links resolve from the nested path. | Accepted | [OWNER: fill after verification] | [OWNER: fill after verification] |
| C-03 | Missing i18n keys used by HTML/JS were not caught by the existing key script. | Accepted | [OWNER: fill after verification] | [OWNER: fill after verification] |
| S-01 | The `.htaccess` file has no HTTPS redirect. | Accepted | [OWNER: fill after verification] | [OWNER: fill after verification] |
| C-01 | The smart-speaker card should link to a real project location instead of only the repository root. | Corrected | [OWNER: fill after verification] | [OWNER: fill after verification] |
| S-02 | Add a strict Content-Security-Policy. | Rejected | [OWNER: fill after verification] | [OWNER: fill after verification] |

Other findings not acted on (kept as known limitations): A-05 (no pause control for animations), M-04 (CSS consolidation), M-05 (HTML boilerplate repeated on 8 pages), C-10 (more acceptance criteria).