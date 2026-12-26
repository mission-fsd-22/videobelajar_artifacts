# Implementation Context — videobelajar

| Metadata | Nilai |
| --- | --- |
| Context ID / revisi | `IC-v6` |
| Format / status | `implementation-context-creation@v1` / `ready`; M1–M6 achieved, M7 planned |
| Project state | `existing-code` pada source commit aktif; `greenfield` hanya baseline sejarah M1 |
| Ticket-generation readiness | M7 `M7-P1`/`M7-P2` ready sebagai paket kandidat paralel; belum menjadi tiket |
| Code repository / source commit | `https://github.com/mission-fsd-22/videobelajar.git` / `60b42ae0b12a82ba8c3efa1a7aefb9796445c813` (M6 closure; planning source `75e2b4bdd4b2d721a9eefd47016c2e50395e16f6`) |
| Sumber aktif | [Project v8](../project/project-v8.md), [supporting v8](../project/supporting-project-v8.md), [Stack v7](../stack/stack-v7.md), [supporting v7](../stack/supporting-stack-v7.md) |

## Read first

Untuk pekerjaan berikutnya, baca [M7 shared contracts dan design tokens](milestones/M7-shared-contracts-design-tokens.md), [peta milestone](milestones-v2.md), [M6 closure](../../checkpoints/M6-CLOSURE-001.md), [arsitektur SSO](architecture-sso.md), dan [verifikasi SSO](verification-sso.md). [Aturan visual Figma](visual-rules.md) tetap menjadi acuan UI. Untuk pekerjaan M5/M6 historis, ikuti baris milestone terkait di bawah; [arsitektur awal](architecture.md), [peta awal](milestones.md), [verifikasi awal](verification.md), [rencana M4 CSP lama](milestones/M4-csp-hardening.md), dan [rencana M5 CSP lama](milestones/M5-csp-hardening.md) adalah riwayat.

## Current execution

Kebutuhan [M5 Newsletter & Footer](milestones/M5-newsletter-footer-scope-note.md) telah diwujudkan melalui `WP-14`–`WP-19` dan [M5 closure](../../checkpoints/M5-CLOSURE-001.md). Route `/beranda`, respons dokumen 4xx/5xx, serta header bersama menjadi baseline M6 bersama M4 closure. D-15 confirmed; Project v8/Stack v7 tetap sumber kebutuhan.

M7 **planned** atas permintaan pengguna untuk menghilangkan duplikasi kontrak browser dan memperkenalkan token warna CSS tanpa regresi. `M7-P1` dan `M7-P2` eligible sebagai kandidat paralel setelah M6 closure; tidak ada keputusan pemblokir. D-16/D-17 menetapkan batas preservasi, sementara D-18 adalah konvensi breakpoint yang diselesaikan saat desain `M7-P1`. Baca [paket dan gate M7](milestones/M7-shared-contracts-design-tokens.md).

- M1 **achieved** pada code commit `8d253d6b90a7ff96a1ca0531fb10779734caa4de`; [closure](../../checkpoints/M1-CLOSURE-001.md), `WP-01`/`WP-02`/`WP-07`/`WP-08` approved.
- M2 **achieved** pada code commit `9018b69790f0f7d1daace2dd6eabc190381e4394`; [closure](../../checkpoints/M2-CLOSURE-001.md), `WP-03`/`WP-04` approved. Demo `localStorage` tetap berlaku.
- M3 **achieved** pada code commit `df2905abcef5330f420ec4f64e680a9cee997923`; [closure](../../checkpoints/M3-CLOSURE-001.md), `WP-05`/`WP-06` approved. Inilah baseline regresi saat ini.
- M4 **achieved** pada code commit `a0dadcc2e82bec07f8587775ac674e75d02f576a`; [closure](../../checkpoints/M4-CLOSURE-001.md), `WP-11`–`WP-13` approved. Google SSO dan Logout kedua jalur terverifikasi.
- M5 **achieved** pada code commit `d8cc75c474e3e04ecdd4e00222f58649e95f1c7f`; [closure](../../checkpoints/M5-CLOSURE-001.md), `WP-14`–`WP-19` approved.
- M6 **achieved** pada code commit `60b42ae0b12a82ba8c3efa1a7aefb9796445c813`; [closure](../../checkpoints/M6-CLOSURE-001.md), `WP-09`/`WP-10` approved. CSP enforced dan alur Google nyata telah diverifikasi pada server lokal.

## Milestone registry

