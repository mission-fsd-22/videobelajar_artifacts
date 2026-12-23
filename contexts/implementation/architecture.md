# Baseline produk, arsitektur, dan keputusan

## Klaim dan rekonsiliasi

`documented`: [Project v4](../project/project-v4.md) menetapkan website HTML/CSS responsif dengan Beranda Public, Register, Login, lalu Beranda Logged in setelah Login cocok, serta JSON/filter kategori. [Stack v2](../stack/stack-v2.md) mendukungnya dengan HTML, CSS, JavaScript browser, Web Storage, penyajian HTTP satu origin, dan Playwright pada Node.js. Kedua konteks memuat perubahan kategori terbaru.

`user-intent` terbaru: satu file JSON menyimpan master kategori, mengisi tab dan kategori setiap course card, serta menjadi sumber card untuk filter show/hide. Project v4 dan Stack v2 kini memuat keputusan itu. `observed`: fixture `data/course-catalog.json` dan enam screenshot acuan ada pada source commit yang tercatat di index. M1 dapat menjadi baseline tiket setelah penyelarasan ini.

`user-intent` terbaru berikutnya: tampilan visual harus mengikuti template Figma secara setia. Ini mengganti keputusan terdahulu bahwa desain boleh bebas selama komponen misi terpenuhi. Enam screenshot acuan yang ditambahkan pengguna telah diperiksa; screenshot Beranda menunjukkan keadaan Logged in. Pengguna menetapkan Beranda Public memakai tombol Login/Register menggantikan avatar desktop dan, pada mobile, dua pilihan itu berada di dalam menu header. [Aturan visual](visual-rules.md) merinci bukti, batas pemeriksaan, dan gerbang komparasi. Kesetiaan visual implementasi belum dapat dinyatakan terbukti karena website belum ada.

`user-intent` terbaru untuk Register: field Jenis Kelamin yang hanya tampak pada screenshot mobile harus ditampilkan juga pada desktop, dengan pilihan Wanita dan Pria. Project v4 telah memuat field, pilihan awal Wanita, dan penyimpanan pilihan dalam data demo. M1 hanya menyiapkan tampilan; penyimpanan menjadi hasil M2.

`observed`: source code commit `3b7bd3cb6b5b4f96fb222436a3ccaa3b21b122d7` berisi `docs/requirement/`, `assets/`, `data/course-catalog.json`, konfigurasi Atlas, dan inventaris aset. Tidak ditemukan halaman website, metadata build aplikasi, atau tes. Karena belum ada perilaku aplikasi atau runtime yang harus dipertahankan, keadaan proyek adalah **greenfield**. Fixture JSON adalah data contoh yang harus dipakai sesuai D-05, bukan sistem berjalan. Tidak ada migrasi. Klasifikasi perlu ditinjau bila kode aplikasi muncul sebelum eksekusi.

`inferred`: struktur implementasi dapat berupa tiga halaman yang disajikan dari satu origin dengan gaya dan skrip bersama secukupnya. Ini batas antarmuka untuk perencanaan, bukan spesifikasi nama file atau struktur modul. Detail lokasi file dan algoritme ditentukan saat pelaksanaan paket.

## Target end product

