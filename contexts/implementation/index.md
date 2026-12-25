# Implementation Context — videobelajar

| Metadata | Nilai |
| --- | --- |
| Context ID / revisi | `IC-v5` |
| Format / status | `implementation-context-creation@v1` / M1–M5 achieved, M6 planned; [M5 closure](../../checkpoints/M5-CLOSURE-001.md) |
| Project state | `existing-code` pada source commit aktif; `greenfield` hanya baseline sejarah M1 |
| Ticket-generation readiness | `WP-14`–`WP-19` approved; gate M5 lulus; M6 `WP-09` eligible, `WP-10` menunggu `WP-09`; laporan CSP hanya diagnosis |
| Code repository / source commit | `https://github.com/mission-fsd-22/videobelajar.git` / `d8cc75c474e3e04ecdd4e00222f58649e95f1c7f` (M5 closure; planning source `75e2b4bdd4b2d721a9eefd47016c2e50395e16f6`) |
| Sumber aktif | [Project v8](../project/project-v8.md), [supporting v8](../project/supporting-project-v8.md), [Stack v7](../stack/stack-v7.md), [supporting v7](../stack/supporting-stack-v7.md) |

## Read first

Untuk urutan aktif, baca [peta milestone](milestones-v2.md), [M5 pengalaman Beranda](milestones/M5-newsletter-footer.md), dan [M6 CSP](milestones/M6-csp-hardening.md). Untuk `WP-19`, baca [daftar teks respons](milestones/M5-WP19-response-map.md), [D-15](architecture-sso.md#d-15-header-bersama-dan-respons-kesalahan-halaman), dan [verifikasi M5](verification-sso.md#verifikasi-m5-dan-handoff-m6); [D-14](architecture-sso.md#d-14-route-kanonis-dan-batas-berkas-beranda) tetap mengatur route `/beranda`, dan [D-13](architecture-sso.md#d-13-batas-data-dan-interaksi-m5-beranda) mengatur data/interaksi Beranda. Untuk baseline SSO, baca [M4 Google SSO](milestones/M4-google-sso.md), [arsitektur SSO](architecture-sso.md), dan [verifikasi SSO](verification-sso.md). [Aturan visual Figma](visual-rules.md) tetap menjadi acuan UI. [Arsitektur awal](architecture.md), [peta awal](milestones.md), [verifikasi awal](verification.md), [rencana M4 CSP lama](milestones/M4-csp-hardening.md), dan [rencana M5 CSP lama](milestones/M5-csp-hardening.md) adalah riwayat.

## Current execution

Kebutuhan [M5 Newsletter & Footer](milestones/M5-newsletter-footer-scope-note.md) telah diwujudkan melalui `WP-14`–`WP-19` dan [M5 closure](../../checkpoints/M5-CLOSURE-001.md). Route `/beranda`, respons dokumen 4xx/5xx, serta header bersama menjadi baseline M6 bersama M4 closure. D-15 confirmed; Project v8/Stack v7 tetap sumber kebutuhan.

- M1 **achieved** pada code commit `8d253d6b90a7ff96a1ca0531fb10779734caa4de`; [closure](../../checkpoints/M1-CLOSURE-001.md), `WP-01`/`WP-02`/`WP-07`/`WP-08` approved.
- M2 **achieved** pada code commit `9018b69790f0f7d1daace2dd6eabc190381e4394`; [closure](../../checkpoints/M2-CLOSURE-001.md), `WP-03`/`WP-04` approved. Demo `localStorage` tetap berlaku.
- M3 **achieved** pada code commit `df2905abcef5330f420ec4f64e680a9cee997923`; [closure](../../checkpoints/M3-CLOSURE-001.md), `WP-05`/`WP-06` approved. Inilah baseline regresi saat ini.
- M4 **achieved** pada code commit `a0dadcc2e82bec07f8587775ac674e75d02f576a`; [closure](../../checkpoints/M4-CLOSURE-001.md), `WP-11`–`WP-13` approved. Google SSO dan Logout kedua jalur terverifikasi.
- M5 **achieved** pada code commit `d8cc75c474e3e04ecdd4e00222f58649e95f1c7f`; [closure](../../checkpoints/M5-CLOSURE-001.md), `WP-14`–`WP-19` approved.
- M6 **planned** untuk CSP lokal. `WP-09` eligible setelah M5 closure; `WP-10` menunggu hasilnya. Working tree baru memuat report-only dan laporan lokal menemukan pelanggaran inline style GIS; header enforced, uji Google nyata di bawah policy, dan gate M6 belum ada.

## Milestone registry

| ID | Status | Dokumen aktif | Dependensi langsung / pembacaan |
| --- | --- | --- | --- |
| M1 | achieved | [M1](milestones/M1-public-pages.md) / [closure](../../checkpoints/M1-CLOSURE-001.md) | Baseline halaman, katalog, visual |
| M2 | achieved | [M2](milestones/M2-account-flow.md) / [closure](../../checkpoints/M2-CLOSURE-001.md) | M1; baseline demo |
| M3 | achieved | [M3](milestones/M3-review-evidence.md) / [closure](../../checkpoints/M3-CLOSURE-001.md) | M1/M2; baseline bukti |
| M4 | achieved | [M4](milestones/M4-google-sso.md) / [closure](../../checkpoints/M4-CLOSURE-001.md) | M3; `WP-11`–`WP-13` approved |
| M5 | achieved | [M5 pengalaman Beranda](milestones/M5-newsletter-footer.md) / [closure](../../checkpoints/M5-CLOSURE-001.md) | M4; `WP-14`–`WP-19` approved |
| M6 | planned | [M6 CSP dan laporan](milestones/M6-csp-hardening.md) | M3/M5 → `WP-09`; `WP-09`, `WP-13`, dan gate M5 → `WP-10`; baca D-11 dan [verifikasi](verification-sso.md#verifikasi-m6-csp) |

## Decision registry

| ID | Status | Lokasi | Dampak |
| --- | --- | --- | --- |
| D-01–D-07 | confirmed | [Ringkasan dan rujukan awal](architecture-sso.md#decision-register) | Baseline M1–M3, preservasi demo/katalog/visual pada M4–M6 |
| D-08 | superseded | [Ringkasan](architecture-sso.md#decision-register) | Kandidat CSP self-only tidak berlaku untuk Google |
| D-09 | confirmed | [Batas identitas dan sesi](architecture-sso.md#d-09-batas-identitas-dan-sesi-google) | M4 `WP-11`–`WP-13` |
| D-10 | confirmed | [Transisi dua jalur dan Logout](architecture-sso.md#d-10-prioritas-state-dan-logout-dua-jalur) | M4 `WP-12`/`WP-13`; perlu Logout sebelum memilih jalur lain |
| D-11 | proposed | [CSP setelah Google](architecture-sso.md#d-11-csp-setelah-integrasi-google) | M6 `WP-09`/`WP-10` |
| D-12 | confirmed; applied to M4 ticket set | [Formatting dan linting M4](architecture-sso.md#d-12-formatting-dan-linting-untuk-pekerjaan-m4-berikutnya), [verifikasi](verification-sso.md) | M4 `WP-12` pemilik setup; `WP-13` konsumen; tidak berlaku surut pada `WP-11` |
| D-13 | confirmed | [Batas M5 Beranda](architecture-sso.md#d-13-batas-data-dan-interaksi-m5-beranda) | M5 `WP-14`–`WP-16`; M6 `WP-10` |
| D-14 | confirmed | [Route Beranda](architecture-sso.md#d-14-route-kanonis-dan-batas-berkas-beranda) | M5 `WP-18`; M6 `WP-10`; alias/status redirect ditetapkan |
| D-15 | confirmed | [Header dan halaman error](architecture-sso.md#d-15-header-bersama-dan-respons-kesalahan-halaman) | M5 `WP-19`; M6 `WP-10`; Project v8/Stack v7 sudah sinkron |

## Change routing

- Perubahan hasil atau scope: perbarui Project Context lebih dulu, lalu Stack bila batas teknis berubah, kemudian [arsitektur](architecture-sso.md), paket milestone, [peta](milestones-v2.md), dan [verifikasi](verification-sso.md).
- Perubahan antarmuka atau urutan: perbarui paket terkait dan seluruh edge di peta sebelum membuat tiket berikutnya.
- M4 telah ditutup dengan bukti Google nyata pada origin terdaftar; perubahan origin atau integrasi Google memerlukan verifikasi ulang.
- Bila source code material berubah, periksa baseline dan status `stale` lalu ikat ulang context ke commit yang benar.
- Untuk M5, gunakan konfigurasi Prettier/ESLint pada commit baseline M4; bila konfigurasi, severity, atau cakupan legacy berubah, perbarui disiplin kode dan verifikasi sebelum membekukan tiket.
