# M5 closure 001 — Pengalaman Beranda dan respons dokumen

- Decision: `achieved` for M5 on code commit `d8cc75c474e3e04ecdd4e00222f58649e95f1c7f` in `https://github.com/mission-fsd-22/videobelajar.git`.
- Scope: [M5 outcome and gate](../contexts/implementation/milestones/M5-newsletter-footer.md); [TS-M5-v1](../tickets/sets/TS-M5-v1/index.md) (`WP-14`–`WP-19`).
- All six effective tickets are `approved`. Their reviewed implementation commits are ancestors of this commit. The only later source change is a WP-19 browser-test fixture correction: seed demo login once per tab so Logout reload cannot restore it. Application code is unchanged from reviewed `c150ac8b0e681d00ec62c5b502fe4cf5d2fb11da`.

## Gate decision

| M5 gate | Approved evidence | Decision |
| --- | --- | --- |
| Local newsletter validation, unique storage, reload, and visible feedback | [WP-14 CK-003](../feedback/M5-WP14-CK-003-6f408c9.md) `PASS` | Met |
| Shared JSON categories in tabs, header, footer, with filtering and failure states | [WP-15 CK-003](../feedback/M5-WP15-CK-003-93d5bda.md) `PASS` | Met |
| Course detail popup, keyboard/focus behavior, and failure states | [WP-16 CK-001](../feedback/M5-WP16-CK-001.md) `PASS` | Met |
| Rating and price readable at 790 px, desktop, and mobile | [WP-17 CK-001](../feedback/M5-WP17-CK-001.md) `PASS` | Met |
| Canonical `/beranda` route, redirects, assets, account and M5 preservation | [WP-18 CK-002](../feedback/M5-WP18-CK-002.md) `PASS` | Met |
| Status-preserving 4xx/5xx HTML, response map, shared header, and boundaries | [WP-19 CK-001](../feedback/M5-WP19-CK-001.md) `PASS` | Met |
| Current-revision static and browser regression | `npm run check`, `node --test tests/m5-wp19.test.mjs`, six sequential M5 Playwright suites, M4 WP-11/12/13, and production-server M3 suite passed. WP-19 Playwright also passed after the test-only commit. | Met |

The first WP-19 gate run failed its Logout assertion because its `addInitScript` recreated the demo marker after the product cleared it and reloaded. The test-only correction uses a per-tab session marker, as the WP-15 test already does. The rerun passed. An attempt to run the historical M3 suite through `tests/serve.mjs` timed out because that static harness cannot serve later auth/session and shared-header paths. Repeating the M3 suite with `M4_WP11_SERVER=1`, the production-server path used in M4 closure, passed. No application defect or open M5 ticket finding remains.

## Handoff

`H-M5-14`–`H-M5-19` supply the approved Beranda interaction, canonical route and asset map, document-error responses, and shared-header resources to M6 `WP-10`. M6 `WP-09` remains a separate image-path prerequisite. M6 owns CSP enforcement and its browser regression; this M5 closure makes no CSP or production-deployment claim.
