# M4-WP11 GO evidence 001

- Code repository: `https://github.com/mission-fsd-22/videobelajar.git`; code commit: `703f6d558b3217c83a4f947bec313a1cdbe16693`.
- `http-matrix.json`: 17 sanitized scenarios from `node --test tests/m4-wp11.test.mjs`, exit 0, one test passed. Isolated HTTP route instances use a controlled verifier; a disposable self-signed TLS server proves the HTTPS `Secure` attribute. The report records outcomes, not credential, subject, or cookie values.
- `report.json` and its 20 PNG captures: `M4_WP11_SERVER=1` with `npm run test:m3` on the M4 Node server, exit 0, 16/16 browser scenarios passed. The M3 harness's own `ticket` field retains `M3-WP05`; `codeCommit` and this manifest bind this rerun to M4-WP11. Node `v24.19.0`, Playwright Test `1.66.1`, Chrome `159.0.8154.113`; origin `http://127.0.0.1:4173`, desktop `1440×900`, mobile `390×844`.
- Local plain HTTP is the ticket's loopback testing exception. The runtime rejects nonloopback plain HTTP; HTTPS mode sets `Secure` on issuance and expiry cookies. No external Google account or real token was used; that proof belongs to WP-13.
- Runtime trace: `server/start.mjs` constructs `OAuth2Client` and calls `verifyIdToken` with the configured audience before returning `sub`; `server/app.mjs` creates a session only after that adapter resolves. The test-only verifier is injected through the app factory by the isolated test harness, with no runtime environment switch for it.
- No SQL, persistent state, personal account data, client ID value for deployment, token, or cookie value is committed here.
