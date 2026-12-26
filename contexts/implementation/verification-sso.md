# Verifikasi lintas milestone — M4 baseline, M5 Beranda, M6 CSP

**Baseline aktif:** source commit `60b42ae0b12a82ba8c3efa1a7aefb9796445c813`, [M6 closure](../../checkpoints/M6-CLOSURE-001.md), [Project v8](../project/project-v8.md), dan [Stack v7](../stack/stack-v7.md). [Verifikasi awal](verification.md) mencatat gerbang M1–M3. Baris M4/M5/M6 di bawah merekam kontrak yang sudah diterima; bukti closure adalah status akhirnya.

| Kontrak M4 historis | Pemeriksaan dan bukti minimum | Bila gagal |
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
| CSP lokal M6 | Setelah M5, server mengirim header enforced pada `/beranda`, Login/Register, dan respons kesalahan dokumen; cek redirect, HEAD, GIS, popup/COOP, aset, API, form, katalog, newsletter, kategori, dan popup course serta violation di browser. | Jika gagal, kembali ke `WP-09`/`WP-10`; [gerbang M6](../../checkpoints/M6-CLOSURE-001.md) kini lulus. |

## Verifikasi M5 dan handoff M6

**Hasil gate:** M5 `achieved` pada [M5 closure](../../checkpoints/M5-CLOSURE-001.md); M6 `achieved` pada [M6 closure](../../checkpoints/M6-CLOSURE-001.md). Tabel di bawah tetap menjadi kontrak verifikasi yang digunakan; catatan readiness perencanaan di bawahnya merekam keadaan sebelum penutupan. M6 `WP-10` telah mengonsumsi handoff M5 dan `WP-09`.

| Paket / sumber | Bukti pada revisi kode paket | Bila gagal |
| --- | --- | --- |
| `WP-14` / `REQ-19`, `SC-08` | Browser Public/Logged in desktop/mobile: Subscribe dan Enter, email valid/duplikat/tidak valid, kedua teks alert, daftar unik di `localStorage` setelah reload, tanpa request pengiriman email. | Kembali ke `WP-14`; jangan mengganti simulasi dengan layanan yang tidak disetujui. |
| `WP-15` / `REQ-20`, `SC-09` | Kategori tab/header/footer berasal dari JSON yang sama; klik dan keyboard memfilter, Semua Kelas mereset, Escape/klik luar menutup, keadaan aktif benar, JSON gagal tidak menghasilkan kategori palsu; navigasi akun tetap bekerja. | Kembali ke `WP-15`; jangan membuat daftar kategori kedua. |
| `WP-16` / `REQ-21`, `SC-10` | Tiap kartu membuka detail field JSON yang cocok; close/Escape dan fokus kembali; desktop/mobile, keyboard, JSON/aset gagal, serta regresi akun. | Kembali ke `WP-16`; selaraskan dengan M6 `WP-09` bila jalur gambar berubah. |
| `WP-18` / permintaan route Beranda | `GET`/`HEAD /` memberi redirect dengan `Location: /beranda`; `/beranda` menyajikan Beranda pada direct load dan reload. Periksa tujuan navigasi logo, Login/Register, login demo/Google, dan Logout; semua CSS/JS/JSON/gambar termuat tanpa 404 pada Public/Logged in desktop/mobile. Buktikan 302 `/beranda/` menuju `/beranda` serta 404 `/index.html` sesuai D-14, lalu jalankan tes server/harness, `npm run format:check` dan `npm run lint`. | Kembali ke `WP-18`; jangan menutup M5 atau membekukan CSP M6 pada path lama. |
| `WP-19` / satu halaman respons dan header bersama | Cocokkan seluruh pemetaan 4xx/5xx pada [daftar teks](milestones/M5-WP19-response-map.md), termasuk fallback kode belum terdaftar; `GET`/`HEAD` untuk 404, 500, dan 502 yang dipicu terkendali memberi status asli. `GET` menyajikan HTML Indonesia berisi angka kode yang sama, judul, deskripsi, dan tombol `/beranda`; `HEAD` tanpa body. API tetap JSON, aset hilang tidak menjadi halaman HTML, dan 1xx/2xx/3xx mengikuti alur normal. Capture desktop/mobile untuk 404 dan contoh 4xx/5xx; regresi header bersama di Beranda Public/Logged in, Login/Register, kategori, avatar, Logout, dan logo. Jalankan tes server terkait, `npm run format:check`, dan `npm run lint`. | Kembali ke `WP-19`; gate M5 menunggu pemetaan, respons, dan regresi header yang benar. |
| Disiplin kode M5 / Stack v5 | Tiap paket yang mengubah kode mencatat `npm run format:check` dan `npm run lint` secara terpisah dengan commit, scope file, konfigurasi, output, dan exit code 0. Severity ESLint mengikuti konfigurasi yang dikomit; tidak ada `--max-warnings 0` baru. | Tentukan baseline/pengecualian untuk pelanggaran lama di planning; jangan perluas cleanup di tiket. |
| Gate M5 → M6 | Regresi M4 dan katalog Public/Logged in tetap lulus pada `/beranda`. M6 `WP-10` kemudian mengulangi alur M5 dengan header CSP server yang nyata pada route dan path aset final. | M5 belum achieved; M6 `WP-10` belum boleh menutup gate. |

