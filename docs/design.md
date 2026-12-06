# Software Design and UML (T3)

> Legend: ✅ ready; ✏️ owner must verify or fill in; ⏳ fill in only after the work is really done. Do not record results that were not obtained.


### 4.1 Sitemap (source: docs/diagrams/sitemap.mmd)

```mermaid
flowchart TD
  H["index.html: Home and language selector"]
  H --> E["education.html"]
  H --> S["subjects.html"]
  H --> A["activities.html: gaming, anime, achievements"]
  H --> P["projects.html"]
  H --> L["plans.html"]
  H --> C["contact.html: contact and privacy"]
  H -.-> N["404.html"]
  P --> G1("GitHub: Machine-Learning")
  P --> G2("GitHub: smart-speaker")
  C --> T("Telegram profile")
```

### 4.2 Low-fidelity wireframes

Sketch these by hand or keep the ASCII version below, then add a photo or screenshot to the final PDF.

**Desktop (home page)**

```text
+------------------------------------------------------------+
| LOGO   Home Education Subjects Activities Projects Plans Contact   [KZ][RU][EN] |
+------------------------------------------------------------+
|  [ Player card ]            Hello, I am <name>              |
|  [ photo/avatar ]           Information Systems, KBTU       |
|                             Aspiring Data Scientist         |
|                             [ View projects ] [ Contact ]   |
+------------------------------------------------------------+
|  [ Loadout: Python ] [ ML ] [ SQL ] [ Data viz ]            |
+------------------------------------------------------------+
| footer: GitHub | Telegram | privacy statement                  |
+------------------------------------------------------------+
```

**Mobile (360 px, home page)**

```text
+--------------------+
| LOGO     [menu]    |
| [KZ] [RU] [EN]     |
+--------------------+
| [ avatar ]         |
| Hello, I am <name> |
| IS student, KBTU   |
| [ View projects ]  |
| [ Contact ]        |
+--------------------+
| Loadout cards      |
| (stacked)          |
+--------------------+
| footer links       |
+--------------------+
```

The other pages reuse the same header and footer; the content area holds one column of cards (mobile) or a two-column card grid (desktop).

### 4.3 Sequence diagram: switching the language (source: docs/diagrams/language-switch.mmd)

```mermaid
sequenceDiagram
  actor V as Visitor
  participant B as Browser page
  participant I as i18n.js
  participant LS as localStorage
  participant J as JSON file
  V->>B: Opens projects.html
  B->>I: init()
  I->>LS: read saved language
  LS-->>I: saved value or nothing
  I->>J: fetch language file
  alt file loaded
    J-->>I: translations
    I->>B: fill data-i18n texts, title, meta, html lang
  else file failed
    I->>B: show readable fallback message
  end
  V->>B: Clicks RU button
  B->>I: setLanguage ru
  I->>LS: save ru
  I->>J: fetch ru file
  J-->>I: translations
  I->>B: update texts, html lang, aria-current
```

### 4.4 Component diagram (source: docs/diagrams/components.mmd)

```mermaid
flowchart LR
  subgraph BR["Browser"]
    P["HTML pages"] --> LY["layout.js: header, nav, footer"]
    P --> I18["i18n.js: loader and switcher"]
    P --> M["main.js: menu and animations"]
    LY --> I18
    I18 --> LS[("localStorage: language")]
  end
  subgraph SRV["InfinityFree htdocs over HTTPS"]
    I18 -->|fetch| J["kk.json, ru.json, en.json"]
    P --> CSS["style.css"]
  end
```

### 4.5 Architecture, navigation, language switching and storage

- **Architecture:** a static multi-page site. Each page is a semantic HTML file. Shared header, navigation and footer are injected by layout.js so they exist in one place only. All visible text comes from three JSON files with identical keys. No backend, database or build step.
- **Page and component structure:** pages (index, education, subjects, activities, projects, plans, contact, 404); components (layout.js, i18n.js, main.js, style.css); data (i18n/kk.json, ru.json, en.json).
- **Navigation:** one main navigation bar with seven links, a menu button on mobile, a skip link, and the language selector in the header of every page. Every page is reachable from Home in one click.
- **Language switching:** i18n.js detects the language from the ?lang= parameter, then localStorage, then the browser language, then falls back to English. It loads the matching JSON, replaces text in elements with data-i18n using textContent (not innerHTML), and updates document.title, the meta description and the html lang attribute. Links keep the chosen language across pages.
- **Storage:** the only stored value is the language code in the browser's localStorage. Nothing is sent to a server. Content is stored in the JSON files in the repository.

### 4.6 Design decisions and trade-offs

