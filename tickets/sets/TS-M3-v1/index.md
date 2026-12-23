# TS-M3-v1 — Playwright evidence and final visual review

- Status: `ready`; artifact revision: 1; selected milestone: `M3` (`WP-05`, `WP-06`).
- Code repository: `https://github.com/mission-fsd-22/videobelajar.git`; inspected code commit: `9018b69790f0f7d1daace2dd6eabc190381e4394`.
- Authority: [Project v4](../../../contexts/project/project-v4.md), [Stack v2](../../../contexts/stack/stack-v2.md), [IC-v1](../../../contexts/implementation/index.md), [M3](../../../contexts/implementation/milestones/M3-review-evidence.md), [visual rules](../../../contexts/implementation/visual-rules.md), [verification](../../../contexts/implementation/verification.md); decisions D-01–D-07 in [architecture](../../../contexts/implementation/architecture.md).
- Accepted predecessor outputs: [M1 closure](../../../checkpoints/M1-CLOSURE-001.md) `H-M1-01/02/07/08` and [M2 closure](../../../checkpoints/M2-CLOSURE-001.md) `H-M2-04`. These are approved baselines, not M3 implementation work.

## Registry and order

| Batch | Ticket / package | One owner and outcome | State | Required predecessor | Parallel-safe |
| --- | --- | --- | --- | --- | --- |
| 1 | [M3-WP05](../../M3-WP/M3-WP05.md) / `WP-05` | Owns repeatable cross-page Playwright run, observations, current screenshots, and discrepancy inventory | `approved` ([CK-001](../../../checkpoints/M3-WP05-CK-001.md)) | M1/M2 approved handoffs; inspected code commit | None within M3 |
| 2 | [M3-WP06](../../M3-WP/M3-WP06.md) / `WP-06` | Owns visual comparison, in-scope corrections, affected reruns, and review packet | `awaiting_review` ([GO-001](../../../checkpoints/M3-WP06-GO-001.md)) | `M3-WP05` approved and `H-M3-05` available | None within M3 |

`WP-05` produces evidence without changing application behavior. `WP-06` consumes that evidence and is the only M3 owner of in-scope UI corrections. The split follows the accepted evidence-to-review dependency and distinct proof boundaries. Combining the work would allow corrected code to invalidate the initial capture without a clear rerun obligation; splitting further would duplicate the comparison and regression matrix. WP-06 may close only when its findings are bounded and the owner of requirements records the final decision. A discovery requiring a new product rule returns to Project Context, not an extra speculative ticket.

## Entrypoint, endpoint, and handoff graph

- `UP-M3-05`: local test command on the inspected/then committed code revision → single-origin HTTP server → Playwright browser contexts → `/`, `/register`, `/login`, JSON/filter and demo state → scenario report and desktop/mobile full-page screenshots under artifact evidence → `H-M3-05` consumed by WP-06. Activation: `not-applicable`; test harness, not production code.
- `UP-M3-06`: reviewer opens `H-M3-05` plus six code-repository reference images → aligned content comparison and finding matrix → authorized in-scope UI edits if necessary → affected same-origin Playwright rerun/current screenshots → review decision packet for the requirement owner. Activation: `not-applicable` for the review process. If UI code is corrected, its existing `/`, `/login`, or `/register` production entrypoint remains active and must be proved at the corrected code commit.
- `H-M3-05`: WP-05 report manifest `{codeCommit, origin, browserVersion, playwrightVersion, runtimeVersion, viewport, storageSetup, scenarioId, result, screenshotPath, discrepancyId?}` plus image files and initial discrepancy list; artifact paths, scenario IDs, and code commit correlate evidence. WP-06 consumes it by relative artifact links. Runs are reproducible from isolated contexts; no retry or message delivery semantics.
- `H-M3-06`: WP-06 finding matrix `{findingId, reference, websiteCapture, classification, disposition, correctionCommit?, rerunEvidence?, ownerDecision}` plus final current screenshots and review decision. The requirement owner consumes the packet; the M3 closure decision may be `achieved` only when the accepted gate is met.

## Reuse, readiness, and boundaries

- `RD-M3-01` `reuse-existing`: WP-05 reuses the approved same-origin pages, `data/course-catalog.json`, and the existing browser flow in `tests/browser_login.py` as a scenario reference. That Python script is predecessor evidence, not proof of the Stack v2 Node/Playwright Test runtime for M3. The M3 harness owns the final report contract and actual runtime disclosure. Consumers: WP-05 and WP-06 via `H-M3-05`; failure boundary is missing scenario/current capture, not an app fallback.
- `RD-M3-02` `keep-local`: WP-05 scenario/capture logic and WP-06 human comparison/correction have different output and review authority. Do not create a production comparison component or generic test utility. WP-06 reuses WP-05 report IDs and capture conventions, while its finding matrix remains review-owned.
- `SR-M3-05` and `SR-M3-06` are scoped security-readiness IDs in the tickets. D-02/D-03 keep demo credentials in isolated test contexts and prevent treating browser storage as trusted authentication. No SQL, backend, real account, deployment, or production seed is authorized.
- `UI-M3-06` uses the established [visual rules](../../../contexts/implementation/visual-rules.md) and frontend-awareness Mode A for any correction. Six reference images are stable source baselines. WP-05 current screenshots and WP-06 corrected screenshots must be fresh at their respective code commits; previously committed M1/M2 screenshots may be cited only with artifact commit/path/blob SHA for unchanged comparison, never substituted for a required current observation.
- No preparation-only production artifact or legacy route is planned. The true operational routes remain the approved same-origin pages. Any correction retires only its superseded CSS/DOM branch and proves the active route, without a duplicate compatibility path.

## Planning and eligibility

- No current architecture, security, or UI decision blocks WP-05. The source references contain image dimensions, not verified Figma viewport dimensions; comparison must align content and state without claiming pixel equivalence or inventing viewport facts.
- Local inspection found Node `24.19.0` while Stack v2 records `24.24.0`, and existing tests use Python Playwright. WP-05 records the versions actually run and reconciles any material divergence before interpreting evidence; if the accepted Playwright Test path cannot run, stop for a Stack/Implementation Context refresh rather than substituting a different harness silently.
- `M3-WP05` has a GO checkpoint awaiting CK review. `M3-WP06` becomes eligible after WP-05 approval and an accessible `H-M3-05`. A failed gate sends the specific finding to its accepted package or a context refresh; it never grants M3 achievement.
