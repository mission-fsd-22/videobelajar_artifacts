# M4 closure 001 — Google SSO dan Logout dua jalur

- Decision: `achieved` for M4 on code commit `a0dadcc2e82bec07f8587775ac674e75d02f576a` in `https://github.com/mission-fsd-22/videobelajar.git`.
- Scope: [M4 outcome and gate](../contexts/implementation/milestones/M4-google-sso.md); [TS-M4-v4](../tickets/sets/TS-M4-v4/index.md) (`WP-11`, `WP-12`, `WP-13`).
- The approved WP-11 and WP-12 revisions are ancestors of the reviewed final code commit. The code worktree has an unrelated untracked `docs/requirement/Untitled.png`; it is outside the reviewed commit. The artifact worktree contains untracked historical WP-13 evidence directories; the closure uses the committed evidence linked below. No application code changes are part of this closure.

## Gate decision

| M4 gate | Approved evidence | Decision |
| --- | --- | --- |
| Backend verifies Google identity before issuing a revocable session, including negative, expiry and origin checks | [WP-11 CK](../feedback/M4-WP11-CK-001-703f6d5.md) `PASS` | Met |
| Login/Register GIS, session-aware header, demo/Google guards and Logout, responsive UI and static setup | [WP-12 CK verification](../feedback/M4-WP12-CK-002-8b090eb.md) `PASS` | Met |
| Real Google from both routes, reload and Logout; local regression and static checks | [WP-13 CK](../feedback/M4-WP13-CK-001-a0dadcc.md) `PASS`; [three-gate summary](../evidence/m4-wp13-go-002/summary.md) | Met |

The real sign-in observations at `60b4423` remain applicable at `a0dadcc` because the intervening change only affects the test recorder. The historical aggregate failed on optional cancellation/resource observations; revision 3 requires the two successful sign-in routes and controlled regression checks. The active Node M3 run passed all 16 scenarios, and WP-11/12/13, formatting and lint passed on the final revision.

## Handoff

`H-M4-11` supplies the verified server session contract; `H-M4-12` and `H-M4-12-STATIC` supply the active UI and check setup. `H-M4-13` supplies the verified real Google sign-in/reload/Logout flow and repeatable regression evidence in the [WP-13 summary](../evidence/m4-wp13-go-002/summary.md) to M5 `WP-10`. M5 owns GIS resource and popup/COOP observations and local CSP enforcement. Production deployment, persistent sessions and cross-instance sessions remain outside M4.
