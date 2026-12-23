# TS-M1-v1 — M1 public pages

- Status: `not-ready`
- Artifact revision: 1
- Selected milestone: `M1` (`WP-01`, `WP-02`, `WP-07`, `WP-08`)
- Code repository: `https://github.com/mission-fsd-22/videobelajar.git`
- Source code commit inspected: `3b7bd3cb6b5b4f96fb222436a3ccaa3b21b122d7`
- Context baseline commit: `fd0b0f9630c267b9abf80c7fdfbdc6cebdf87842`
- Source contexts: [Project v3](../../../contexts/project/project-v3.md), [Stack v1](../../../contexts/stack/stack-v1.md), [Implementation IC-v1](../../../contexts/implementation/index.md), [M1](../../../contexts/implementation/milestones/M1-public-pages.md)
- Decisions and verification: [D-01, D-05–D-07](../../../contexts/implementation/architecture.md), [visual rules](../../../contexts/implementation/visual-rules.md), [verification readiness](../../../contexts/implementation/verification.md)

## Planning finding PF-M1-001 — source authority is not aligned

The active Implementation Context explicitly marks M1 ticket generation `not-ready`. Project v3 and Stack v1 predate the accepted JSON category/filter instruction (`D-05`). Project v3 also needs the newer visual authority (`D-06`) and the Register `Jenis Kelamin` requirement on desktop and mobile (`D-07`). Stack v1 needs to evaluate loading the JSON fixture from the same origin. The current code commit adds `data/course-catalog.json` and six reference screenshots after the context baseline commit. These are source evidence, not an accepted Project/Stack refresh.

Required refresh: incorporate D-05–D-07 into the active Project Context, assess the JSON loading and browser execution contract in Stack Context, then reconcile IC-v1 M1/readiness and bind it to the current source commit. If that refresh changes the work-package boundaries, update the M1 execution map before ticket creation. Do not infer that the existing `ready` status of Project v3 or Stack v1 approves the later instructions.

## Candidate execution map (not executable tickets)

| Work package | Intended outcome | Direct dependency | Batch |
| --- | --- | --- | --- |
| `WP-01` | Responsive Public Beranda and navigation shell | None | 1, parallel-safe with `WP-02` |
| `WP-02` | Responsive Login/Register pages and navigation | None | 1, parallel-safe with `WP-01` |
| `WP-07` | JSON-driven tabs and course cards | `WP-01` card/tab container | 2 |
| `WP-08` | Category filtering and viewport order | `WP-01`, `WP-07` | 3 |

The candidate handoff is `WP-01` Beranda container → `WP-07` rendered categories/cards → `WP-08` filter → M3 verification. `WP-02` provides the form/navigation handoff to M2. These edges come from M1 and are subject to the source refresh. No ticket IDs, locators, acceptance contracts, security/UI readiness IDs, or GO eligibility are assigned while PF-M1-001 is open.

## Registry and activation

- Ticket registry: empty; no executable ticket is issued.
- Activation registry and expected-use-path registry: pending authoritative tickets.
- Reuse decisions: pending reconciliation of the refreshed source and implementation surfaces.
- Security and UI analysis: pending ticket boundaries after context refresh.
- Next eligible ticket: none. Reassess `WP-01` and `WP-02` first after PF-M1-001 closes; then finalize the full M1 set with entrypoints, endpoints, handoffs, acceptance criteria, and Review Contract rows.
