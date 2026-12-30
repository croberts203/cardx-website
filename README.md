# Car Dx website

Static site for Car Dx: home, support and privacy pages. Plain HTML/CSS, no build step except the code pages below.

Hosted on GitHub Pages. Custom domain: cardxdiagnostics.com (add `CNAME` once DNS points here).

`codes.html` is the check-engine light and trouble code guide. Definitions come from the Delaware DMV list linked on the page; only add a code after checking its definition against a source.

The in-depth pages (`p0420.html`, `p0171.html`, `p0300.html`, `evap-leak-codes.html`, `p0128.html`, `check-engine-light-blinking.html`) and `sitemap.xml` are generated: edit `tools/build-codes.mjs`, then run `node tools/build-codes.mjs`. The dashboard-light pages (`dashboard-warning-lights.html`, `tire-pressure-light.html`, `battery-light.html`, `oil-pressure-light.html`, `car-overheating.html`) and `clear-check-engine-light.html` come from the same script, with their text in `tools/lights.mjs`. When you add a page, also link it from its rows in `codes.html`. Every statement needs a source listed on the page.

`share.png` is the 1200x630 picture shown when a page is shared.

Amazon links live in `tools/shop.mjs` (one Associates ID, `cdrstudios-20`). Each needs `rel="sponsored nofollow"`, a "Paid link" label and the disclosure on the page. No prices. Keep them off the stop-now pages: blinking light, oil pressure and overheating.
