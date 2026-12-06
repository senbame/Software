# Dastan Nursultan — Personal Website

A static, multilingual personal website for a Software Engineering course. The site uses plain HTML5, CSS and vanilla JavaScript, with no framework or external CDN.

## Run locally

```powershell
cd htdocs
python -m http.server 8000
```

Open `http://localhost:8000`. Test language switching with `?lang=kk`, `?lang=ru`, or `?lang=en`.

## Check translations

```powershell
node tools/check-i18n-keys.js
```

The three JSON files in `htdocs/i18n/` must contain the same key set.

## Structure

- `htdocs/`: deployable static site
- `htdocs/i18n/`: Kazakh, Russian and English text
- `htdocs/js/layout.js`: shared header, navigation and footer
- `htdocs/js/i18n.js`: language detection and text application
- `htdocs/js/main.js`: menu and reveal behavior
- `htdocs/css/style.css`: responsive visual system
- `docs/`: requirements, design, diagrams, inventory and tests
- `tools/check-i18n-keys.js`: translation key validator

## Deploy to InfinityFree

1. Upload the contents of `htdocs/` into the InfinityFree `htdocs/` folder.
2. Use HTTPS and verify that `404.html` is configured as the custom 404 page when the host supports it.
3. Recheck all seven pages and the language switcher on the public URL.

## Privacy

The site has no analytics, trackers, cookies, backend or data-sending forms. It stores only the selected language in browser `localStorage`.
