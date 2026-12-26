# M4-WP13 live Google observation

- Code repository commit: `23e6a96ba3522f93f12546c36ce27737c5d167dc`.
- Origin: `http://127.0.0.1:3000`.
- Runtime: Node `v24.19.0`; Firefox `162.0` from request User-Agent.
- Artifacts: [run metadata](run.json) and [sanitized API events](real-google-events.jsonl).
- Privacy: no screenshots, request bodies, cookies, ID tokens, account fields, or URL query strings were recorded or committed.

The observation contains two `POST /api/auth/google` responses with status `200`, two `POST /api/logout` responses with status `200`, and surrounding `GET /api/session` responses with status `200`. The user reported completing the Login and Register runs. This recorder version captured HTTP statuses but not the JSON `authenticated` value or entry route on each event, so these artifacts do not independently prove the authenticated state after reload or the final Public state. The user-supplied screenshots were inspected in chat and were not copied because they display account details.
