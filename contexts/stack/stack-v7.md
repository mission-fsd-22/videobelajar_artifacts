# Stack Context — videobelajar dengan Google SSO

## Project Baseline and Decision Boundary

[Project Context v8](../project/project-v8.md) mempertahankan website tiga halaman responsif, katalog JSON, dan alur Register/Login demo di browser. Google SSO telah ditambahkan pada Login dan Register. M5 menetapkan Beranda pada URL kanonis `/beranda` dengan pengalihan dari `/`, menambahkan newsletter lokal, pilihan kategori header/footer dari satu JSON, popup rincian course, serta halaman respons 4xx/5xx dan header bersama. Identitas Google diverifikasi oleh backend Node milik proyek; sesi aplikasi dipertahankan saat reload dan dapat diakhiri dari dropdown avatar. Database akun tidak diperlukan. Penyimpanan profil, otorisasi course, dan host produksi belum termasuk target ini.

Stack ini mempertahankan kemampuan untuk dua jalur masuk yang berbeda dan menilai perluasan Beranda M5 tanpa layanan pengiriman e-mail atau basis data baru. Keadaan demo di browser tetap simulasi dan tidak menjadi identitas tepercaya. Keadaan Google hanya terbentuk setelah verifikasi token pada backend. Integrasi Google nyata telah dibuktikan pada penutupan M4; perubahan origin atau integrasi memerlukan pembuktian ulang.

## Case Discovery Inventory

### CD-01 Navigasi awal Public

Public membuka Beranda dan mencapai Login atau Register melalui header/menu; sumber: Project v8, Alur Utama dan REQ-05.

### CD-02 Register demo valid dan pesan sukses

Register demo yang valid tetap di halaman dan memberi pesan hanya setelah data demo tersimpan; sumber: REQ-09/REQ-10.

### CD-03 Login demo cocok dan keadaan Logged in

Data demo yang cocok membuka Beranda Logged in; sumber: REQ-09 dan SC-03.

### CD-04 Input atau Login demo tidak cocok

Input tidak valid atau data demo tidak cocok tidak menghasilkan keadaan Logged in; sumber: REQ-08/REQ-09.

### CD-05 Tampilan dan aset desktop/mobile

Ketiga halaman dan keadaan header tetap terbaca di desktop/mobile dengan aset Figma; sumber: REQ-04/REQ-07/REQ-13.

### CD-06 Batas kontrol tahap akun

Lupa password tetap ditunda; Google dan avatar Logout aktif sejak M4. Kartu course, newsletter, dan pilihan kategori tambahan masuk M5 melalui CD-14–CD-16. Sumber: Project v8, Mengakses akun dan Success and Acceptance.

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

Integrasi Google memerlukan Web Client ID, authorized origin, resource Google yang diizinkan kebijakan browser, dan koneksi aman pada lingkungan yang dituju; sumber: kebutuhan SSO Project v8 dan dokumentasi Google. Host produksi belum dipilih.

### CD-14 Newsletter lokal valid dan duplikat

Public atau Logged in mengirim e-mail dari Beranda. Input tidak valid tidak tersimpan; alamat baru unik bertahan setelah reload dan memunculkan pesan sukses pada halaman, sedangkan duplikat memunculkan pesan sudah terdaftar pada halaman. Sumber: Project v8, REQ-19 dan SC-08.

### CD-15 Kategori header dan footer konsisten

Pengguna memilih kategori dari header atau footer; pilihan menuju koleksi dan menghasilkan filter yang sama dengan tab. JSON gagal tidak menghasilkan kategori palsu. Sumber: Project v8, REQ-20 dan SC-09.

### CD-16 Detail course dalam popup

Pilihan kartu membuka data course yang sama dengan JSON; tutup atau Escape mengembalikan fokus ke kartu. Sumber: Project v8, REQ-21 dan SC-10.

### CD-17 Regresi M5 dan batas layanan

