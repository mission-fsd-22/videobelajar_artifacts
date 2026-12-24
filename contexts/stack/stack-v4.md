# Stack Context — videobelajar dengan Google SSO

## Project Baseline and Decision Boundary

[Project Context v5](../project/project-v5.md) mempertahankan website tiga halaman responsif, katalog JSON, dan alur Register/Login demo di browser. Tahap baru menambahkan Google SSO pada Login dan Register. Identitas Google diverifikasi oleh backend Node milik proyek; sesi aplikasi dipertahankan saat reload dan dapat diakhiri dari dropdown avatar. Database akun tidak diperlukan. Penyimpanan profil, otorisasi course, dan host produksi belum termasuk target ini.

Stack ini memilih kemampuan untuk dua jalur masuk yang berbeda. Keadaan demo di browser tetap simulasi dan tidak menjadi identitas tepercaya. Keadaan Google hanya terbentuk setelah verifikasi token pada backend. Google Web Client ID dan authorized origin diperlukan untuk uji Google sungguhan, tetapi belum tersedia.

## Case Discovery Inventory

### CD-01 Navigasi awal Public

Public membuka Beranda dan mencapai Login atau Register melalui header/menu; sumber: Project v5, Alur Utama dan REQ-05.

### CD-02 Register demo valid dan pesan sukses

Register demo yang valid tetap di halaman dan memberi pesan hanya setelah data demo tersimpan; sumber: REQ-09/REQ-10.

### CD-03 Login demo cocok dan keadaan Logged in

Data demo yang cocok membuka Beranda Logged in; sumber: REQ-09 dan SC-03.

### CD-04 Input atau Login demo tidak cocok

Input tidak valid atau data demo tidak cocok tidak menghasilkan keadaan Logged in; sumber: REQ-08/REQ-09.

### CD-05 Tampilan dan aset desktop/mobile

Ketiga halaman dan keadaan header tetap terbaca di desktop/mobile dengan aset Figma; sumber: REQ-04/REQ-07/REQ-13.

### CD-06 Batas kontrol yang masih ditunda

Lupa password, klik kartu course, newsletter, dan dropdown kategori hover tidak menjadi perilaku tahap SSO; Google dan avatar Logout kini aktif. Sumber: Project v5, Mengakses akun, Menjelajahi Beranda, dan Success and Acceptance.

### CD-07 Pemeriksaan dan keputusan review

Alur lama dan baru harus menghasilkan bukti browser yang dapat ditinjau; sumber: SC-01/SC-04/SC-05–SC-07.

### CD-08 JSON katalog dan filter kategori

Kategori dan kartu tetap berasal dari satu JSON dan tab memfilter kartu yang sesuai; sumber: REQ-12.

### CD-09 Google valid dari Login atau Register

Pemilihan Google yang menghasilkan ID token valid untuk aplikasi membuat sesi dan membuka Beranda Logged in; sumber: REQ-15/REQ-16 dan SC-05.

### CD-10 Google gagal, batal, atau token tidak sah

Pembatalan dan bukti identitas yang gagal diverifikasi tidak membuat sesi; sumber: REQ-16 dan SC-05. Percobaan token salah audience, kedaluwarsa, atau tanda tangan tidak sah adalah kondisi gagal teknis yang disimpulkan dari batas verifikasi.

### CD-11 Reload dan Logout sesi Google

Sesi yang masih berlaku dikenali setelah reload. Logout mengakhirinya dan Beranda kembali Public, termasuk setelah reload; sumber: REQ-18, SC-05, SC-07.

### CD-12 Logout dan regresi jalur demo

Alur demo yang lama tetap bekerja dan Logout demo mengembalikan Beranda Public; sumber: REQ-09, REQ-15, REQ-18, SC-06/SC-07.

### CD-13 Konfigurasi dan batas browser Google

Integrasi Google memerlukan Web Client ID, authorized origin, resource Google yang diizinkan kebijakan browser, dan koneksi aman pada lingkungan yang dituju; sumber: kebutuhan SSO Project v5 dan dokumentasi Google. Host produksi belum dipilih.

## Stack Overview

