# WP-19 document HTTP observations

- Code repository: `https://github.com/mission-fsd-22/videobelajar.git`; commit `c150ac8b0e681d00ec62c5b502fe4cf5d2fb11da`.
- Harness: `node --test tests/m5-wp19.test.mjs` against `createAppServer` listening on loopback with a per-instance controlled fault callback; [output](server-test.txt) exits 0 (2 tests).
- GET and HEAD `/missing-page` and `/index.html`: 404, `text/html; charset=utf-8`; GET contains numeric 404, exact mapped title and description, shared header, and `/beranda` action. HEAD has zero body and the same `content-type` and `content-length` headers as GET.
- GET and HEAD `/controlled-500`: 500 with the same view. A pre-header callback throws `private fault detail`; neither that string nor internal path, stack, or cookie appears in HTML. GET and HEAD `/controlled-502`: 502 with the same view and original status. Both paths exist only in the controlled test instance.
- `/` and `/beranda/` remain 302; `/beranda` remains 200. The document response is stateless: repeated requests select the same status and text without mutation.

The exact request/status/content-type observations for browser GET are also in [H-M5-19](../manifest.json) and [network trace](../header/network.json). The test source records HEAD body and header assertions. Application runtime `server/start.mjs` does not supply a fault callback or expose a status route.
