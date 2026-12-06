# Personal Student Portfolio Skeleton

A static, accessible personal website skeleton for a KBTU student. It contains placeholder content only and does not fabricate personal facts.

## Run Locally

Requirements: Python 3 for a simple static server. No project dependencies are required.

```powershell
cd C:\KBTU\Software_TSIS
python -m http.server 8000 --directory htdocs
```

Open `http://localhost:8000/index.html`. Test a language directly with `?lang=kk`, `?lang=ru`, or `?lang=en`.

## Deploy to InfinityFree

1. Build no files; the deployable root is `htdocs/`.
2. Open the InfinityFree control panel and the File Manager.
3. Upload the **contents** of `htdocs/` into the hosting account's `htdocs/` directory.
4. Keep `404.html`, `robots.txt`, `css/`, `js/`, `i18n/`, and `assets/` in place.
5. Enable HTTPS and open the public domain to test all pages.

FTP upload is also possible. Upload each file while preserving the folder structure.

## Structure

- `htdocs/` — deployable static website
- `htdocs/i18n/` — Kazakh, Russian, and English translations
- `htdocs/js/` — shared layout, i18n loading, and small enhancements
- `docs/` — requirements, design, diagrams, content inventory, AI log, and tests
- `AGENTS.md` — repository scope and contribution rules

## Conventions

- Add visible page text to all three JSON files with matching keys.
- Use `data-i18n` for text, `data-i18n-content` for metadata, and `data-i18n-alt` for image alt text.
- Add no external JavaScript, CSS, tracking, secrets, or backend code.
- Replace `[TODO: ...]` content only with verified personal information.
- Record asset source and license in `docs/content-inventory.md`.

## Third-party Components

No third-party components or external CDNs are used. The project license is MIT; asset licensing remains to be documented for future third-party assets.