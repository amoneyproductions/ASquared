# A² Studios website (amoneyproductions/ASquared)

Live: https://a2squared.netlify.app
Owners: Ava Cumello and Amy. Both push to `main`. Netlify deploys every push to `main`.

## How it works
Plain static HTML, CSS and vanilla JS. No build step, no framework.

## Pages
The site reads like a small indie print magazine, "Issue Nº 1".
- `index.html`: cover (Bodoni masthead, cover line "Everything your business needs to get noticed.", Kai photo cut into paper squares, "In this issue" list), What we do (6 services), Selected work, a mosaic photo interlude, Results (Sweet Wheels $35K+ spread, Hokena 2 days with a halftone photo), How we work (Plan, Build, Monthly), Ideas, Order teaser with a receipt that prints, footer.
- `work.html`: contents list with hover preview, grid of everything with a lightbox gallery per project, Sweet Wheels and Hokena features.
- `ideas.html`: working samples for clothing, beauty, cafe, surf and skate.
- `order.html`: the only contact flow. Pick services, a thermal receipt prints from the top, "Send to A²" opens an email to amoneyprod@gmail.com.
- `site.js`: shared header, reveal, video autoplay, and the signature moves: `A2.fragments`, `A2.halftone`, `A2.mosaic`.

## Design system (site.css)
- Fonts self-hosted in `assets/fonts`: Bodoni Moda (masthead and headlines only, italic for the second half of a line), Familjen Grotesk for everything else. Numbers like $35K+ use Familjen 600, tight.
- Colors: fog #cdd3d4 (the page), paper #f3f0ea, ink #141414, maroon #8a2e42 (one accent per spread, and the footer).
- Thin rules, small uppercase labels, a running head row above every section, "Fig." captions under straight photos.
- No sticky notes, no handwriting font, no tilted frames, no rounded cards. Square buttons.

## Rules
- Copy: plain words, no em dashes, never start a sentence with "Because".
- Spec work is labeled "Spec: our idea, not made for or approved by [brand]".
- Never invent stats, testimonials or client logos. The Sweet Wheels $35K+ figure always keeps its scope note.
- The JEN surf shoot photos (assets/shoot) are not A² photography (Ava modeled). Don't present them as our work.
- No Ken Burns or slow zoom-ins. Respect prefers-reduced-motion.
- Before pushing: check desktop (1440) and phone (390) for sideways scroll and console errors. Ask Ava before pushing.

## Still to do
- Instagram handle.
- Prices for Plan, Build, Monthly (currently "Quoted after a call").
- Higgsfield: Street Tape 01 retouch.
