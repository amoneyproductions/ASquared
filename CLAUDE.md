# A² Studios website (amoneyproductions/ASquared)

Live: https://a2squared.netlify.app
Owners: Ava Cumello and Amy. Both push to `main`. Netlify deploys every push to `main`.

## How it works
Plain static HTML, CSS and vanilla JS. No build step, no framework.

## Pages
- `index.html`: homepage. Opens on the "One shoot" scroll scene (one beach photo breaks into a post, story, flyer, website, email and billboard, then a sample order receipt drops in). Then real work, the four Ideas tiles, three ways to work with us, results, footer.
- `work.html`: opens on the "Studio desk" scroll scene (camera glides across a worktable of our prints, laptop, contact sheet, phone and receipt printer). Then the full grid of work with a lightbox (videos play with sound) and the Sweet Wheels and Hokena case studies.
- `ideas.html`: working samples for clothing, beauty, cafe, surf and skate. The mock websites inside the browser frames use their own client fonts on purpose.
- `order.html`: the only contact flow. Pick services, print a receipt from the top of the screen. Set `EMAIL` in its script to turn on "Send to A²".

## Design system (site.css)
- Fonts are self-hosted in `assets/fonts`: Archivo (wide, 900, uppercase) for display, Hanken Grotesk for body.
- Colors: ink #121110, paper #f5f4f0, dark #0e0d0c, maroon #8a2e42 (buttons, stats), sage #5f6b58 (small accents).
- Square buttons, no rounded cards, no cream backgrounds, no serif headlines, no monospace labels.
- Photos and video carry the color. Keep the UI quiet.

## Rules
- Copy: plain words, no em dashes, never start a sentence with "Because".
- Spec work is labeled "Spec: our idea, not made for or approved by [brand]".
- Never invent stats, testimonials or client logos. The Sweet Wheels $35K+ figure always keeps its scope note.
- No Ken Burns or slow zoom-ins. Respect prefers-reduced-motion.
- Before pushing: check desktop (1440) and phone (390) for sideways scroll and console errors.

## Still to do
- Real contact email (order.html `EMAIL`) and Instagram handle.
- Prices for Plan, Build, Monthly (currently "Quoted after a call").
- Higgsfield: photoreal desk and one-shoot scenes, Street Tape 01 retouch. See Documents/Claude outputs/A2-site-v3-prompt.md.