| ID | Status | Dokumen aktif | Dependensi langsung / pembacaan |
| --- | --- | --- | --- |
| M1 | achieved | [M1](milestones/M1-public-pages.md) / [closure](../../checkpoints/M1-CLOSURE-001.md) | Baseline halaman, katalog, visual |
| M2 | achieved | [M2](milestones/M2-account-flow.md) / [closure](../../checkpoints/M2-CLOSURE-001.md) | M1; baseline demo |
| M3 | achieved | [M3](milestones/M3-review-evidence.md) / [closure](../../checkpoints/M3-CLOSURE-001.md) | M1/M2; baseline bukti |
| M4 | achieved | [M4](milestones/M4-google-sso.md) / [closure](../../checkpoints/M4-CLOSURE-001.md) | M3; `WP-11`–`WP-13` approved |
| M5 | achieved | [M5 pengalaman Beranda](milestones/M5-newsletter-footer.md) / [closure](../../checkpoints/M5-CLOSURE-001.md) | M4; `WP-14`–`WP-19` approved |
| M6 | achieved | [M6 CSP](milestones/M6-csp-hardening.md) / [closure](../../checkpoints/M6-CLOSURE-001.md) | M3/M5 → `WP-09`; `WP-09`, M4 `WP-13`, dan M5 → `WP-10`; server lokal saja |
| M7 | planned | [M7 shared contracts dan design tokens](milestones/M7-shared-contracts-design-tokens.md) | [M6 closure](../../checkpoints/M6-CLOSURE-001.md); `M7-P1`/`M7-P2` paralel; baca D-16–D-18 dan gate M7 |

## Decision registry

| ID | Status | Lokasi | Dampak |
| --- | --- | --- | --- |
| D-01–D-07 | confirmed | [Ringkasan dan rujukan awal](architecture-sso.md#decision-register) | Baseline M1–M3, preservasi demo/katalog/visual pada M4–M6 |
| D-08 | superseded | [Ringkasan](architecture-sso.md#decision-register) | Kandidat CSP self-only tidak berlaku untuk Google |
| D-09 | confirmed | [Batas identitas dan sesi](architecture-sso.md#d-09-batas-identitas-dan-sesi-google) | M4 `WP-11`–`WP-13` |
| D-10 | confirmed | [Transisi dua jalur dan Logout](architecture-sso.md#d-10-prioritas-state-dan-logout-dua-jalur) | M4 `WP-12`/`WP-13`; perlu Logout sebelum memilih jalur lain |
| D-11 | confirmed for local server | [CSP setelah Google](architecture-sso.md#d-11-csp-setelah-integrasi-google) | M6 `WP-09`/`WP-10`; host baru memicu verifikasi ulang |
| D-12 | confirmed; applied to M4 ticket set | [Formatting dan linting M4](architecture-sso.md#d-12-formatting-dan-linting-untuk-pekerjaan-m4-berikutnya), [verifikasi](verification-sso.md) | M4 `WP-12` pemilik setup; `WP-13` konsumen; tidak berlaku surut pada `WP-11` |
| D-13 | confirmed | [Batas M5 Beranda](architecture-sso.md#d-13-batas-data-dan-interaksi-m5-beranda) | M5 `WP-14`–`WP-16`; M6 `WP-10` |
| D-14 | confirmed | [Route Beranda](architecture-sso.md#d-14-route-kanonis-dan-batas-berkas-beranda) | M5 `WP-18`; M6 `WP-10`; alias/status redirect ditetapkan |
| D-15 | confirmed | [Header dan halaman error](architecture-sso.md#d-15-header-bersama-dan-respons-kesalahan-halaman) | M5 `WP-19`; M6 `WP-10`; Project v8/Stack v7 sudah sinkron |
| D-16 | confirmed for M7 planning | [Shared browser contracts](milestones/M7-shared-contracts-design-tokens.md#architecture-overview-and-decisions) | M7 `M7-P1`; demo, sesi, storage key |
| D-17 | confirmed for M7 planning | [CSS color tokens](milestones/M7-shared-contracts-design-tokens.md#architecture-overview-and-decisions) | M7 `M7-P2`; preservasi warna |
| D-18 | proposed convention | [Breakpoint](milestones/M7-shared-contracts-design-tokens.md#architecture-overview-and-decisions) | M7 `M7-P1`; verifikasi 767px/768px |

## Change routing

- Perubahan hasil atau scope: perbarui Project Context lebih dulu, lalu Stack bila batas teknis berubah, kemudian [arsitektur](architecture-sso.md), paket milestone, [peta](milestones-v2.md), dan [verifikasi](verification-sso.md).
- Perubahan antarmuka atau urutan: perbarui paket terkait dan seluruh edge di peta sebelum membuat tiket berikutnya.
- M4 telah ditutup dengan bukti Google nyata pada origin terdaftar; perubahan origin atau integrasi Google memerlukan verifikasi ulang.
- Bila source code material berubah, periksa baseline dan status `stale` lalu ikat ulang context ke commit yang benar.
- Untuk M7, perubahan pada validasi demo/newsletter, `/api/session`, breakpoint, atau nilai warna mengharuskan rekonsiliasi [paket M7](milestones/M7-shared-contracts-design-tokens.md), D-16–D-18, dan gate sebelum tiket berikutnya dibuat.
- Untuk M5, gunakan konfigurasi Prettier/ESLint pada commit baseline M4; bila konfigurasi, severity, atau cakupan legacy berubah, perbarui disiplin kode dan verifikasi sebelum membekukan tiket.
