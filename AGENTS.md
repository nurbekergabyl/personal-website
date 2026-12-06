# AGENTS.md

## Scope
Static trilingual personal website (kk, ru, en). No backend, no login, no database, no third-party libraries.

## Files
- `index.html`, `css/style.css`, `js/content.js` (all text), `js/app.js` (routing, i18n, contact)

## Commands
- Preview: `python3 -m http.server` in the project folder, then open http://localhost:8000
- Syntax check: `node --check js/app.js && node --check js/content.js`

## Conventions
- All visible text lives in `js/content.js`, with the same keys in kk, ru and en.
- Use `textContent`, never `innerHTML`. Semantic HTML, UTF-8, `lang` updated on language switch.
- Do not publish phone, address, grades, documents, IDs or plain-text email. Do not invent facts about the owner.
- No unused code or dependencies.

## Acceptance criteria
- AC-01/02: language switch works from every page and is kept across pages
- AC-04: no horizontal scroll from 320 px
- AC-05/06: contact button opens the mail app; the address is not present in the HTML source
- AC-07: privacy page exists in all three languages
- AC-08: everything is reachable and visible by keyboard
