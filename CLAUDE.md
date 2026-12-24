# A² website (amoneyproductions/ASquared)

Live: https://a2squared.netlify.app
Owners: Ava Cumello and Amy. Both push to `main`.

## How it works
- Plain static HTML and CSS. No build step, no framework, no package.json.
- Netlify deploys automatically on every push to `main`. If it is not on GitHub, it is not live.

## Files
- `index.html`: homepage (hero, offer, work, project modals, about, contact) plus the inline script for the slider, project modals, and rotating capability line.
- `work.html`: Work page (spinning ring, grid view, order receipt). Items live in the WORK array, services in SERVICES.
- `why-we-win.html`: Why A² page.
- `styles.css`: all shared styling. Color tokens live in `:root` (cream, sage, maroon, glass).
- `work-images.css`: small overrides for work images.
- `assets/`: images and video. Sweet Wheels files start with `sw-`, Hokena Swim with `hk-`.

## Conventions
- Fonts: Bodoni Moda (headlines), Newsreader (body), Instrument Sans (labels and UI).
- New case studies: add a `.project-card` button with `data-project="key"` in the work section and a matching `<div class="modal" data-modal="key">`. The script picks it up automatically.
- Copy: plain language, no agency jargon, never use em dashes.
- Keep the nav the same on every page when adding a page.

## Workflow
1. `git pull` before starting (Ava and Amy both push here).
2. Make the change, open the file in a browser to check it.
3. Commit with a short message, then push (`git push` or Push origin in GitHub Desktop).
