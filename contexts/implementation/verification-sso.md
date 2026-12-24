# Verifikasi lintas milestone dan readiness — SSO

**Baseline:** source commit `703f6d558b3217c83a4f64e680a9cee997923`, [M3 closure](../../checkpoints/M3-CLOSURE-001.md), [WP-11 CK PASS](../../feedback/M4-WP11-CK-001-703f6d5.md), [Project v5](../project/project-v5.md), dan [Stack v4](../stack/stack-v4.md). [Verifikasi awal](verification.md) mencatat gerbang M1–M3 sebelum penambahan SSO.

| Concern | Pemeriksaan dan bukti minimum | Bila gagal |
| --- | --- | --- |
| Trust Google | Backend memverifikasi signature, audience, issuer, expiry; identitas aplikasi memakai `sub`. Uji token valid dan varian salah, tanpa log token. | Kembali ke `WP-11`; jangan membuat sesi dari klaim browser. |
| Sesi | Cookie opaque/HttpOnly menunjuk sesi memori; status bertahan saat reload, cookie hilang/invalid/expired tidak masuk; Logout mencabut server session dan cookie. Catat hasil HTTP/browser. | Kembali ke `WP-11`/`WP-12`. |
| CSRF/origin | Pembentukan dan pengakhiran sesi menolak request origin yang tidak sah; atribut cookie diuji pada origin lokal yang dipakai. | Kembali ke `WP-11`. |
| Alur UI | Login dan Register membuka pilihan Google; valid → Beranda Logged in; gagal/batal → Public. Avatar dropdown dapat dipakai keyboard/mouse; Logout Google dan demo → Public setelah reload. Capture desktop/mobile. | Kembali ke `WP-12`. |
| Transisi dua jalur | UI mencegah login jalur lain sebelum Logout; uji demo → Google dan Google → demo. Jika state lama menyisakan keduanya, Google yang diverifikasi menjadi tampilan sampai Logout. Logout mengakhiri keduanya dan data Register demo tetap tersedia. | Kembali ke D-10 dan `WP-12`/`WP-13`. |
| Regresi M3 | Register/Login demo sukses/gagal, validasi, header, navigasi, JSON/filter, aset/kegagalan, dan tata letak desktop/mobile tetap lulus. | Kembali ke paket yang merusak seam. |
| Formatting M4 berikutnya | Setelah ticket set diperbarui, WP-12 menyiapkan konfigurasi Prettier 3.10.3 yang dikomit dan membuktikan `npm run format:check` untuk source `js/mjs/cjs/css/html`; WP-13 memakai setup itu dan membuktikan scope kode yang diubahnya. Simpan konfigurasi/commit, daftar file terdampak, output, dan exit code 0 per paket. Tidak berlaku surut pada WP-11. | Kembali ke pemilik paket terkait; bila masalah berasal dari kode lama yang tak termasuk scope, tetapkan baseline/pengecualian melalui planning sebelum menambah syarat tiket. |
| Linting M4 berikutnya | Setelah ticket set diperbarui, WP-12 menyiapkan ESLint 10.17.0 dan `@eslint/js` recommended yang dikomit; WP-12/13 masing-masing membuktikan `npm run lint` untuk JavaScript yang diubah, dengan konfigurasi/commit, daftar file terdampak, output, dan exit code 0. Perlakuan warning mengikuti konfigurasi, tanpa kebijakan `--max-warnings 0` baru. Bukti tes fungsional tidak menggantikan baris ini. | Kembali ke pemilik paket terkait; jangan menambahkan blocking row pada tiket frozen atau mengubah lint severity diam-diam. |
| Integrasi nyata | Web Client ID dan authorized origin tersedia; uji browser dengan akun Google sungguhan dari Login dan Register membuktikan backend sign-in → sesi → reload/Logout. Simpan ringkasan pendek berisi commit, origin, browser, hasil, dan observasi HTTP tersanitasi tanpa credential atau screenshot akun. [WP-13 revision 3](../../tickets/M4-WP/M4-WP13-v3.md) menetapkan format bukti efektif. | M4 tetap terbuka; test double tidak menutup gate `WP-13`. |
| CSP lokal | Setelah M4, server mengirim header pada tiga HTML route; cek GIS, popup/COOP, aset, API, form, katalog dan violation di browser. | Kembali ke `WP-09`/`WP-10`; M5 tetap planned sampai gerbang lulus. |

## Readiness board

| Area | Status | Alasan |
| --- | --- | --- |
| Target dan scope | complete | Project v5 menetapkan SSO jalur kedua, Logout kedua jalur, tanpa DB akun. |
| Project state | complete | Existing-code: M1–M3 achieved, demo dan katalog menjadi baseline preservasi. |
| Stack/batas trust | complete untuk rencana | Stack v4 mempertahankan Node, GIS, library resmi, dan sesi memori serta memilih Prettier/ESLint; WP-11 sudah approved. |
| Keputusan | complete untuk konteks M4 | D-09, D-10, dan D-12 confirmed; D-11 policy CSP M5 masih proposed. Setup D-12 belum ada pada source commit. |
| Paket/dependensi | partial untuk tiket berikutnya | [M4](milestones/M4-google-sso.md) memetakan WP-12 sebagai pemilik setup dan WP-13 konsumennya; ticket set M4 frozen belum memuat kewajiban ini. |
| Integrasi eksternal | blocked untuk exit M4 | Web Client ID dan authorized origin belum tersedia. |
| Bukti | partial | WP-11 memiliki CK PASS. Konfigurasi Prettier/ESLint baru diamati di working tree; belum ada bukti setup pada commit. Google nyata dan CSP tetap pending. |

**Implementation Context:** siap sebagai rencana M4 yang diperbarui. `WP-11` approved; `WP-12` mengikuti kontrak WP-11, `WP-13` mengikuti WP-12 dan membutuhkan konfigurasi Google untuk exit, serta `WP-10` mengikuti bukti WP-09/WP-13. **Ticket-generation readiness untuk kewajiban statis WP-12/13: `not-ready` sampai ticket set M4 direvisi**, dengan acceptance dan Review Contract terpisah untuk formatting serta linting. Dokumen ini tidak mengubah tiket frozen atau menandai M4 selesai.

## Approval-needed dan change triggers

- **D-10 confirmed:** pengguna memilih Logout wajib sebelum berpindah antara demo dan Google. WP-12/13 membuktikan guard kedua arah dan penanganan state lama; perubahan ke switch langsung memerlukan revisi konteks.
- **D-11 proposed:** policy CSP persisnya ditentukan dari resource nyata; produksi memerlukan host dan pemeriksaan header tersendiri.
- **Konfigurasi Google:** Web Client ID dan authorized origin harus diberikan/dibuat sebelum gate `WP-13`; ketiadaannya tidak menghalangi pekerjaan backend lokal dan UI terisolasi.
- **D-12 confirmed untuk planning:** setup formatter/linter yang belum dikomit harus menjadi output WP-12 dan input WP-13. Jika konfigurasi atau severity berbeda saat dikomit, revisi keputusan/verification dan ticket set sebelum bukti diterima.
- Perubahan kebutuhan sesi lintas restart/multi-instance, database akun, protected course, atau hosting memicu revisi Project/Stack/arsitektur dan edge paket sebelum tiket terkait dijalankan.
