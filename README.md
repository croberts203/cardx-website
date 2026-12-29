# Car Dx website

Static site for Car Dx: home, support and privacy pages. Plain HTML/CSS, no build step except the code pages below.

Hosted on GitHub Pages. Custom domain: cardxdiagnostics.com (add `CNAME` once DNS points here).

`codes.html` is the check-engine light and trouble code guide. Definitions come from the Delaware DMV list linked on the page; only add a code after checking its definition against a source.

The in-depth pages (`p0420.html`, `p0171.html`, `p0300.html`, `evap-leak-codes.html`, `p0128.html`, `check-engine-light-blinking.html`) and `sitemap.xml` are generated: edit `tools/build-codes.mjs`, then run `node tools/build-codes.mjs`. When you add a page, also link it from its rows in `codes.html`. Every statement needs a source listed on the page.

`share.png` is the 1200x630 picture shown when a page is shared.
