# Peta milestone aktif — tahap Google SSO

**Baseline:** [Project v5](../project/project-v5.md), [Stack v4](../stack/stack-v4.md), source commit `703f6d558b3217c83a4f947bec313a1cdbe16693`. [Peta awal](milestones.md) tetap menjadi catatan M1–M3 dan rancangan lama M4 CSP sebelum SSO.

| Outcome | Milestone | Paket | Bukti akhir |
| --- | --- | --- | --- |
| `OUT-01`, `DEL-01`, `SC-01`–`SC-04` | M1–M3 achieved | `WP-01`–`WP-08` | [M3 closure](../../checkpoints/M3-CLOSURE-001.md) dan bukti browser/visual |
| `OUT-02`, `REQ-16`/`REQ-17`, `SC-05` | [M4](milestones/M4-google-sso.md) in-progress | `WP-11` approved | [CK PASS](../../feedback/M4-WP11-CK-001-703f6d5.md): verifikasi Google server dan sesi yang dapat dibaca/dicabut |
| `OUT-02`, `REQ-15`/`REQ-18`, `SC-05`–`SC-07` | M4 | `WP-12` planned | Google pada Login/Register, Logout dua jalur, serta setup Prettier/ESLint yang dikomit dan bukti scope WP-12 setelah revisi ticket set |
| `OUT-01`/`OUT-02`, `SC-01`–`SC-07` | M4 | `WP-13` planned | Bukti Google nyata, kasus negatif, regresi website, dan pemeriksaan statis scope WP-13 setelah revisi ticket set |
| `OUT-01`, `SC-02` | [M5 CSP](milestones/M5-csp-hardening.md) planned | `WP-09` | Katalog tanpa URL gambar `blob:` dengan perilaku sama |
| `OUT-01`/`OUT-02`, `SC-01`–`SC-07` | M5 | `WP-10` | CSP dari respons server lokal, GIS/popup dan seluruh alur lulus |

## Urutan dan pekerjaan paralel

```text
M3 achieved ──> WP-11 ──> WP-12 ──> WP-13 ──┐
     │                                       │
     └──────────────> WP-09 ────────────────┴──> WP-10
```

Adjacency paket aktif: `WP-11 -> WP-12` (backend interface; WP-11 approved), `WP-11 -> WP-13` (trust evidence), `WP-12 -> WP-13` (UI verification dan setup formatter/linter setelah revisi ticket set), `WP-09 -> WP-10` (catalog interface), `WP-13 -> WP-10` (GIS/CSP evidence). D-12 dan revisi ticket set adalah gate kontrak sebelum kewajiban statis WP-12 berlaku. M3 adalah baseline preservasi untuk kelimanya. Tidak ada edge `WP-09` ke paket M4. ID `WP-09`/`WP-10` dipertahankan dari rancangan CSP lama untuk keterlacakan. Web Client ID dan authorized origin adalah gerbang eksternal untuk exit `WP-13`.

**Fixture-replacement map:** verifier/respons terkontrol pada tes `WP-11`/`WP-12` → uji Google nyata `WP-13`, dengan invariant hanya identitas valid menghasilkan sesi. JSON katalog tetap fixture lokal; `WP-09` hanya mengganti jalur gambar `blob:` dan `WP-10` membuktikan perilaku di bawah CSP. Data demo `localStorage` tidak bermigrasi ke backend.

**Readiness:** `WP-11` telah approved. `WP-12` dapat mengonsumsi antarmuka WP-11, tetapi ticket set M4 perlu revisi untuk menambahkan setup serta bukti formatting/linting sebelum kewajiban baru dibekukan; `WP-13` menunggu WP-12 dan konfigurasi Google untuk exit. `WP-09` independen; `WP-10` menunggu `WP-09` dan bukti `WP-13`. Perubahan working tree yang belum dikomit tidak menaikkan status WP-12.
