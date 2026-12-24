# Implementation Context — videobelajar

| Metadata | Nilai |
| --- | --- |
| Context ID / revisi | `IC-v2` |
| Format / status | `implementation-context-creation@v1` / M1–M3 achieved, M4–M5 planned |
| Project state | `existing-code` pada source commit aktif; `greenfield` hanya baseline sejarah M1 |
| Ticket-generation readiness | `WP-11` dan `WP-09` siap sebagai kandidat; `WP-12` mengikuti antarmuka WP-11; `WP-13` menunggu Client ID/origin untuk exit; `WP-10` mengikuti WP-09/WP-13 |
| Code repository / source commit | `https://github.com/mission-fsd-22/videobelajar.git` / `df2905abcef5330f420ec4f64e680a9cee997923` |
| Sumber aktif | [Project v5](../project/project-v5.md), [supporting v5](../project/supporting-project-v5.md), [Stack v3](../stack/stack-v3.md), [supporting v3](../stack/supporting-stack-v3.md) |

## Read first

Untuk tahap baru, baca [arsitektur dan keputusan SSO](architecture-sso.md), [peta milestone aktif](milestones-v2.md), [M4 Google SSO](milestones/M4-google-sso.md), [M5 CSP](milestones/M5-csp-hardening.md), lalu [verifikasi dan readiness](verification-sso.md). [Aturan visual Figma](visual-rules.md) tetap menjadi acuan UI. [Arsitektur awal](architecture.md), [peta awal](milestones.md), [verifikasi awal](verification.md), dan [rencana lama M4 CSP](milestones/M4-csp-hardening.md) adalah riwayat baseline sebelum keputusan SSO; D-08 dan dependency CSP lamanya bukan rencana aktif.

## Current execution

- M1 **achieved** pada code commit `8d253d6b90a7ff96a1ca0531fb10779734caa4de`; [closure](../../checkpoints/M1-CLOSURE-001.md), `WP-01`/`WP-02`/`WP-07`/`WP-08` approved.
- M2 **achieved** pada code commit `9018b69790f0f7d1daace2dd6eabc190381e4394`; [closure](../../checkpoints/M2-CLOSURE-001.md), `WP-03`/`WP-04` approved. Demo `localStorage` tetap berlaku.
- M3 **achieved** pada code commit `df2905abcef5330f420ec4f64e680a9cee997923`; [closure](../../checkpoints/M3-CLOSURE-001.md), `WP-05`/`WP-06` approved. Inilah baseline regresi saat ini.
- M4 **planned** untuk backend Google, UI Login/Register dan Logout dua jalur, serta bukti Google nyata. Belum ada source change SSO dan Web Client ID belum tersedia.
- M5 **planned** dengan rancangan CSP yang diperbarui untuk Google. `WP-09` independen; `WP-10` menunggu `WP-09` dan hasil `WP-13`.

## Milestone registry

| ID | Status | Dokumen aktif | Dependensi langsung / pembacaan |
| --- | --- | --- | --- |
| M1 | achieved | [M1](milestones/M1-public-pages.md) / [closure](../../checkpoints/M1-CLOSURE-001.md) | Baseline halaman, katalog, visual |
| M2 | achieved | [M2](milestones/M2-account-flow.md) / [closure](../../checkpoints/M2-CLOSURE-001.md) | M1; baseline demo |
| M3 | achieved | [M3](milestones/M3-review-evidence.md) / [closure](../../checkpoints/M3-CLOSURE-001.md) | M1/M2; baseline bukti |
| M4 | planned | [M4](milestones/M4-google-sso.md) | M3; `WP-11` → `WP-12` → `WP-13`; Client ID/origin untuk exit |
| M5 | planned | [M5 CSP](milestones/M5-csp-hardening.md) | M3 → `WP-09`; `WP-09` dan `WP-13` → `WP-10` |

## Decision registry

| ID | Status | Lokasi | Dampak |
| --- | --- | --- | --- |
| D-01–D-07 | confirmed | [Ringkasan dan rujukan awal](architecture-sso.md#decision-register) | Baseline M1–M3, preservasi demo/katalog/visual pada M4/M5 |
| D-08 | superseded | [Ringkasan](architecture-sso.md#decision-register) | Kandidat CSP self-only tidak berlaku untuk Google |
| D-09 | confirmed | [Batas identitas dan sesi](architecture-sso.md#d-09-batas-identitas-dan-sesi-google) | M4 `WP-11`–`WP-13` |
| D-10 | confirmed | [Transisi dua jalur dan Logout](architecture-sso.md#d-10-prioritas-state-dan-logout-dua-jalur) | M4 `WP-12`/`WP-13`; perlu Logout sebelum memilih jalur lain |
| D-11 | proposed | [CSP setelah Google](architecture-sso.md#d-11-csp-setelah-integrasi-google) | M5 `WP-09`/`WP-10` |

## Change routing

- Perubahan hasil atau scope: perbarui Project Context lebih dulu, lalu Stack bila batas teknis berubah, kemudian [arsitektur](architecture-sso.md), paket milestone, [peta](milestones-v2.md), dan [verifikasi](verification-sso.md).
- Perubahan antarmuka atau urutan: perbarui paket terkait dan seluruh edge di peta sebelum membuat tiket berikutnya.
- Bila Client ID belum tersedia, lanjutkan pekerjaan lokal yang tidak bergantung padanya; pertahankan gate M4 terbuka sampai uji Google nyata berhasil.
- Bila source code material berubah, periksa baseline dan status `stale` lalu ikat ulang context ke commit yang benar.