| Stack | Stack Version | Peran |
| --- | --- | --- |
| **HTML** | Living Standard | Struktur tiga halaman dan kontrol |
| **CSS** | CSS Snapshot 2026 | Layout responsif dan aset visual |
| **JavaScript browser** | ECMAScript 2026 | Alur UI, demo, katalog, dan jembatan Google |
| **Web Storage API** | HTML Living Standard | Data dan penanda login demo |
| **Penyajian HTTP satu origin** | N/A — method | Halaman, aset, dan antarmuka sesi aplikasi |
| **Pencocokan kredensial demo di browser** | N/A — method | Menjaga alur demo yang diterima |
| **Google Identity Services untuk Web** | N/A — Google-hosted release | Pemilihan akun dan ID token di browser |
| **Node.js** | 24.x LTS; 24.24.0 ditinjau | Runtime backend dan pemeriksaan |
| **google-auth-library** | 11.x; 11.4.1 ditinjau | Verifikasi ID token Google di backend |
| **Sesi memori dengan cookie opaque** | N/A — method | Sesi Google yang dapat diakhiri tanpa database |
| **Playwright Test** | 1.66.1 | Pemeriksaan browser desktop/mobile |
| **Prettier** | 3.10.3 | Formatter proyek untuk JavaScript, CSS, dan HTML |
| **ESLint** | 10.17.0 | Linter JavaScript browser dan Node |

## Case Handling

