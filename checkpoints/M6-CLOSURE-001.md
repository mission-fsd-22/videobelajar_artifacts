# M6 closure 001 — CSP lokal

- Decision: `achieved` for M6 on code commit `60b42ae0b12a82ba8c3efa1a7aefb9796445c813` in `https://github.com/mission-fsd-22/videobelajar.git`.
- Scope: [M6 outcome and gate](../contexts/implementation/milestones/M6-csp-hardening.md), [M6 verification](../contexts/implementation/verification-sso.md#verifikasi-m6-csp), and [TS-M6-v1](../tickets/sets/TS-M6-v1/index.md) (`WP-09` and `WP-10`).
- Predecessors: [M3](M3-CLOSURE-001.md), [M4](M4-CLOSURE-001.md), and [M5](M5-CLOSURE-001.md) achieved. `WP-10` consumed approved `H-M6-09` and the M4/M5 handoffs.

## Gate decision

| M6 gate | Accepted evidence | Decision |
| --- | --- | --- |
| Catalog images validate from same-origin paths without `blob:`; valid, missing, wrong MIME, corrupt, JSON failure, card/popup, and desktop/mobile behavior remain correct | [WP-09 CK-001](../feedback/M6-WP09-CK-001.md) `PASS`; [H-M6-09](../evidence/m6-wp09-go-001/handoff.json) | Met |
| Enforced server `Content-Security-Policy` on `/beranda`, Login/Register, and document 4xx/5xx, including HEAD; redirects, API, assets, status, and body boundaries remain correct | [WP-10 CK-001](../feedback/M6-WP10-CK-001.md) proved `RC-10-01/02`; [current 21-row HTTP matrix](../evidence/m6-wp10-cfc-001/http/matrix.json) and [WP-10 CK-002](../feedback/M6-WP10-CK-002.md) cover the final policy commit | Met |
| Public/demo and M5 catalog, newsletter, category, footer, popup, failure/recovery, and navigation flows work under enforcement at desktop/mobile | [WP-10 CK-001](../feedback/M6-WP10-CK-001.md) proved `RC-10-04`; [current Firefox observations](../evidence/m6-wp10-cfc-001/firefox/observations.json) and [WP-10 CK-002](../feedback/M6-WP10-CK-002.md) cover direct final-policy regressions | Met |
| Real registered-origin Google Login and Register, failed sign-in, cancellation, session/reload/Logout, and correlated CSP/request/console/popup/COOP observations | [WP-10 CK-002](../feedback/M6-WP10-CK-002.md) `PASS` resolved both frozen findings at the final commit; [live observations](../evidence/m6-wp10-cfc-001/observations.json), [cancel](../evidence/m6-wp10-cfc-001/cancel.json), and [H-M6-10](../evidence/m6-wp10-cfc-001/handoff.json) | Met |
| Reproducible source binding and separate static checks | Approved WP-09/WP-10 evidence binds code commit, exact policy, `headerSource: server`, origin, browser, viewport, scenario, and evidence paths. At closure, `node --test tests/m6-wp10.test.mjs tests/m5-wp19.test.mjs tests/m4-wp11.test.mjs` passed 4/4; `npm run format:check` and `npm run lint` exited 0. | Met |

The two effective tickets are `approved`, and no ticket-bound finding remains. WP-10's first CK identified missing correlated real-flow observations and a failed Google sign-in outcome; CFC-001 supplied both, and CK-002 verified them. The final policy adds exact observed GIS style hashes without a broad inline-style allowance. The real runs recorded Google button-frame 403/origin warnings, COOP warnings, and navigation-aborted requests, while successful Login and Register each received a backend auth response, established a session, survived reload, and ended with Logout/Public. No application CSP violation was recorded in those final real flows. These provider/browser diagnostics are retained in the evidence and did not block the observed product outcome.

## Handoff and limit

`H-M6-09` and `H-M6-10` are the accepted M6 handoffs. The exact enforced policy and raw observations are in [H-M6-10](../evidence/m6-wp10-cfc-001/handoff.json) and its linked evidence. This closure covers the tested local Node server and registered `http://127.0.0.1:3000` Google flow, with the recorded Chrome and Firefox versions. It makes no production-host or deployment claim. A new host, origin, browser/GIS resource behavior, or material policy change requires the relevant header and browser checks again.
