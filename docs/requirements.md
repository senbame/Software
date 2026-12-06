# Requirements and Content Plan (T1, T2)

Project: personal website of Dastan Nursultan, KBTU Information Systems, year 3. Course: Software Engineering, TSIS #01.

> Legend: ✅ ready; ✏️ owner must verify or fill in; ⏳ fill in only after the work is really done. Do not record results that were not obtained.

## 2. T1 — Requirements baseline and Agile plan

### 2.1 Goal and scope

- **Goal:** publish an original, truthful personal website that works on desktop and mobile in three languages and is backed by traceable engineering evidence.
- **In scope:** 7 content pages plus a 404 page, language switcher, responsive layout, accessibility basics, subtle CSS animations, deployment to InfinityFree.
- **Out of scope:** user accounts, databases, comments, analytics, payments, contact forms that send data.

### 2.2 Target audience and user goals

| Audience | Goal |
|---|---|
| Teacher and TAs | Verify requirements, quality and evidence; see a working three-language site |
| Recruiters and internship hosts | Quickly learn education, skills and ML projects; find GitHub and contact |
| Classmates and peers | See interests (Valorant, anime) and projects |
| Kazakh, Russian and English readers | Read all essential content in their own language |

### 2.3 Constraints

- Free hosting only (InfinityFree) and a free subdomain; no purchases of hosting, domains or AI subscriptions.
- Static site (HTML, CSS, vanilla JavaScript); no server-side secrets.
- Individual work; every claim and line of code is the student's responsibility.
- Deadline: 6 December 2026, 23:59:59.
- Must not publish private identifiers, address, phone number, grades or documents.

### 2.4 Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | Hosting instability (InfinityFree status page reports unreachable IPs at times) | Medium | High | Deploy early, keep local backup and a zip of the release, record hosting limits |
| R-02 | Very short time before deadline | High | High | Strict priority order (see 2.9); deploy a working prototype first |
| R-03 | Free AI tokens run out | Medium | Medium | Use several tools; log each exchange; keep prompts focused |
| R-04 | AI invents facts about the student | Medium | High | Placeholders only in prompts; owner reviews every sentence |
| R-05 | Weak or unnatural Kazakh translation | High | Medium | Manual review; ask a native speaker; terminology glossary |
| R-06 | Copyright violation (Valorant or anime artwork) | Medium | High | Use only own or properly licensed assets; record source and license |
| R-07 | Translation loading fails and site shows empty text | Low | High | Fallback message, default English content, test failure case |
| R-08 | Oversharing of personal data | Medium | High | Classification table (3.2) and review before launch |

### 2.5 Exclusions (what the project deliberately does not do)

No login or private area (a cosmetic login would earn no credit and private photos are simply not published), no tracking, no cookies, no external CDNs, no third-party embeds, no publication of grades, documents or other people's photos.

### 2.6 Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The home page shows a short introduction and a language selector | Must |
| FR-02 | The Education page shows KBTU, major (Information Systems), year of study and previous high school | Must |
| FR-03 | The Subjects page lists completed subjects with short, accurate descriptions and no grades | Must |
| FR-04 | The Activities page covers gaming (Valorant), anime, achievements and extracurricular activities | Must |
| FR-05 | The Projects page shows project cards (title, description, stack, lessons learned, GitHub link) for Machine-Learning and smart-speaker | Must |
| FR-06 | The Plans page presents Data Science career and study plans as a roadmap | Must |
| FR-07 | The Contact page offers GitHub and Telegram links and a short privacy statement, and no phone or address | Must |
| FR-08 | All essential content, navigation labels, buttons, error and validation messages and page metadata exist in Kazakh, Russian and English | Must |
| FR-09 | A language selector is available on every page, keeps the visitor on the same page and remembers the choice | Must |
| FR-10 | Header, navigation and footer are consistent on all pages | Must |
| FR-11 | A custom 404 page links back to the home page | Should |
| FR-12 | The interface uses a game and anime inspired theme with subtle CSS animations | Should |

### 2.7 Non-functional requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | Layout works from 360 px to 1920 px wide with no horizontal scrolling |
| NFR-02 | Usability | Every page is reachable from the home page in at most 2 clicks; language can be switched in 1 click |
| NFR-03 | Accessibility | Target WCAG 2.2 AA: contrast of at least 4.5:1, full keyboard operation, skip link, visible focus, alt text, correct lang attribute |
| NFR-04 | Privacy | No private identifiers published; no trackers; only the chosen language is stored in the browser |
| NFR-05 | Security | HTTPS only, no secrets in the repository, translations inserted as text (not raw HTML), no external scripts |
| NFR-06 | Performance | Each page under 1.5 MB transferred; Lighthouse mobile Performance of at least 85 (target 90) |
| NFR-07 | Maintainability | Content separated from markup (JSON per language, identical keys), README.md and AGENTS.md present, no unused code or packages |
| NFR-08 | Compatibility | Works in current Chrome, Firefox, Edge and mobile Chrome or Safari |
| NFR-09 | Dependability | If a translation file fails to load, a readable fallback appears and navigation still works |
| NFR-10 | Provenance | Every image, icon and font has a recorded source, owner and license |

