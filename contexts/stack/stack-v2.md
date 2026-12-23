# Stack Context — Website videobelajar

## Project Baseline and Decision Boundary

Dasar keputusan ini adalah [Project Context v4](../project/project-v4.md) pada source code commit `3b7bd3cb6b5b4f96fb222436a3ccaa3b21b122d7`. Tahap ini menghasilkan Beranda, Register, dan Login responsif dengan HTML/CSS dan JavaScript browser seperlunya. Beranda dimulai dalam keadaan Public; Register menyimpan data sementara di browser dan tetap menampilkan pesan sukses; Login yang cocok membawa pengguna ke Beranda Logged in. Satu fixture JSON lokal memasok kategori dan course card untuk filter tab. Playwright memeriksa alur dan tangkapan layar desktop/mobile terhadap enam screenshot acuan Figma.

Pemilihan stack dibatasi pada simulasi website dalam satu browser dan pemeriksaannya. Tidak ada backend akun, penyedia identitas, pengiriman newsletter, atau penyimpanan course pada tahap ini. Identitas dan keadaan masuk hanyalah simulasi yang sepenuhnya dapat diubah oleh pemilik browser, bukan autentikasi untuk layanan nyata. Kredensial yang dipakai dalam demonstrasi harus berupa data contoh, bukan kata sandi pribadi. Rincian sumber, status klaim, dan batas ini dicatat di [supporting record](supporting-stack-v2.md).

## Case Discovery Inventory

### CD-01 Navigasi awal Public

Ketika Public membuka Beranda dan memilih Login atau Register, halaman tujuan harus terbuka; navigasi antara kedua halaman akses akun juga tersedia. Sumber: `REQ-05`, `REQ-06`, `SC-02` dan alur utama Project Context.

### CD-02 Register valid dan pesan sukses

Ketika input Register valid, data tersimpan sementara di browser, halaman Register tetap terbuka, dan pesan persis “Register Berhasil” tampil. Kegagalan penyimpanan adalah kondisi teknis yang diinferensikan; keberhasilan palsu harus dihindari. Sumber: `REQ-08`–`REQ-10`, `SC-03`.

### CD-03 Login cocok dan keadaan Logged in

Ketika e-mail dan kata sandi cocok dengan data Register, Beranda terbuka dengan avatar box menggantikan tombol Login/Register. Bila halaman dimuat ulang pada sesi demonstrasi yang sama, tampilan harus tetap konsisten dengan keadaan masuk yang disimpan; kesinambungan setelah muat ulang adalah inferensi teknis agar alur dapat ditinjau. Sumber: `REQ-06`, `REQ-09`, `SC-03`.

### CD-04 Input atau Login tidak cocok

Ketika form tidak valid atau data Login tidak cocok, alur sukses tidak dijalankan dan Beranda tidak berubah menjadi Logged in. Sumber: `REQ-08`, `REQ-09`, `SC-03` dan alur “data tidak cocok” pada Project Context.

### CD-05 Tampilan dan aset desktop/mobile

Ketika tiga halaman dibuka pada ukuran desktop dan mobile, komponen wajib, susunan utama, dan aset lokal yang relevan tetap terlihat serta terbaca menurut acuan visual. Register menampilkan Jenis Kelamin pada kedua ukuran. Sumber: `REQ-01`–`REQ-04`, `REQ-07`, `REQ-13`, `REQ-14`, `SC-01`.

### CD-06 Batas kontrol yang ditunda

Ketika peninjau melihat lupa password, Google, kartu course, newsletter, avatar, atau kategori Beranda, elemen yang diwajibkan tampil dan filter tab kategori aktif, sementara perilaku kontrol lain yang ditunda tidak boleh dianggap telah aktif atau menjadi syarat penerimaan. Sumber: `REQ-03`, `REQ-11`, `REQ-12`, bagian alur Beranda/newsletter dan Success and Acceptance.

### CD-07 Pemeriksaan dan keputusan review

Ketika peninjau menjalankan alur pada desktop/mobile, hasil kontrol dan tangkapan layar dapat diamati dan dibandingkan dengan Figma; pemilik kebutuhan memutuskan penutupan review setelah kekurangan dalam cakupan diperbaiki. Sumber: `SC-01`, `SC-04`.

### CD-08 JSON katalog dan filter kategori

