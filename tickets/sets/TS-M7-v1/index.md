# TS-M7-v1 — Shared browser contracts and color tokens

- Status: `ready`; artifact revision 1; selected milestone M7, packages `M7-P1` and `M7-P2`.
- Code repository / planning source commit: `https://github.com/mission-fsd-22/videobelajar.git` / `60b42ae0b12a82ba8c3efa1a7aefb9796445c813` (clean code tree). Artifact repository: `https://github.com/mission-fsd-22/videobelajar_artifacts.git`.
- Authority: [Project v8](../../../contexts/project/project-v8.md) `OUT-01`–`OUT-03`, `SC-01`–`SC-13`; [Stack v7](../../../contexts/stack/stack-v7.md) and [tool selection](../../../contexts/stack/supporting-stack-v7.md#formatting-and-linting-selection); [Implementation index](../../../contexts/implementation/index.md), [M7 contract and D-16–D-18](../../../contexts/implementation/milestones/M7-shared-contracts-design-tokens.md), [execution map](../../../contexts/implementation/milestones-v2.md), [visual rules](../../../contexts/implementation/visual-rules.md), and [M6 closure](../../../checkpoints/M6-CLOSURE-001.md).
- Accepted predecessor: M6 closure `H-M6-10`, enforced CSP and M1–M5 behavior on the local server. Project/Stack pair predates M6 but is still the current ready pair selected by the root context index; M7/closure bind the current code commit. No material code change was found after that commit.
- Pre-write artifact status: clean index and tracked tree; untracked `error-page-preview.png`, `evidence/m4-wp13-go-001/`, and `evidence/m4-wp13-static-checks/` inventoried and excluded. Reserved paths: this index, `tickets/M7-WP/M7-WP20.md` through `M7-WP23.md`, and their four `tickets/by-id/` locators.

| Batch | Ticket / implementation owner | State | Direct dependency | Parallel-safe work |
| --- | --- | --- | --- | --- |
| A | [M7-WP20 — demo contract](../../M7-WP/M7-WP20.md) | `approved` | M6 preservation baseline | WP21, WP23 |
| A | [M7-WP21 — session reader](../../M7-WP/M7-WP21.md) | `approved` | M6 preservation baseline | WP20, WP23 |
| A | [M7-WP23 — color tokens](../../M7-WP/M7-WP23.md) | `awaiting_review` | M6 preservation baseline | WP20, WP21 |
| B | [M7-WP22 — header threshold](../../M7-WP/M7-WP22.md) | `approved` | WP21 accepted `H-M7-21` because both edit `header.js` | WP20, WP23 |

`WP20` owns demo email validation and the account key in one existing demo module; the same account-record invariant and Register/Login flow supply one proof boundary. `WP21` owns the no-cache server-session reader across account pages and header. `WP22` owns the separate responsive header threshold, after WP21's `header.js` edit; its additional cost is viewport-boundary observation. `WP23` owns the CSS color vocabulary and migration; its additional cost is a color inventory and computed-style comparison. These are distinct demo-storage, server-session, responsive-UI, and style-cascade outcomes. The smallest valid owner for each is its listed ticket; consumers import or use that owner's output instead of repeating implementation. No separate setup ticket is justified: committed Prettier/ESLint configuration already supplies both checks. Each code ticket runs `npm run format:check`; each JS ticket also runs `npm run lint`; WP23 runs the project lint gate but does not claim CSS linting.

## Entrypoint, endpoint, activation, and handoffs

| Use path | Planned production chain and observable endpoint | Activation / handoff |
| --- | --- | --- |
| `UP-M7-20` | Register submit and Login submit plus `readAccount()` → `demo-state.js` shared email predicate and `accountKey` → same version-1 localStorage account, validation messages, and demo login result | `active-in-this-ticket`; `H-M7-20` to M7 gate: export names/contract, record compatibility and scenarios |
| `UP-M7-21` | Account guard/credential and shared header resolve/Logout → browser session reader → no-cache `/api/session` boolean or thrown session error → existing form/header/Logout states | `active-in-this-ticket`; `H-M7-21` to WP22 (accepted `header.js` baseline) and M7 gate |
| `UP-M7-22` | Browser page with shared header → `header.js` media query and CSS header rules → Public/Logged in navigation state at width boundary | `active-in-this-ticket`; `H-M7-22` to M7 gate: chosen threshold, 767/768 observations |
| `UP-M7-23` | Server pages load `styles.css` before `beranda/beranda.css` → global/role-specific CSS custom properties → computed colors on Beranda, Login, Register and affected header/error states | `active-in-this-ticket`; `H-M7-23` to M7 gate: token inventory and current observations |

All four handoffs are committed code/evidence baselines, not new runtime services. Each records code commit, owner, contract or token/threshold map, scenarios, observations, and evidence paths. Runtime data remains the version-1 account record or `{authenticated: boolean}` session response; no inter-ticket data transport is added. No preparation-only artifact or dormant fallback is planned. M7 gate consumes all four handoffs; later UI work may consume their accepted exports/tokens after approval.

## Reuse decisions

| ID | Decision, evidence, owner and consumers |
| --- | --- |
| `RD-M7-01` | `extract-shared`: identical demo regex in `login/login.js`, `register/register.js`, `demo-state.js` has the same string predicate. WP20 owns one browser predicate; three current consumers use it. Callers keep their existing trim/empty handling and messages. `beranda/beranda.js` newsletter validation stays local: HTML validity, normalization and storage policy differ. |
| `RD-M7-02` | `reuse-existing`: `demo-state.js` already exports `accountKey`; WP20 changes Register to consume it. The version-1 schema/key and existing browser data remain readable. |
| `RD-M7-03` | `extract-shared`: `account-auth.js` and `header.js` duplicate the same no-cache fetch, `response.ok`, JSON boolean check, and `Error('session')`. WP21 owns one browser reader; both current consumers preserve their own timing and UI/error handling. Server issuance stays in `server/app.mjs`. |
| `RD-M7-04` | `keep-local`: header `matchMedia` and CSS media queries need a documented matching 768px threshold, not a speculative runtime CSS variable or new global registry. WP22 owns the header convention and boundary proof. |
| `RD-M7-05` | `extract-shared` for shared color roles, `keep-local` for distinct component shades: WP23 owns global tokens in the first-loaded `styles.css`, with scoped variants in `beranda.css` only where roles differ. Values and cascade remain exact; neither file becomes a theme engine. |
| `RD-M7-06` | `reuse-existing`: committed Prettier 3.10.3 and ESLint 10.17.0 commands/configuration. No configuration producer or new lint severity. `.prettierignore` remains the accepted legacy scope, so an affected ignored file is documented and checked separately only when its source contract requires it. |

## Gate and planning findings

After all four tickets have accepted handoffs, M7 gate reviews their combined diff and fresh local-server observations at the gate code revision: `npm run format:check`, `npm run lint`, focused browser/HTTP regression, 767px/768px and representative mobile/desktop Public/Logged in header, representative computed colors/states, Register/Login valid/invalid and saved demo record, Google session failure/Logout, newsletter, course and document-error pages as affected, and enforced CSP with no new violations. Current captures are required for changed behavior/colors; immutable M6 and Figma evidence may serve only as comparison baselines and must be cited by artifact commit/path/blob when reused. A harness should capture current observations without regenerating unchanged baseline images. This gate is a milestone review, not a fifth implementation ticket.

Scoped security readiness IDs and UI bindings are in the owning tickets. No SQL change, production host selection, new authentication policy, or new visual theme is authorized. If sharing changes demo acceptance, `/api/session` response semantics, newsletter policy, CSS color values, or header behavior beyond the accepted threshold convention, stop the affected ticket and refresh M7 planning. `WP20`, `WP21`, and `WP23` are next eligible for GO; `WP22` follows approved WP21 output. Ticket creation confers no GO/CK approval.
