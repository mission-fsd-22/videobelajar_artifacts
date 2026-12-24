# TS-M4-v4 — Effective M4 ticket set

- Status: `ready`; artifact revision 4. This set supersedes [TS-M4-v3](../TS-M4-v3/index.md) for WP-13 execution and review. Earlier sets and ticket revisions remain historical.
- Code repository: `https://github.com/mission-fsd-22/videobelajar.git`; inspected code commit `a0dadcc2e82bec07f8587775ac674e75d02f576a`. Artifact repository: `https://github.com/mission-fsd-22/videobelajar_artifacts.git`.
- Planning decision `AM-M4-03`: the user requested a simpler WP-13 evidence obligation. Real Google proof remains mandatory for M4; accepted WP-11/WP-12 contracts and the WP-12 formatter/linter setup remain in force. WP-13 now uses three review gates and one short summary. GIS resource and popup/COOP inventory moves to M5 WP-10, where CSP is implemented.

| Order | Effective ticket | State and owner | Handoff |
| --- | --- | --- | --- |
| 1 | [M4-WP11](../../M4-WP/M4-WP11.md) | `approved`; backend trust/session | `H-M4-11` |
| 2 | [M4-WP12-v3](../../M4-WP/M4-WP12-v3.md) | `approved`; GIS UI, two-path Logout, static setup | `H-M4-12`, `H-M4-12-STATIC` |
| 3 | [M4-WP13-v3](../../M4-WP/M4-WP13-v3.md) | `awaiting_review`; real Google and regression decision | [GO-001](../../../checkpoints/M4-WP13-GO-001.md) submitted to CK; `H-M4-13` after CK |

WP-13 may proceed on the accepted predecessor outputs. Its real Google gate needs a Web Client ID, authorized origin, and human-operated account. Local tests and static checks can proceed independently. M4 remains in progress until all three effective WP-13 gates pass. M5 WP-10 consumes the confirmed SSO flow and discovers the actual GIS/CSP/COOP resource needs during its own work.

The five Prettier exclusions approved by `AM-M4-02` in [TS-M4-v3](../TS-M4-v3/index.md) still apply only while those files remain unchanged. No other WP-12 setup, lint severity, product behavior, or M4 exit condition changes here.
