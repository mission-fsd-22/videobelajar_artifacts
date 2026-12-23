# TS-M2-v1 — Demo account flow

- Status: `ready`; artifact revision: 1
- Selected milestone: `M2` (`WP-03`, `WP-04`)
- Code repository: `https://github.com/mission-fsd-22/videobelajar.git`
- Source code commit inspected: `8d253d6b90a7ff96a1ca0531fb10779734caa4de`
- Accepted context refresh artifact commit: `a149d89` (D-02 confirmed in `2d33bd2`, then source binding reconciled)
- Source contexts: [Project v4](../../../contexts/project/project-v4.md), [Stack v2](../../../contexts/stack/stack-v2.md), [Implementation IC-v1](../../../contexts/implementation/index.md), [M2](../../../contexts/implementation/milestones/M2-account-flow.md)
- Decisions: [D-02 and D-03](../../../contexts/implementation/architecture.md), [D-07](../../../contexts/implementation/architecture.md#d-07-jenis-kelamin-pada-register), [visual rules](../../../contexts/implementation/visual-rules.md), [verification](../../../contexts/implementation/verification.md)
- Direct predecessors: [M1 closure](../../../checkpoints/M1-CLOSURE-001.md), `H-M1-02` forms/routes and `H-M1-01` Beranda header slot; M1 approved on the inspected code commit.

## Registry and sequence

| Batch | Ticket / work package | Outcome | State | Required predecessors | Parallel-safe work |
| --- | --- | --- | --- | --- | --- |
| 1 | [M2-WP03](../../M2-WP/M2-WP03.md) / `WP-03` | Register validates and commits one demo record, then reports success on Register | `approved` | `M1-WP02` approved; D-02 confirmed | None in M2 |
| 2 | [M2-WP04](../../M2-WP/M2-WP04.md) / `WP-04` | Matching Login activates demo marker and Beranda avatar header | `awaiting_review` | `M1-WP01`, `M1-WP02`, `M2-WP03` approved; D-02 confirmed | None in M2 |

`M2-WP03` → `H-M2-03` → `M2-WP04` → `H-M2-04` → M3 `WP-05`. The M2 tickets are sequential because Login consumes the Register record contract. M1 outputs are already approved, not repeated implementation work. M2-WP03 is approved; M2-WP04 has a GO checkpoint awaiting CK review and consumes its recorded handoff.

## Entrypoint, endpoint, and activation graph

- `UP-M2-03`: same-origin HTTP `/register` → existing `#register-form` submission → field validation and one `localStorage` demo record write → visible “Register Berhasil” on the same route. `active-in-this-ticket`; `H-M2-03` supplies the stored record to Login.
- `UP-M2-04A`: same-origin HTTP `/login` → existing `#login-form` submission → read and compare `H-M2-03` → write demo marker → navigate to `/`. `active-in-this-ticket`; wrong/absent data stays on Login without marker elevation.
- `UP-M2-04B`: same-origin HTTP `/` → Beranda script reads demo marker and record → Public links or avatar box in header on desktop/mobile, consistent after reload. `active-in-this-ticket`; `H-M2-04` is the runnable end-to-end flow for M3.
- No preparation-only production artifact is planned. Each ticket must prove its own active path in a browser, not only through unit tests.

## Reuse and ownership

- `RD-M2-01` `reuse-existing`: approved M1 account form controls, labels, account styles, route links, and Beranda header slot are the composition seams. `M2-WP03` owns Register behavior; `M2-WP04` owns Login and header behavior. Do not duplicate page shells or create a generic form framework. Existing input names are `name`, `email`, `gender`, `phone`, `password`, `passwordConfirmation` on Register, and `email`, `password` on Login.
- `RD-M2-02` `keep-local`: Register validation/write errors and Login mismatch/state errors have different outcomes and lifecycle. Keep form feedback local; the cross-ticket contract is the stored demo record `H-M2-03`, not a speculative shared account service. Both tickets use the same accepted `localStorage` origin and record key/schema declared by `M2-WP03`; `M2-WP04` consumes that contract directly.
- Smallest owners and validation cost: `M2-WP03` is the single owner of record creation and requires valid, invalid, storage-denied, and visual-state proof. `M2-WP04` is distinct because it consumes that record and owns the separate Login/route/header transition, requiring match/mismatch, empty/corrupt state, reload, and header proof. Combining them would hide the stored-record handoff and independent failure boundary; further tickets would add duplicate review cost without a distinct accepted outcome.

## Readiness and evidence

- `SR-M2-03` and `SR-M2-04` are scoped security-readiness analyses in their owning tickets. They preserve D-03: this is browser-only demo state, never trusted identity or authorization. No backend, SQL migration, production seed, external account provider, or account action is authorized.
- `UI-M2-03` and `UI-M2-04` bind only changed form success/error states and header composition to the [visual rules](../../../contexts/implementation/visual-rules.md). M1 committed screenshots may be cited as unchanged empty-form/Public baselines with immutable artifact locators. New success/error and Logged in observations require fresh capture at each ticket's code commit. Full cross-page Figma acceptance is M3.
- Context blockers: none for M2. If same-origin storage cannot support the route flow, D-02 changes, or the M1 interfaces differ materially from the inspected commit, stop and refresh the Implementation Context before GO. No M3 ticket is created here.
