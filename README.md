# Personal website — Yergabyl Nurbek

Trilingual (Қазақша / Русский / English) personal website, TSIS #01, AI-driven Software Engineering, Fall 2026.
Built with an AI-assisted (vibe-coding) workflow; requirements, design and review documented in the report.

## Structure
- `index.html` — page shell: skip link, language switcher, navigation, footer
- `css/style.css` — styles (light/dark, responsive, reduced-motion)
- `js/content.js` — all translated content (kk, ru, en), separate from presentation
- `js/app.js` — hash routing, language switching (saved in localStorage), contact button

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

## Deploy
Upload the files to `htdocs` of an InfinityFree hosting account (File Manager → Upload & Unzip). Use the HTTPS URL.

## Privacy and security
No cookies, analytics, forms or third-party scripts. The contact address is assembled by JavaScript on click and is not in the HTML. No secrets in this repository.

## License
Original code, no third-party libraries or fonts (system font stack).
