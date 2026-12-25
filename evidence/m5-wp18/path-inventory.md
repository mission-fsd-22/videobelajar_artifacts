# M5-WP18 path inventory

Code commit: `299442d92dd249714df77d8c2ed823c087116163`. Source search and `git ls-tree -r --name-only HEAD` at that commit show one Beranda HTML file, `beranda/index.html`, with `/beranda` as its only public HTML route. The retired root `index.html` and `main.js` are absent from the tree. `/index.html`, `/main.js`, and `/beranda/index.html` return 404 for GET and HEAD on both the production server and `tests/serve.mjs`; see [raw route matrix](route/routes.json) and [negative bodies](static-boundary/negative-bodies.json).

| Before | Now | Consumer and result |
| --- | --- | --- |
| `/` and root `index.html` | `/beranda` maps to `beranda/index.html` | `server/app.mjs` and `tests/serve.mjs`; `/` and `/beranda/` return 302 with `Location: /beranda` for GET/HEAD. |
| `/main.js` | `/beranda/beranda.js` | `beranda/index.html` module script; old URL returns 404. |
| Page rules in `/styles.css` | `/beranda/beranda.css` | Beranda HTML loads the page CSS after `/styles.css`; account pages use only the shared `/styles.css`. |
| Account links and redirects to `/` | Direct `/beranda` destinations | Beranda logo, Login/Register logos and signed-in links, demo login, Google success, and Logout return to the canonical path. |

The public file allowlist in `server/app.mjs` and mirrored list in `tests/serve.mjs` contain `/beranda`, the two new page assets, shared CSS, account files, catalog JSON, and constrained `/assets/<filename>` requests. The page HTML references absolute paths for its shared CSS, page CSS/script, JSON (from script), and images. [Current browser observations](browser/observations.json) list the loaded paths; the six Public/demo viewport captures contain the full route network inventory. Login/Register CSS, allowed assets, denied files, malformed encodings, and auth API routes were rechecked in the [browser run](browser-test.txt), [HTTP matrix](route/routes.json), [negative body probe](static-boundary/negative-bodies.json), and [M4 session regressions](playwright.m4.config.txt).

The source reference search found no documented external consumer of the retired file URLs. The only retained internal `index.html` path is the server's confined physical mapping and the approved Login/Register directory index. `tests/legacy_static_handler.py` preserves historical M2 replay access to the current route; production and the WP-18 verification harness remain the route authorities.