| Case | Stack dan cara menangani | Kelebihan untuk case | Batas atau risiko |
| --- | --- | --- | --- |
| [CD-01 — Navigasi awal Public](#cd-01-navigasi-awal-public) | [HTML](#stack-overview), [JavaScript browser](#stack-overview), dan [HTTP satu origin](#stack-overview) menjaga lintasan halaman. | Navigasi lama tetap sederhana. | Target tautan perlu diuji. |
| [CD-02 — Register demo valid dan pesan sukses](#cd-02-register-demo-valid-dan-pesan-sukses) | [JavaScript browser](#stack-overview) memvalidasi dan [Web Storage](#stack-overview) menyimpan data demo. | Alur demo tidak memerlukan database. | Penyimpanan browser tidak aman untuk kredensial nyata. |
| [CD-03 — Login demo cocok dan keadaan Logged in](#cd-03-login-demo-cocok-dan-keadaan-logged-in) | [Pencocokan demo](#stack-overview) membaca [Web Storage](#stack-overview); [JavaScript browser](#stack-overview) memperbarui header. | Perilaku lama dapat dipertahankan. | Hanya simulasi yang dapat dimanipulasi browser. |
| [CD-04 — Input atau Login demo tidak cocok](#cd-04-input-atau-login-demo-tidak-cocok) | [HTML](#stack-overview) dan [JavaScript browser](#stack-overview) menolak input yang tidak cocok. | Kegagalan demo tetap terlihat. | Validasi client tidak memberi keamanan akun. |
| [CD-05 — Tampilan dan aset desktop/mobile](#cd-05-tampilan-dan-aset-desktopmobile) | [HTML](#stack-overview) dan [CSS](#stack-overview) mempertahankan layout. | Acuan visual tetap dipakai. | Tombol Google resmi mungkin memerlukan penyesuaian visual. |
| [CD-06 — Batas kontrol yang masih ditunda](#cd-06-batas-kontrol-yang-masih-ditunda) | [HTML](#stack-overview) dan [JavaScript browser](#stack-overview) hanya mengaktifkan Google dan Logout yang kini diminta. | Tidak memperluas fitur lain. | Review perlu membedakan tombol tampil dari fungsi aktif. |
| [CD-07 — Pemeriksaan dan keputusan review](#cd-07-pemeriksaan-dan-keputusan-review) | [Playwright](#stack-overview) pada [Node.js](#stack-overview) menjalankan alur dan capture. | Regresi dapat diulang. | Uji Google sungguhan memerlukan konfigurasi Google. |
| [CD-08 — JSON katalog dan filter kategori](#cd-08-json-katalog-dan-filter-kategori) | [JavaScript browser](#stack-overview) memuat JSON dari [HTTP satu origin](#stack-overview). | Katalog tetap tanpa backend data. | Gagal muat harus tetap terlihat. |
| [CD-09 — Google valid dari Login atau Register](#cd-09-google-valid-dari-login-atau-register) | [Google Identity Services](#stack-overview) memberi ID token; [google-auth-library](#stack-overview) pada [Node.js](#stack-overview) memverifikasinya sebelum [sesi memori](#stack-overview) dibuat. | Satu jalur verifikasi untuk dua halaman. | Perlu Web Client ID dan Google tersedia. |
| [CD-10 — Google gagal, batal, atau token tidak sah](#cd-10-google-gagal-batal-atau-token-tidak-sah) | [google-auth-library](#stack-overview) memeriksa bukti; [Node.js](#stack-overview) tidak membuat sesi bila gagal. | Header Public tidak bergantung pada klaim client. | Kasus negatif harus diuji tanpa layanan Google nyata. |
| [CD-11 — Reload dan Logout sesi Google](#cd-11-reload-dan-logout-sesi-google) | [Sesi memori dengan cookie opaque](#stack-overview) mengenali reload dan menghapus sesi saat Logout. | Tidak perlu database, logout dapat mencabut sesi di server. | Restart server mengakhiri semua sesi; multi-instance memerlukan store bersama. |
| [CD-12 — Logout dan regresi jalur demo](#cd-12-logout-dan-regresi-jalur-demo) | [JavaScript browser](#stack-overview) menghapus penanda demo di [Web Storage](#stack-overview); [Playwright](#stack-overview) memeriksa dua jalur. | Akun demo tetap tersedia setelah logout. | Dua sumber keadaan harus diprioritaskan secara jelas bila keduanya aktif. |
| [CD-13 — Konfigurasi dan batas browser Google](#cd-13-konfigurasi-dan-batas-browser-google) | [Google Identity Services](#stack-overview), [HTTP satu origin](#stack-overview), dan [Node.js](#stack-overview) memakai konfigurasi origin yang sesuai. | Integrasi dapat diuji pada origin lokal yang terdaftar. | CSP/COOP dan host produksi harus dibuktikan pada lingkungan yang digunakan. |

## Manual Validation Candidates

Tidak ada kandidat produk alternatif yang dipilih untuk evaluasi pada tahap ini. Google Web Client ID, authorized origin, dan perilaku popup perlu uji integrasi nyata sebelum SSO dinyatakan selesai.

## Cross-Stack Behavior and Trade-offs

Google Identity Services hanya mengautentikasi pengguna pada momen masuk; aplikasi mengelola sesi sendiri. Browser mengirim ID token ke backend Node pada origin aplikasi, dan backend memverifikasi signature, audience, issuer, serta expiry melalui library resmi sebelum membuat sesi. `sub` menjadi identitas Google di dalam sesi, bukan alamat e-mail yang dapat berubah. Tidak ada database atau pengaitan akun demo dengan identitas Google. Jalur demo tetap dapat ditinjau tetapi tidak memiliki jaminan kepercayaan yang sama dengan jalur Google.

Sesi Google memakai cookie `HttpOnly` dan state di memori server. Ini memenuhi reload dan Logout pada satu proses tanpa database. Restart server mengakhiri sesi; target produksi dengan lebih dari satu proses membutuhkan revisi penyimpanan sesi. Permintaan yang membuat atau mengakhiri sesi perlu proteksi terhadap CSRF dan origin yang tidak sah. Masa berlaku cookie dan sesi, strategi konflik demo/Google, serta bentuk antarmuka HTTP menjadi keputusan Implementation Context.

Rencana CSP yang dahulu bernomor M4 dan kini menjadi M5 harus mencakup Google Identity Services, yang memuat sumber Google di browser. Kebijakan yang hanya mengizinkan `'self'` akan memblokir SSO. Tambahan sumber harus dibatasi sesuai dokumentasi Google dan diuji pada respons server yang benar-benar dipakai; pilihan host produksi masih terbuka.

## Validation Scenarios and Residual Risks

| Case | Skenario yang dapat menggugurkan pilihan | Bukti |
| --- | --- | --- |
| [CD-01 — Navigasi awal Public](#cd-01-navigasi-awal-public) | Beranda Public membuka Login dan Register dengan tepat. | Alur browser. |
| [CD-02 — Register demo valid dan pesan sukses](#cd-02-register-demo-valid-dan-pesan-sukses) | Register valid tersimpan; gagal simpan tidak menampilkan sukses. | Alur positif/negatif. |
| [CD-03 — Login demo cocok dan keadaan Logged in](#cd-03-login-demo-cocok-dan-keadaan-logged-in) | Data demo cocok menghasilkan avatar. | Capture header. |
| [CD-04 — Input atau Login demo tidak cocok](#cd-04-input-atau-login-demo-tidak-cocok) | Data salah tetap Public. | Alur negatif. |
| [CD-05 — Tampilan dan aset desktop/mobile](#cd-05-tampilan-dan-aset-desktopmobile) | Ketiga halaman dan dropdown avatar terbaca di desktop/mobile. | Capture dan perbandingan. |
| [CD-06 — Batas kontrol yang masih ditunda](#cd-06-batas-kontrol-yang-masih-ditunda) | Fitur lama yang ditunda tidak dinilai sebagai SSO aktif. | Catatan review. |
| [CD-07 — Pemeriksaan dan keputusan review](#cd-07-pemeriksaan-dan-keputusan-review) | Bukti regresi dan SSO tersedia untuk kedua viewport. | Laporan uji dan keputusan review. |
| [CD-08 — JSON katalog dan filter kategori](#cd-08-json-katalog-dan-filter-kategori) | Katalog/filter tetap bekerja setelah backend ditambah. | Alur tab dan gagal muat. |
| [CD-09 — Google valid dari Login atau Register](#cd-09-google-valid-dari-login-atau-register) | Token valid untuk Web Client ID aplikasi menghasilkan sesi dan Beranda Logged in. | Uji kontrak backend dan uji Google nyata. |
| [CD-10 — Google gagal, batal, atau token tidak sah](#cd-10-google-gagal-batal-atau-token-tidak-sah) | Token salah audience, expiry, issuer, atau signature serta alur batal tidak membuat sesi. | Uji negatif backend/browser. |
| [CD-11 — Reload dan Logout sesi Google](#cd-11-reload-dan-logout-sesi-google) | Reload mempertahankan sesi aktif; Logout dan reload tetap Public. | Uji cookie dan browser. |
| [CD-12 — Logout dan regresi jalur demo](#cd-12-logout-dan-regresi-jalur-demo) | Demo login/logout tetap bekerja setelah SSO ditambah; perpindahan jalur masuk menunggu Logout. | Regresi dan guard kedua arah di Playwright. |
| [CD-13 — Konfigurasi dan batas browser Google](#cd-13-konfigurasi-dan-batas-browser-google) | Browser memuat GIS dan popup pada origin terdaftar tanpa pelanggaran CSP/COOP. | Header, console, dan uji Google nyata. |

Risiko tersisa: tidak ada Client ID saat perencanaan; sesi memori hilang saat proses restart; penyimpanan password demo tetap tidak aman untuk akun nyata; host produksi dan kebijakan CSP final belum dipilih.

## Deferred Decisions and Implementation Handoff

`selected`: baseline HTML/CSS/JavaScript, demo Web Storage, HTTP satu origin, Node.js 24 LTS, Google Identity Services, `google-auth-library` 11.x, sesi memori dengan cookie opaque, Playwright, Prettier 3.10.3 untuk formatting, dan ESLint 10.17.0 untuk linting JavaScript. Pilihan alat pengembangan didasarkan pada konfigurasi working tree yang telah dijalankan; konfigurasi itu belum menjadi bagian dari source commit yang terikat pada revisi ini. `experimental`: tidak ada. `deferred`: host produksi, store sesi bersama, database akun, pengaitan akun demo/Google, dan akses Google API di luar autentikasi. `excluded` dari tahap ini: klaim bahwa data demo merupakan identitas tepercaya.

Implementation Context boleh menentukan batas frontend/backend, kontrak sesi, urutan transisi, bentuk konfigurasi, strategi fixture untuk verifikasi token, serta pengujian CSP dan Logout. Untuk formatting dan linting, Implementation Context perlu menetapkan otoritas konfigurasi, cakupan pemeriksaan, hasil yang diharapkan, dependensi setup, dan perlakuan terhadap kode lama sebelum tiket terkait siap. Keberadaan konfigurasi saat ini harus diperiksa ulang pada source commit yang dipakai tiket. Pengujian Google sungguhan menunggu Web Client ID dan authorized origin. Tidak boleh menyatakan SSO selesai hanya dari token tiruan atau tombol yang terlihat.
