# Implementation Context — videobelajar

| Metadata | Nilai |
| --- | --- |
| Context ID / revisi | `IC-v1` |
| Format / status | `implementation-context-creation@v1` / `needs-review` karena Project v3 dan Stack v1 belum memuat keputusan JSON/filter terbaru |
| Project state | `greenfield` |
| Ticket-generation readiness | `not-ready` untuk M1 sampai Project/Stack disegarkan; M2 menunggu D-02 dan hasil M1; M3 menunggu implementasi |
| Code repository / commit | `https://github.com/mission-fsd-22/videobelajar.git` / `fd0b0f9630c267b9abf80c7fdfbdc6cebdf87842` |
| Sumber | [Project Context v3](../project/project-v3.md), [supporting v3](../project/supporting-project-v3.md), [Stack Context v1](../stack/stack-v1.md), [supporting v1](../stack/supporting-stack-v1.md) |

## Read first

Untuk pekerjaan pertama, baca [M1](milestones/M1-public-pages.md), [aturan visual Figma](visual-rules.md), [arsitektur dan keputusan](architecture.md), lalu [verifikasi](verification.md). Untuk M2, baca keluaran M1 dan keputusan D-02 sebelum membuat tiket. [Peta milestone](milestones.md) memberi urutan dan ketergantungan lintas milestone.

## Current execution

- Milestone berikutnya: **M1 — Beranda Public, course card JSON/filter, dan halaman akses akun responsif**. Paket `WP-01`, `WP-02` paralel; `WP-07` mengikuti `WP-01`, lalu `WP-08` mengikuti keduanya.
- Blocking source alignment untuk tiket M1: instruksi pengguna terbaru tentang JSON/filter belum masuk Project/Stack Context. Bukti pendahulu: Project v3, Stack v1, inventaris aset, requirement pada source commit di atas, dan instruksi pengguna terbaru.
- M2 memerlukan hasil `WP-01`/`WP-02` dan keputusan D-02 mengenai umur/reset data contoh sebelum `WP-03` dijadikan tiket. M3 memerlukan alur M2 yang sudah dapat dijalankan.

## Milestone registry

| ID | Status | Dokumen | Dependensi langsung | Baca saat |
| --- | --- | --- | --- | --- |
| M1 | planned | [M1](milestones/M1-public-pages.md) | Tidak ada | Membangun tiga tampilan dasar dan navigasi Public |
| M2 | planned | [M2](milestones/M2-account-flow.md) | M1: keluaran `WP-01`, `WP-02` | Membangun Register/Login dan keadaan header |
| M3 | planned | [M3](milestones/M3-review-evidence.md) | M1, M2: alur dan tampilan dapat diuji | Menyusun bukti dan menutup kekurangan dalam cakupan |

## Decision registry

| ID | Status | Lokasi | Dampak |
| --- | --- | --- | --- |
| D-01 | confirmed | [Arsitektur](architecture.md#d-01-batas-aplikasi) | M1–M3; `WP-01`–`WP-06` |
| D-02 | proposed | [Arsitektur](architecture.md#d-02-umur-dan-reset-data-contoh) | M2–M3; `WP-03`–`WP-05` |
| D-03 | confirmed | [Arsitektur](architecture.md#d-03-batas-simulasi-akun) | M2–M3; `WP-03`–`WP-05` |
| D-04 | confirmed | [Arsitektur](architecture.md#d-04-bukti-review) | M3; `WP-05`, `WP-06` |
| D-05 | confirmed | [Arsitektur](architecture.md#d-05-fixture-course-dan-filter-kategori) | M1/M3; `WP-01`, `WP-07`, `WP-08`, `WP-05`; source refresh pending |
| D-06 | confirmed | [Aturan visual](visual-rules.md) dan [Arsitektur](architecture.md#d-06-acuan-visual-figma) | M1/M3; `WP-01`, `WP-02`, `WP-05`, `WP-06`; enam screenshot tersedia |
| D-07 | confirmed | [Arsitektur](architecture.md#d-07-jenis-kelamin-pada-register) | M1/M2/M3; `WP-02`, `WP-03`, `WP-05`, `WP-06`; Project/Stack refresh pending |

## Change routing

- Perubahan paket, antarmuka, atau urutan: perbarui dokumen milestone terkait, [peta dependency](milestones.md), lalu registry ini.
- Perubahan keputusan: perbarui [arsitektur](architecture.md), paket terdampak, gerbang [verifikasi](verification.md), dan readiness. Jika asumsi paket berikutnya gugur, tandai milestone `revisiting` atau konteks `stale`.
- Perubahan Project/Stack Context atau source code material: bandingkan baseline, nilai ulang status `stale`, lalu perbarui dokumen yang terpengaruh sebelum membuat tiket berikutnya.
