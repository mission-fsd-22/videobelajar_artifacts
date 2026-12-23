# Implementation Context — videobelajar

| Metadata | Nilai |
| --- | --- |
| Context ID / revisi | `IC-v1` |
| Format / status | `implementation-context-creation@v1` / M1–M3 `achieved`, M4 `planned`; D-02 `confirmed` |
| Project state | `greenfield` at planning baseline; M1–M3 implemented and reviewed |
| Ticket-generation readiness | M1–M3 selesai; M4 `WP-09`/`WP-10` candidate, belum menjadi tiket |
| Code repository / current source commit | `https://github.com/mission-fsd-22/videobelajar.git` / `df2905abcef5330f420ec4f64e680a9cee997923` (planning baseline `3b7bd3cb6b5b4f96fb222436a3ccaa3b21b122d7`) |
| Sumber | [Project Context v4](../project/project-v4.md), [supporting v4](../project/supporting-project-v4.md), [Stack Context v2](../stack/stack-v2.md), [supporting v2](../stack/supporting-stack-v2.md) |

## Read first

Untuk pekerjaan pertama, baca [M1](milestones/M1-public-pages.md), [aturan visual Figma](visual-rules.md), [arsitektur dan keputusan](architecture.md), lalu [verifikasi](verification.md). Untuk M2, baca keluaran M1 dan keputusan D-02 sebelum membuat tiket. [Peta milestone](milestones.md) memberi urutan dan ketergantungan lintas milestone.

Untuk M4, baca [M4](milestones/M4-csp-hardening.md), [M3 closure](../../checkpoints/M3-CLOSURE-001.md), D-02/D-03/D-08 pada [arsitektur](architecture.md), dan [verifikasi](verification.md). M4 dibatasi pada CSP demo lokal; host produksi dan autentikasi nyata belum dipilih.

## Current execution

- M1 **achieved** pada code commit `8d253d6b90a7ff96a1ca0531fb10779734caa4de`; lihat [closure decision](../../checkpoints/M1-CLOSURE-001.md). Seluruh `WP-01`, `WP-02`, `WP-07`, dan `WP-08` approved.
- Penyelarasan sumber M1 telah dicatat pada Project v4 dan Stack v2, termasuk JSON/filter, acuan visual, dan Jenis Kelamin. Planning baseline commit di atas memuat fixture dan enam screenshot acuan; code commit hasil M1 tercatat pada closure decision.
- M2 **achieved** pada code commit `9018b69790f0f7d1daace2dd6eabc190381e4394`; lihat [closure decision](../../checkpoints/M2-CLOSURE-001.md). `WP-03` dan `WP-04` approved, dan `H-M2-04` menyediakan alur Public → Register → Login → Beranda Logged in untuk M3. D-02 tetap confirmed: data demo menggunakan `localStorage` lintas restart browser dan pengujian mereset browser context terisolasi.
- M3 **achieved** pada code commit `df2905abcef5330f420ec4f64e680a9cee997923`; lihat [closure decision](../../checkpoints/M3-CLOSURE-001.md). `WP-05` dan `WP-06` approved; bukti Playwright, perbandingan enam referensi, koreksi visual, dan keputusan pemilik kebutuhan memenuhi gerbang M3.
- M4 **planned** pada baseline code commit yang sama setelah permintaan pengguna mengaktifkan CSP. [M4](milestones/M4-csp-hardening.md) memetakan `WP-09`/`WP-10`; belum ada perubahan kode atau keputusan delivery produksi.

## Milestone registry

| ID | Status | Dokumen | Dependensi langsung | Baca saat |
| --- | --- | --- | --- | --- |
| M1 | achieved | [M1](milestones/M1-public-pages.md) / [closure](../../checkpoints/M1-CLOSURE-001.md) | Tidak ada | Handoff form, navigasi, katalog JSON/filter ke M2/M3 |
| M2 | achieved | [M2](milestones/M2-account-flow.md) / [closure](../../checkpoints/M2-CLOSURE-001.md) | M1: keluaran `WP-01`, `WP-02` | Handoff alur Register/Login dan keadaan header ke M3 |
| M3 | achieved | [M3](milestones/M3-review-evidence.md) / [closure](../../checkpoints/M3-CLOSURE-001.md) | M1, M2: alur dan tampilan dapat diuji | Bukti akhir dan keputusan review pemilik kebutuhan |
| M4 | planned | [M4](milestones/M4-csp-hardening.md) | M3: alur dan bukti regresi diterima | CSP lokal, batas deployment, dan paket kandidat `WP-09`/`WP-10` |

## Decision registry

| ID | Status | Lokasi | Dampak |
| --- | --- | --- | --- |
| D-01 | confirmed | [Arsitektur](architecture.md#d-01-batas-aplikasi) | M1–M3; `WP-01`–`WP-06` |
| D-02 | confirmed | [Arsitektur](architecture.md#d-02-umur-dan-reset-data-contoh) | M2–M3; `WP-03`–`WP-05` |
| D-03 | confirmed | [Arsitektur](architecture.md#d-03-batas-simulasi-akun) | M2–M3; `WP-03`–`WP-05` |
| D-04 | confirmed | [Arsitektur](architecture.md#d-04-bukti-review) | M3; `WP-05`, `WP-06` |
| D-05 | confirmed | [Arsitektur](architecture.md#d-05-fixture-course-dan-filter-kategori) | M1/M3; `WP-01`, `WP-07`, `WP-08`, `WP-05`; selaras dengan Project v4/Stack v2 |
| D-06 | confirmed | [Aturan visual](visual-rules.md) dan [Arsitektur](architecture.md#d-06-acuan-visual-figma) | M1/M3; `WP-01`, `WP-02`, `WP-05`, `WP-06`; enam screenshot tersedia |
| D-07 | confirmed | [Arsitektur](architecture.md#d-07-jenis-kelamin-pada-register) | M1/M2/M3; `WP-02`, `WP-03`, `WP-05`, `WP-06`; selaras dengan Project v4/Stack v2 |
| D-08 | proposed | [Arsitektur](architecture.md#d-08-csp-untuk-demo-browser) | M4; `WP-09`/`WP-10`; target delivery produksi tetap belum dipilih |

## Change routing

- Perubahan paket, antarmuka, atau urutan: perbarui dokumen milestone terkait, [peta dependency](milestones.md), lalu registry ini.
- Perubahan keputusan: perbarui [arsitektur](architecture.md), paket terdampak, gerbang [verifikasi](verification.md), dan readiness. Jika asumsi paket berikutnya gugur, tandai milestone `revisiting` atau konteks `stale`.
- Perubahan Project/Stack Context atau source code material: bandingkan baseline, nilai ulang status `stale`, lalu perbarui dokumen yang terpengaruh sebelum membuat tiket berikutnya.