Interaksi M5 bekerja pada Public/Logged in dan desktop/mobile tanpa mengubah alur akun; newsletter tetap simulasi tanpa e-mail sungguhan, dan course tanpa transaksi/pemutaran. Sumber: Project v8, REQ-22 dan SC-08–SC-10.

### CD-18 Route kanonis dan pemuatan Beranda

Kunjungan ke `/` mengarah ke `/beranda`; Beranda dimuat langsung dan setelah reload, sementara alur akun dan aset tetap bekerja pada Public/Logged in desktop/mobile. Sumber: Project v8, REQ-23 dan SC-11.

### CD-19 Respons kesalahan dokumen 4xx/5xx

Permintaan halaman yang menghasilkan 4xx/5xx dalam kendali aplikasi mempertahankan status asli dan menampilkan kode, judul, deskripsi Indonesia, serta tombol ke `/beranda`; teks terdaftar atau fallback sesuai kelas. API tetap JSON, aset hilang bukan halaman HTML, dan HEAD tidak mengirim body. Sumber: Project v8, REQ-24 dan SC-12.

### CD-20 Header bersama tanpa regresi navigasi

Beranda, Login, Register, dan halaman respons memakai satu sumber header; navigasi Public/Logged in, kategori, avatar, Logout, logo, dan menu mobile tetap bekerja. Sumber: Project v8, REQ-25 dan SC-13.

## Stack Overview