### 2.8 User stories and acceptance criteria

**US-01 — Language choice.** As a visitor, I want to read the site in my language so that I understand everything.

- AC-01: Given the home page, When I press KZ, Then all text is Kazakh and the html lang is kk.
- AC-02: Given I chose RU on the home page, When I open Projects, Then the page is in Russian.
- AC-03: Given I chose a language earlier, When I return to the site, Then the same language is restored.

**US-02 — Education.** As a recruiter, I want to see education details so that I can judge background.

- AC-04: Given the Education page, When it loads, Then KBTU, major, year and previous school appear in the selected language.

**US-03 — Projects.** As a recruiter, I want to see ML projects so that I can assess skills.

- AC-05: Given the Projects page, When it loads, Then each card shows title, description, stack and a GitHub link.
- AC-06: Given a project link, When I click it, Then it opens in a new tab with rel=noopener noreferrer.

**US-04 — Mobile.** As a phone user, I want a usable layout so that I can browse comfortably.

- AC-07: Given a 360 px viewport, When I open any page, Then there is no horizontal scroll and navigation works through a menu button.

**US-05 — Accessibility.** As a keyboard or screen reader user, I want to navigate without a mouse.

- AC-08: Given keyboard only, When I press Tab after load, Then the first focus is the skip link and every control shows visible focus.
- AC-09: Given any content image, When read by a screen reader, Then alt text exists in the selected language.

**US-06 — Privacy.** As the owner, I want no sensitive data published so that I stay safe.

- AC-10: Given the Contact page and all other pages, When I review them, Then only GitHub, Telegram and the privacy statement appear, with no phone, address, grades or documents.

**US-07 — Personality.** As a peer, I want to see the owner's interests so that I get to know them.

- AC-11: Given the Activities page, When it loads, Then Valorant and anime sections exist.
- AC-12: Given the operating system option prefers-reduced-motion, When I open the site, Then animations are disabled.

**US-08 — Resilience.** As a visitor, I want the site to fail gracefully.

- AC-13: Given the translation file cannot be loaded, When the page opens, Then a readable fallback message appears and links still work.
- AC-14: Given a non-existent URL, When I open it, Then the 404 page appears with a link to the home page.

**US-09 — Maintainability.** As the owner, I want consistent translations so that updates are safe.

- AC-15: Given the three JSON files, When keys are compared with a script, Then all three have identical key sets.

### 2.9 Prioritized backlog and iterations

| Item | Priority | Iteration | Status |
|---|---|---|---|
| Skeleton, layout.js, i18n.js, language switcher (FR-01, FR-08, FR-09, FR-10) | Must | 1 | ⏳ |
| Education and Contact pages with privacy statement (FR-02, FR-07) | Must | 1 | ⏳ |
| Responsive base and accessibility basics (NFR-01, NFR-03) | Must | 1 | ⏳ |
| Deploy prototype to InfinityFree | Must | 1 | ⏳ |
| Subjects, Activities, Projects, Plans pages (FR-03 to FR-06) | Must | 2 | ⏳ |
| Game and anime theme, animations, reduced motion (FR-12, AC-12) | Should | 2 | ⏳ |
| 404 page, fallback behavior (FR-11, NFR-09) | Should | 2 | ⏳ |
| Tests, traceability, agentic review, final deploy | Must | 2 | ⏳ |
| Mini interactive widget, small SVG data chart | Could | After 2, only if time remains | ⏳ |

If time runs short, drop Could items first, then simplify animations. Never drop the three languages, deployment or tests.

### 2.10 Supervision checkpoint log

| Checkpoint | Date | What the teacher said ✏️ | What changed afterwards ✏️ |
|---|---|---|---|
| #01 Requirements approval | ⏳ | ⏳ | ⏳ |
| #02 Design approval | ⏳ | ⏳ | ⏳ |
| #03 Prototype review | ⏳ | ⏳ | ⏳ |
| #04 Quality review | ⏳ | ⏳ | ⏳ |
| #05 Launch review | ⏳ | ⏳ | ⏳ |

## 3. T2 — Content, privacy and ethics

### 3.1 Content inventory

