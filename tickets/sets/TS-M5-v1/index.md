# TS-M5-v1 — M5 Newsletter dan pengalaman Beranda

- Status: `ready`; artifact revision 1; selected milestone M5, `WP-14`–`WP-16`.
- Code repository: `https://github.com/mission-fsd-22/videobelajar.git`; inspected source commit `a0dadcc2e82bec07f8587775ac674e75d02f576a`. Artifact repository: `https://github.com/mission-fsd-22/videobelajar_artifacts.git`.
- Authority: [Project v6](../../../contexts/project/project-v6.md) `OUT-03`, `DEL-03`, `REQ-19`–`REQ-22`, `SC-08`–`SC-10`; [Stack v5](../../../contexts/stack/stack-v5.md) `CD-14`–`CD-17` and [format/lint selection](../../../contexts/stack/supporting-stack-v5.md#formatting-and-linting-selection); [Implementation index](../../../contexts/implementation/index.md), [M5 contract](../../../contexts/implementation/milestones/M5-newsletter-footer.md), [D-13](../../../contexts/implementation/architecture-sso.md#d-13-batas-data-dan-interaksi-m5-beranda), [M5 verification](../../../contexts/implementation/verification-sso.md#verifikasi-m5-dan-handoff-m6), [visual rules](../../../contexts/implementation/visual-rules.md), and [M4 closure](../../../checkpoints/M4-CLOSURE-001.md) with `H-M4-13`.
- Pre-write artifact status: clean index and tracked files; untracked `evidence/m4-wp13-go-001/` and `evidence/m4-wp13-static-checks/` (individual path inventory recorded before writing). These are outside this set and are not staged.

| Batch | Ticket | State | Direct dependency | Parallel-safe |
| --- | --- | --- | --- | --- |
| M5-A | [M5-WP14 v2](../../M5-WP/M5-WP14-v2.md) | `approved` (CK-003 PASS; AM-M5-01; v1 approved historically) | M4 closure; `H-M4-12-STATIC` | WP-15 and WP-16 |
| M5-A | [M5-WP15](../../M5-WP/M5-WP15.md) | `awaiting_review` | M4 closure; accepted D-05 catalog/filter; `H-M4-12-STATIC` | WP-14 and WP-16 |
| M5-A | [M5-WP16](../../M5-WP/M5-WP16.md) | `awaiting_review` | M4 closure; accepted D-05 course/assets; `H-M4-12-STATIC` | WP-14 and WP-15 |

All three are eligible for GO after verifying the bound source commit and clean ownership of their edit surfaces. They have distinct user outcomes, authority and review paths: local subscription; catalog navigation; course detail. Combining them would conceal independent failures. Each adds its own browser matrix and static-check cost. They may share `main.js`, `index.html`, and `styles.css` in parallel planning, but concurrent implementation must integrate against the latest accepted source and rerun direct regressions before CK. No ticket depends on another M5 ticket's PASS.

## AM-M5-01 — Newsletter feedback without browser alerts

The user requested that the two `window.alert` calls be removed and committed first, then that WP-14 define the on-page message as the intended feedback. Source commit `1cc497a73da34fa8b29a85f893d2a3d01535e014` contains only those two removals; `6f408c99a3d6a4110f9fa575f8fc3d1234bd9c99` aligns the WP-14 browser test to require the exact visible success/duplicate messages and zero dialogs. [Preliminary browser verification](../../../evidence/m5-wp14/am-m5-01/manifest.md) passes at that commit. [M5-WP14 v2](../../M5-WP/M5-WP14-v2.md) is the effective ticket. This newer user decision supersedes only the alert presentation clauses in Project v6 `REQ-19`/`SC-08`, Stack v5 `CD-14`, the M5 implementation/verification text and historical scope note. Validation, exact message strings, unique `localStorage` list, reload behavior, no email send, account isolation, and other M5 tickets retain their requirements. The [v1 ticket](../../M5-WP/M5-WP14.md), its GO/CFC evidence, and CK PASS remain historical; v2 was approved by [CK-003](../../../feedback/M5-WP14-CK-003-6f408c9.md) for M5 gate use.

## AM-M5-02 — Card rating and price overlap

The user reported that rating and price overlap on the first Beranda course card at a 790 px viewport and requested the fix in M5. [M5 WP-17](../../../contexts/implementation/milestones/M5-newsletter-footer.md#wp-17--perbaikan-rating-dan-harga-kartu-course) records the additional planned package. Create its own ticket and verification before the M5 gate; test all course cards in Public and Logged in states across the reported width, desktop, and mobile. Preserve the approved `WP-16` popup result and its code-bound review; this report does not retroactively alter that approval.

## Activation, use paths, and handoff graph

| ID | Production path and observable endpoint | Activation | Successor |
| --- | --- | --- | --- |
| `UP-M5-14` | `/` newsletter form submit (Subscribe/Enter) → validation and unique browser storage → visible on-page message, no browser alert, plus stored list after reload | `active-in-this-ticket` | `H-M5-14` → M5 gate → M6 `WP-10` CSP browser check |
| `UP-M5-15` | `/` validated JSON categories → tab/header/footer choice → one collection filter and selected state | `active-in-this-ticket` | `H-M5-15` → M5 gate → M6 `WP-10` |
| `UP-M5-16` | `/` validated JSON course → rendered card activation → detail popup → close/Escape and focus return | `active-in-this-ticket` | `H-M5-16` → M5 gate → M6 `WP-10` |

The three handoffs are committed code and ticket-revision browser evidence, not a new runtime API. Each carries `{codeCommit, route, browser, origin, viewport, accountState, scenarioId, result, evidencePaths}`; WP-15 adds selected `category.id` and observed card IDs, WP-16 adds `course.id` and observed fields, WP-14 adds only test-controlled storage observations. No account credentials or subscriber addresses belong in the durable evidence. M6 `WP-10` consumes the active UI paths, not a duplicate implementation. M6 `WP-09` may run in parallel; a changed image interface requires WP-16 coordination and fresh popup observation before its CK.

## Reuse decisions

| ID | Capability and decision | Owner, consumers, boundary |
| --- | --- | --- |
| `RD-M5-01` | `reuse-existing`: `main.js` validated `catalogState.categories`, JSON validation, and `selectCategory(id)` with unknown ID no-op and empty-filter status. | Existing catalog owner; WP-15 tab/header/footer consume the same `{id,label}` records and filter. Do not create another category list, fetch, or validator. Direct regression: existing tabs and failed catalog state. |
| `RD-M5-02` | `reuse-existing`: validated `catalogState.courses`, `cards`, `cardFor(course)`, and safe DOM/image path conventions. | Existing catalog owner; WP-16 consumes card-to-course identity and fields. Do not refetch, fork schema, or invent fallback detail. Direct regression: card order, filtering, image failure. |
| `RD-M5-03` | `keep-local`: newsletter email list and demo `markerKey` both use `localStorage` but have different lifecycle and meaning; Google session is server authority. | WP-14 owns a distinct newsletter key and read/write error behavior; M4 remains owner of demo/session. No shared identity or storage registry. |
| `RD-M5-04` | `keep-local`: account dropdown, category navigation, and course detail popup have different actions, focus destinations, and dismissal behavior. | WP-15 owns category navigation; WP-16 owns detail dialog; M4 owns avatar Logout. Reuse accepted styling where suitable without a generic overlay controller. |
| `RD-M5-05` | `reuse-existing`: committed Prettier 3.10.3 and ESLint 10.17.0 scripts/configuration. | M4 `WP-12` produced `H-M4-12-STATIC`; each M5 ticket consumes it and proves checks for its changed source. No M5 setup producer or severity change. |

## Readiness and evidence policy

- Security readiness is scoped per ticket (`SR-M5-14*`, `SR-M5-15*`, `SR-M5-16*`). D-13 keeps browser storage separate from identity, catalog fields as data, and CSP enforcement with M6. No planning-review-required item was found. Real email, account linkage, remote sync, purchasing, playback, and CSP policy are later product/architecture decisions, not dormant M5 paths.
- Frontend awareness: established visual contract, Mode B for the new category dropdown and course popup; WP-14 extends an existing form. Bindings `UI-M5-14`–`UI-M5-16` use the accepted screenshots and M5 dropdown note. Modern-web `menu` and `dialog` guides inform keyboard/focus mechanics without selecting a new architecture or requirement.
- Stable M4 screenshots and six source Figma images may be cited as comparison baselines. Every changed M5 UI state and negative scenario needs a fresh browser observation at its ticket's code commit; cite browser/version, origin, viewport, Public/Logged in state, scenario and result. Use normal screenshot/current-observation output without regenerating the unchanged baseline. Run actual local production route, direct M4/catalog regressions, and separate `npm run format:check` and `npm run lint` with committed config identity, changed-file scope, output, exit code 0. Honor the existing five-file unchanged Prettier exception only while those files remain unchanged; no new warning severity or repository-wide cleanup.
- M5 gate collects approved ticket results before M6 `WP-10`; ticket creation itself does not mark M5 achieved. No runtime preparation-only artifact or SQL migration is planned.