| Stack | Stack Version | Peran |
| --- | --- | --- |
| **HTML** | Living Standard | Struktur halaman utama, respons kesalahan, dan kontrol |
| **CSS** | CSS Snapshot 2026 | Layout responsif dan aset visual |
| **JavaScript browser** | ECMAScript 2026 | Alur UI, demo, katalog, dan jembatan Google |
| **Web Storage API** | HTML Living Standard | Data demo dan daftar e-mail newsletter lokal |
| **Penyajian HTTP satu origin** | N/A — method | Halaman, aset, dan antarmuka sesi aplikasi |
| **Pencocokan kredensial demo di browser** | N/A — method | Menjaga alur demo yang diterima |
| **Google Identity Services untuk Web** | N/A — Google-hosted release | Pemilihan akun dan ID token di browser |
| **Node.js** | 24.x LTS; 24.24.0 ditinjau | Runtime backend dan pemeriksaan |
| **google-auth-library** | 10.5.0 pada source commit | Verifikasi ID token Google di backend |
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
| [CD-06 — Batas kontrol tahap akun](#cd-06-batas-kontrol-tahap-akun) | [HTML](#stack-overview) dan [JavaScript browser](#stack-overview) mempertahankan Google/Logout; lupa password tetap tertunda. | Batas M4 tetap jelas. | Fitur M5 dinilai melalui kasus tersendiri. |
| [CD-07 — Pemeriksaan dan keputusan review](#cd-07-pemeriksaan-dan-keputusan-review) | [Playwright](#stack-overview) pada [Node.js](#stack-overview) menjalankan alur dan capture. | Regresi dapat diulang. | Uji Google sungguhan memerlukan konfigurasi Google. |
| [CD-08 — JSON katalog dan filter kategori](#cd-08-json-katalog-dan-filter-kategori) | [JavaScript browser](#stack-overview) memuat JSON dari [HTTP satu origin](#stack-overview). | Katalog tetap tanpa backend data. | Gagal muat harus tetap terlihat. |
| [CD-09 — Google valid dari Login atau Register](#cd-09-google-valid-dari-login-atau-register) | [Google Identity Services](#stack-overview) memberi ID token; [google-auth-library](#stack-overview) pada [Node.js](#stack-overview) memverifikasinya sebelum [sesi memori](#stack-overview) dibuat. | Satu jalur verifikasi untuk dua halaman. | Perlu Web Client ID dan Google tersedia. |
| [CD-10 — Google gagal, batal, atau token tidak sah](#cd-10-google-gagal-batal-atau-token-tidak-sah) | [google-auth-library](#stack-overview) memeriksa bukti; [Node.js](#stack-overview) tidak membuat sesi bila gagal. | Header Public tidak bergantung pada klaim client. | Kasus negatif harus diuji tanpa layanan Google nyata. |
| [CD-11 — Reload dan Logout sesi Google](#cd-11-reload-dan-logout-sesi-google) | [Sesi memori dengan cookie opaque](#stack-overview) mengenali reload dan menghapus sesi saat Logout. | Tidak perlu database, logout dapat mencabut sesi di server. | Restart server mengakhiri semua sesi; multi-instance memerlukan store bersama. |
| [CD-12 — Logout dan regresi jalur demo](#cd-12-logout-dan-regresi-jalur-demo) | [JavaScript browser](#stack-overview) menghapus penanda demo di [Web Storage](#stack-overview); [Playwright](#stack-overview) memeriksa dua jalur. | Akun demo tetap tersedia setelah logout. | Dua sumber keadaan harus diprioritaskan secara jelas bila keduanya aktif. |
| [CD-13 — Konfigurasi dan batas browser Google](#cd-13-konfigurasi-dan-batas-browser-google) | [Google Identity Services](#stack-overview), [HTTP satu origin](#stack-overview), dan [Node.js](#stack-overview) memakai konfigurasi origin yang sesuai. | Integrasi dapat diuji pada origin lokal yang terdaftar. | CSP/COOP dan host produksi harus dibuktikan pada lingkungan yang digunakan. |
| [CD-14 — Newsletter lokal valid dan duplikat](#cd-14-newsletter-lokal-valid-dan-duplikat) | [HTML](#stack-overview) menerima input; [JavaScript browser](#stack-overview) memvalidasi, mengecek duplikat, dan menyimpan di [Web Storage](#stack-overview). | Tidak memerlukan layanan e-mail. | Penyimpanan per browser tidak menyinkronkan daftar antarperangkat. |
| [CD-15 — Kategori header dan footer konsisten](#cd-15-kategori-header-dan-footer-konsisten) | [JavaScript browser](#stack-overview) memakai JSON dari [HTTP satu origin](#stack-overview) bagi tab, header, dan footer; [HTML](#stack-overview)/[CSS](#stack-overview) menampilkan pilihan. | Satu sumber menjaga daftar dan filter selaras. | Gagal muat harus meniadakan pilihan palsu. |
| [CD-16 — Detail course dalam popup](#cd-16-detail-course-dalam-popup) | [JavaScript browser](#stack-overview) memakai course JSON yang sama; [HTML](#stack-overview)/[CSS](#stack-overview) menyediakan popup responsif. | Rincian konsisten dengan kartu tanpa layanan baru. | Fokus, Escape, dan ukuran layar perlu bukti browser. |
| [CD-18 — Route kanonis dan pemuatan Beranda](#cd-18-route-kanonis-dan-pemuatan-beranda) | [Penyajian HTTP satu origin](#stack-overview) pada [Node.js](#stack-overview) mengarahkan root dan menyajikan Beranda; [HTML](#stack-overview) dan [JavaScript browser](#stack-overview) menjaga navigasi/aset. [Playwright](#stack-overview) menguji respons dan alur. | Stack yang dipilih sudah cukup untuk URL kanonis. | Penataan berkas dapat memutus CSS bersama atau tujuan akun. |
| [CD-19 — Respons kesalahan dokumen 4xx/5xx](#cd-19-respons-kesalahan-dokumen-4xx5xx) | [Penyajian HTTP satu origin](#stack-overview) pada [Node.js](#stack-overview) mempertahankan status dan memilih dokumen atau JSON; [HTML](#stack-overview)/[CSS](#stack-overview) menampilkan respons, dan [Playwright](#stack-overview) memeriksa hasil. | Stack yang ada cukup untuk satu tampilan respons dan status asli. | Respons gateway eksternal atau kesalahan setelah header terkirim berada di luar kendali halaman aplikasi. |
| [CD-20 — Header bersama tanpa regresi navigasi](#cd-20-header-bersama-tanpa-regresi-navigasi) | [HTML](#stack-overview), [CSS](#stack-overview), dan [JavaScript browser](#stack-overview) memakai satu sumber header; [Playwright](#stack-overview) memeriksa tiap halaman dan keadaan akun. | Navigasi tetap konsisten saat halaman respons ditambah. | Variasi route dan state akun harus diuji agar tidak merusak Login, kategori, atau Logout. |
| [CD-17 — Regresi M5 dan batas layanan](#cd-17-regresi-m5-dan-batas-layanan) | [Playwright](#stack-overview) pada [Node.js](#stack-overview) memeriksa alur M5 dan akun pada [HTTP satu origin](#stack-overview). | Perubahan Beranda diuji bersama baseline yang diterima. | Uji lokal tidak membuktikan pengiriman e-mail atau CSP produksi. |

## Manual Validation Candidates

Tidak ada kandidat produk alternatif yang dipilih untuk evaluasi pada tahap ini. Integrasi Google nyata telah diperiksa pada M4; M6 akan menilai ulang resource dan perilaku popup saat CSP diaktifkan.

## Cross-Stack Behavior and Trade-offs

Google Identity Services hanya mengautentikasi pengguna pada momen masuk; aplikasi mengelola sesi sendiri. Browser mengirim ID token ke backend Node pada origin aplikasi, dan backend memverifikasi signature, audience, issuer, serta expiry melalui library resmi sebelum membuat sesi. `sub` menjadi identitas Google di dalam sesi, bukan alamat e-mail yang dapat berubah. Tidak ada database atau pengaitan akun demo dengan identitas Google. Jalur demo tetap dapat ditinjau tetapi tidak memiliki jaminan kepercayaan yang sama dengan jalur Google.

Sesi Google memakai cookie `HttpOnly` dan state di memori server. Ini memenuhi reload dan Logout pada satu proses tanpa database. Restart server mengakhiri sesi; target produksi dengan lebih dari satu proses membutuhkan revisi penyimpanan sesi. Permintaan yang membuat atau mengakhiri sesi perlu proteksi terhadap CSRF dan origin yang tidak sah. Masa berlaku cookie dan sesi, strategi konflik demo/Google, serta bentuk antarmuka HTTP menjadi keputusan Implementation Context.

Rencana CSP yang dahulu bernomor M4/M5 dan kini menjadi M6 harus mencakup Google Identity Services, yang memuat sumber Google di browser. Kebijakan yang hanya mengizinkan `'self'` akan memblokir SSO. Tambahan sumber harus dibatasi sesuai dokumentasi Google dan diuji pada respons server yang benar-benar dipakai; pilihan host produksi masih terbuka.

Untuk M5, daftar e-mail newsletter berada hanya di Web Storage browser dan tidak bercampur dengan identitas atau sesi Google. Tab, dropdown header, footer, serta popup memakai katalog JSON yang sama; bila katalog tidak tersedia, UI tidak boleh menampilkan kategori atau rincian buatan. Route kanonis dan penataan berkas memakai penyajian HTTP satu origin yang sudah dipilih, tanpa framework atau layanan baru. CSS bersama dan path aset perlu dipertahankan. Status redirect dan alias file lama diputuskan oleh D-14 setelah pemeriksaan konsumen. M6 perlu membuktikan interaksi baru ini di bawah CSP server.

Halaman respons M5 memakai penyajian HTTP satu origin yang sama untuk kesalahan dokumen 4xx/5xx yang dikendalikan aplikasi. Pemilihan status tetap di server, sedangkan pemetaan teks mengikuti [WP-19](../implementation/milestones/M5-WP19-response-map.md); daftar teks tidak menghasilkan status baru. Satu sumber header melayani empat jenis halaman tanpa mengganti batas sesi demo/Google. API tetap JSON, aset hilang tidak menjadi halaman dokumen, dan HEAD tanpa body. Kesalahan gateway luar dan respons yang sudah dimulai memerlukan penanganan terpisah bila kelak masuk cakupan.

## Validation Scenarios and Residual Risks

| Case | Skenario yang dapat menggugurkan pilihan | Bukti |
| --- | --- | --- |
| [CD-01 — Navigasi awal Public](#cd-01-navigasi-awal-public) | Beranda Public membuka Login dan Register dengan tepat. | Alur browser. |
| [CD-02 — Register demo valid dan pesan sukses](#cd-02-register-demo-valid-dan-pesan-sukses) | Register valid tersimpan; gagal simpan tidak menampilkan sukses. | Alur positif/negatif. |
| [CD-03 — Login demo cocok dan keadaan Logged in](#cd-03-login-demo-cocok-dan-keadaan-logged-in) | Data demo cocok menghasilkan avatar. | Capture header. |
| [CD-04 — Input atau Login demo tidak cocok](#cd-04-input-atau-login-demo-tidak-cocok) | Data salah tetap Public. | Alur negatif. |
| [CD-05 — Tampilan dan aset desktop/mobile](#cd-05-tampilan-dan-aset-desktopmobile) | Ketiga halaman dan dropdown avatar terbaca di desktop/mobile. | Capture dan perbandingan. |
| [CD-06 — Batas kontrol tahap akun](#cd-06-batas-kontrol-tahap-akun) | Lupa password tetap di luar cakupan; Google dan Logout tetap berfungsi. | Catatan review dan regresi. |
| [CD-07 — Pemeriksaan dan keputusan review](#cd-07-pemeriksaan-dan-keputusan-review) | Bukti regresi dan SSO tersedia untuk kedua viewport. | Laporan uji dan keputusan review. |
| [CD-08 — JSON katalog dan filter kategori](#cd-08-json-katalog-dan-filter-kategori) | Katalog/filter tetap bekerja setelah backend ditambah. | Alur tab dan gagal muat. |
| [CD-09 — Google valid dari Login atau Register](#cd-09-google-valid-dari-login-atau-register) | Token valid untuk Web Client ID aplikasi menghasilkan sesi dan Beranda Logged in. | Uji kontrak backend dan uji Google nyata. |
| [CD-10 — Google gagal, batal, atau token tidak sah](#cd-10-google-gagal-batal-atau-token-tidak-sah) | Token salah audience, expiry, issuer, atau signature serta alur batal tidak membuat sesi. | Uji negatif backend/browser. |
| [CD-11 — Reload dan Logout sesi Google](#cd-11-reload-dan-logout-sesi-google) | Reload mempertahankan sesi aktif; Logout dan reload tetap Public. | Uji cookie dan browser. |
| [CD-12 — Logout dan regresi jalur demo](#cd-12-logout-dan-regresi-jalur-demo) | Demo login/logout tetap bekerja setelah SSO ditambah; perpindahan jalur masuk menunggu Logout. | Regresi dan guard kedua arah di Playwright. |
| [CD-13 — Konfigurasi dan batas browser Google](#cd-13-konfigurasi-dan-batas-browser-google) | Browser memuat GIS dan popup pada origin terdaftar tanpa pelanggaran CSP/COOP. | Header, console, dan uji Google nyata. |
| [CD-14 — Newsletter lokal valid dan duplikat](#cd-14-newsletter-lokal-valid-dan-duplikat) | Subscribe/Enter menyimpan hanya e-mail valid baru; duplikat dan input salah tidak menambah daftar; reload mempertahankannya. | Alert dan isi storage setelah reload. |
| [CD-15 — Kategori header dan footer konsisten](#cd-15-kategori-header-dan-footer-konsisten) | Pilihan header/footer/tab dari JSON memberi filter/reset yang sama pada Public/Logged in; JSON gagal tanpa kategori palsu. | Alur browser dan keadaan gagal. |
| [CD-16 — Detail course dalam popup](#cd-16-detail-course-dalam-popup) | Kartu membuka field JSON yang benar; tombol/Escape menutup dan fokus kembali pada desktop/mobile. | Capture dan pemeriksaan fokus. |
| [CD-18 — Route kanonis dan pemuatan Beranda](#cd-18-route-kanonis-dan-pemuatan-beranda) | GET/HEAD root mengarah ke Beranda; direct load/reload, login/logout, CSS/JS/JSON/gambar bekerja pada kedua keadaan dan viewport. | Respons HTTP, browser, jejak request. |
| [CD-19 — Respons kesalahan dokumen 4xx/5xx](#cd-19-respons-kesalahan-dokumen-4xx5xx) | 404, 500, dan 502 terkendali mempertahankan status asli dan teks yang benar; seluruh entri peta/fallback dapat dirender tanpa menciptakan status baru; HEAD tanpa body, API JSON, aset hilang bukan halaman HTML, dan exception tidak bocor. | Respons HTTP, pemeriksaan pemetaan, dan browser desktop/mobile. |
| [CD-20 — Header bersama tanpa regresi navigasi](#cd-20-header-bersama-tanpa-regresi-navigasi) | Beranda Public/Logged in, Login, Register, dan halaman respons mempertahankan logo, kategori, menu mobile, avatar, serta Logout setelah header disatukan. | Regresi browser pada dua keadaan akun dan viewport. |
| [CD-17 — Regresi M5 dan batas layanan](#cd-17-regresi-m5-dan-batas-layanan) | Alur M4 tetap lulus saat M5 aktif; tidak ada request pengiriman e-mail atau pembelian/pemutaran. | Regresi browser dan jejak request. |

Risiko tersisa: sesi memori hilang saat proses restart; penyimpanan password demo tetap tidak aman untuk akun nyata; host produksi dan kebijakan CSP final belum dipilih. Advisory dependensi transitif perlu diperiksa pada pemasangan berikutnya.

## Deferred Decisions and Implementation Handoff

`selected`: baseline HTML/CSS/JavaScript, demo Web Storage, HTTP satu origin, Node.js 24 LTS, Google Identity Services, `google-auth-library` 10.5.0 sesuai source commit M4, sesi memori dengan cookie opaque, Playwright, Prettier 3.10.3 untuk formatting, dan ESLint 10.17.0 untuk linting JavaScript. Konfigurasi Prettier dan ESLint tersedia pada source commit terikat. `experimental`: tidak ada. `deferred`: host produksi, store sesi bersama, database akun, pengaitan akun demo/Google, dan akses Google API di luar autentikasi. `excluded` dari tahap ini: klaim bahwa data demo merupakan identitas tepercaya.

Implementation Context D-14 menetapkan status redirect dan alias route. D-15 dan WP-19 menetapkan batas dokumen/API/aset, pemetaan teks, dan variasi header; bentuk modul tepatnya tetap keputusan implementasi. Implementation Context M5 boleh menentukan perilaku dropdown dan popup yang rinci, pengelolaan state filter, serta bukti browser. M6 menguji seluruh perilaku baru di bawah CSP server. Implementation Context juga boleh menentukan batas frontend/backend, kontrak sesi, urutan transisi, bentuk konfigurasi, strategi fixture untuk verifikasi token, serta pengujian CSP dan Logout. Untuk formatting dan linting, Implementation Context perlu menetapkan otoritas konfigurasi, cakupan pemeriksaan, hasil yang diharapkan, dependensi setup, dan perlakuan terhadap kode lama sebelum tiket terkait siap. Keberadaan konfigurasi saat ini harus diperiksa ulang pada source commit yang dipakai tiket. Uji Google nyata telah tercatat pada penutupan M4; perubahan origin atau integrasi memerlukan uji ulang.
