# Implementation Context — videobelajar

| Metadata | Nilai |
| --- | --- |
| Context ID / revisi | `IC-v1` |
| Format / status | `implementation-context-creation@v1` / M1 `achieved`; D-02 untuk M2 `confirmed` |
| Project state | `greenfield` at planning baseline; M1 website implemented |
| Ticket-generation readiness | M1 selesai; M2 siap untuk `WP-03`/`WP-04` setelah D-02 dikonfirmasi; M3 menunggu alur M2 |
| Code repository / current source commit | `https://github.com/mission-fsd-22/videobelajar.git` / `8d253d6b90a7ff96a1ca0531fb10779734caa4de` (planning baseline `3b7bd3cb6b5b4f96fb222436a3ccaa3b21b122d7`) |
| Sumber | [Project Context v4](../project/project-v4.md), [supporting v4](../project/supporting-project-v4.md), [Stack Context v2](../stack/stack-v2.md), [supporting v2](../stack/supporting-stack-v2.md) |

## Read first

Untuk pekerjaan pertama, baca [M1](milestones/M1-public-pages.md), [aturan visual Figma](visual-rules.md), [arsitektur dan keputusan](architecture.md), lalu [verifikasi](verification.md). Untuk M2, baca keluaran M1 dan keputusan D-02 sebelum membuat tiket. [Peta milestone](milestones.md) memberi urutan dan ketergantungan lintas milestone.

## Current execution

- M1 **achieved** pada code commit `8d253d6b90a7ff96a1ca0531fb10779734caa4de`; lihat [closure decision](../../checkpoints/M1-CLOSURE-001.md). Seluruh `WP-01`, `WP-02`, `WP-07`, dan `WP-08` approved.
- Penyelarasan sumber M1 telah dicatat pada Project v4 dan Stack v2, termasuk JSON/filter, acuan visual, dan Jenis Kelamin. Planning baseline commit di atas memuat fixture dan enam screenshot acuan; code commit hasil M1 tercatat pada closure decision.
- Handoff M1 untuk M2 dan M3 tersedia. D-02 telah dikonfirmasi: data demo menggunakan `localStorage` lintas restart browser dan pengujian mereset browser context terisolasi. M2 `WP-03`/`WP-04` siap dijadikan tiket; M3 memerlukan alur M2 yang sudah dapat dijalankan.

## Milestone registry

| ID | Status | Dokumen | Dependensi langsung | Baca saat |
| --- | --- | --- | --- | --- |
| M1 | achieved | [M1](milestones/M1-public-pages.md) / [closure](../../checkpoints/M1-CLOSURE-001.md) | Tidak ada | Handoff form, navigasi, katalog JSON/filter ke M2/M3 |
| M2 | planned | [M2](milestones/M2-account-flow.md) | M1: keluaran `WP-01`, `WP-02` | Membangun Register/Login dan keadaan header |
| M3 | planned | [M3](milestones/M3-review-evidence.md) | M1, M2: alur dan tampilan dapat diuji | Menyusun bukti dan menutup kekurangan dalam cakupan |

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

## Change routing

- Perubahan paket, antarmuka, atau urutan: perbarui dokumen milestone terkait, [peta dependency](milestones.md), lalu registry ini.
- Perubahan keputusan: perbarui [arsitektur](architecture.md), paket terdampak, gerbang [verifikasi](verification.md), dan readiness. Jika asumsi paket berikutnya gugur, tandai milestone `revisiting` atau konteks `stale`.
- Perubahan Project/Stack Context atau source code material: bandingkan baseline, nilai ulang status `stale`, lalu perbarui dokumen yang terpengaruh sebelum membuat tiket berikutnya.
