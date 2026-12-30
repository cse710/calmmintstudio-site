# CalmMintStudio — calmmintstudio.com

Static marketing and checkout site for **CalmMintStudio** (캄민트스튜디오), a one-person digital-goods studio.
Live: <https://calmmintstudio.com> — deployed on Netlify from this repository's `main` branch.

## Structure

```
index.html              Landing page (product grid, checkout links, site copy) — English
index-ko.html           Landing page — Korean
planners.html           Planners & guides page — English
planners-ko.html        Planners & guides page — Korean
senior-ko.html          Large-print senior series (시니어 · 큰 글씨 정복 노트) — Korean, Kmong only
styles.css              All styles (single stylesheet, no build step)
lang.js                 Keeps the section anchor when switching EN/KO
privacy.html            Privacy policy (English)   · privacy-ko.html (Korean)
terms.html              Terms of service (English) · terms-ko.html (Korean)
refund.html             Refund policy (English)    · refund-ko.html (Korean)
_redirects              Netlify redirect rules
robots.txt, sitemap.xml SEO files
favicon.svg             Site icon
apple-touch-icon.png    iOS home-screen icon
og-image.png            Social share image (Open Graph)
```

Every page carries an EN / KO switch in the header that links to the other-language version of the same page (index.html ↔ index-ko.html, planners.html ↔ planners-ko.html, terms.html ↔ terms-ko.html, privacy.html ↔ privacy-ko.html, refund.html ↔ refund-ko.html). Korean pages link only to Korean pages for site navigation.
assets/                 Product images: PNG (full size) + WebP (served version)
  planner-2027-wealth      2027 Digital Wealth Planner (GoodNotes)
  planner-2027-digital     2027 Digital Planner (GoodNotes, undated)
  planner-2027-reset       2027 New Year Reset Planner (printable)
  money-garden             Money Garden — Excel budget spreadsheet
  garden-notes             Garden Notes — GoodNotes notebook
  work-garden              Work Garden — 2027 + undated GoodNotes planner
  campus-garden            Campus Garden — 2027 + undated GoodNotes student planner
```

## Products

- **Etsy (B2C)** — 7 digital listings sold through the Etsy shop <https://www.etsy.com/shop/CalmMintStudio>.
- **Creem (direct checkout)** — 6 B2B products plus 9 instant-download planners and guides, all using Creem hosted checkout (`https://www.creem.io/payment/prod_…`).

No API keys, secrets, or server-side code live in this repository; all payment happens on the
Etsy and Creem checkout pages.

## Deploying

Plain static HTML/CSS — no build command, publish directory is the repository root (`.`).
Pushing to `main` triggers Netlify's continuous deployment automatically.

## Contact

hello@calmmintstudio.com
