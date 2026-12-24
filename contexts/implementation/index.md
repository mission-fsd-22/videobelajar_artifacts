# Implementation Context — videobelajar

| Metadata | Nilai |
| --- | --- |
| Context ID / revisi | `IC-v2` |
| Format / status | `implementation-context-creation@v1` / `ready` untuk planning M4; M1–M3 achieved, M4 in-progress, M5 planned |
| Project state | `existing-code` pada source commit aktif; `greenfield` hanya baseline sejarah M1 |
| Ticket-generation readiness | `WP-11` approved; kewajiban statis `WP-12`/`WP-13` **not-ready** sampai ticket set M4 diperbarui; `WP-13` juga menunggu Client ID/origin untuk exit; M5 perlu penilaian tooling sebelum tiket baru |
| Code repository / source commit | `https://github.com/mission-fsd-22/videobelajar.git` / `703f6d558b3217c83a4f947bec313a1cdbe16693` |
| Sumber aktif | [Project v5](../project/project-v5.md), [supporting v5](../project/supporting-project-v5.md), [Stack v4](../stack/stack-v4.md), [supporting v4](../stack/supporting-stack-v4.md) |

## Read first

Untuk M4, baca [M4 Google SSO](milestones/M4-google-sso.md), [D-09/D-10/D-12 dan arsitektur SSO](architecture-sso.md), [verifikasi dan readiness](verification-sso.md), serta [peta milestone aktif](milestones-v2.md). Baca [M5 CSP](milestones/M5-csp-hardening.md) bila pekerjaan menyentuh handoff CSP. [Aturan visual Figma](visual-rules.md) tetap menjadi acuan UI. [Arsitektur awal](architecture.md), [peta awal](milestones.md), [verifikasi awal](verification.md), dan [rencana lama M4 CSP](milestones/M4-csp-hardening.md) adalah riwayat baseline sebelum keputusan SSO.

## Current execution

- M1 **achieved** pada code commit `8d253d6b90a7ff96a1ca0531fb10779734caa4de`; [closure](../../checkpoints/M1-CLOSURE-001.md), `WP-01`/`WP-02`/`WP-07`/`WP-08` approved.
- M2 **achieved** pada code commit `9018b69790f0f7d1daace2dd6eabc190381e4394`; [closure](../../checkpoints/M2-CLOSURE-001.md), `WP-03`/`WP-04` approved. Demo `localStorage` tetap berlaku.
- M3 **achieved** pada code commit `df2905abcef5330f420ec4f64e680a9cee997923`; [closure](../../checkpoints/M3-CLOSURE-001.md), `WP-05`/`WP-06` approved. Inilah baseline regresi saat ini.
- M4 **in-progress**: `WP-11` backend approved pada commit `703f6d5` dengan [CK PASS](../../feedback/M4-WP11-CK-001-703f6d5.md); `WP-12` UI dan `WP-13` bukti akhir belum diterima. Konfigurasi Prettier/ESLint baru ada di working tree yang belum dikomit. Ticket set M4 perlu diperbarui sebelum kewajiban statis D-12 mengikat WP-12/13; Web Client ID masih diperlukan untuk exit.
- M5 **planned** dengan rancangan CSP yang diperbarui untuk Google. `WP-09` independen; `WP-10` menunggu `WP-09` dan hasil `WP-13`.

## Milestone registry

| ID | Status | Dokumen aktif | Dependensi langsung / pembacaan |
| --- | --- | --- | --- |
| M1 | achieved | [M1](milestones/M1-public-pages.md) / [closure](../../checkpoints/M1-CLOSURE-001.md) | Baseline halaman, katalog, visual |
| M2 | achieved | [M2](milestones/M2-account-flow.md) / [closure](../../checkpoints/M2-CLOSURE-001.md) | M1; baseline demo |
| M3 | achieved | [M3](milestones/M3-review-evidence.md) / [closure](../../checkpoints/M3-CLOSURE-001.md) | M1/M2; baseline bukti |
| M4 | in-progress | [M4](milestones/M4-google-sso.md) | M3; `WP-11` approved → `WP-12` (setup D-12) → `WP-13`; revisi ticket set sebelum syarat statis berlaku; Client ID/origin untuk exit |
| M5 | planned | [M5 CSP](milestones/M5-csp-hardening.md) | M3 → `WP-09`; `WP-09` dan `WP-13` → `WP-10` |

## Decision registry

| ID | Status | Lokasi | Dampak |
| --- | --- | --- | --- |
| D-01–D-07 | confirmed | [Ringkasan dan rujukan awal](architecture-sso.md#decision-register) | Baseline M1–M3, preservasi demo/katalog/visual pada M4/M5 |
| D-08 | superseded | [Ringkasan](architecture-sso.md#decision-register) | Kandidat CSP self-only tidak berlaku untuk Google |
| D-09 | confirmed | [Batas identitas dan sesi](architecture-sso.md#d-09-batas-identitas-dan-sesi-google) | M4 `WP-11`–`WP-13` |
| D-10 | confirmed | [Transisi dua jalur dan Logout](architecture-sso.md#d-10-prioritas-state-dan-logout-dua-jalur) | M4 `WP-12`/`WP-13`; perlu Logout sebelum memilih jalur lain |
| D-11 | proposed | [CSP setelah Google](architecture-sso.md#d-11-csp-setelah-integrasi-google) | M5 `WP-09`/`WP-10` |
| D-12 | confirmed untuk planning; ticket set pending | [Formatting dan linting M4](architecture-sso.md#d-12-formatting-dan-linting-untuk-pekerjaan-m4-berikutnya), [verifikasi](verification-sso.md) | M4 `WP-12` pemilik setup; `WP-13` konsumen; tidak berlaku surut pada `WP-11` |

## Change routing

- Perubahan hasil atau scope: perbarui Project Context lebih dulu, lalu Stack bila batas teknis berubah, kemudian [arsitektur](architecture-sso.md), paket milestone, [peta](milestones-v2.md), dan [verifikasi](verification-sso.md).
- Perubahan antarmuka atau urutan: perbarui paket terkait dan seluruh edge di peta sebelum membuat tiket berikutnya.
- Bila Client ID belum tersedia, lanjutkan pekerjaan lokal yang tidak bergantung padanya; pertahankan gate M4 terbuka sampai uji Google nyata berhasil.
- Bila source code material berubah, periksa baseline dan status `stale` lalu ikat ulang context ke commit yang benar.
- Bila setup Prettier/ESLint dikomit dengan konfigurasi berbeda atau ditemukan pelanggaran lama, perbarui D-12 dan verifikasi sebelum merevisi ticket set; jangan menambah baris blocking pada tiket yang sudah frozen.