Ketika Beranda dimuat dari satu origin HTTP, JavaScript memuat JSON lokal dan membentuk tab dari `categories` serta card dari `courses`. Kategori card harus merujuk ID master; setiap tab hanya menampilkan card yang cocok, sedangkan Semua Kelas menampilkan seluruh card dengan urutan desktop/mobile yang ditetapkan. Kegagalan pemuatan tidak boleh menampilkan daftar menyesatkan. Sumber: `REQ-12`, `SC-02`.

## Stack Overview

| Stack | Stack Version | Peran |
| --- | --- | --- |
| **HTML** | Living Standard | Struktur semantik tiga halaman dan form |
| **CSS** | CSS Snapshot 2026 | Tata letak dan tampilan responsif |
| **JavaScript browser** | ECMAScript 2026 | Validasi, navigasi, pemuatan JSON lokal, filter kategori, dan keadaan antarmuka |
| **Web Storage API** | HTML Living Standard | Penyimpanan sementara data Register dan keadaan simulasi |
| **Penyajian HTTP satu origin** | N/A — method | Menjaga konteks storage dan aset konsisten antarhalaman |
| **Pencocokan kredensial di browser** | N/A — method | Simulasi hasil Login tanpa layanan identitas |
| **Playwright Test** | 1.66.1 | Pemeriksaan alur dan tangkapan layar browser |
| **Node.js** | 24.24.0 LTS | Runtime untuk Playwright Test |

## Case Handling