Pengguna Public membuka Beranda sebagai keadaan awal, melihat hero, tab kategori, kartu course yang berasal dari fixture JSON, newsletter, footer, dan menuju Login/Register. Field `kategori` pada setiap card menentukan hasil filter: tab kategori menampilkan card yang cocok dan “Semua Kelas” menampilkan semua. Register yang valid menyimpan data contoh sementara dan menampilkan pesan persis **“Register Berhasil”** tanpa meninggalkan halaman. Login yang cocok membawa pengguna ke Beranda dengan avatar box menggantikan tombol Public; Login yang salah tidak mengaktifkan keadaan itu. Tiga halaman dapat dibaca di desktop dan mobile, memakai aset lokal yang sesuai. Peninjau menjalankan alur dan membandingkan tangkapan layar Playwright dengan template Figma. Penerimaan awal mengikuti [Project v4](../project/project-v4.md#success-and-acceptance) dan memerlukan pembaruan untuk filter terbaru.

Batas sistem: seluruh simulasi akun dan keadaan UI berada di browser satu origin. Penyimpanan Register bukan akun nyata dan tidak memberi otorisasi. Google, lupa password, klik kartu course/avatar, submit newsletter, dan dropdown kategori saat hover ditunda. Tab kategori tetap tampil. Tidak ada backend, basis data, layanan newsletter, atau hosting produksi dalam cakupan ini. Kualitas yang menentukan bentuk implementasi adalah responsivitas, keterbacaan, konsistensi alur, keberhasilan memuat aset, dan bukti visual yang dapat ditinjau. Data demonstrasi harus berupa data contoh.

## Architecture Overview

- **Batas aplikasi:** halaman Beranda, Register, Login memakai aset lokal dan dapat berpindah pada origin HTTP yang sama. Tautan utama harus berfungsi tanpa mengandalkan fitur yang ditunda.
- **Keadaan dan kepercayaan:** browser memiliki data Register dan penanda keadaan Logged in untuk demonstrasi. Proses Register menulis data sebelum menampilkan sukses; Login membaca data dan hanya mengubah keadaan UI setelah cocok. State ini tidak dipercaya sebagai identitas nyata.
- **Seam UI:** Beranda memiliki satu komposisi konten dengan dua variasi header; halaman akses akun berbagi pola visual/form seperlunya. Cara berbagi kode adalah keputusan lokal tiket selama alur dan tampilan terjaga.
- **Data course:** satu fixture `data/course-catalog.json` di repo kode berisi `categories` (`id`, `label`) dan `courses` (`kategori` serta field tampilan). Tab dan card sama-sama dirender dari file itu; filter membandingkan `courses[].kategori` dengan `categories[].id`. `semua-kelas` adalah tab khusus untuk semua card, bukan nilai kategori card. Kategori dan metadata course pada fixture adalah data contoh; pengganti backend tidak ada dalam cakupan saat ini.
- **Seam pengujian:** Playwright mengakses website pada origin yang sama, menyiapkan keadaan Public/Logged in dari alur UI, dan mengambil screenshot pada viewport desktop/mobile. Tidak ada fixture backend; data contoh yang dimasukkan melalui form adalah bagian dari skenario uji.
- **Transisi:** proyek greenfield, sehingga tidak ada migrasi. Jika kebutuhan akun nyata muncul, Project dan Stack Context harus direvisi sebelum mengganti simulasi browser.

## Decision Register

### D-01 Batas aplikasi

- **Pertanyaan/status:** Bagaimana halaman berbagi origin dan aset? `confirmed` untuk penyajian HTTP satu origin dan stack browser native.
- **Bukti/alasan:** [Stack v2](../stack/stack-v2.md#stack-overview) memilihnya agar Web Storage konsisten lintas halaman; repo berisi aset lokal.
- **Dampak:** M1–M3, `WP-01`–`WP-06`; tautan, aset, storage, dan base URL Playwright harus bekerja pada origin yang sama.
- **Revisit:** Perubahan kebutuhan deployment atau munculnya backend/kerangka aplikasi.

### D-02 Umur dan reset data contoh

- **Pertanyaan/status:** Berapa lama data contoh dan keadaan Logged in bertahan, serta bagaimana peninjau kembali ke Public? `confirmed` sebagai `user-intent` untuk data yang bertahan antar restart browser dan reset pengujian.
- **Keputusan:** `localStorage` pada origin HTTP yang sama menyimpan data Register dan penanda keadaan demo sehingga keduanya bertahan antar restart browser. Pengujian mereset lewat pembersihan storage pada browser context tersendiri. Tidak ada kontrol reset/logout produk dalam cakupan M2.
- **Bukti/alasan:** [Project v4](../project/project-v4.md#visi-produk) mengizinkan `localStorage`; [Stack v2](../stack/stack-v2.md#cross-stack-behavior-and-trade-offs) menunda umur/reset rinci. Tidak ada kebutuhan logout.
- **Dampak:** M2–M3; `WP-03`–`WP-05`; kontrak data browser dan pengulangan skenario. Keputusan ini membuka tiket `WP-03`/`WP-04`; M1 tetap selesai.
- **Revisit:** Pengguna mengubah kebijakan umur/reset, atau pengujian menunjukkan state demo tidak konsisten.

### D-03 Batas simulasi akun

- **Pertanyaan/status:** Apakah Login memberi identitas tepercaya? `confirmed`: hanya simulasi UI browser.
- **Bukti/alasan:** [Project v4](../project/project-v4.md#visi-produk) mengecualikan backend; [supporting Stack v2](../stack/supporting-stack-v2.md#authentication-boundary-and-security) menjelaskan risiko data di browser.
- **Dampak:** M2–M3; `WP-03`–`WP-05`; gunakan data contoh, jangan menampilkan klaim keamanan akun nyata atau membuat otorisasi.
- **Revisit:** Kebutuhan akun atau aksi terlindungi yang nyata.

### D-04 Bukti review

- **Pertanyaan/status:** Bagaimana hasil dinilai? `confirmed`: Playwright untuk alur/screenshot desktop dan mobile, perbandingan visual dengan Figma, keputusan akhir pemilik kebutuhan.
- **Bukti/alasan:** [Project v4](../project/project-v4.md#success-and-acceptance) dan [Stack v2](../stack/stack-v2.md#validation-scenarios-and-residual-risks).
- **Dampak:** M3; `WP-05`, `WP-06`; gambar otomatis tidak mengesahkan selisih visual kecil.
- **Revisit:** Perubahan acceptance atau sumber desain.

### D-05 Fixture course dan filter kategori

- **Pertanyaan/status:** Dari mana tab/card berasal dan bagaimana filter bekerja? `confirmed` sebagai `user-intent`: satu JSON master kategori mempopulasi tab dan field kategori pada card, lalu menentukan show/hide saat tab dipilih; “Semua Kelas” memulihkan seluruh card.
- **Bukti/alasan:** instruksi pengguna terbaru pada percakapan setelah konfirmasi visual course card; Project v4/Stack v2 kini memuat perilaku dan batas teknisnya.
- **Dampak:** M1 `WP-01`, `WP-07`, `WP-08`; M3 `WP-05`; kontrak `data/course-catalog.json` → tab/card → filter serta verifikasi tiap kategori. Dropdown hover dan klik card tetap di luar cakupan.
- **Revisit:** struktur kategori berubah, card memiliki beberapa kategori, atau sumber data berubah dari fixture ke backend.

### D-06 Acuan visual Figma

- **Pertanyaan/status:** Apa sumber tampilan visual dan bukti kesesuaiannya? `confirmed` sebagai `user-intent`: frame Figma desktop/mobile menjadi acuan visual untuk tiga halaman; hasil website dibandingkan lewat capture pada viewport/state yang sepadan.
- **Bukti/alasan:** instruksi pengguna terbaru; enam screenshot dalam `docs/requirement/` telah diperiksa, `docs/requirement/figma-requirements.md` mencatat sepuluh frame, dan `assets/asset-inventory.md` mencatat pasangan aset. File Figma belum dapat diperiksa langsung pada sesi ini.
- **Dampak:** M1 `WP-01`/`WP-02`, M3 `WP-05`/`WP-06`; [aturan visual](visual-rules.md) menetapkan fidelity aset, layout, CSS, capture, dan gerbang review.
- **Revisit:** frame Figma berubah, capture menunjukkan konflik dengan catatan lokal, atau pilihan mobile/desktop yang berbeda memerlukan keputusan produk.

### D-07 Jenis Kelamin pada Register

- **Pertanyaan/status:** Apakah field Jenis Kelamin hanya mobile dan opsi apa yang tersedia? `confirmed` sebagai `user-intent`: tampil pada desktop dan mobile, dengan penanda wajib seperti screenshot mobile; pilihan Wanita dan Pria.
- **Bukti/alasan:** screenshot `docs/requirement/register-mobile.png` menunjukkan field dan penanda wajib; `register-desktop.png` tidak menampilkannya. Pengguna memilih menampilkannya pada kedua ukuran.
- **Dampak:** M1 `WP-02`, M2 `WP-03`, M3 `WP-05`/`WP-06`; layout form, validasi, data demo, dan perbandingan visual desktop.
- **Revisit:** Project Context yang diperbarui menetapkan field dan opsi ini sebagai aturan produk, atau pengguna mengubah opsi/keharusan field.

### D-08 CSP untuk demo browser

- **Pertanyaan/status:** Bagaimana membatasi sumber script, style, image, dan fetch tanpa memutus alur yang diterima? `proposed` untuk M4 berdasarkan permintaan pengguna; policy final dan aktivasi hanya sah setelah bukti `WP-10`.
- **Arah keputusan:** terapkan CSP sebagai header respons HTTP pada jalur penyajian lokal yang benar-benar dipakai browser. Kandidat awal adalah `default-src 'none'; script-src 'self'; style-src 'self'; style-src-attr 'none'; img-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'` setelah `WP-09` menghapus kebutuhan `blob:`. Jangan mengizinkan inline script/style atau `unsafe-eval` hanya untuk meloloskan tes. Pertahankan satu origin dan perilaku M3.
- **Bukti/alasan:** inspeksi kode pada commit `df2905abcef5330f420ec4f64e680a9cee997923` dan pemeriksaan Chrome eksploratif: tiga halaman berjalan dengan `img-src 'self' blob:`; tanpa `blob:` katalog gagal saat `verifyAssets` memakai `URL.createObjectURL`. Tidak ada header CSP pada `tests/serve.mjs`. Ini belum membuktikan host produksi.
- **Dampak:** M4 `WP-09`/`WP-10`; jalur validasi aset, header HTTP, dan browser regression. D-02/D-03 tetap berlaku: CSP tidak mengubah kepemilikan identitas demo atau membuat password browser aman untuk akun nyata.
- **Revisit:** hasil browser menunjukkan kebutuhan sumber tambahan yang sah, atau pengguna memilih host/deployment. Aktivasi produksi memerlukan observasi header pada host itu; auth nyata memerlukan Project/Stack Context baru.

## Riset yang relevan

R-01, **apakah stack cukup untuk alur akun demo dan review?** Sumber: Project v4, Stack v2, supporting Stack v2, serta inventaris source commit di atas. Temuan `documented`/`observed`, keyakinan tinggi untuk perencanaan: stack dan aset sudah dipilih, kode aplikasi belum ada. Dampak: M1 dapat dimulai tanpa migrasi atau pilihan layanan baru. Versi Playwright/Node dan browser terpasang harus dicatat ulang saat `WP-05`; penelitian versi dan advisory awal berada di [supporting Stack v2](../stack/supporting-stack-v2.md#version-compatibility-and-advisory-evidence), bukan bukti bahwa dependensi kini terpasang.

R-02, **bagaimana umur/reset state demo memengaruhi hasil ulang?** Sumber: [Stack v2](../stack/stack-v2.md#cross-stack-behavior-and-trade-offs), [Project v4](../project/project-v4.md#visi-produk), dan jawaban pengguna saat pembuatan tiket M2. Temuan `user-intent`: D-02 memilih `localStorage` yang bertahan antar restart browser dan reset melalui browser context terisolasi. Dampak: gerbang keputusan M2 terpenuhi; tidak menambah reset/logout produk.
