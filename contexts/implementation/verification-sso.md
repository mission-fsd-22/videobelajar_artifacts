# Verifikasi lintas milestone dan readiness — SSO

**Baseline:** source commit `df2905abcef5330f420ec4f64e680a9cee997923`, [M3 closure](../../checkpoints/M3-CLOSURE-001.md), [Project v5](../project/project-v5.md), dan [Stack v3](../stack/stack-v3.md). [Verifikasi awal](verification.md) mencatat gerbang M1–M3 sebelum penambahan SSO.

| Concern | Pemeriksaan dan bukti minimum | Bila gagal |
| --- | --- | --- |
| Trust Google | Backend memverifikasi signature, audience, issuer, expiry; identitas aplikasi memakai `sub`. Uji token valid dan varian salah, tanpa log token. | Kembali ke `WP-11`; jangan membuat sesi dari klaim browser. |
| Sesi | Cookie opaque/HttpOnly menunjuk sesi memori; status bertahan saat reload, cookie hilang/invalid/expired tidak masuk; Logout mencabut server session dan cookie. Catat hasil HTTP/browser. | Kembali ke `WP-11`/`WP-12`. |
| CSRF/origin | Pembentukan dan pengakhiran sesi menolak request origin yang tidak sah; atribut cookie diuji pada origin lokal yang dipakai. | Kembali ke `WP-11`. |
| Alur UI | Login dan Register membuka pilihan Google; valid → Beranda Logged in; gagal/batal → Public. Avatar dropdown dapat dipakai keyboard/mouse; Logout Google dan demo → Public setelah reload. Capture desktop/mobile. | Kembali ke `WP-12`. |
| Transisi dua jalur | UI mencegah login jalur lain sebelum Logout; uji demo → Google dan Google → demo. Jika state lama menyisakan keduanya, Google yang diverifikasi menjadi tampilan sampai Logout. Logout mengakhiri keduanya dan data Register demo tetap tersedia. | Kembali ke D-10 dan `WP-12`/`WP-13`. |
| Regresi M3 | Register/Login demo sukses/gagal, validasi, header, navigasi, JSON/filter, aset/kegagalan, dan tata letak desktop/mobile tetap lulus. | Kembali ke paket yang merusak seam. |
| Integrasi nyata | Web Client ID dan authorized origin tersedia; uji browser dengan akun Google sungguhan membuktikan token → backend → sesi → reload/Logout. Simpan origin/versi/hasil tanpa credential. | M4 tetap terbuka; test double tidak menutup gate `WP-13`. |
| CSP lokal | Setelah M4, server mengirim header pada tiga HTML route; cek GIS, popup/COOP, aset, API, form, katalog dan violation di browser. | Kembali ke `WP-09`/`WP-10`; M5 tetap planned sampai gerbang lulus. |

## Readiness board

| Area | Status | Alasan |
| --- | --- | --- |
| Target dan scope | complete | Project v5 menetapkan SSO jalur kedua, Logout kedua jalur, tanpa DB akun. |
| Project state | complete | Existing-code: M1–M3 achieved, demo dan katalog menjadi baseline preservasi. |
| Stack/batas trust | complete untuk rencana | Stack v3 memilih Node, GIS, library resmi, dan sesi memori; detail kontrak pada WP-11. |
| Keputusan | complete untuk M4 | D-09 dan D-10 confirmed; D-11 policy CSP M5 masih proposed. |
| Paket/dependensi | complete untuk peta kandidat | [M4](milestones/M4-google-sso.md) dan [M5 CSP](milestones/M5-csp-hardening.md) memetakan WP-09–WP-13. |
| Integrasi eksternal | blocked untuk exit M4 | Web Client ID dan authorized origin belum tersedia. |
| Bukti | pending | Belum ada kode backend, tes SSO, atau header CSP; closure M3 adalah baseline. |

**Implementation Context:** siap sebagai sumber tiket awal `WP-11` dan `WP-09`. `WP-12` mengikuti kontrak WP-11, `WP-13` membutuhkan konfigurasi Google untuk bukti akhir, dan `WP-10` mengikuti bukti WP-09/WP-13. Tidak ada milestone baru yang achieved karena dokumen ini.

## Approval-needed dan change triggers

- **D-10 confirmed:** pengguna memilih Logout wajib sebelum berpindah antara demo dan Google. WP-12/13 membuktikan guard kedua arah dan penanganan state lama; perubahan ke switch langsung memerlukan revisi konteks.
- **D-11 proposed:** policy CSP persisnya ditentukan dari resource nyata; produksi memerlukan host dan pemeriksaan header tersendiri.
- **Konfigurasi Google:** Web Client ID dan authorized origin harus diberikan/dibuat sebelum gate `WP-13`; ketiadaannya tidak menghalangi pekerjaan backend lokal dan UI terisolasi.
- Perubahan kebutuhan sesi lintas restart/multi-instance, database akun, protected course, atau hosting memicu revisi Project/Stack/arsitektur dan edge paket sebelum tiket terkait dijalankan.
