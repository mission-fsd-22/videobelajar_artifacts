# Shared header and retired path inventory

Code commit `c150ac8b0e681d00ec62c5b502fe4cf5d2fb11da`.

| Source | Current role |
| --- | --- |
| `server/shared-header.mjs` | Sole header markup source. `sharedHeader('beranda')` supplies category hooks, account controls, and canonical logo; `sharedHeader('error')` supplies account controls; account-page variation supplies the accepted logo-only header. |
| `server/app.mjs` | Reads allowed document files, replaces the `<!-- shared-header -->` slot before sending, and inserts that same markup in error HTML. |
| `header.js` | Shared Beranda/error session, Public/mobile menu, avatar, and Logout behavior. `beranda/beranda.js` imports its viewport state and retains catalog/category ownership. Login/Register auth form modules remain separate. |
| `beranda/index.html`, `login/index.html`, `register/index.html` | Each contains exactly one header slot and no active page-local `<header>` markup. The server replaces it on every page response. |
| `server/document-view.mjs`, `error.css` | One numeric-status response view and its responsive presentation. |

The old JSON 404 branch for a missing document and JSON pre-header 500 branch have been replaced by `sendDocumentError` in `server/app.mjs`. API JSON and static-denial JSON branches remain intentionally separate. There is no parallel production document renderer or active duplicate header markup. The previous Beranda-local account/menu behavior was moved into `header.js`; category data and handlers still bind after composition and are loaded from the validated catalog. The old `tests/serve.mjs` behavior remains a harness only, outside the production path.

Current browser [observations](observations.json) and [network trace](network.json) show `/header.js`, shared CSS, logo assets, page scripts, and error CSS actually loaded from the production server. The current-revision WP-18 [regression run](wp18-regression.txt) exits 0.
