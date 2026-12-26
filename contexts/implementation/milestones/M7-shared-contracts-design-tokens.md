# M7 — Shared browser contracts and CSS design tokens

| Metadata | Value |
| --- | --- |
| Status | `achieved`; [M7 closure](../../../checkpoints/M7-CLOSURE-001.md), `WP20`–`WP23` approved |
| Source code commit | `a1342b0e8d642b616a95d91d882471a33991dbb0` (closure); planning baseline `60b42ae0b12a82ba8c3efa1a7aefb9796445c813` |
| Source of intent | User request to record and fix the verified duplication and hardcoded colors; [Project v8](../../project/project-v8.md) and [Stack v7](../../stack/stack-v7.md) remain the accepted product and technology baseline |
| Predecessor | [M6 closure](../../../checkpoints/M6-CLOSURE-001.md); preserve the accepted M1–M6 behavior |

## Closure

The [M7 gate](../../../checkpoints/M7-CLOSURE-001.md) passed with all four handoffs approved. D-18 is confirmed at 768px. The planning sections below retain the original baseline and scope.

## Claim discipline and target product

`user-intent`: M7 removes the verified repeated browser constants/validators and introduces shared CSS color tokens without changing the current design or user workflows. This is a maintainability milestone, not a new product capability or a change to the Project v8 / Stack v7 scope. Its trace is the user request plus preservation of `OUT-01`–`OUT-03` and `SC-01`–`SC-13` from Project v8.

`documented`: Project v8 / Stack v7 define the existing three-page website, local demo account, Google server session, newsletter, course catalog, error page, responsive presentation, and browser/Node stack. M6 closure establishes the current accepted server and CSP baseline. No new package, service, build step, data store, authentication policy, or deployment target is selected by M7.

`observed` at the source commit above:

| Concern | Repository evidence | M7 treatment |
| --- | --- | --- |
| Demo email validation | The same regex is in `login/login.js`, `register/register.js`, and `demo-state.js`. | Use one browser-side validator with the same accepted/rejected values and trimming behavior at each call site. |
| Newsletter email validation | `beranda/beranda.js` uses a different, stricter validator and HTML validity check. | Preserve this contract; do not fold it into the demo validator without separate evidence and an explicit behavior decision. |
| Server session status | `account-auth.js` and `header.js` repeat the same no-cache `/api/session` fetch, response check, boolean shape check, and error behavior. | Share the retrieval contract; preserve call timing, error UI, Google precedence, and Logout verification. |
| Demo storage key | `demo-state.js` exports `accountKey`; `register/register.js` repeats its string value. | Consume the exported key; keep the stored schema and existing browser data readable. |
| Header breakpoint | `header.js` uses `(min-width: 48rem)`; CSS uses `768px` / `767px` in `styles.css`, `beranda/beranda.css`, and `error.css`. | Establish and verify one consistent threshold convention for the header. The current units normally align but are not a literal shared constant. |
| CSS colors | `styles.css` has 44 hex occurrences; `beranda/beranda.css` has 65, for 109 occurrences across those two files. Neither declares color custom properties. `beranda.css` uses `var(--mobile-order)` for layout, not a color token. | Introduce semantic color tokens and migrate existing declarations while preserving their rendered values and cascade. The count excludes `error.css`, SVGs, `rgba()` and other color syntaxes. |

The project is `existing-code`: browser flows, localStorage records, server session responses, page routes, CSS cascade, and M6 CSP are already accepted interfaces. All existing stored demo accounts and newsletter entries must remain usable. The current design, including distinct shades that serve different roles, is the visual baseline; the six example tokens from the review are a starting vocabulary, not an instruction to recolor every declaration to six values.

## Architecture overview and decisions

Browser modules can share pure demo validation and storage contracts, while session retrieval remains a browser-side adapter around the existing `/api/session` endpoint. This does not move trust from the server to the browser or alter the demo/Google boundary. The stylesheet loaded first (`styles.css`) can own global color tokens consumed by `beranda/beranda.css`; page-specific tokens or aliases may live with their component where needed. CSS media queries and JavaScript media queries need a documented matching threshold and boundary verification. The exact helper names, token names beyond meaningful roles, and test file layout are ticket-local choices.

| ID | Status | Decision and evidence | Affects / revisit trigger |
| --- | --- | --- | --- |
| D-16 | confirmed for M7 planning | Share the identical demo validator, account key, and server-session retrieval contract across their present consumers; retain existing inputs, storage format, response handling, and error semantics. Evidence: source files above and accepted M2/M4/M6 flows. | `M7-P1`; revisit if demo validation requirements, storage version, or `/api/session` contract changes. |
| D-17 | confirmed for M7 planning | Introduce semantic CSS color tokens with exact existing color values as the migration baseline. Preserve component-specific variants and CSS load order; avoid changing the visual design as part of deduplication. Evidence: the 109-occurrence inventory and page stylesheet links. | `M7-P2`; revisit if visual requirements or theming scope changes. |
| D-18 | confirmed at 768px | Make the header breakpoint agree across JavaScript and CSS at the 768px boundary and verify behavior on both sides. Choose the precise representation during `M7-P1` design after inspecting browser behavior; a CSS custom property is not assumed to drive a media-query condition. | `M7-P1` and gate; revisit if root font sizing, responsive design, or supported browsers change. |

Existing D-02/D-03 (demo), D-10 (two login paths), D-11 (local CSP), D-12 (format/lint), and D-15 (shared header) continue to govern M7. M7 does not supersede them.

## Milestone outcome, sequence, and gate

**Outcome:** duplicate browser contracts have one authoritative implementation; both primary stylesheets use a documented color token system; account behavior, responsive header, and rendered colors remain equivalent to the M6 baseline.

