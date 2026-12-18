## Anders Lindanger Røvær: personal website

A hand-written static page (plain HTML, CSS and JavaScript; no framework, no build step, no
third-party requests), served by GitHub Pages at https://andersrovar.github.io.

- `index.html`: all the content
- `css/styles.css`: the look (colours are the variables at the top)
- `js/scripts.js`: menu, active link, scroll reveal
- `fonts/`: Source Serif 4, cut down to Latin characters (SIL Open Font License, `fonts/OFL.txt`)
- `data/publications.bib`: the publication list as BibTeX, offered for download
- `images/`: portrait and favicon
- `.nojekyll`: tells GitHub Pages to serve the files as they are

Preview locally with `python3 -m http.server` in this folder, then open http://localhost:8000.

Visitor statistics: `index.html` ends with a GoatCounter snippet, so each visit sends one request
to goatcounter.com (no cookies; the numbers are on a private dashboard). Apart from that the page
makes no third-party requests.
