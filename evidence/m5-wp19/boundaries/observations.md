# WP-19 classification and redaction observations

Code repository `https://github.com/mission-fsd-22/videobelajar.git`, commit `c150ac8b0e681d00ec62c5b502fe4cf5d2fb11da`. `node --test tests/m5-wp19.test.mjs` [exits 0](../http/server-test.txt).

| Request | Actual result and asserted boundary |
| --- | --- |
| `/api/nope` | 404 JSON, no document HTML |
| `/assets/missing.png`, `/assets/missing`, `/main.js`, `/server/app.mjs` | 404 non-HTML, no document view or file contents |
| `/%00`, `/%zz`, `/%5cserver%5capp.mjs`, `/assets/%2e%2e/server/app.mjs` | 404 non-HTML, no unintended file or document fallback |
| `/api/auth/config`, `/assets/videobelajar-logo.svg` | Allowed API/asset responses remain 200 |
| Controlled pre-header exception on `/controlled-500` | 500 HTML, no thrown detail, internal path, stack, or cookie |
| Controlled post-header exception on `/post-start` | Started 503 `text/plain` response ends with no replacement body or status |

The public-file allowlist adds only `/header.js` and `/error.css`. The existing `realpath` root check remains on every allowed file. `tests/serve.mjs` remains a separate harness; this ticket does not treat it as the production error renderer. Browser network and console traces are [recorded](../header/network.json); console entries for expected 404/500/502 requests contain status messages, with no page exception.