**Entry:** M6 closure and source commit above are the baseline; accepted Project v8 / Stack v7, repository `package.json`, and `.prettierignore` define the code discipline. No external service or fixture replacement is needed.

**Sequence:** `M7-P1` and `M7-P2` are parallel-safe because they touch separate JS and CSS contracts. Both must pass the combined M7 gate. There is no hard dependency between them. If implementation reveals a shared header/CSS interface change, update this graph before creating dependent tickets.

**Exit gate:** review the diff and evidence for both packages, then run `npm run format:check` and `npm run lint` under the committed configuration, plus focused browser/HTTP regressions on the local application server. At 767px, 768px, and representative mobile/desktop widths, verify Public and Logged in header visibility, menu/avatar behavior, and computed color equivalence at representative elements and states. Exercise Register/Login valid and invalid input, existing demo record compatibility, Google session state/Logout including session failure handling, newsletter validation, course interactions, and document error pages as affected. Confirm CSP remains enforced without new violations. A failed check returns to the affected package; M7 is not achieved until the gate passes.

**Handoff:** accepted shared contracts and token inventory become the source for later UI work. No production host verification is claimed by this milestone; the M6 local-server scope remains unchanged.

## Execution-planning map

The packages below are candidates for ticket-set creation, not approved tickets or estimates.

### M7-P1 — Shared browser contracts and breakpoint consistency

- **Trace:** user M7 request; Project v8 `OUT-01`–`OUT-03` / preservation of `SC-02`, `SC-03`, `SC-05`–`SC-07`, `SC-13` → M7 → `M7-P1` → demo/session/header regression evidence.
- **Bounded outcome:** one authoritative implementation for the duplicated demo email validator, exported account storage key, and session retrieval; the header's JavaScript and CSS breakpoint thresholds agree and have boundary evidence.
- **Scope / exclusions:** update their current consumers only. Preserve newsletter's separate validation contract, the `localStorage` schema, server API, authentication trust, Google integration, and error messages. Do not introduce a new state store or library.
- **Dependencies:** M6 closure (`preservation/verification prerequisite`); no dependency on `M7-P2` (`parallel-safe`).
- **Interfaces:** browser ES module imports, `localStorage` account key/record, `/api/session` response and no-cache fetch, header media query and responsive CSS. Preserve Register/Login, header, Logout, and error-state behavior.
- **Fixture/backend replacement:** not applicable; existing demo data and server session endpoint remain the same contracts.
- **Evidence:** source search finds the shared validator/key/session contract rather than repeated implementations; focused validation input cases, saved demo-account compatibility, session success/failure/Logout checks, and 767px/768px header checks pass; no CSP violation from new imports.
- **Handoff / trigger:** provide stable module exports and breakpoint convention to later work. If the newsletter validator must be unified or media-query unit choice changes behavior, record that decision before implementing it.

### M7-P2 — Semantic CSS color tokens

- **Trace:** user M7 request; Project v8 `OUT-01`–`OUT-03` / preservation of `SC-01`, `SC-02`, `SC-04`, `SC-10`, `SC-13` → M7 → `M7-P2` → token inventory and visual-equivalence evidence.
- **Bounded outcome:** a documented global token vocabulary for shared color roles and migration of repeated values across `styles.css` and `beranda/beranda.css`, with component variants where the current design requires them.
- **Scope / exclusions:** preserve exact color values, cascade, hover/focus/error states, and stylesheet load order. Do not recolor SVGs, images, or `error.css` merely to drive the 109-count downward; include other files only when a shared role and visual proof justify it. No theme redesign.
- **Dependencies:** M6 closure (`preservation/verification prerequisite`); no dependency on `M7-P1` (`parallel-safe`).
- **Interfaces:** CSS custom properties consumed by the two primary stylesheets; pages load `styles.css` before `beranda.css`. Preserve rendered colors on Beranda, Login, Register, and affected error/header states.
- **Fixture/backend replacement:** not applicable.
- **Evidence:** token inventory maps migrated literals to their original values and role; computed styles or screenshot comparison at representative desktop/mobile, Public/Logged in, hover/focus/error states shows no unintended visual changes; format check passes. The 44/65 baseline is a measurement, not a required target count of zero.
- **Handoff / trigger:** provide token names and usage guidance for later styling. If a value cannot be represented without changing appearance, retain the literal and document why rather than forcing a mismatched token.

### Dependency and fixture map

```text
M6 closure ──preservation/verification──> M7-P1 ──> M7 gate
M6 closure ──preservation/verification──> M7-P2 ──> M7 gate
M7-P1  <──parallel-safe──>  M7-P2
```

No new fixture or backend replacement point applies. The existing demo record, `/api/session`, JSON catalog, and newsletter storage are preservation baselines.

## Readiness and change triggers

| Area | Result |
| --- | --- |
| Target / source | Complete: explicit user M7 maintainability request; Project v8 and Stack v7 remain the accepted product and stack baseline. |
| Source reconciliation | Complete for planning at the bound code commit; 109 CSS hex occurrences were counted as occurrences, and the newsletter validator was identified as a separate contract. |
| Architecture / sequence | Complete for candidate tickets: D-16/D-17 set boundaries; D-18 records the breakpoint convention to finalize during `M7-P1` design without blocking package ordering. |
| Verification | Complete for planning: existing M6 local-server and UI acceptance are the preservation basis. |
| Implementation Context | `ready` for M7 candidate ticket generation. |
| Ticket generation | `ready` for `M7-P1` and `M7-P2` as parallel-safe candidates; tickets must bind to the then-current source commit and carry the exact checks above. |

Reassess this context if source code changes materially before ticket creation, if Project/Stack context changes, or if a shared validator/token proposal changes accepted behavior. Production host, new theming, and a unified newsletter/demo email policy remain outside M7.