## Verifikasi M6 CSP

**Hasil gate:** [M6 closure](../../checkpoints/M6-CLOSURE-001.md) menetapkan `achieved` pada code commit `60b42ae0b12a82ba8c3efa1a7aefb9796445c813`. [WP-09 CK-001](../../feedback/M6-WP09-CK-001.md) dan [WP-10 CK-002](../../feedback/M6-WP10-CK-002.md) `PASS`; matriks HTTP, alur browser, Google nyata, kegagalan/batal, dan pemeriksaan statis memenuhi baris di bawah untuk server lokal. Baris diagnosis merekam kondisi sebelum implementasi.

| Tahap / bukti | Batas penerimaan dan tindakan bila gagal |
| --- | --- |
| Diagnosis pra-implementasi | [Laporan lokal](milestones/M6-csp-hardening.md#rekonsiliasi-kode-dan-laporan-csp) mencatat report-only, enam pelanggaran inline style GIS, serta dua respons `/gsi/button` 403 pada Client ID terkontrol. Laporan dengan `headerSource: playwright-injected-candidate` tidak membuktikan header server. Popup terbuka tidak membuktikan sign-in. Bukti ini tidak menjadi dasar [closure M6](../../checkpoints/M6-CLOSURE-001.md). |
| `WP-09` | Pada commit paket, uji aset valid, hilang, MIME keliru, decode rusak, JSON gagal, filter, kartu dan popup pada desktop/mobile; buktikan kebutuhan `blob:` hilang. Bila salah, perbaiki jalur katalog dan ulangi regresi popup sebelum `WP-10`. |
| Header `WP-10` | Catat header mentah `Content-Security-Policy` dari server dan policy tepat pada `/beranda`, `/login/`, `/register/`, dan contoh dokumen 404/5xx. Catat perilaku redirect `/`/`/beranda/`, HEAD, API dan aset tanpa mengubah status/body yang diterima M5. Report-only boleh menyertai diagnosis tetapi tidak memenuhi exit gate. |
| Browser `WP-10` | Uji Public, demo, Login/Register Google nyata pada origin terdaftar, gagal/batal, sesi/reload/Logout, katalog gagal, newsletter, kategori, footer, popup course, desktop/mobile. Rekam violation, request gagal, console, COOP dan hasil popup; selesaikan pelanggaran inline style GIS dengan allowance terkecil yang dibuktikan. Jika alur terblokir, ubah policy atau dependensi yang tepat lalu ulangi. |
| Reproduksibilitas | Simpan commit, asal header `server`, origin, browser/versi, viewport, skenario, hasil, path bukti, dan hasil `npm run format:check` serta `npm run lint` terpisah. Jangan simpan token, cookie, credential, atau identitas akun Google. Perubahan GIS, browser, origin, atau host memicu cek ulang yang relevan. |

## Readiness board

| Area | Status | Dasar |
| --- | --- | --- |
| Target dan scope | complete untuk planning M5 | Project v8 `OUT-03`/`REQ-19`–`REQ-25`; Stack v7 `CD-14`–`CD-20`. |
| Project state dan batas | complete | Existing-code pada `a0dadcc2`; M4 closure mengikat demo, Google, Logout, katalog, dan visual sebagai baseline. |
| Keputusan dan tooling | complete untuk M5 | D-01–D-10 confirmed; Prettier/ESLint dan perintahnya telah ada pada commit M4. D-11 adalah usulan M6, bukan gate M5. |
| Paket/dependensi | complete untuk sumber tiket M5 | `WP-14`–`WP-16` memiliki scope dan bukti sendiri serta paralel setelah M4. |
| Tambahan route M5 | complete untuk ticket planning | `WP-18` memakai Project v7, Stack v6, dan D-14 confirmed pada code commit `4e8de03f`. |
| Tambahan respons M5 | complete untuk ticket planning | `WP-19` dan D-15 memakai Project v8 `REQ-24`/`REQ-25`/`SC-12`/`SC-13` serta Stack v7 `CD-19`/`CD-20`. `H-M5-18` sudah approved. |
| Integrasi eksternal | complete untuk baseline M4 | Uji Google nyata pada origin terdaftar lulus di M4 closure; perubahan origin/integrasi memerlukan pengujian ulang. |
| M6 | achieved untuk server lokal | `WP-09`/`WP-10` approved; [M6 closure](../../checkpoints/M6-CLOSURE-001.md) mengikat header enforced server, Google nyata, dan regresi pada commit final. |

**Implementation Context:** M6 telah ditutup untuk server lokal dan sumber Project v8/Stack v7 tetap aktif. `WP-09`/`WP-10` approved; policy CSP final didasarkan pada resource yang diamati dan diuji sebagai header enforced dari server. Host produksi memerlukan keputusan dan verifikasi tersendiri.

## Change triggers

- Perubahan kebutuhan sesi lintas restart/multi-instance, database akun, protected course, pengiriman email nyata, sinkronisasi newsletter, atau hosting memicu revisi Project/Stack/arsitektur.
- Perubahan GIS, origin, browser, atau resource memicu pengujian ulang M4/M6 yang relevan.
- Perubahan konfigurasi Prettier/ESLint atau severity memicu penilaian ulang disiplin kode sebelum tiket berikutnya dibekukan.
