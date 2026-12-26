# WP-19 response-map proof and produced-status inventory

- Code commit `c150ac8b0e681d00ec62c5b502fe4cf5d2fb11da`.
- `tests/m5-wp19-map.json` is the complete 38-entry fixture copied from the accepted WP-19 response map. `node --test tests/m5-wp19.test.mjs` compares every listed code's exact Indonesian title and description with `textForStatus`, checks 418/499 and 510/599 class fallbacks, and rejects 100/200/302/399/600/fractional status input. [Test output](../http/server-test.txt): exit 0, 2 passed.
- Production document statuses selected by the normal handler are 404 for a missing document and 500 for a caught pre-header document exception. 502 is produced only by a controlled application-selected callback in the test factory. The map exports no route or status selector. The application also retains 200 page/asset/API success, D-14 301/302 redirects, and existing API JSON statuses; none enters the document renderer.
- The server source inventory is `server/app.mjs` (`documentPath`, `sendDocumentError`, `staticFile`, `createAppServer` handler), `server/document-view.mjs` (`textForStatus`, `documentError`), and `server/shared-header.mjs`. No public diagnostic route was added.
