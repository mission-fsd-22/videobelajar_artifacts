# TS-M4-v3 — Google SSO and two-path Logout

- Status: `ready` as the effective ticket set; artifact revision 3; selected milestone `M4` (`WP-11`–`WP-13`). `M4-WP11` and effective `M4-WP12-v3` are approved; effective `M4-WP13-v2` is next eligible, subject to its external Google configuration prerequisite. This index does not claim M4 completion. [TS-M4-v1](../TS-M4-v1/index.md) and [TS-M4-v2](../TS-M4-v2/index.md) remain frozen history.
- Code repository: `https://github.com/mission-fsd-22/videobelajar.git`; inspected source commit: `703f6d558b3217c83a4f947bec313a1cdbe16693` (approved WP-11). Formatter/linter setup observed in the separate working tree is uncommitted and is an output of WP-12, not accepted predecessor evidence.
- Artifact repository: `https://github.com/mission-fsd-22/videobelajar_artifacts.git`.
- Authority: [Project v5](../../../contexts/project/project-v5.md), [Stack v4](../../../contexts/stack/stack-v4.md), [IC-v2](../../../contexts/implementation/index.md), [M4](../../../contexts/implementation/milestones/M4-google-sso.md), [architecture D-09/D-10/D-12](../../../contexts/implementation/architecture-sso.md), [verification](../../../contexts/implementation/verification-sso.md), and [visual rules](../../../contexts/implementation/visual-rules.md).
- Direct accepted predecessor: [M3 closure](../../../checkpoints/M3-CLOSURE-001.md) for preserved route/demo/catalog/visual behavior and [WP-11 CK PASS](../../../feedback/M4-WP11-CK-001-703f6d5.md) for `H-M4-11` at the inspected source commit.

## Registry and order

| Batch | Package / ticket | Single owner and outcome | State | Required predecessor / gate | Parallel-safe |
| --- | --- | --- | --- | --- | --- |
| 1 | `WP-11` / [M4-WP11](../../M4-WP/M4-WP11.md) | Backend trust, same-origin session API and revocation | `approved` | M3 closure; D-09; [CK PASS](../../../feedback/M4-WP11-CK-001-703f6d5.md) | M5 `WP-09` |
| 2 | `WP-12` / [M4-WP12-v3](../../M4-WP/M4-WP12-v3.md) | GIS on Login/Register, header/Logout, and one committed static-check setup | `approved` | `WP-11` approved `H-M4-11`; D-10/D-12; [CK PASS](../../../feedback/M4-WP12-CK-002-8b090eb.md) | M5 `WP-09` |
| 3 | `WP-13` / [M4-WP13-v2](../../M4-WP/M4-WP13-v2.md) | Real Google integration, M3 regression, and own static checks | `planned` | `WP-11` approved; `WP-12` approved `H-M4-12` and `H-M4-12-STATIC`; Web Client ID/origin for exit | M5 `WP-09` |

`WP-11` owns the only new server authority boundary and remains approved under its original frozen contract. `WP-12` owns browser composition/state and the D-12 static-check setup; `WP-13` owns independent end-to-end proof and its own check evidence. Adding a tooling-only ticket would duplicate WP-12's configuration/review surface and add another validation cycle without a distinct product outcome. The accepted `H-M4-11` is reused unchanged; the additional validation cost is four bounded static Review Contract rows across two successor tickets. The M5 `WP-09` catalog change remains independently schedulable; M5 `WP-10` consumes `WP-13` resource observations.

## AM-M4-01 — Formatting and linting amendment

