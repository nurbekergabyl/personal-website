# Diagrams (Mermaid source) — personal website, TSIS #01

## Sitemap
```mermaid
flowchart TD
  Home[#home] --> Education[#education]
  Home --> Subjects[#subjects]
  Home --> About[#about]
  Home --> Projects[#projects]
  Home --> Plans[#plans]
  Home --> Contact[#contact]
  Home --> Privacy[#privacy]
```
Every page has the same header: brand link, language switcher (Қазақша / Русский / English) and the 8-item menu.

## Sequence diagram: opening the site and switching language (FR-01, FR-02, US-01, US-02)
```mermaid
sequenceDiagram
  actor V as Visitor
  participant B as Browser (index.html)
  participant A as app.js
  participant C as content.js (I18N)
  participant S as localStorage
  V->>B: Open https://nurbeksite.freedev.app
  B->>A: Load scripts
  A->>S: Read saved language (try/catch)
  A->>C: Get texts for the language
  A->>B: Render page, set html lang, title, description
  V->>B: Click "Қазақша"
  B->>A: Click handler
  A->>S: Save language
  A->>C: Get kk texts
  A->>B: Re-render the same page
```

## Component diagram (NFR-07)
```mermaid
flowchart LR
  subgraph Browser
    H[index.html: page shell] --> A[app.js: routing, i18n, contact button]
    A --> C[content.js: kk / ru / en texts]
    H --> S[style.css: responsive, light/dark]
    A --> L[(localStorage: language only)]
  end
  P[img/photo.jpg] --> H
  Host[InfinityFree hosting, HTTPS] --> Browser
```

## Design decisions and trade-offs
1. **One HTML shell with hash routing instead of separate pages.** Pro: the language switch keeps the current page, one place for header and footer, simple hosting. Con: weaker for search engines and deep sharing of language.
2. **Texts in `content.js` instead of fetching JSON files.** Pro: works with no server and no network requests, texts are separate from presentation. Con: all three languages are loaded at once (about 14 KB).
3. **Contact via `mailto` assembled by script instead of a PHP form.** Pro: no server code, no stored visitor data, address not in the HTML. Con: needs a mail app on the visitor's device.
