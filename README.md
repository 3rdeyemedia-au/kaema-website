# Kaema Australia, version 2

React + Vite, GSAP and Lenis. The opening story is a film of a crane, a truck and a container that plays forwards and backwards as visitors scroll.

## Run it
```
npm install
npm run dev       # http://localhost:5174
npm run build     # finished site in dist/ (serve it over HTTP, never open the file directly)
```

## Where things are
- `src/content.js`: services, partners, values, market figures, contact details.
- `src/App.jsx`: the home page layout and the rest of its words.
- `src/pages.jsx`, `src/pages.css`: About us, Our Success Model, Brand Partners, Contact us, Privacy policy, Terms and conditions, and the "not found" page. Their words are in `src/pages-content.js`.
- `about/`, `our-success-model/` and so on: one small `index.html` per page (title, description). To add a page, add a folder here, list it in `vite.config.js`, and add it to `PAGES` in `src/content.js` for the menu.
- `src/parts.jsx`: menu, footer and the enquiry form shared by every page. `src/base.js`: smooth scroll and reveals.
- `public/img/partners/`: the partner brands' own logos, trimmed and resized only.
- `src/story.js`: the opening story. Every scene is placed by scroll position (hundredths of a screen).
- `src/film.js`: plays the film. Desktop uses `public/film.mp4`; phones and tablets use the pictures in `public/frames/`.
- `src/site.js`: smooth scroll and the motion below the story. `src/style.css`: colours, type, layout.
- `public/img/logo.png` and `public/img/logo/`: the original logo (`../assets/references/kaema-logo-original.webp`) and pieces cut from it by `../tools/split-logo.py 572 845 1290`. They only move; they are never redrawn or recoloured.
- `../tools/lay-logo-pieces.py`: places the logo pieces on the container in the film.

## Where enquiries go
Both forms open the visitor's own email app with a message to **sales@kaema.com.au** filled in. Nothing is sent until they press send there, and nothing is stored on the site. To receive enquiries without the visitor's email app, replace `submit()` in `MailForm` (`src/parts.jsx`) with a form service.

## Confirm before launch
- The market figures are approximate (ABS, 2024).
- The privacy policy and terms are drafts. Have a lawyer check them, and add the registered company name and ABN.
- The site must sit at the top of a domain or subdomain (not in a subfolder).
- `og:url` and `og:image` in `index.html` assume https://kaema.com.au/.

## License
Copyright (c) 2026 3rd Eye Media. All rights reserved. This is not open source: no copying, changing or redistributing without written permission. See [LICENSE](LICENSE).
