# Peta milestone aktif — tahap Google SSO

**Baseline:** [Project v5](../project/project-v5.md), [Stack v3](../stack/stack-v3.md), source commit `df2905abcef5330f420ec4f64e680a9cee997923`. [Peta awal](milestones.md) tetap menjadi catatan M1–M3 dan rancangan lama M4 CSP sebelum SSO.

| Outcome | Milestone | Paket | Bukti akhir |
| --- | --- | --- | --- |
| `OUT-01`, `DEL-01`, `SC-01`–`SC-04` | M1–M3 achieved | `WP-01`–`WP-08` | [M3 closure](../../checkpoints/M3-CLOSURE-001.md) dan bukti browser/visual |
| `OUT-02`, `REQ-16`/`REQ-17`, `SC-05` | [M4](milestones/M4-google-sso.md) planned | `WP-11` | Verifikasi Google server dan sesi yang dapat dibaca/dicabut |
| `OUT-02`, `REQ-15`/`REQ-18`, `SC-05`–`SC-07` | M4 | `WP-12` | Google pada Login/Register dan Logout kedua jalur dari avatar |
| `OUT-01`/`OUT-02`, `SC-01`–`SC-07` | M4 | `WP-13` | Bukti Google nyata, kasus negatif, dan regresi website |
| `OUT-01`, `SC-02` | [M5 CSP](milestones/M5-csp-hardening.md) planned | `WP-09` | Katalog tanpa URL gambar `blob:` dengan perilaku sama |
| `OUT-01`/`OUT-02`, `SC-01`–`SC-07` | M5 | `WP-10` | CSP dari respons server lokal, GIS/popup dan seluruh alur lulus |

## Urutan dan pekerjaan paralel

```text
M3 achieved ──> WP-11 ──> WP-12 ──> WP-13 ──┐
     │                                       │
     └──────────────> WP-09 ────────────────┴──> WP-10
```

Adjacency paket aktif: `WP-11 -> WP-12` (backend interface), `WP-11 -> WP-13` (trust evidence), `WP-12 -> WP-13` (UI verification), `WP-09 -> WP-10` (catalog interface), `WP-13 -> WP-10` (GIS/CSP evidence). M3 adalah baseline preservasi untuk kelimanya. Tidak ada edge `WP-09` ke paket M4. ID `WP-09`/`WP-10` dipertahankan dari rancangan CSP lama untuk keterlacakan, meskipun milestone aktifnya kini M5. Web Client ID dan authorized origin adalah gerbang eksternal untuk exit `WP-13`.

**Fixture-replacement map:** verifier/respons terkontrol pada tes `WP-11`/`WP-12` → uji Google nyata `WP-13`, dengan invariant hanya identitas valid menghasilkan sesi. JSON katalog tetap fixture lokal; `WP-09` hanya mengganti jalur gambar `blob:` dan `WP-10` membuktikan perilaku di bawah CSP. Data demo `localStorage` tidak bermigrasi ke backend.

**Readiness:** `WP-11` dan `WP-09` dapat diturunkan menjadi tiket dari konteks ini. `WP-12` menunggu antarmuka WP-11 dirinci; `WP-13` menunggu integrasi dan konfigurasi Google; `WP-10` menunggu `WP-09` dan bukti `WP-13`. Status planned/revisiting adalah status perencanaan, bukan klaim pekerjaan kode telah dimulai.