| Item | Languages | Source and owner | License | Status |
|---|---|---|---|---|
| Site name, tagline, intro text | kk, ru, en | Written by the student, polished with AI | Own work | ✏️ |
| Education text (KBTU, major, school) | kk, ru, en | Student, facts from own knowledge | Own work | ✏️ |
| Subject list and descriptions | kk, ru, en | Student, from own course list | Own work | ✏️ |
| Project cards: Machine-Learning, smart-speaker | kk, ru, en | Student, from own GitHub repositories | Own work | ✏️ |
| Valorant and anime sections | kk, ru, en | Student's own opinions | Own work | ✏️ |
| Plans and Data Science roadmap | kk, ru, en | Student | Own work | ✏️ |
| Contact and privacy statement | kk, ru, en | Student, see 3.5 | Own work | ✅ |
| UI labels, buttons, validation and error messages, page titles, meta descriptions | kk, ru, en | Student, AI-assisted | Own work | ⏳ |
| Profile photo (optional) | none | Student's own photo; no other people in it | Own work | ✏️ |
| Decorative graphics and background | none | Own CSS and SVG, or an openly licensed set (record exact name and license) | CC0, MIT or own | ✏️ |
| Icons | none | Own SVG or an MIT/ISC licensed icon set (record name, version, license) | MIT or ISC | ✏️ |
| Fonts | none | System font stack, or a self-hosted font with an open license (for example OFL) | OFL or system | ✏️ |
| Official Valorant or anime artwork, logos, screenshots | none | **Not used** (copyright of Riot Games and studios) | Excluded | ✅ |

Project names, game and anime titles may be mentioned as text, with no logos or artwork.

### 3.2 Personal data classification

| Detail | Class | Decision |
|---|---|---|
| First and last name (Dastan Nursultan) | Public | Published as the site owner |
| University, major, year of study | Public | Published |
| Previous high school (name only) | Public ✏️ | Owner decides: name it, or omit it. Placeholder: [SCHOOL NAME] |
| GitHub profile and repositories | Public | Linked |
| Telegram username link (https://t.me/senbame) | Public | Linked on the Contact page by the owner's choice |
| Valorant rank and favorite agents | Public | Optional text only |
| Riot ID and gaming account tags | Omitted | Not published |
| Email address | Omitted | Not published (contact through GitHub or Telegram) |
| Phone number, home address | Omitted | Never published |
| Student ID | Omitted | Never published; do not use it in the subdomain name |
| Grades, GPA, transcripts, certificates as documents | Omitted | Never published |
| Photos or names of other people | Omitted | Only with written permission |
| Private photos | Private | Not published (no authenticated area in this project) |

### 3.3 Privacy and ethical risk assessment

| Risk | Description | Likelihood | Impact | Mitigation | Check |
|---|---|---|---|---|---|
| Oversharing | Publishing details that identify the student or others | Medium | High | Classification table, manual page-by-page review, no student ID in URL | AC-10 |
| Copyright | Using game or anime artwork, logos or lyrics without permission | Medium | High | Own or openly licensed assets only; license recorded in the inventory | Inventory audit |
| False claims | AI invents achievements, skills or experience | Medium | High | AI gets placeholders only; owner verifies each claim; unverifiable text is deleted | Content review |
| Bias in generated text | Stereotypes or unnatural phrasing, especially in Kazakh | Medium | Medium | Manual translation review, native speaker check, neutral wording | Translation review |
| Account security | Weak hosting or GitHub account protection, leaked credentials | Medium | High | Two-factor authentication, unique passwords, secrets never in the repository, passwords never submitted | Security review |

### 3.4 Contact method

Visitors contact the owner through the GitHub profile or the Telegram link shown on the Contact page. No email address, phone number or form is published, so no personal data is collected on the site.

### 3.5 Privacy statement (short, for the Contact page)

- **English:** This website uses no analytics, trackers or cookies. Only your chosen language is saved in your browser (localStorage). You can contact me through GitHub or Telegram only. No personal data is collected through this site.
- **Русский:** На этом сайте нет аналитики, трекеров и cookie. В вашем браузере (localStorage) сохраняется только выбранный язык. Связаться со мной можно только через GitHub или Telegram. Через сайт личные данные не собираются.
- **Қазақша (draft, verify with a native speaker):** Бұл сайтта аналитика, трекерлер және cookie қолданылмайды. Браузеріңізде (localStorage) тек таңдалған тіл сақталады. Маған тек GitHub немесе Telegram арқылы хабарласуға болады. Сайт арқылы жеке деректер жиналмайды.

## 5. Terminology glossary (use the same terms everywhere)

| English | Русский | Қазақша (verify with a native speaker) |
|---|---|---|
| Home | Главная | Басты бет |
| Education | Образование | Білім |
| Subjects | Предметы | Пәндер |
| Interests and activities | Интересы и активности | Қызығушылықтар мен белсенділік |
| Projects | Проекты | Жобалар |
| Plans | Планы | Жоспарлар |
| Contact | Контакты | Байланыс |
| Language | Язык | Тіл |
| Privacy | Конфиденциальность | Құпиялылық |
| Menu | Меню | Мәзір |
| Skip to content | Перейти к содержимому | Негізгі мазмұнға өту |
| View on GitHub | Смотреть на GitHub | GitHub-та қарау |
| Page not found | Страница не найдена | Бет табылмады |
| Back to home | На главную | Басты бетке оралу |
