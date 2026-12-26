# M7-WP23 color inventory

Code repository: `https://github.com/mission-fsd-22/videobelajar.git`; reviewed code commit: `a1342b0e8d642b616a95d91d882471a33991dbb0`; original value source commit: `6a604b29f872af121668f0f73e4667dec1b2c683`.

The shared token owner is `styles.css :root`. Each entry gives the exact pre-migration value and every migrated declaration. White surface and white foreground are separate semantic roles even though both currently resolve to `#fff`.

| Token | Role / exact original value | Migrated declarations |
| --- | --- | --- |
| `--color-text-primary` | text primary; `#222325` | 4 uses; [detail](#token-text-primary) |
| `--color-page` | page; `#fffdf4` | 1 uses; [detail](#token-page) |
| `--color-surface` | surface; `#fff` | 16 uses; [detail](#token-surface) |
| `--color-text-on-action` | text on action; `#fff` | 6 uses; [detail](#token-text-on-action) |
| `--color-focus` | focus; `#1c7f32` | 1 uses; [detail](#token-focus) |
| `--color-border-soft` | border soft; `#e8e8e8` | 4 uses; [detail](#token-border-soft) |
| `--color-border-input-soft` | border input soft; `#e9e9ee` | 1 uses; [detail](#token-border-input-soft) |
| `--color-text-muted` | text muted; `#777` | 8 uses; [detail](#token-text-muted) |
| `--color-text-subtle` | text subtle; `#62666f` | 3 uses; [detail](#token-text-subtle) |
| `--color-required` | required; `#f44336` | 1 uses; [detail](#token-required) |
| `--color-border-input` | border input; `#dfe0e4` | 3 uses; [detail](#token-border-input) |
| `--color-phone-code` | phone code; `#f4f4f8` | 1 uses; [detail](#token-phone-code) |
| `--color-status-error-border` | status error border; `#f0b6b6` | 1 uses; [detail](#token-status-error-border) |
| `--color-status-error-surface` | status error surface; `#fff2f2` | 2 uses; [detail](#token-status-error-surface) |
| `--color-status-error-text` | status error text; `#a52222` | 2 uses; [detail](#token-status-error-text) |
| `--color-status-success-border` | status success border; `#a8dda9` | 1 uses; [detail](#token-status-success-border) |
| `--color-status-success-surface` | status success surface; `#effaee` | 1 uses; [detail](#token-status-success-surface) |
| `--color-status-success-text` | status success text; `#216b2b` | 1 uses; [detail](#token-status-success-text) |
| `--color-status-loading-border` | status loading border; `#d8e4d4` | 1 uses; [detail](#token-status-loading-border) |
| `--color-status-loading-surface` | status loading surface; `#f5faf4` | 1 uses; [detail](#token-status-loading-surface) |
| `--color-status-loading-text` | status loading text; `#345b39` | 1 uses; [detail](#token-status-loading-text) |
| `--color-action` | action; `#3ecb4e` | 9 uses; [detail](#token-action) |
| `--color-action-text` | action text; `#259b36` | 2 uses; [detail](#token-action-text) |
| `--color-border-invalid` | border invalid; `#c93434` | 1 uses; [detail](#token-border-invalid) |
| `--color-action-hover` | action hover; `#33b844` | 1 uses; [detail](#token-action-hover) |
| `--color-action-secondary-surface` | action secondary surface; `#e5f9e1` | 2 uses; [detail](#token-action-secondary-surface) |
| `--color-action-secondary-text` | action secondary text; `#33bd43` | 1 uses; [detail](#token-action-secondary-text) |
| `--color-action-secondary-hover` | action secondary hover; `#d9f5d5` | 1 uses; [detail](#token-action-secondary-hover) |
| `--color-divider` | divider; `#ececec` | 1 uses; [detail](#token-divider) |
| `--color-border-google` | border google; `#e9e9e9` | 1 uses; [detail](#token-border-google) |
| `--color-text-google` | text google; `#545965` | 1 uses; [detail](#token-text-google) |
| `--color-catalog-accent` | catalog accent; `#f36d26` | 4 uses; [detail](#token-catalog-accent) |

## Migrated declarations

### Token text-primary

- `styles.css:35` :root / color: var(--color-text-primary)
- `styles.css:170` .form-field input, .form-field select / color: var(--color-text-primary)
- `beranda/beranda.css:64` .category-dropdown .category-choice[aria-current='true'], .category-dropdown .category-choice:hover, .category-dropdown .category-choice:focus-visible / color: var(--color-text-primary)
- `beranda/beranda.css:571` .footer-group .category-choice[aria-current='true'] / color: var(--color-text-primary)

### Token page

- `styles.css:36` :root / background: var(--color-page)

### Token surface

- `styles.css:77` .site-header / background: var(--color-surface)
- `styles.css:130` .account-card / background: var(--color-surface)
- `styles.css:169` .form-field input, .form-field select / background: var(--color-surface)
- `styles.css:213` .phone-code / background: var(--color-surface)
- `styles.css:282` .auth-retry / background: var(--color-surface)
- `styles.css:350` .account-google / background: var(--color-surface)
- `beranda/beranda.css:34` .category-dropdown / background: var(--color-surface)
- `beranda/beranda.css:49` .category-dropdown .category-choice / background: var(--color-surface)
- `beranda/beranda.css:95` .register-link / background: var(--color-surface)
- `beranda/beranda.css:129` .account-dropdown / background: var(--color-surface)
- `beranda/beranda.css:140` .account-dropdown button / background: var(--color-surface)
- `beranda/beranda.css:294` .course-card / background: var(--color-surface)
- `beranda/beranda.css:486` .newsletter-form / background: var(--color-surface)
- `beranda/beranda.css:495` .newsletter-form input / background: var(--color-surface)
- `beranda/beranda.css:514` .site-footer / background: var(--color-surface)
- `beranda/beranda.css:629` .public-links / background: var(--color-surface)

### Token text-on-action

- `styles.css:316` .account-primary / color: var(--color-text-on-action)
- `beranda/beranda.css:91` .login-link / color: var(--color-text-on-action)
- `beranda/beranda.css:178` .hero, .newsletter / color: var(--color-text-on-action)
- `beranda/beranda.css:222` .hero-action / color: var(--color-text-on-action)
- `beranda/beranda.css:502` .newsletter-form button / color: var(--color-text-on-action)
- `beranda/beranda.css:510` .newsletter-feedback / color: var(--color-text-on-action)

### Token focus

- `styles.css:73` :focus-visible / outline: 3px solid var(--color-focus)

### Token border-soft

- `styles.css:78` .site-header / border-bottom: 1px solid var(--color-border-soft)
- `beranda/beranda.css:106` .demo-avatar / border: 1px solid var(--color-border-soft)
- `beranda/beranda.css:127` .account-dropdown / border: 1px solid var(--color-border-soft)
- `beranda/beranda.css:581` .footer-bottom / border-top: 1px solid var(--color-border-soft)

### Token border-input-soft

- `styles.css:128` .account-card / border: 1px solid var(--color-border-input-soft)

### Token text-muted

- `styles.css:144` .account-heading p / color: var(--color-text-muted)
- `beranda/beranda.css:8` .header-category / color: var(--color-text-muted)
- `beranda/beranda.css:238` .catalog-intro / color: var(--color-text-muted)
- `beranda/beranda.css:363` .detail-instructor span / color: var(--color-text-muted)
- `beranda/beranda.css:422` .course-instructor span / color: var(--color-text-muted)
- `beranda/beranda.css:445` .rating-value / color: var(--color-text-muted)
- `beranda/beranda.css:559` .footer-group ul / color: var(--color-text-muted)
- `beranda/beranda.css:582` .footer-bottom / color: var(--color-text-muted)

### Token text-subtle

- `styles.css:157` .form-field label / color: var(--color-text-subtle)
- `styles.css:232` .deferred-row / color: var(--color-text-subtle)
- `styles.css:337` .account-divider / color: var(--color-text-subtle)

### Token required

- `styles.css:161` .required-mark / color: var(--color-required)

### Token border-input

- `styles.css:167` .form-field input, .form-field select / border: 1px solid var(--color-border-input)
- `styles.css:211` .phone-code / border: 1px solid var(--color-border-input)
- `styles.css:222` .phone-code img:first-child / border-right: 1px solid var(--color-border-input)

### Token phone-code

- `styles.css:220` .phone-code img:first-child / background: var(--color-phone-code)

### Token status-error-border

- `styles.css:249` .account-feedback[data-state='error'] / border: 1px solid var(--color-status-error-border)

### Token status-error-surface

- `styles.css:250` .account-feedback[data-state='error'] / background: var(--color-status-error-surface)
- `beranda/beranda.css:154` .session-feedback / background: var(--color-status-error-surface)

### Token status-error-text

- `styles.css:251` .account-feedback[data-state='error'] / color: var(--color-status-error-text)
- `beranda/beranda.css:153` .session-feedback / color: var(--color-status-error-text)

### Token status-success-border

- `styles.css:254` .account-feedback[data-state='success'] / border: 1px solid var(--color-status-success-border)

### Token status-success-surface

- `styles.css:255` .account-feedback[data-state='success'] / background: var(--color-status-success-surface)

### Token status-success-text

- `styles.css:256` .account-feedback[data-state='success'] / color: var(--color-status-success-text)

### Token status-loading-border

- `styles.css:259` .account-feedback[data-state='loading'] / border: 1px solid var(--color-status-loading-border)

### Token status-loading-surface

- `styles.css:260` .account-feedback[data-state='loading'] / background: var(--color-status-loading-surface)

### Token status-loading-text

- `styles.css:261` .account-feedback[data-state='loading'] / color: var(--color-status-loading-text)

### Token action

- `styles.css:280` .auth-retry / border: 1px solid var(--color-action)
- `styles.css:314` .account-primary / border: 1px solid var(--color-action)
- `styles.css:315` .account-primary / background: var(--color-action)
- `beranda/beranda.css:89` .login-link / border: 1px solid var(--color-action)
- `beranda/beranda.css:90` .login-link / background: var(--color-action)
- `beranda/beranda.css:94` .register-link / border: 1px solid var(--color-action)
- `beranda/beranda.css:221` .hero-action / background: var(--color-action)
- `beranda/beranda.css:372` .detail-summary strong / color: var(--color-action)
- `beranda/beranda.css:451` .course-price / color: var(--color-action)

### Token action-text

- `styles.css:283` .auth-retry / color: var(--color-action-text)
- `beranda/beranda.css:96` .register-link / color: var(--color-action-text)

### Token border-invalid

- `styles.css:292` .form-field [aria-invalid='true'] / border-color: var(--color-border-invalid)

### Token action-hover

- `styles.css:323` .account-primary[type='submit']:hover / background: var(--color-action-hover)

### Token action-secondary-surface

- `styles.css:326` .account-secondary / border: 1px solid var(--color-action-secondary-surface)
- `styles.css:327` .account-secondary / background: var(--color-action-secondary-surface)

### Token action-secondary-text

- `styles.css:328` .account-secondary / color: var(--color-action-secondary-text)

### Token action-secondary-hover

- `styles.css:331` .account-secondary:hover / background: var(--color-action-secondary-hover)

### Token divider

- `styles.css:345` .account-divider::before, .account-divider::after / background: var(--color-divider)

### Token border-google

- `styles.css:349` .account-google / border: 1px solid var(--color-border-google)

### Token text-google

- `styles.css:351` .account-google / color: var(--color-text-google)

### Token catalog-accent

- `beranda/beranda.css:265` .course-tab[aria-current='true'] / color: var(--color-catalog-accent)
- `beranda/beranda.css:275` .course-tab[aria-current='true']::after / background: var(--color-catalog-accent)
- `beranda/beranda.css:302` .course-card:focus-visible / outline: 3px solid var(--color-catalog-accent)
- `beranda/beranda.css:334` .detail-close:focus-visible / outline: 3px solid var(--color-catalog-accent)

## Unchanged distinct literals

These values remain in `beranda/beranda.css` because their component role/value differs from the shared roles. Alpha shadows and overlays retain their existing syntax. No color literal remains in migrated declarations other than token definitions.

| Value | Existing component declarations | Reason |
| --- | --- | --- |
| `#f4f5fa` | `beranda/beranda.css:64` | Selected/hovered category choice surface, distinct from shared action hover. |
| `#f4f4f4` | `beranda/beranda.css:109`, `beranda/beranda.css:328` | Avatar placeholder and dialog close surface, distinct from form phone-code surface. |
| `#0002` | `beranda/beranda.css:131`, `beranda/beranda.css:633` | Header/menu alpha shadow. |
| `#f1f8ef` | `beranda/beranda.css:148` | Account dropdown hover surface, distinct from form secondary action hover. |
| `#2eae3f` | `beranda/beranda.css:228` | Hero call-to-action hover, distinct from form primary action hover. |
| `#e7e7e7` | `beranda/beranda.css:251` | Catalog tab divider, distinct from shared header border. |
| `#666` | `beranda/beranda.css:259`, `beranda/beranda.css:400` | Catalog tab and card description muted text, distinct from shared #777 text. |
| `#555` | `beranda/beranda.css:282`, `beranda/beranda.css:351` | Catalog status and detail description text, distinct from shared muted text. |
| `#eee` | `beranda/beranda.css:293` | Course card border, distinct from shared border-soft. |
| `#00000012` | `beranda/beranda.css:296` | Course card resting alpha shadow. |
| `#0000001c` | `beranda/beranda.css:300` | Course card hover alpha shadow. |
| `#0005` | `beranda/beranda.css:312` | Course dialog alpha shadow. |
| `#222` | `beranda/beranda.css:313`, `beranda/beranda.css:495` | Dialog text and newsletter input text, distinct from global #222325. |
| `#0009` | `beranda/beranda.css:316` | Dialog backdrop overlay. |
| `#333` | `beranda/beranda.css:329` | Dialog close text, distinct from global text-primary. |
| `#d4d4d4` | `beranda/beranda.css:467` | Newsletter eyebrow text on image. |
| `#ffbd3d` | `beranda/beranda.css:502` | Newsletter submit accent, distinct from shared green action. |
| `#e6e6e6` | `beranda/beranda.css:516` | Footer top border, distinct from shared border-soft. |
| `#aaa` | `beranda/beranda.css:597` | Footer social icon border. |
| `#ddd` | `beranda/beranda.css:631` | Mobile public menu border. |

The pre-migration inventory was 44 hex occurrences in `styles.css` and 65 in `beranda/beranda.css`. The count is context, not a zero-literal target. `error.css`, SVG/image colors, and `rgba()` declarations are outside this migration.