One append-only planning decision applies [Stack v4's tool selection](../../../contexts/stack/supporting-stack-v4.md#formatting-and-linting-selection) through [D-12](../../../contexts/implementation/architecture-sso.md#d-12-formatting-dan-linting-untuk-pekerjaan-m4-berikutnya). The original WP-12/13 ticket files remain immutable records; the v2 files above are the effective contracts. No requirement is added to approved WP-11. No product, authentication, CSP, or visual requirement is changed.

| Ticket | Exact delta and owner | Review rows | Dependency and handoff |
| --- | --- | --- | --- |
| `M4-WP11` approved | Retain frozen `H-M4-11`, `AC-11-*`, and `RC-11-*`; no static obligation is backfilled. | None added. | WP-12 consumes accepted backend API and CK evidence. |
| `M4-WP12-v2` ready | Sole setup owner for committed Prettier 3.10.3/ESLint 10.17.0 configuration and check entrypoints, plus proof for its own affected source. Existing UI owner and rows `AC/RC-12-01`–`06` remain. | `AC/RC-12-07` formatting; `AC/RC-12-08` linting. | Consumes `H-M4-11`; produces existing `H-M4-12` and new `H-M4-12-STATIC` to WP-13. |
| `M4-WP13-v2` planned | Consumes accepted setup and proves its own changed tests/source; retains evidence owner and rows `AC/RC-13-01`–`06`. It does not implement or re-prove WP-12's setup. | `AC/RC-13-07` formatting; `AC/RC-13-08` linting. | Depends on approved `H-M4-12` and `H-M4-12-STATIC`; produces existing `H-M4-13` to closure/M5. |

Static policy authority is D-12, not this table. WP-12's committed `package.json`, lockfile, Prettier and ESLint config/ignore files establish the actual configuration identity. `npm run format:check` and `npm run lint` must each exit 0 at each affected ticket's code commit; the commands scan the configured source, while GO identifies ticket-changed files separately. ESLint recommended errors block; warnings follow the committed config, with no `--max-warnings 0` addition. No legacy exception is approved. A newly discovered baseline failure or changed config/severity returns to planning, without a repository-wide cleanup or a new blocking row in v1.

## AM-M4-02 — User-authorized Prettier baseline scope

During GO on `M4-WP12-v2`, the approved WP-11 blobs of `demo-state.js`, `playwright.config.cjs`, `server/start.mjs`, `tests/m4-wp11.test.mjs`, and `tests/serve.mjs` each failed Prettier 3.10.3. Formatted working-tree copies existed before GO but were not accepted WP-12 changes. The user explicitly chose a formatting-check scope amendment excluding these five unchanged legacy files. This decision supersedes AM-M4-01 and D-12's no-exception clause only for those paths while unchanged by WP-12. It does not change the selected tool/version, lint severity, runtime, or UI/authentication obligations. No approved WP-11 source or review is rewritten.

| Ticket | Exact delta and owner | Review rows | Dependency and handoff |
| --- | --- | --- | --- |
| `M4-WP12-v3` ready | Commit the five exact `.prettierignore` exclusions; cover all WP-12 changed files with `npm run format:check`. Do not commit unrelated legacy formatting. | `RC-12-07` revised only; `RC-12-01`–`06` and `RC-12-08` retained. | Produces `H-M4-12-STATIC` with explicit exclusions. |
| `M4-WP13-v2` planned | Consume the committed setup; if WP-13 changes an excluded file, remove its exclusion or run a separate passing check for it. | Existing `RC-13-07` still requires coverage of its changed files. | Depends on approved `H-M4-12-STATIC`. |

## Entrypoint, endpoint, and handoff graph

- `UP-M4-11`: same-origin HTTP request from a browser or API test → Node server route → Google verifier adapter and memory session store → HTTP status/cookie or rejected result → `H-M4-11` consumed by `WP-12`. Activation: `active-in-this-ticket` for the HTTP backend, with controlled verifier contract evidence; real Google account proof belongs to `WP-13`.
- `UP-M4-12`: Login/Register GIS callback → `POST /api/auth/google` → valid session → Beranda session status → Logged in header; avatar Logout → server revocation and demo marker removal → Public. The signed-in account-page guard requires Logout before either direction of switching. `WP-12` owns browser activation and current desktop/mobile observations.
- `UP-M4-13`: registered origin and real Google account → GIS → active `WP-12` UI → active `WP-11` verifier/session → browser reload and Logout → evidence packet and observed GIS resources → M4 exit and M5 `WP-10`.
- `H-M4-11`: same-origin API contract owned by `M4-WP11`: `GET /api/auth/config` returns `{clientId}`, `POST /api/auth/google` accepts `{credential}`, `GET /api/session` returns `{authenticated}`, and `POST /api/logout` revokes the opaque-cookie session. API response/cookie and error semantics are frozen in the [ticket](../../M4-WP/M4-WP11.md). `WP-12` consumes it; `WP-13` verifies it. No browser-authored identity claim may bypass verification.
- `H-M4-12`: UI route/state/scenario contract `{route, viewport, source, sessionAuthenticated, demoMarkerPresent, uiState, scenarioId, codeCommit}` from `WP-12` to `WP-13`; accepted `H-M4-11` API is its prerequisite. Scenario IDs and code commit correlate fresh evidence; no retry/delivery mechanism beyond browser action.
- `H-M4-12-STATIC`: WP-12's accepted code commit/config and GO/CK setup evidence → Prettier/ESLint command, scope, versions, warning policy → WP-13's own check execution. It is a development-tool handoff, not a runtime auth path. No extra production caller or endpoint is created.
- `H-M4-13`: `{codeCommit, artifactCommit, origin, browserVersion, playwrightVersion, runtimeVersion, googleLibraryVersion, scenarioId, viewport, entryRoute, testKind, result, requestOutcome, capturePath?, findingId?, observedGisResource?, staticCheckEvidence?}` and real-account outcome, without tokens, cookies, or personal account data. `staticCheckEvidence` links the separate formatter/linter results for M4 closure; M5 `WP-10` consumes observed resource and popup/COOP facts, not a speculative CSP allowance.

## Activation, reuse, and readiness

- `RD-M4-01` `keep-local`: the browser demo account/marker in `demo-state.js` and the trusted server session differ in authority, lifecycle, and error semantics. `WP-11` owns server state; `WP-12` later composes both without promoting the demo marker into a server credential.
- `RD-M4-02` `reuse-existing`: retain the accepted three HTML routes, static assets, catalog JSON, `tests/m3-evidence.spec.cjs`, and `tests/serve.mjs` as baseline/harness evidence. The SSO backend must serve the same-origin pages/API for actual SSO evidence; the M3 static server is not the SSO production path.
- `RD-M4-03` `extract-shared` within `WP-12`: the two GIS page callers have identical setup/callback/error semantics; the one server verification/session boundary remains `WP-11`. The owner and contract are defined in `M4-WP12`. No generic authentication registry or duplicate verifier.
- `RD-M4-04` `reuse-existing` account forms/header/CSS; `RD-M4-05` `reuse-existing` M3 Playwright and Figma references; `RD-M4-06` `keep-local` real Google proof separate from controlled verifier proof. See owning ticket records for inputs, outputs, errors and regression boundaries.
- `RD-M4-07` `reuse-existing` observed working-tree Prettier/ESLint setup as WP-12's candidate to commit and verify; WP-13 consumes the accepted version. No speculative shared runtime utility is introduced.
- `SR-M4-11A`–`SR-M4-11E`, `SR-M4-12A`–`SR-M4-12F`, and `SR-M4-13A`–`SR-M4-13E` are scoped security readiness records in the three tickets; the new `F`/`E` items preserve existing boundaries without new product policy. `UI-M4-12/13` use the established visual rules and six stable Figma-reference screenshots. Current website screenshots must be captured at the changed code revision; unchanged source references can be cited in place.
- No SQL migration or durable test seed is planned. Memory sessions intentionally disappear at process restart. M5 CSP policy is outside M4 and D-08 is superseded.

## Planning findings and eligibility

- `PF-M4-01` resolved by explicit user decision and [confirmed D-10](../../../contexts/implementation/architecture-sso.md#d-10-prioritas-state-dan-logout-dua-jalur): Logout is required before switching demo ↔ Google. The context refresh is committed separately. Both successor tickets incorporate the guard and old-overlap behavior.
- `PF-M4-02`: `WP-12` consumes approved `H-M4-11` and its negative behavior before GO. `WP-13` consumes the active UI path, and Web Client ID plus registered origin must be available for the real-account exit gate. A controlled verifier cannot close that gate. This is an execution prerequisite, not an unresolved ticket design.
- `PF-M4-03`: a request for sessions surviving restart or multiple server instances requires Stack/Implementation Context refresh before changing the memory-session contract.
- `PF-M4-04`: if WP-12's committed tooling differs from D-12, or a full check fails on unrelated legacy code, record exact affected files and return to planning for a bounded baseline/config decision; do not change frozen WP-11 or widen lint severity here.
- Scoped specialist reassessment: WP-12's new configuration boundary retains `SR-M4-12A`–`E` and adds only `SR-M4-12F` preserve-seam; WP-13 retains `SR-M4-13A`–`D` and adds `SR-M4-13E` preserve-seam for sanitized check output. Frontend visual scope and UI bindings are unchanged, so no new UI criterion arises from tooling. No planning-review-required security finding is present.
- Next eligible ticket: effective `M4-WP13-v2` consumes approved `H-M4-12/H-M4-12-STATIC` and still requires external Google configuration for its real-account exit gate. M4 cannot be marked achieved until real Google evidence passes.
