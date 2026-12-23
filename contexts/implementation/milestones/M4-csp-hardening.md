# M4 — CSP hardening for the browser demo

**Status:** `planned`; source code commit `df2905abcef5330f420ec4f64e680a9cee997923`. **Authority:** the user's request after the CSP review, within the browser-only product boundary of [Project v4](../../project/project-v4.md) and [Stack v2](../../stack/stack-v2.md). **Trace:** `OUT-01`, `DEL-01`, `SC-01`–`SC-03` → M4 → `WP-09`/`WP-10` → an enforced local CSP and browser evidence.

**Entry:** M3 is achieved. The current three HTML pages load local module scripts and one local stylesheet. `main.js` fetches the local catalog and images, then creates temporary `blob:` image URLs to decode them. `tests/serve.mjs` serves the site for tests but sends no CSP header. Chrome checks on the M3 code commit showed the three pages and form validation working under `default-src 'none'; script-src 'self'; style-src 'self'; style-src-attr 'none'; img-src 'self' blob:; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'`. With `img-src 'self'` alone, the catalog failed because the temporary image URL was blocked. These checks are exploratory evidence, not a committed test or production deployment proof.

**Outcome:** the browser demo runs with a CSP response header on its supported local HTTP server, without allowing inline script, inline style, `unsafe-eval`, or `blob:` images; the Public, Register, Login, catalog, and demo account flows retain their M3 behavior. A production delivery claim is gated on selecting and verifying the actual host or server that will deliver the header.

**Boundaries and sequence:** `WP-09` removes the catalog's temporary `blob:` image dependency while preserving asset validation and the visible failure state. `WP-10` then chooses the exact enforceable policy, adds it to the local HTTP response path, and verifies all routes and important interactions in a real browser. A production host is not selected by Project v4 or Stack v2; no ticket may claim deployed CSP from the test server alone. The current demo credential and login-marker behavior remains governed by D-02/D-03: CSP does not make browser-stored credentials safe for real accounts. Replacing it with real authentication requires a Project and Stack Context revision before planning that implementation.

**Research and decisions:** confirm which response path serves the website in the intended environment before claiming CSP beyond local testing. Inspect whether any chosen delivery host supports setting response headers on all HTML routes and errors. Choose the policy from observed resource requirements and browser results; start with the strict candidate above, remove `blob:` only after `WP-09` proves catalog behavior, and avoid broad source allowances. Record browser/version and any compatibility exception with evidence. `style.setProperty('--mobile-order', ...)` worked under `style-src-attr 'none'` in the exploratory Chrome run, but must remain in the regression check. Do not infer cross-browser or production enforcement from that run.

**Milestone gate:** inspect the actual CSP header on `/`, `/login/`, and `/register/` from the supported local server; run browser checks with the server-delivered policy and collect CSP violations, catalog load/filter, image rendering, Register success/failure, Login success/failure, header state, and desktop/mobile layout. Reject a passing result if the test injects a policy that the server does not deliver. If any required resource or behavior is blocked, fix the narrow dependency or revise the policy with evidence and repeat the checks. Mark M4 achieved for local enforcement only after `WP-09` and `WP-10` pass. Record production delivery as unverified until the host decision and header observation exist.

**Handoff and risk:** hand off a restrictive, locally enforced policy and repeatable browser evidence. Main risks are an overlooked resource, a header applied to only one route, and mistaken claims that CSP secures demo passwords or is active on an unspecified production host. Browser regression, header inspection, and a separate deployment decision contain those risks. No backend, identity provider, real session, or production hosting service is selected in this milestone.

## Execution-planning map

### WP-09 — Remove the catalog's `blob:` image requirement

- **Trace/outcome:** `OUT-01`, `SC-02` → M4 → `WP-09` → catalog loads and validates local assets under `img-src 'self'`.
- **Scope:** replace the temporary blob decode path in `main.js` with same-origin image validation that preserves the existing visible catalog/failure behavior and image loading. Keep JSON validation and category filtering intact.
- **Exclusions:** changing the course fixture schema, adding remote images, weakening the catalog's failure state, or changing account behavior.
- **Dependencies:** M3 accepted catalog behavior (**preservation prerequisite**). No dependency on `WP-10`; work can be developed before the header is activated.
- **Interfaces:** `data/course-catalog.json` and `/assets/*` → browser image verification → catalog render or existing failure message. Retire the `URL.createObjectURL`/`blob:` image path.
- **Fixture/replacement:** local JSON and assets remain the accepted demo fixture; backend replacement is not applicable within Project v4.
- **Evidence/handoff:** browser evidence for valid and missing/invalid assets, all tabs, image rendering, and no `blob:` image load. Handoff a catalog path consumable by `WP-10` with `img-src 'self'`.
- **Trigger:** if same-origin validation cannot retain the accepted failure behavior, revise the implementation approach before enforcing the narrower policy.

### WP-10 — Enforce and verify the local CSP header

- **Trace/outcome:** `OUT-01`, `DEL-01`, `SC-01`–`SC-03` → M4 → `WP-10` → response-header enforcement and browser regression evidence.
- **Scope:** set a restrictive CSP response header on all three HTML routes in the supported local HTTP server; define the exact policy from current resource needs, including same-origin script, style, image, and fetch access; verify header delivery, absence of unexpected violations, and accepted flows on desktop/mobile. Test the real server response rather than only injecting a policy in Playwright.
- **Exclusions:** claiming production deployment, adding a new host, changing the demo account trust model, or replacing browser storage with an unapproved auth service.
- **Dependencies:** `WP-09` (**interface/sequence**: no catalog `blob:` requirement); M3 accepted flows (**regression baseline**).
- **Interfaces:** HTTP HTML response headers → browser CSP enforcement → existing local scripts, styles, images, JSON, and form interactions. Error and redirect behavior must be inspected where the local server emits them.
- **Fixture/replacement:** not applicable; use fresh browser contexts and the accepted demo fixtures.
- **Evidence/handoff:** raw header observation per HTML route, exact policy text, browser console/CSP violation record, positive and negative flow results, viewport and browser version, and code commit. Handoff local CSP enforcement; production activation requires a separately selected delivery target and live header check.
- **Trigger:** if the intended delivery environment is named, map the same policy to that environment and add deployment verification before claiming production CSP. If the policy blocks accepted behavior, repair or document the narrow allowance and rerun the gate.

**Dependency map:** M3 → `WP-09` → `WP-10`; M3 → `WP-10` for regression baseline. No parallel implementation dependency is required. Production header activation depends on a delivery-target decision outside the current accepted stack.
