# TS-M5-v1 — M5 Beranda

- Status: `not-ready`; planning finding only, no executable tickets or ticket locators.
- Artifact revision: 1
- Selected milestone: M5, proposed work packages `WP-14`–`WP-16`.
- Code repository: `https://github.com/mission-fsd-22/videobelajar.git`
- Source code commit: `a0dadcc2e82bec07f8587775ac674e75d02f576a`
- Artifact authority: [context registry](../../../contexts/index.md), [Implementation Context](../../../contexts/implementation/index.md), [M5 plan](../../../contexts/implementation/milestones/M5-newsletter-footer.md), [milestone map](../../../contexts/implementation/milestones-v2.md), [Project v6](../../../contexts/project/project-v6.md), [Stack v5](../../../contexts/stack/stack-v5.md), [M4 closure](../../../checkpoints/M4-CLOSURE-001.md).

## Scope awaiting finalization

| Proposed package | Bounded outcome | Direct predecessor | Planned handoff |
| --- | --- | --- | --- |
| WP-14 | Local newsletter subscription, validation, duplicate handling, reload persistence, specified alerts | M4 closure | M5 gate; later M6 CSP browser checks |
| WP-15 | JSON sourced header category dropdown and footer links driving the existing catalog filter | M4 closure and accepted catalog JSON | M5 gate; later M6 CSP browser checks |
| WP-16 | JSON sourced course detail popup with close, Escape, and focus return | M4 closure and accepted catalog JSON | M5 gate; image interface coordination with M6 WP-09 if needed |

The three packages are proposed as parallel work in the M5 plan. This table does not allocate tickets, freeze dependencies, or authorize GO.

## Planning findings blocking ticket creation

1. The [root context registry](../../../contexts/index.md) selects Project v6 and Stack v5 as ready at `a0dadcc2`, while the [Implementation Context entry point](../../../contexts/implementation/index.md) and [milestone map](../../../contexts/implementation/milestones-v2.md) still name Project v5 and Stack v4 and explicitly hold M5 ticket generation for their refresh. Reconcile the active Implementation Context against the accepted v6/v5 pair and update its readiness, decision, work-package, verification, and source-binding references before freezing M5.
2. The root registry binds the Implementation Context to `703f6d5`, whereas its entry point names `a0dadcc2` and the M5 plan names the M4 `a0dadcc2` baseline. Align the root registry and committed Implementation Context to one exact code commit.
3. The M5 plan and milestone-map changes, including the new M5 milestone document, are currently uncommitted in the artifact worktree. Existing modified and untracked context paths belong to another operation and were not edited, staged, or committed here. Establish an accepted, committed M5 Implementation Context before deriving frozen ticket acceptance and Review Contract rows.
4. Stack v5 requires the Implementation Context to establish the M5 formatting and linting authority, check scope, expected outcomes, and legacy-code treatment. Its current verification board still describes the older M4 setup as pending. Reconcile this with the accepted M4 closure and current committed Prettier/ESLint configuration.

## Required next planning step

Refresh and commit the Implementation Context and its registry against Project v6, Stack v5, and the M4 closure, preserving ownership of the pre-existing local edits. Then revise this set into bounded tickets with security/UI readiness, reuse decisions, entrypoint-to-endpoint paths, acceptance criteria, Review Contract rows, dependencies, and `tickets/by-id` locators. No ticket is eligible for GO from this revision.
