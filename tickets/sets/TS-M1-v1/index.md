# TS-M1-v1 — M1 public pages

- Status: `ready`
- Artifact revision: 2
- Selected milestone: `M1` (`WP-01`, `WP-02`, `WP-07`, `WP-08`)
- Code repository: `https://github.com/mission-fsd-22/videobelajar.git`
- Source code commit inspected: `3b7bd3cb6b5b4f96fb222436a3ccaa3b21b122d7`
- Context baseline commit: `fd0b0f9630c267b9abf80c7fdfbdc6cebdf87842`
- Source contexts: [Project v4](../../../contexts/project/project-v4.md), [Stack v2](../../../contexts/stack/stack-v2.md), [Implementation IC-v1](../../../contexts/implementation/index.md), [M1](../../../contexts/implementation/milestones/M1-public-pages.md)
- Decisions and verification: [D-01, D-05–D-07](../../../contexts/implementation/architecture.md), [visual rules](../../../contexts/implementation/visual-rules.md), [verification readiness](../../../contexts/implementation/verification.md)

## Planning finding PF-M1-001 — closed by context refresh

The active Implementation Context explicitly marks M1 ticket generation `not-ready`. Project v3 and Stack v1 predate the accepted JSON category/filter instruction (`D-05`). Project v3 also needs the newer visual authority (`D-06`) and the Register `Jenis Kelamin` requirement on desktop and mobile (`D-07`). Stack v1 needs to evaluate loading the JSON fixture from the same origin. The current code commit adds `data/course-catalog.json` and six reference screenshots after the context baseline commit. These are source evidence, not an accepted Project/Stack refresh.

Required refresh: incorporate D-05–D-07 into the active Project Context, assess the JSON loading and browser execution contract in Stack Context, then reconcile IC-v1 M1/readiness and bind it to the current source commit. If that refresh changes the work-package boundaries, update the M1 execution map before ticket creation. Do not infer that the existing `ready` status of Project v3 or Stack v1 approves the later instructions.

Resolution: Project v4, Stack v2, and IC-v1 were aligned and committed in artifact commit `8d69a89`. The original finding above is retained as history; it no longer blocks M1.

## Execution map and registry

| Work package / ticket | Outcome and state | Direct dependency | Batch |
| --- | --- | --- | --- |
| `WP-01` / [M1-WP01](../../M1-WP/M1-WP01.md) | Public Beranda shell; `approved` | None | 1, parallel-safe with `M1-WP02` |
| `WP-02` / [M1-WP02](../../M1-WP/M1-WP02.md) | Login/Register pages; `approved` | None | 1, parallel-safe with `M1-WP01` |
| `WP-07` / [M1-WP07](../../M1-WP/M1-WP07.md) | JSON-driven tabs/cards; `awaiting_review` | `M1-WP01` | 2 |
| `WP-08` / [M1-WP08](../../M1-WP/M1-WP08.md) | Category filter; `planned` | `M1-WP01`, `M1-WP07` | 3 |

The frozen handoff is `H-M1-01` Beranda container → `H-M1-07` JSON-rendered categories/cards → `H-M1-08` filter result → M3 verification. `H-M1-02` provides Login/Register form and route contracts to M2. `M1-WP02` closes actual route reachability from `M1-WP01` after both pages exist; each ticket proves its own active page. The graph is bounded by the selected M1 work packages, not an implementation claim.

## Activation, use paths, and reuse

- `M1-WP01`: active Public Beranda shell, use path `HTTP / -> Beranda -> visible Public page`; link destination integration completed by `M1-WP02`.
- `M1-WP02`: active Login/Register pages, use path `HTTP /login and /register -> forms -> visible pages`; navigation to/from Beranda proves the route handoff.
- `M1-WP07`: active JSON render, use path `HTTP Beranda -> load data/course-catalog.json -> tab/card DOM -> visible catalog`; predecessor `H-M1-01`.
- `M1-WP08`: active filter, use path `tab selection -> compare categories[].id/courses[].kategori -> visible cards and selected state`; predecessor `H-M1-07`.
- `RD-M1-01` `reuse-existing`: `data/course-catalog.json` is the single existing master for both `M1-WP07` and `M1-WP08`; no second category list. `RD-M1-02` `keep-local`: Beranda course cards and account forms have different information and lifecycle; share established visual tokens/assets only, no generic card/form abstraction.
- Security readiness: `SR-M1-01` browser input/output and JSON boundary in `M1-WP07`; `SR-M1-02` demo-account boundary in `M1-WP02`; `SR-M1-03` category state integrity in `M1-WP08`. UI readiness binds each ticket to [visual rules](../../../contexts/implementation/visual-rules.md), with scoped fresh captures at its code revision. Full cross-page Figma comparison remains M3.
- `M1-WP07` is awaiting CK review of [GO checkpoint 001](../../../checkpoints/M1-WP07-GO-001.md). `M1-WP02` is approved by [CK verification 002](../../../feedback/M1-WP02-CK-002-9fe0ff2.md). After `M1-WP07` is approved, `M1-WP08` becomes eligible. Each predecessor handoff must be present in the committed implementation and checkpoint before dependent GO begins.
