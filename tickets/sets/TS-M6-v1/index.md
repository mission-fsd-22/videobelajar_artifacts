# TS-M6-v1 — CSP lokal

- Status: `ready` for ticket planning; artifact revision 1; M6 `WP-09` and `WP-10`. `M6-WP09` is `awaiting_review` after GO-001; `M6-WP10` remains planned pending approved `H-M6-09`. Ticket creation does not approve either outcome.
- Code repository and planning source commit: `https://github.com/mission-fsd-22/videobelajar.git` / `d8cc75c474e3e04ecdd4e00222f58649e95f1c7f` (clean code tree). Artifact repository: `https://github.com/mission-fsd-22/videobelajar_artifacts.git`.
- Authority: [Project v8](../../../contexts/project/project-v8.md) `OUT-01`–`OUT-03`, `SC-01`–`SC-13`; [Stack v7](../../../contexts/stack/stack-v7.md) `CD-08`, `CD-13`, `CD-17`–`CD-20` and [tool policy](../../../contexts/stack/supporting-stack-v7.md#formatting-and-linting-selection); [Implementation entry point](../../../contexts/implementation/index.md), [M6 package contract](../../../contexts/implementation/milestones/M6-csp-hardening.md), [active sequence](../../../contexts/implementation/milestones-v2.md), [D-11](../../../contexts/implementation/architecture-sso.md#d-11-csp-setelah-integrasi-google), and [M6 verification](../../../contexts/implementation/verification-sso.md#verifikasi-m6-csp).
- Accepted predecessor outputs: [M3 closure](../../../checkpoints/M3-CLOSURE-001.md) catalog; [M4 closure](../../../checkpoints/M4-CLOSURE-001.md) `H-M4-13` real Google/session flow; [M5 closure](../../../checkpoints/M5-CLOSURE-001.md) `H-M5-14`–`H-M5-19`, especially canonical paths, error documents, and shared header. `WP-09` consumes M3/M5; `WP-10` consumes approved `WP-09`, M4, and M5.
- Pre-write artifact status: clean index and tracked files. Existing untracked `error-page-preview.png`, `evidence/m4-wp13-go-001/`, and `evidence/m4-wp13-static-checks/` were inventoried and are outside the reserved ticket-set paths. The stale root context registry was repaired in a separate artifact commit before ticket creation.

| Batch | Ticket | State | Direct dependencies | Parallel-safe work |
| --- | --- | --- | --- | --- |
| M6-A | [M6-WP09](../../M6-WP/M6-WP09.md) | `awaiting_review` | M3 catalog and M5 closure as preservation baselines | None within M6 |
| M6-B | [M6-WP10](../../M6-WP/M6-WP10.md) | `planned` | Approved `H-M6-09`; `H-M4-13`; M5 closure including `H-M5-19` | None within M6 |

`WP-09` owns the client asset-validation replacement and its card/popup regression. `WP-10` owns the local server policy, exact HTTP header coverage, and browser gate. The separate owner is necessary because CSP requires a server/GIS trust boundary and a real Google sign-in gate; combining it with image validation would conceal failures across unrelated runtime boundaries. `WP-10` reuses the `H-M6-09` same-origin resource map rather than implementing a second image validator. Added validation cost is the HTTP response matrix, registered-origin Google sign-in, browser violation review, and complete M1–M5 regression under enforcement.

## Entrypoint, endpoint, activation, and handoff graph

| ID | Expected production path | Activation | Handoff |
| --- | --- | --- | --- |
| `UP-M6-09` | `/beranda` `loadCatalog()` → validated `/data/course-catalog.json` → `verifyAssets(courses)` for same-origin image paths → rendered cards and course detail popup, or existing empty/failure UI | `active-in-this-ticket` | `H-M6-09` to `M6-WP10`: `{codeCommit, catalogPath, imagePaths, resourceOrigin, scenarios, result, evidencePaths}`; image paths are local `/assets/...`, with no `blob:` need |
| `UP-M6-10A` | Node `createAppServer` response composition → document classification and policy selection → server `Content-Security-Policy` on `/beranda`, Login/Register, and document 4xx/5xx, preserving status/body/HEAD/API/asset/redirect behavior | `active-in-this-ticket` | `H-M6-10` to M6 gate: exact policy/header source, response matrix, code commit, origin, browser, scenarios, evidence paths |
| `UP-M6-10B` | Browser loads those server documents → same-origin app resources plus required GIS resources → Public/demo/Google/M5 interactions → observed functional result and CSP/COOP/failed-request record | `active-in-this-ticket` | `H-M6-10` to M6 gate; no production-host claim |

`H-M6-09` is a committed code and evidence handoff, not a new runtime API. `M6-WP10` must use the actual accepted `WP-09` revision, repeat affected catalog/popup checks under enforcement, and prove its own current-revision browser observations. The M3–M5 evidence is a stable comparison baseline, not a substitute for current M6 behavior. Both tickets use production composition; neither creates preparation-only code.

## Reuse decisions

| ID | Capability, decision, and evidence | Owner and consumers / boundary |
| --- | --- | --- |
| `RD-M6-01` | Catalog shape, `assetPath`, and course/card/popup data: `reuse-existing`. `beranda/beranda.js` already validates JSON once, deduplicates image paths in `verifyAssets`, and renders cards and popup from that data. | `M6-WP09` changes only asset verification; `M6-WP10` consumes the resulting resource map. Inputs are validated course records and local paths; asset failure still rejects catalog loading. Do not create another catalog source or validator. |
| `RD-M6-02` | Document classification and HTTP response composition: `reuse-existing`. `server/app.mjs` already distinguishes HTML documents, redirects, API JSON, assets, and HEAD; `server/shared-header.mjs` supplies shared markup. | `M6-WP10` owns CSP attachment to the existing response boundary, not a parallel response handler. API and static asset result/error semantics remain those accepted by M5. |
| `RD-M6-03` | Browser image verification versus server CSP policy: `keep-local`. They have different trust owners and lifecycle, despite both referring to image resources. | `M6-WP09` owns per-image response/decode checks; `M6-WP10` owns server header policy and GIS allowance. `H-M6-09` passes facts across the boundary, not a shared policy module. |
| `RD-M6-04` | Existing Prettier/ESLint commands: `reuse-existing`. `package.json`, `.prettierrc.json`, and `eslint.config.mjs` are committed at the planning source. | Both tickets run their own `npm run format:check` and `npm run lint` for affected code. No M6 setup producer or new severity policy is needed. |

## Readiness and planning findings

- Scoped security readiness is recorded as `SR-M6-09-*` and `SR-M6-10-*` in each ticket. `WP-09` preserves the same-origin asset trust boundary; `WP-10` implements the accepted local CSP gate. No new identity provider, production host, account store, or report collection service is authorized.
- D-11 remains `proposed` as to the exact final policy. The accepted M6 package explicitly assigns evidence-driven selection and verification of the narrow allowance to `WP-10`. If that cannot be achieved without broad inline allowance, changing Google integration, or changing accepted product/runtime behavior, stop GO/CK and refresh planning; no speculative policy is frozen here.
- The M6 context describes local report-only diagnostics from a prior working tree, but the bound code commit has no `server/csp.mjs` or `tests/csp-report.mjs`. These reports are research, not an accepted implementation handoff or gate proof. No ticket depends on their uncommitted files.
- No SQL change or database migration is in scope. Empty catalog, absent browser storage, absent Google session, and missing resources are reviewed at the relevant ticket boundary. Host production selection and header verification are a separate later decision.
- Next step: CK review of `M6-WP09` GO-001. `M6-WP10` becomes GO-eligible only after `H-M6-09` is approved and its code/evidence baseline is identified. There is no parallel-safe M6 batch.
