# M3-WP06 visual comparison packet — owner decision pending

- Code repository: `https://github.com/mission-fsd-22/videobelajar.git`
- Corrected code commit: `df2905abcef5330f420ec4f64e680a9cee997923`
- WP-05 baseline code commit: `c421e9f49b7677e0bc903b70dbaf15b491b99194`
- WP-05 baseline artifact commit: `17f5c8f8750a5067b47bf2e86bd9c0299b025464`
- Current [Playwright report](report.json): 16/16 scenarios passed; 20/20 images present. Command: `$env:M3_OUTPUT_DIR='C:\Workspace\videobelajar_artifacts\evidence\m3-wp06-go-001-final'; npm run test:m3` (exit 0). Node v24.19.0, Playwright Test 1.66.1, Chrome 159.0.8154.113, origin `http://127.0.0.1:4173`.
- Website capture viewports: desktop 1440 × 900, mobile 390 × 844. Reference sizes below are export image sizes, **not** Figma viewport sizes. Content regions were compared after scaling; Safari status/address bars in the mobile references were excluded. Default `Semua Kelas` and clean Public/empty forms are the comparison states unless noted.

## Six-reference manifest and paired views

| Reference in code repository (export dimensions) | WP-05 capture, artifact commit above (blob SHA) | Final current capture |
| --- | --- | --- |
| `docs/requirement/masuk-desktop.png` (2880 × 2048) | [Login desktop](../m3-wp05-go-001/login-desktop.png) `dd7c106aaecb18975e436cf73aec7918f3d172c9` | [Login desktop](login-desktop.png) |
| `docs/requirement/masuk-mobile.png` (719 × 1600) | [Login mobile](../m3-wp05-go-001/login-mobile.png) `87a5160ef850f50aa79be8a5d5e0fdd35054ab62` | [Login mobile](login-mobile.png) |
| `docs/requirement/register-desktop.png` (2880 × 2202) | [Register desktop](../m3-wp05-go-001/register-desktop.png) `0a9286a3e0b82b87420059958563532fa2db6742` | [Register desktop](register-desktop.png) |
| `docs/requirement/register-mobile.png` (720 × 2204) | [Register mobile](../m3-wp05-go-001/register-mobile.png) `a16af10417441a4be335a9ec1ab6692114d50dd0` | [Register mobile](register-mobile.png) |
| `docs/requirement/beranda-desktop.png` (1440 × 3088) | [Logged in desktop](../m3-wp05-go-001/beranda-logged-in-desktop.png) `f06444ead7f568b42e3e9772f24a8368ffb67b8f` | [Logged in desktop](beranda-logged-in-desktop.png) |
| `docs/requirement/beranda-mobile.png` (1152 × 9573) | [Logged in mobile](../m3-wp05-go-001/beranda-logged-in-mobile.png) `39892e4d8b33183efe6c0eb42c316e5d2943849a` | [Logged in mobile](beranda-logged-in-mobile.png) |

All six reference files resolve in the code repository at the corrected commit. The WP-05 objects resolve at the stated artifact commit and remain immutable before images. The four account views pair empty forms with empty forms. The two Beranda references pair with Logged in views; [Public desktop](beranda-public-desktop.png) and [Public mobile](beranda-public-mobile.png) were compared for content only, with their approved distinct header behavior checked separately. The fixture is `data/course-catalog.json`; nine default cards, desktop cover sequence `03,01,02 / 04,05,06 / 07,08,10`, mobile sequence `02,01,03 / 05,06,04 / 10,08,07`, and asset slots were inspected. Category-filter captures and scenario results are in the same report.

## Finding matrix

| ID | Page / viewport / state | Classification and observation | Disposition and proof | Owner decision |
| --- | --- | --- | --- | --- |
| `F-06-01` | Beranda / desktop / Logged in | **Material component presence.** Reference has “Kategori” text before avatar; WP-05 capture omitted it. | **Corrected.** `index.html` `#header-category`, `main.js` state binding, `styles.css` desktop/mobile composition. The label is display text, with no new deferred action. [Before](../m3-wp05-go-001/beranda-logged-in-desktop.png) → [after](beranda-logged-in-desktop.png); `flow-desktop` passed. | Not needed for correction |
| `F-06-02` | Beranda / desktop / default cards | **Material asset crop and spacing.** WP-05 desktop covers were taller than the reference's wide slots, extending each card row. The nine covers and instructor avatars occupied the correct slots and order. | **Corrected.** `styles.css` `.course-cover` desktop aspect ratio changed from `310/193` to `16/9`; mobile square crop stays in its own rule. [Before](../m3-wp05-go-001/beranda-logged-in-desktop.png) → [after](beranda-logged-in-desktop.png); `flow-desktop`, `public-desktop`, selected filter and catalog failure scenarios passed. | Not needed for correction |
| `F-06-03` / `D-05-01` | Beranda / mobile / Logged in | **Approved state exception.** Reference shows menu icon; current capture shows avatar. | **Keep approved behavior.** M2-WP04 CK clarification explicitly requires the Logged in mobile avatar as display only; [current capture](beranda-logged-in-mobile.png). [Public mobile](beranda-public-mobile.png) retains the menu and Login/Register choices. | Previously decided in M2 clarification |
| `F-06-04` / `D-05-02` | Beranda / mobile / footer | **Reference content inconsistency.** Mobile reference repeats “Perusahaan” in the first two footer groups; desktop reference and current website use “Kategori”, “Perusahaan”, “Komunitas”. | **Keep coherent labels.** [Current mobile](beranda-logged-in-mobile.png) and [desktop](beranda-logged-in-desktop.png); no duplicate category branch added. | Previously accepted content structure; verify in final review |
| `F-06-05` | Register / desktop / empty | **Approved field exception.** Reference omits “Jenis Kelamin”; current desktop form includes it after E-Mail. | **Keep required field** on both sizes per D-07; [desktop](register-desktop.png), [mobile](register-mobile.png), `flow-desktop` and `flow-mobile` passed. | Previously decided in D-07 |
| `F-06-06` | Login/Register/Beranda / desktop and mobile | **Minor typography and spacing.** Reference letterforms appear rounder than the local Arial rendering; some headline, card text, and form spacing differ modestly after content scaling. All required text remains readable, sections retain hierarchy and order, colors/controls remain recognizable, and no content is clipped. Exact font/layer values and source viewport are unavailable. | **Present for explicit acceptance or rejection.** [Six pairs above](#six-reference-manifest-and-paired-views) and current captures show the residual. No unsupported pixel-equivalence claim or external font/provider was added. | **Pending** |

No further material component, asset-slot, section/card-order, color, responsive-composition, or readability shortfall was found in the six comparisons. The current result also includes clean Public, empty Login/Register, successful Register/Login, filter, invalid/failed catalog, denied storage and restart scenarios. The header correction does not turn the avatar or Kategori label into a control. No API, backend account, seed, or deferred action was introduced.

## Owner decision and M3 gate

The requirement owner must explicitly **accept or reject** the residual `F-06-06` typography/spacing differences and confirm the `F-06-04` footer disposition. Until that response is recorded, `AC-06-04` remains open and M3 is **not achieved**. A rejection should identify the visible element to correct; the corrected route and affected scenarios then require another current-commit capture. This packet is the review input, not an agent-issued product acceptance.
