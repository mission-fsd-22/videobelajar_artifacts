# M4-WP13-v3 evidence summary

- Code repository: `https://github.com/mission-fsd-22/videobelajar.git`.
- Review target code commit: `a0dadcc2e82bec07f8587775ac674e75d02f576a`.
- Effective contract: [M4-WP13-v3](../../tickets/M4-WP/M4-WP13-v3.md), planning amendment `AM-M4-03`.
- Date: 2026-12-24. No tokens, cookie values, request bodies, account fields, or personal screenshots are included.

| Gate | Result | Evidence |
| --- | --- | --- |
| `AC/RC-13-01` Real Google | `pass` for Login and Register sign-in/reload/Logout | [Human-observed run](real-google-run-60b.json) and [sanitized HTTP events](real-google-events-60b.jsonl), originally at code commit `60b44239d06537e5d13651618a0bc5ea772eb5d9`. |
| `AC/RC-13-02` Local regression | `pass` | Current-commit logs: [WP-11](wp11.txt), [WP-12](wp12.txt), [WP-13](wp13.txt), [M3 on the WP-11 Node server](m3-node.txt), and [M3 report](m3-node-report.json). Each command exited 0. |
| `AC/RC-13-03` Static checks | `pass` | Current-commit [format](format-check.txt) and [lint](lint.txt) logs exit 0. [Changed files](changed-files.txt) are included. |

The real Google run used authorized origin `http://127.0.0.1:3000`, Firefox `162.0`, Node `v24.19.0`, Playwright `1.66.1`, and `google-auth-library` `10.5.0`. The human observer confirmed the official GIS chooser, the signed-in avatar after reload, and Public after Logout and reload for `/login/` at desktop 1440×900 and `/register/` at mobile 390×844. For each route, the sanitized timeline contains `POST /api/auth/google` 200, subsequent `GET /api/session` 200, `POST /api/logout` 200, and subsequent `GET /api/session` 200. The browser observation supplies the signed-in/Public state that HTTP status alone cannot establish.

The historical run's overall `result` is `fail`: its optional real chooser cancellation attempt recorded a successful Google POST, and its optional GIS resource inventory was empty. Its two individual sign-in routes are both marked `pass`. The effective revision 3 tests cancellation/failure in the controlled WP-12 suite and assigns the resource inventory to M5 WP-10. No historical overall PASS is claimed.

Between the observed Google code commit `60b4423` and the review target `a0dadcc`, the only tracked change is `tests/m4-wp13-live-server.mjs`: it adds an isolated cancellation mode and related recorder prompts/result metadata. The production server, account UI, and auth/session implementation are unchanged, so the two real sign-in observations remain applicable. The four local suites and both static commands were run at `a0dadcc`.

The first M3 attempt, [static-server log](m3.txt), timed out after the SSO UI tried to read `/api/session` from the old static harness. It is retained as a diagnostic failure. The rerun set `M4_WP11_SERVER=1`, used the actual WP-11 Node server, passed all 16 M3 scenarios with zero failed scenario IDs, and is the M3 result used for this gate. The accepted WP-12 visual review supplies the Figma comparison; this ticket records no new visual finding.
