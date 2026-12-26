# TS-M4-v1 — Google SSO and two-path Logout

- Status: `ready` as a ticket set; artifact revision 1; selected milestone `M4` (`WP-11`–`WP-13`). Only `M4-WP11` is currently eligible for GO. This index does not approve implementation or claim M4 completion.
- Code repository: `https://github.com/mission-fsd-22/videobelajar.git`; inspected source commit: `df2905abcef5330f420ec4f64e680a9cee997923`.
- Artifact repository: `https://github.com/mission-fsd-22/videobelajar_artifacts.git`.
- Authority: [Project v5](../../../contexts/project/project-v5.md), [Stack v3](../../../contexts/stack/stack-v3.md), [IC-v2](../../../contexts/implementation/index.md), [M4](../../../contexts/implementation/milestones/M4-google-sso.md), [architecture D-09/D-10](../../../contexts/implementation/architecture-sso.md), [verification](../../../contexts/implementation/verification-sso.md), and [visual rules](../../../contexts/implementation/visual-rules.md).
- Direct accepted predecessor: [M3 closure](../../../checkpoints/M3-CLOSURE-001.md) at the inspected source commit. M1/M2 route, demo, catalog, and visual outcomes remain preserved through that baseline.

## Registry and order

| Batch | Package / ticket | Single owner and outcome | State | Required predecessor / gate | Parallel-safe |
| --- | --- | --- | --- | --- | --- |
| 1 | `WP-11` / [M4-WP11](../../M4-WP/M4-WP11.md) | Backend trust, same-origin session API and revocation | `ready` | M3 closure; D-09 | M5 `WP-09` |
| 2 | `WP-12` / [M4-WP12](../../M4-WP/M4-WP12.md) | GIS on Login/Register, header state and Logout for both paths | `planned` | `WP-11` approved `H-M4-11`; confirmed D-10 | M5 `WP-09` |
| 3 | `WP-13` / [M4-WP13](../../M4-WP/M4-WP13.md) | Real Google integration and M3 regression evidence | `planned` | `WP-11` and `WP-12` approved; Web Client ID and authorized origin for exit | M5 `WP-09` |

`WP-11` owns the only new server authority boundary. `WP-12` will own browser composition and state; `WP-13` will own independent end-to-end proof. These are distinct trust, UI, and evidence outcomes, each with its own acceptance owner. No repair-only or bookkeeping ticket is added. The M5 `WP-09` catalog change remains independently schedulable; M5 `WP-10` consumes `WP-13` resource observations.

## Entrypoint, endpoint, and handoff graph

- `UP-M4-11`: same-origin HTTP request from a browser or API test → Node server route → Google verifier adapter and memory session store → HTTP status/cookie or rejected result → `H-M4-11` consumed by `WP-12`. Activation: `active-in-this-ticket` for the HTTP backend, with controlled verifier contract evidence; real Google account proof belongs to `WP-13`.
- `UP-M4-12`: Login/Register GIS callback → `POST /api/auth/google` → valid session → Beranda session status → Logged in header; avatar Logout → server revocation and demo marker removal → Public. The signed-in account-page guard requires Logout before either direction of switching. `WP-12` owns browser activation and current desktop/mobile observations.
- `UP-M4-13`: registered origin and real Google account → GIS → active `WP-12` UI → active `WP-11` verifier/session → browser reload and Logout → evidence packet and observed GIS resources → M4 exit and M5 `WP-10`.
- `H-M4-11`: same-origin API contract owned by `M4-WP11`: `GET /api/auth/config` returns `{clientId}`, `POST /api/auth/google` accepts `{credential}`, `GET /api/session` returns `{authenticated}`, and `POST /api/logout` revokes the opaque-cookie session. API response/cookie and error semantics are frozen in the [ticket](../../M4-WP/M4-WP11.md). `WP-12` consumes it; `WP-13` verifies it. No browser-authored identity claim may bypass verification.
- `H-M4-12`: UI route/state/scenario contract `{route, viewport, source, sessionAuthenticated, demoMarkerPresent, uiState, scenarioId, codeCommit}` from `WP-12` to `WP-13`; accepted `H-M4-11` API is its prerequisite. Scenario IDs and code commit correlate fresh evidence; no retry/delivery mechanism beyond browser action.
- `H-M4-13`: `{codeCommit, artifactCommit, origin, browserVersion, playwrightVersion, runtimeVersion, googleLibraryVersion, scenarioId, viewport, entryRoute, testKind, result, requestOutcome, capturePath?, findingId?, observedGisResource?}` and real-account outcome, without tokens, cookies, or personal account data. M5 `WP-10` consumes observed resource and popup/COOP facts, not a speculative CSP allowance.

