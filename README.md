# Personal website

Static site built with [Astro](https://astro.build) (installed: astro 7.4.14), intended for GitHub Pages.

Live address: https://congzheng.org

Content now: home and media (films). CV, publications and the encode script are kept locally in `_notes/` (not published) until the user approves them.

## Fixed URLs — never change
These addresses are printed as QR codes in the portfolio PDF. Redesign freely, but keep these paths working (or leave a redirect page at the old path):
- https://congzheng.org/media/cloud-nest/
- https://congzheng.org/media/breathing-light/
- https://congzheng.org/media/katsura/
- https://congzheng.org/media/green-dream/
- https://congzheng.org/media/adia-flow/

Keep the domain congzheng.org on auto-renew.

## Why Astro
Node.js is already installed on this machine; Astro builds plain static HTML, and pages can be written in Markdown (`src/pages/cv.md`), so updates are simple text edits.

## Edit
- Films: `src/data/films.js`
- Home: `src/pages/index.astro`
- Styles: `src/styles/global.css`

## Run
```
npm install
npm run build      # output in dist/
npm run preview    # http://localhost:4321
```
Set `ASTRO_TELEMETRY_DISABLED=1` to turn off Astro's anonymous usage data.

Safe to rerun: yes.
