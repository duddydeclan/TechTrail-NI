# TechTrail Education NI website

The website for TechTrail Education NI: home, units, free samples, pricing, FAQ, about, contact, licence and terms, and privacy pages.

## How it's built

Plain HTML, CSS and JavaScript with no build step. Edit the files directly.

- `index.html`, `units.html`, `unit-1.html` to `unit-8.html` and the other `.html` files are the pages.
- `assets/config.js` holds your details: name, email, address, prices, Payhip link and domain. Anything in square brackets shows highlighted on the site until you change it.
- `assets/style.css` is the look, and `assets/site.js` fills your details into every page.
- `img/` holds the slide previews and logos, `downloads/` holds the free sample files and `fonts/` holds Poppins (SIL Open Font License, so keep its notice).
- `brand/` holds the logo and icon files in SVG and PNG.

The pages were first produced by a Python generator that no longer exists. The HTML here is now the master copy.

## Still to complete

1. In `assets/config.js`: your full name, email, address, reply time, monthly and annual prices, Payhip link and domain.
2. On the pages: the refund policy, VAT wording, release dates for units 9 to 12, what cancelled subscribers may keep, the analytics line, and the yellow "Draft template" boxes.
3. Have the licence, terms and privacy pages checked by a solicitor before you publish.
4. Optional: add the brand line "Teacher checked. Curriculum mapped. Ready to teach." to the home page.

To add a free sample, copy the file into `downloads/` and link it from `free-samples.html`.

## Hosting

This repository is private. GitHub Pages only publishes private repositories on a paid GitHub plan, so either:

- connect this repository to Cloudflare Pages or Netlify, which publish private repositories on their free plans, or
- make the repository public and turn on GitHub Pages under Settings, Pages, Deploy from a branch, `main`, root.

Everything in this repository is served as it is, including `downloads/`.

## Ownership

© 2026 Declan Duddy, trading as TechTrail Education NI. All rights reserved.

TechTrail Education NI is independent. Its resources are not produced, endorsed or approved by the Education Authority, the Department of Education or C2k.