| ID | Decision | Alternatives | Benefits | Costs and mitigation |
|---|---|---|---|---|
| DD-01 | One set of pages plus JSON translation files | Separate HTML files per language; PHP templates; a JavaScript framework | One copy of markup, simple key comparison (AC-15), no build step, easy to host on free static hosting | Text appears only after JavaScript runs and search engines see less; mitigated by a noscript notice and fast small files |
| DD-02 | Header, navigation and footer injected by layout.js | Copy the header into each page; PHP includes | No duplication, one place to fix navigation | Navigation depends on JavaScript; mitigated by a noscript fallback list of links |
| DD-03 | Hand-written CSS with variables | Bootstrap, Tailwind, Bulma | Small, unique game-style look, no dependency or external CDN | More effort for responsive and accessibility testing; mitigated by a mobile-first approach and a test checklist |
| DD-04 | No authentication and no private area | Password-protected gallery | No cosmetic or weak security; smaller attack surface | Private photos are simply not published |

### 4.7 Reused components and licenses

| Component | Used for | License | Shipped in site? |
|---|---|---|---|
| Own code (HTML, CSS, JS) | Whole site | MIT (LICENSE file in repository) | Yes |
| System font stack | Typography | n/a | Yes |
| Icon set or own SVG ✏️ | Icons | ✏️ record exact set, version and license | ✏️ |
| Mermaid | Diagram source and rendering | MIT (verify) | No, documentation only |
| Lighthouse | Performance and accessibility testing | Apache-2.0 (verify) | No, testing only |
| axe DevTools or axe-core | Accessibility testing | MPL-2.0 (verify) | No, testing only |

### 4.7.1 Typography provenance

- Onest 2.001 variable: display/headings/brand/navigation/buttons; OFL-licensed and self-hosted.
- Golos Text 2.005 variable: body text and paragraphs; OFL-licensed and self-hosted.
- System Fallback: local Segoe UI/Arial face with size-adjust/ascent/descent overrides to reduce font-loading layout shift.

### 4.8 Visual design guide

- Palette (verify contrast with a checker): background #0f1923, panels #1b2733, accent coral #ff4655, text #ece8e1, muted text #9aa7b2.
- Cards with angled cut corners (CSS clip-path), thin accent lines, section headings in uppercase with letter spacing.
- Subtle CSS-only animations: fade and slide-in on scroll, hover glitch on links. Disabled when prefers-reduced-motion is set.
- A light theme option through a toggle or prefers-color-scheme.
- No official Valorant or anime artwork. Use own SVG shapes, patterns and text.
- The home hero uses a fixed canvas network background with reduced-motion static rendering; the CSS background adds an accent radial glow and diagonal grid.
- Desktop cards, HUD tiles and timeline cards use a pointer-driven 3D tilt and moving glare. Touch devices and reduced-motion mode do not enable tilt or rotation.
- The hero player-card contains a six-face CSS 3D cube; it becomes a static isometric pose when reduced motion is requested.
- Project cards provide accessible front/back flip content; timelines draw their lines on scroll, and all information remains visible when motion is reduced.

### 4.8.1 Typography and contrast tokens

- Modular fluid scale: `--step--1` through `--step-6`; body text 16-18 px, 1.65 line-height, paragraph max 72ch.
- Headings use Onest, body uses Golos Text, labels use the system monospace stack.
- Semantic tokens: `--text-strong`, `--text`, `--text-muted`, `--surface-0`, `--surface-1`, `--surface-2`, `--border`, `--accent`, `--accent-strong`, `--on-accent`, `--focus`.
- Dark and light token pairs were checked with `tools/check-contrast.js`; normal text and borders meet the required 4.5:1 and 3:1 thresholds.

### 4.9 Repository structure

```text
htdocs/ (index, education, subjects, activities, projects, plans, contact, 404 .html; css/; js/; i18n/; assets/; robots.txt)
docs/ (requirements.md, design.md, diagrams/, content-inventory.md, ai-log.md, test-plan.md)
README.md, AGENTS.md, LICENSE, .gitignore
```

- **Player card — Radiant burst:** own pure-CSS rotating conic rays with a masked falloff, soft central coral glow and bottom panel fade. Tunable tokens: `--rays-color`, `--rays-opacity`, `--rays-width`, `--rays-gap`, `--rays-duration` and `--rays-glow-opacity`. Rays are contained by a dedicated wrapper, remain behind the player content/cube, and pause off-screen or when the page is hidden.
- Reduced motion keeps a static ray frame. The light theme lowers ray/glow opacity; `prefers-contrast: more` reduces it further, and forced colors hide the decorative layer.

### Layout base

The shared `Layout base` section in `htdocs/css/style.css` owns header/footer spacing, grids, cards, buttons, heading wrapping, timeline inset and mobile reflow. Text uses `break-word` plus `hyphens: auto`; arbitrary character splitting is reserved for URLs. Flip faces share one grid cell and card height adapts to the taller face.
