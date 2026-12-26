# M2 closure 001 — Demo account flow and Logged in Beranda

- Decision: `achieved` for M2 on code commit `9018b69790f0f7d1daace2dd6eabc190381e4394` in `https://github.com/mission-fsd-22/videobelajar.git`.
- Scope: [M2 outcome and gate](../contexts/implementation/milestones/M2-account-flow.md); [TS-M2-v1](../tickets/sets/TS-M2-v1/index.md) (`WP-03`, `WP-04`).
- The code and artifact worktrees and artifact index were clean before closure. Both approved code commits (`3e6b957d3bf8d7cbd417395214d41035203e8402` and `9018b69790f0f7d1daace2dd6eabc190381e4394`) are ancestors of the current code commit. This closure changes no application code.

## Gate decision

| M2 gate | Approved evidence | Decision |
| --- | --- | --- |
| Register validates both gender choices and all required fields, writes one complete demo record, stays on Register, and shows exact success only after the write | [M2-WP03 CK verification 002](../feedback/M2-WP03-CK-002-3e6b957.md) `PASS`; [approved Register browser observations](../evidence/m2-wp03-cfc-001-current/observations.json) | Met |
| Invalid Register input and denied storage do not create success or a partial record; the prior record remains intact | Same WP-03 `PASS` review and 17-scenario browser replay | Met |
| Matching Login consumes the Register record and opens Beranda with the exclusive avatar header; nonmatching, absent, corrupt, and denied-storage cases stay unsuccessful | [M2-WP04 CK review 001](../feedback/M2-WP04-CK-001-9018b69.md) `PASS`; [21-scenario integrated browser observations](../evidence/m2-wp04-go-001/observations.json) | Met |
| First use, reload, and browser restart follow D-02; desktop/mobile feedback and header states are observed | WP-03 and WP-04 reviews and browser evidence above; [mobile avatar clarification](../feedback/M2-WP04-CK-001-clarification.md) preserves the WP-04 `PASS` | Met |
| Public → Register → Login → Logged in Beranda is replayable on one HTTP origin for M3 | Committed `tests/browser_login.py` and WP-04 independent CK replay; the integrated evidence creates the account through the real Register form and records all requests on the test origin | Met |

The current code commit is the exact WP-04 reviewed revision. The committed integrated observations bind to that revision and include 21 named scenarios; the WP-04 CK independently replayed the browser flow at that revision. The WP-03 review established the record handoff at its approved predecessor revision, and WP-04 verifies that its Login consumer reads the same key and schema. No new browser run is needed to establish a changed source state because the code has not changed since the WP-04 review.

## Handoff and remaining scope

`H-M2-04` is the runnable same-origin Public → Register → Login → Beranda Logged in flow, with negative scenarios and desktop/mobile captures, for M3 `WP-05`. D-02 keeps demo state in browser `localStorage`; isolated browser contexts reset test data. The avatar is a display only, including on mobile, per the user's clarification. Full cross-page Figma comparison, final evidence package, and product acceptance remain M3 `WP-05`/`WP-06` gates. This decision closes the scoped M2 milestone, not M3 or the product review.