## Activation, reuse, and readiness

- `RD-M4-01` `keep-local`: the browser demo account/marker in `demo-state.js` and the trusted server session differ in authority, lifecycle, and error semantics. `WP-11` owns server state; `WP-12` later composes both without promoting the demo marker into a server credential.
- `RD-M4-02` `reuse-existing`: retain the accepted three HTML routes, static assets, catalog JSON, `tests/m3-evidence.spec.cjs`, and `tests/serve.mjs` as baseline/harness evidence. The SSO backend must serve the same-origin pages/API for actual SSO evidence; the M3 static server is not the SSO production path.
- `RD-M4-03` `extract-shared` within `WP-12`: the two GIS page callers have identical setup/callback/error semantics; the one server verification/session boundary remains `WP-11`. The owner and contract are defined in `M4-WP12`. No generic authentication registry or duplicate verifier.
- `RD-M4-04` `reuse-existing` account forms/header/CSS; `RD-M4-05` `reuse-existing` M3 Playwright and Figma references; `RD-M4-06` `keep-local` real Google proof separate from controlled verifier proof. See owning ticket records for inputs, outputs, errors and regression boundaries.
- `SR-M4-11A`–`SR-M4-11E`, `SR-M4-12A`–`SR-M4-12E`, and `SR-M4-13A`–`SR-M4-13D` are scoped security readiness records in the three tickets. `UI-M4-12/13` use the established visual rules and six stable Figma-reference screenshots. Current website screenshots must be captured at the changed code revision; unchanged source references can be cited in place.
- No SQL migration or durable test seed is planned. Memory sessions intentionally disappear at process restart. M5 CSP policy is outside M4 and D-08 is superseded.

## Planning findings and eligibility

- `PF-M4-01` resolved by explicit user decision and [confirmed D-10](../../../contexts/implementation/architecture-sso.md#d-10-prioritas-state-dan-logout-dua-jalur): Logout is required before switching demo ↔ Google. The context refresh is committed separately. Both successor tickets incorporate the guard and old-overlap behavior.
- `PF-M4-02`: `WP-12` consumes approved `H-M4-11` and its negative behavior before GO. `WP-13` consumes the active UI path, and Web Client ID plus registered origin must be available for the real-account exit gate. A controlled verifier cannot close that gate. This is an execution prerequisite, not an unresolved ticket design.
- `PF-M4-03`: a request for sessions surviving restart or multiple server instances requires Stack/Implementation Context refresh before changing the memory-session contract.
- Next eligible ticket: `M4-WP11` only, after normal GO selection against its locator. `M4-WP12` follows approved `H-M4-11`; `M4-WP13` follows approved `H-M4-11/H-M4-12` and needs external Google configuration to pass. M4 cannot be marked achieved until real Google evidence passes.

## Supersession pointer

This frozen revision is historical. [TS-M4-v2](../TS-M4-v2/index.md) is the effective set after D-12; it retains approved `M4-WP11` and points to effective revisions of `M4-WP12`/`M4-WP13`. The rows above describe the original planning state and are not current eligibility instructions.
