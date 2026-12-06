# Design Template

## Architecture

The deployable site is under `htdocs/`. It is plain HTML, CSS, and JavaScript and requires no build step.

- `js/layout.js` injects the shared header and footer.
- `js/i18n.js` loads JSON translations and applies them to the DOM.
- `js/main.js` adds small progressive enhancements.
- `css/style.css` provides the responsive theme and accessibility styles.

## Language-switching Mechanism

`i18n.js` resolves language in this priority order:

1. `?lang=kk|ru|en` query parameter
2. `preferredLanguage` in `localStorage`
3. browser language
4. English fallback

The selected language is written back to the URL and localStorage. Every navigation link is regenerated with the active language query parameter.

## Storage Approach

Only the language preference is stored in `localStorage`. The key is `preferredLanguage`. Storage failure is non-fatal.

## Design Decisions and Trade-offs

- Shared layout injection avoids HTML duplication but requires JavaScript for the full navigation.
- JSON files keep visible content separate from markup.
- No external dependencies improves InfinityFree compatibility and privacy.
- The placeholder image is local and self-contained.

## TODO

- Replace placeholder content.
- Confirm source and license for every public asset.
- Validate browser and hosting behavior.