| Case | Stack dan cara menangani | Kelebihan untuk case | Batas atau risiko |
| --- | --- | --- | --- |
| [CD-01 — Navigasi awal Public](#cd-01-navigasi-awal-public) | [HTML](#stack-overview) menyediakan tautan dan halaman; [JavaScript browser](#stack-overview) dipakai hanya bila keadaan UI perlu berubah; [Penyajian HTTP satu origin](#stack-overview) menjaga lintasan halaman konsisten. | Navigasi utama bisa dicoba langsung di browser tanpa framework. | Tautan atau target yang salah tetap perlu dibuktikan lewat pemeriksaan. |
| [CD-02 — Register valid dan pesan sukses](#cd-02-register-valid-dan-pesan-sukses) | [HTML](#stack-overview) menyediakan form; [JavaScript browser](#stack-overview) memvalidasi dan menampilkan hasil; [Web Storage API](#stack-overview) menyimpan data contoh sebelum pesan sukses diberikan. | Alur dapat diuji dalam browser yang sama tanpa backend. | Storage dapat gagal atau dibersihkan; data dan kata sandi contoh tidak aman untuk penggunaan nyata. |
| [CD-03 — Login cocok dan keadaan Logged in](#cd-03-login-cocok-dan-keadaan-logged-in) | [Pencocokan kredensial di browser](#stack-overview) menentukan hasil simulasi dari [Web Storage API](#stack-overview); [JavaScript browser](#stack-overview) mengubah keadaan header dan navigasi. | Hasil Login dan avatar dapat ditinjau sesuai alur Project Context. | Keadaan dan data dapat dimanipulasi pemilik browser; tidak memberi perlindungan akses. |
| [CD-04 — Input atau Login tidak cocok](#cd-04-input-atau-login-tidak-cocok) | [HTML](#stack-overview) dan [JavaScript browser](#stack-overview) memeriksa input; [Pencocokan kredensial di browser](#stack-overview) hanya memberi keadaan sukses saat data cocok. | Alur gagal dapat dibedakan secara kasat mata dari alur sukses. | Validasi client tidak menjamin keamanan atau identitas. |
| [CD-05 — Tampilan dan aset desktop/mobile](#cd-05-tampilan-dan-aset-desktopmobile) | [HTML](#stack-overview) menyusun konten dan aset; [CSS](#stack-overview) menyesuaikan tata letak pada ukuran layar berbeda. | Sesuai deliverable HTML/CSS dan aset lokal yang sudah tersedia. | Kesesuaian visual tidak otomatis terbukti oleh spesifikasi CSS; perlu perbandingan pada viewport nyata. |
| [CD-06 — Batas kontrol yang ditunda](#cd-06-batas-kontrol-yang-ditunda) | [HTML](#stack-overview) dan [CSS](#stack-overview) menampilkan elemen yang diminta; [JavaScript browser](#stack-overview) dibatasi pada respons yang termasuk alur aktif. | Kontrol dapat terlihat tanpa menambah integrasi yang belum diminta. | Tampilan tombol dapat memberi kesan fungsi tersedia; penilaian harus mengikuti batas Project Context. |
| [CD-07 — Pemeriksaan dan keputusan review](#cd-07-pemeriksaan-dan-keputusan-review) | [Playwright Test](#stack-overview) pada [Node.js](#stack-overview) menjalankan alur dan menghasilkan tangkapan layar untuk perbandingan oleh peninjau. | Alur yang sama dapat diulang pada desktop/mobile dengan bukti yang dapat dilihat. | Tangkapan layar tidak memutuskan sendiri apakah selisih visual kecil dapat diterima; pemilik kebutuhan tetap meninjau. |
| [CD-08 — JSON katalog dan filter kategori](#cd-08-json-katalog-dan-filter-kategori) | [JavaScript browser](#stack-overview) memuat JSON lokal melalui [Penyajian HTTP satu origin](#stack-overview), menghubungkan `categories[].id` dengan `courses[].kategori`, lalu mengubah card yang terlihat. [HTML](#stack-overview) dan [CSS](#stack-overview) menyajikan tab/card serta urutan responsif. | Satu sumber kategori untuk tab dan card; filter dapat diuji pada origin yang sama. | Pemuatan dapat gagal atau data tidak valid; UI harus memperlihatkan kegagalan tanpa daftar palsu. |

## Manual Validation Candidates

| Stack | Stack Version | Peran | Yang harus dibuktikan sebelum dipilih |
| --- | --- | --- | --- |
| Tidak ada kandidat bernama | — | — | Tidak ada pilihan penyedia atau produk yang memerlukan uji manual sebelum baseline tahap ini dipilih. |

## Cross-Stack Behavior and Trade-offs

Alur [CD-02](#cd-02-register-valid-dan-pesan-sukses) ke [CD-03](#cd-03-login-cocok-dan-keadaan-logged-in) bergantung pada halaman yang dilayani dari origin HTTP yang sama. Web Storage terpisah menurut origin; perilaku `localStorage` untuk URL `file:` tidak terjamin. Karena itu metode penyajian satu origin adalah batas teknis, bukan resep deployment. Data contoh dapat bertahan setelah browser ditutup; umur data dan cara mereset simulasi perlu ditentukan saat implementasi.

Alur [CD-08](#cd-08-json-katalog-dan-filter-kategori) juga memakai origin HTTP yang sama untuk memuat `data/course-catalog.json`. Browser mengurai JSON dan menolak referensi kategori yang tidak valid sebelum menampilkan card. JSON adalah fixture produk tahap ini, bukan database atau API. Fetch, penguraian, dan keadaan gagal ditangani pada sisi browser; tidak ada kebutuhan server katalog baru.

Web Storage dan pencocokan di browser memenuhi demonstrasi, tetapi tidak menyediakan jaminan autentikasi atau otorisasi. Risiko akses dan perubahan data di sisi pengguna diterima hanya dalam cakupan prototipe. Layanan auth platform, library auth mandiri, dan backend kustom tidak dipilih karena Project Context menempatkan pendaftaran akun backend di luar tahap ini. Framework frontend dan sistem build khusus juga tidak diperlukan oleh kebutuhan tiga halaman yang tercatat.

HTML, CSS, JavaScript browser, dan Web Storage adalah kemampuan platform web yang dipakai bersama. Snapshot spesifikasi bukan jaminan setiap fitur baru tersedia di semua browser; implementasi memilih fitur yang kompatibel dengan browser pemeriksaan. Playwright 1.66.1 dapat berjalan pada Node.js 24.x yang didukung; runtime pengujian tidak menjadi runtime website. Versi browser yang dipakai dalam pemeriksaan perlu dicatat bersama bukti agar perbandingan visual dapat diulang.

Simulasi implementasi: HTML akan menampung halaman dan form, CSS mengatur ukuran serta aset, JavaScript browser menangani validasi dan keadaan, Web Storage menghubungkan Register dengan Login, dan penyajian HTTP satu origin menjaga akses antarhalaman. Pencocokan browser menentukan hasil demo; Playwright pada Node.js mengamati alur dan mengambil gambar. Bukti untuk masing-masing adalah hasil skenario di bawah. Batas penggantian utama adalah kebutuhan akun nyata: pada saat itu data dan otoritas sesi harus dirancang ulang pada layanan yang dipilih melalui Project Context baru.

## Validation Scenarios and Residual Risks

| Case | Pemicu dan hasil yang dapat diamati | Bukti yang disimpan |
| --- | --- | --- |
| [CD-01 — Navigasi awal Public](#cd-01-navigasi-awal-public) | Buka Beranda Public, pilih Login/Register dan berpindah di antara keduanya; halaman tujuan tepat. | Hasil alur Playwright. |
| [CD-02 — Register valid dan pesan sukses](#cd-02-register-valid-dan-pesan-sukses) | Isi Register valid; tetap di Register, data dapat dipakai oleh Login, dan “Register Berhasil” tampak. Coba input tidak valid dan storage yang ditolak; tidak boleh tampil sukses palsu. | Hasil alur dan tangkapan layar pesan. |
| [CD-03 — Login cocok dan keadaan Logged in](#cd-03-login-cocok-dan-keadaan-logged-in) | Login dengan data contoh yang terdaftar; Beranda menampilkan avatar box tanpa tombol Public, termasuk setelah muat ulang dalam sesi demonstrasi yang sama. | Hasil alur dan tangkapan layar header. |
| [CD-04 — Input atau Login tidak cocok](#cd-04-input-atau-login-tidak-cocok) | Coba form kosong/tidak valid dan kredensial tidak cocok; tetap di alur Login dan tidak ada header Logged in. | Hasil alur negatif. |
| [CD-05 — Tampilan dan aset desktop/mobile](#cd-05-tampilan-dan-aset-desktopmobile) | Buka semua halaman pada viewport desktop/mobile; komponen, aset, dan susunan utama tetap terbaca. | Tangkapan layar dan perbandingan visual dengan Figma. |
| [CD-06 — Batas kontrol yang ditunda](#cd-06-batas-kontrol-yang-ditunda) | Periksa elemen wajib dan tab kategori tampak; review tidak mensyaratkan perilaku kontrol yang ditunda. | Catatan pemeriksaan cakupan. |
| [CD-07 — Pemeriksaan dan keputusan review](#cd-07-pemeriksaan-dan-keputusan-review) | Jalankan kembali alur dan bandingkan gambar; kekurangan dalam cakupan dicatat dan diperbaiki sebelum pemilik kebutuhan menutup review. | Hasil Playwright, gambar, dan keputusan peninjau. |
| [CD-08 — JSON katalog dan filter kategori](#cd-08-json-katalog-dan-filter-kategori) | Muat Beranda dari origin HTTP, periksa sumber tab/card dari JSON, setiap kategori, Semua Kelas, urutan desktop/mobile, data invalid, dan respons pemuatan gagal. | Hasil alur browser, pemeriksaan JSON/aset, dan gambar keadaan tab pada kedua ukuran. |

Skenario ini adalah cara menyangkal pilihan stack bila hasilnya gagal, bukan bukti bahwa implementasi sudah berhasil. Risiko yang tetap ada adalah kerahasiaan data contoh di storage browser, perbedaan render antarbrowser, dan penilaian visual manual.

## Deferred Decisions and Implementation Handoff

`selected`: seluruh baris Stack Overview untuk cakupan prototipe. `experimental`: tidak ada. `deferred`: auth backend, Google, lupa password, klik kartu course, submit newsletter, aksi avatar, dropdown kategori saat hover, serta aturan produk untuk akun nyata. Filter tab kategori termasuk cakupan aktif. `excluded` dari baseline tahap ini: framework frontend, database, layanan identitas, dan layanan newsletter; keputusan ini dapat ditinjau ulang bila Project Context berubah.

Implementation Context boleh merinci validasi, cara menyimpan dan mereset data contoh, perilaku keadaan UI, pemilihan fitur CSS/JavaScript yang kompatibel, cara menyajikan halaman pada origin yang sama, dan pemeriksaan Playwright. Ia tidak boleh menganggap simulasi browser sebagai sistem akun nyata atau mengaktifkan fitur yang ditunda tanpa perubahan kebutuhan. Preferensi hosting produksi, paket berbayar, dan operasi layanan belum relevan untuk pemilihan stack tahap ini.
