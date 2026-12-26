# Supporting Project Context — Website HTML/CSS videobelajar

Pasangan dokumen: [Project Context v8](project-v8.md)

| Metadata | Nilai |
| --- | --- |
| Revisi dokumen | v8 |
| Format | create-project-context@v3 |
| Status | ready |
| Code repository | `https://github.com/mission-fsd-22/videobelajar.git` |
| Source code commit | `75e2b4bdd4b2d721a9eefd47016c2e50395e16f6` |

Revisi v8 menambahkan halaman respons 4xx/5xx dan header bersama sebagai deliverable M5. Revisi v7 menambahkan URL kanonis Beranda, redirect root, dan penerimaan navigasi/aset pada route baru. Permintaan route mengubah deliverable dan dasar review M5. Amendment AM-M5-01 mengganti dialog newsletter dengan pesan pada halaman. Revisi v6 mengaktifkan newsletter lokal, pilihan kategori header/footer, dan popup course untuk M5; hal ini mengubah batas fitur tertunda serta dasar penerimaan. Revisi v5 menambahkan tahap Google SSO nyata setelah penyelesaian tahap website. Ini mengubah batas lama yang menunda Google dan mengecualikan backend, sambil mempertahankan alur demo yang telah diterima. Revisi v4 tetap menjadi riwayat tahap awal.

## Sumber dan batas bukti

- Instruksi pengguna pada [WP-19](../implementation/milestones/M5-newsletter-footer.md#wp-19--halaman-respons-4xx5xx-dan-header-bersama), [D-15](../implementation/architecture-sso.md#d-15-header-bersama-dan-respons-kesalahan-halaman), dan [pemetaan teks](../implementation/milestones/M5-WP19-response-map.md), disusul permintaan penyelarasan ini. `user-intent` untuk hasil halaman/header; `documented` untuk batas pemetaan. Pada source commit terikat, `server/app.mjs` mengembalikan JSON bagi 404 dokumen dan 500 sebelum header terkirim; tiga halaman menulis header masing-masing (`observed`). Peta teks tidak mewajibkan aplikasi mengeluarkan semua status.

- Permintaan route pengguna yang dicatat pada Implementation Context WP-18 dan D-14, serta instruksi penyelarasan Project/Stack saat ini: `/` mengarah ke `/beranda` dan Beranda tetap bekerja setelah penataan berkas. Claim state: `user-intent`. Source commit terikat masih melayani root dan navigasi ke sana: `observed`. Status redirect dan alias selain root belum menjadi keputusan produk.
- [AM-M5-01](../../tickets/sets/TS-M5-v1/index.md#am-m5-01--newsletter-feedback-without-browser-alerts) dan WP-14 v2 yang disetujui menetapkan pesan pada halaman tanpa dialog browser. Teks dan penyimpanan tetap. Claim state: `documented`.


- Permintaan penyelarasan M5 serta catatan cakupan `contexts/implementation/milestones/M5-newsletter-footer-scope-note.md`, rencana `M5-newsletter-footer.md`, dan peta `contexts/implementation/milestones-v2.md` menjadi dasar perluasan. Catatan dan peta merupakan perubahan working tree artifact repository yang belum dikomit pada saat penyelarasan; kebutuhan rinci yang direkam di dalamnya disalin ke trace dan alur revisi ini. Claim state: `user-intent` untuk permintaan penyelarasan dan `documented` untuk rincian catatan. JSON course pada code commit terikat diperiksa langsung (`observed`).

- Pengguna menetapkan Google SSO sebagai target tahap baru dan meminta Project/Stack Context diperbarui sebelum Implementation Context. Pengguna memilih mempertahankan login demo, hanya memerlukan sesi login tanpa database akun, dan memilih backend Node sederhana milik proyek untuk verifikasi dan sesi. **Claim state:** `user-intent` pada percakapan saat ini.
- Saat perencanaan tiket M4, pengguna memilih **mencegah perpindahan antara login demo dan Google sampai Logout** setelah dijelaskan bahwa penanda demo dapat tersisa di `localStorage` ketika sesi Google terbentuk. Ini mengganti arah D-10 yang sebelumnya mengizinkan dua keadaan aktif melalui UI dan memprioritaskan Google. **Claim state:** `user-intent` pada percakapan saat ini.
- Pada source commit v5, jalur Google belum tersedia. Source commit revisi ini adalah hasil M4 yang memuat backend dan integrasi SSO; [M4 closure](../../checkpoints/M4-CLOSURE-001.md) merekam hasil uji Google nyata. **Claim state:** `observed` untuk source commit dan `documented` untuk closure.
- [Google Identity Services integration](https://developers.google.com/identity/gsi/web/guides/integrate) menyatakan bukti identitas dikirim dari browser ke server untuk divalidasi, kemudian aplikasi mengelola sesi sendiri. [Google setup](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid) mensyaratkan Web Client ID dan authorized origin. **Claim state:** `documented`; ini bukti kebutuhan integrasi, bukan keputusan produk tambahan.

- Instruksi pengguna awal: buat Project Context dari dua file yang disebut; tahap awal cukup prototipe UI Figma; desain bebas selama memenuhi misi; simpan konteks yang belum lengkap di supporting context. Keputusan deliverable dan kebebasan desain kemudian diganti. **Claim state:** `user-intent` historis.
- Klarifikasi pengguna: tombol dan navigasi antarhalaman harus dapat diklik; istilah peran yang dipakai adalah **Public** dan **Logged in**. **Claim state:** `user-intent`.
- Klarifikasi pengguna berikutnya: Beranda tersedia untuk Public dan Logged in; header Public menampilkan tombol Login dan Register sebagai transisi, sedangkan header Logged in menampilkan avatar box. **Claim state:** `user-intent`.
- Instruksi pengguna terbaru: objective proyek adalah membuat HTML/CSS, bukan membuat Figma. Instruksi ini mengganti keputusan deliverable prototipe Figma pada v1. **Claim state:** `user-intent`.
- Klarifikasi pengguna pada review ini: form cukup divalidasi, tombol mengarah ke halaman yang akan ditentukan, dan tidak ada data yang disimpan pada tahap ini. Tampilan akan diperiksa secara visual terhadap template Figma; Playwright dapat digunakan nanti. **Claim state:** `user-intent`.
- Klarifikasi pengguna terbaru: Beranda secara default menampilkan header Login dan Register; kedua tombol membuka halaman masing-masing. Data Register dapat disimpan sementara dalam `localStorage` browser untuk dipakai saat Login. Login berhasil kembali ke Beranda dan header menampilkan avatar box. Keputusan ini mengganti batas tanpa penyimpanan data untuk Register dan menetapkan alur akses utama. **Claim state:** `user-intent`.
- Klarifikasi lanjutan pengguna: Register yang berhasil tetap berada di halaman Register dan menampilkan pesan "Register Berhasil". **Claim state:** `user-intent`.
- Klarifikasi pengguna berikutnya: perilaku lupa password, Google, kartu course, newsletter, dan avatar ditunda; daftar kategori ditampilkan sebagai dropdown saat hover. Gambar yang dilampirkan menyebut pilihan Semua Kelas, Pemasaran, Desain, Pengembangan Diri, dan Bisnis. **Claim state:** `user-intent` untuk perilaku dan `observed` untuk label pada gambar.
- Koreksi pengguna: gambar hanya menunjukkan isi menu, bukan spesifikasi gaya visual. Dropdown dan kategori pada Beranda memiliki fungsi yang sama. **Claim state:** `user-intent`.
- Pemeriksaan langsung file Figma pada halaman **✨ Design** menemukan layer `Tabs` pada frame `1.1 Beranda` dan `1.1 Beranda - Responsive`. Pencarian `dropdown` di seluruh halaman Figma menemukan komponen umum `Text Field/Dropdown Menu` dan instance `ArrowDropDown` hanya di **🎨 Style Guide**, tanpa hasil pada **✨ Design**. Inventaris aset lokal mencatat `dropdown-arrow.svg` untuk form Register, bukan kategori. Pengguna meminta bagian tanpa aset yang dibuat untuk kebutuhan ini ditandai deferred. **Claim state:** `observed` untuk Figma dan inventaris, `user-intent` untuk keputusan deferred.
- Koreksi pengguna pada review berikutnya menegaskan Playwright sebagai alat pemeriksaan website. **Claim state:** `user-intent`.
- Pengguna menyetujui aturan penutupan review: Playwright memeriksa tiga halaman pada desktop/mobile dan mengambil tangkapan layar; hasil dibandingkan dengan Figma untuk komponen wajib, aset, dan susunan utama; perbedaan kecil dapat diterima jika jelas, responsif, dan disetujui; kekurangan dalam cakupan diperbaiki; fitur deferred dikecualikan; pemilik kebutuhan meninjau hasil akhir. **Claim state:** `user-intent`.
- `C:\Workspace\videobelajar\docs\requirement\slide-2-4-mission-card-3.md`: misi tiga halaman responsif dan komponen wajibnya. **Claim state:** `documented`.
- `C:\Workspace\videobelajar\docs\requirement\figma-requirements.md`: hasil pemeriksaan contoh desain Figma, termasuk frame desktop/mobile, detail visual, dan keterbatasan interaksi yang diamati. **Claim state:** `documented`; desain menjadi referensi implementasi.
- `C:\Workspace\videobelajar\assets\asset-inventory.md`: inventaris aset lokal dari Figma untuk ketiga halaman. **Claim state:** `documented`.
- Dua Markdown sumber dan aset lokal tercakup dalam source code commit v3. Commit v4 juga memuat `data/course-catalog.json` dan enam screenshot acuan `docs/requirement/`, yang diperiksa dalam Implementation Context D-05–D-07. Pada revisi v1, dokumen sumber masih berupa berkas kerja yang belum di-commit; pengikatan sumber v2 diperbarui setelah commit fase init proyek.
- Instruksi pengguna yang dicatat di [Implementation Context D-05–D-07](../implementation/architecture.md): satu JSON menjadi master kategori/card dan filter tab; screenshot Figma menjadi acuan visual; field Jenis Kelamin Wanita/Pria tampil pada Register desktop/mobile dengan Wanita sebagai pilihan awal. **Claim state:** `user-intent`, dengan file JSON/screenshot `observed` pada commit v4. Instruksi tersebut mendahului permintaan penyelarasan ini.
- Tautan Google Slides dan Figma di dalam berkas sumber belum diperiksa langsung dalam penyusunan konteks ini. Klaim tentang isi sumber eksternal dibatasi pada laporan di dua berkas Markdown.

## Keputusan pengguna

| Keputusan | Sumber | Dampak |
| --- | --- | --- |
| Tahap ini menghasilkan halaman HTML/CSS, bukan prototipe Figma. | Pesan pengguna terbaru | Deliverable dan acceptance beralih ke website responsif yang dapat dibuka di browser; keputusan prototipe Figma pada v1 diganti. |
| Desain boleh bebas selama sesuai requirement misi. | Pesan pengguna terdahulu | Diganti oleh keputusan acuan visual Figma yang lebih baru; bukan lagi batas penerimaan aktif. |
| Context yang belum lengkap disimpan di supporting context. | Pesan pengguna | Gap, konflik, dan kandidat keputusan dicatat di dokumen ini, bukan sebagai placeholder di Project Context. |
| Tombol dan navigasi antarhalaman harus dapat diklik. | Klarifikasi pengguna | Deliverable dan pemeriksaan website mencakup respons klik serta perpindahan Login, Register, dan Beranda. |
| Gunakan peran Public dan Logged in untuk pengguna prototipe. | Klarifikasi pengguna | Aktor pada visi, alur, domain, dan acceptance dibedakan menurut keadaan akses. |
| Beranda dapat dilihat oleh Public dan Logged in, dengan header sesuai kondisi peran. | Klarifikasi pengguna berikutnya | Beranda memiliki dua keadaan; tombol Login dan Register pada keadaan Public membuka halaman masing-masing, sementara avatar box tampil pada keadaan Logged in. |
| Form hanya memerlukan validasi dan navigasi; data belum disimpan. | Klarifikasi pengguna sebelumnya | Keputusan tanpa penyimpanan diganti untuk Register oleh keputusan `localStorage` dan untuk newsletter oleh kebutuhan M5; pengiriman e-mail tetap di luar cakupan. |
| Tujuan setelah Login/Register belum ditentukan. | Klarifikasi pengguna sebelumnya | Keputusan berikutnya menetapkan Login berhasil kembali ke Beranda Logged in dan Register tetap pada halaman dengan pesan sukses. |
| Beranda Public menjadi halaman default; Register disimpan sementara dan Login memakai data itu. | Klarifikasi pengguna terbaru | Header Public membuka Login/Register; Login berhasil kembali ke Beranda dan mengganti tombol header dengan avatar box. `localStorage` adalah opsi penyimpanan sementara yang diizinkan pengguna, bukan satu-satunya mekanisme yang diwajibkan. |
| Register berhasil tetap di Register dengan pesan "Register Berhasil". | Klarifikasi lanjutan pengguna | Tidak ada perpindahan otomatis ke Login; pengguna dapat memilih Masuk untuk melanjutkan. |
| Lima kontrol ditunda; kategori tampil sebagai dropdown saat hover. | Klarifikasi pengguna dan gambar terlampir | Berlaku pada tahap website awal. Google dan avatar kemudian diaktifkan oleh keputusan tahap SSO; lupa password tetap ditunda; kartu course dan newsletter kini masuk M5. |
| Dropdown dan kategori pada Beranda menjalankan fungsi yang sama. | Koreksi pengguna | Keduanya menyediakan pilihan kategori yang sama bila dropdown dikerjakan kelak; hasil pemilihan tidak menjadi syarat tahap ini. |
| Dropdown kategori saat hover ditunda bila tidak ada aset khusus di Figma. | Permintaan pengguna setelah pemeriksaan Figma | Tab kategori yang ada pada frame Beranda tetap menjadi bagian tampilan; dropdown kategori saat hover tidak menjadi syarat tahap ini. Kesetaraan pilihan dan fungsi tetap menjadi arah bila dropdown dikerjakan kemudian. |
| Hasil website diperiksa dengan Playwright dan dibandingkan secara visual terhadap template Figma. | Klarifikasi pengguna sebelumnya dan koreksi berikutnya | Playwright digunakan untuk menjalankan alur pada desktop/mobile dan mengambil tangkapan layar; hasil visualnya dibandingkan dengan template Figma. |
| Pemilik kebutuhan menutup review berdasarkan bukti Playwright dan perbandingan Figma. | Persetujuan pengguna atas usulan aturan review | Kekurangan dalam cakupan diperbaiki; fitur deferred dikecualikan; perbedaan kecil pada jarak atau ukuran dapat diterima bila jelas dan responsif serta disetujui. Permintaan fungsi di luar cakupan dicatat terpisah. |
| Satu JSON lokal menjadi master kategori dan course; tab memfilter card berdasarkan kategori. | Instruksi pengguna terbaru, D-05 | Menggantikan keputusan sebelumnya bahwa tab kategori hanya tampil; dropdown hover tetap ditunda. |
| Enam screenshot Figma menjadi acuan komposisi visual website. | Instruksi pengguna terbaru, D-06 | Menggantikan kebebasan desain lama; nilai layer yang belum diperiksa tidak diklaim berasal dari Figma. |
| Register menampilkan Jenis Kelamin pada desktop/mobile, Wanita/Pria, awal Wanita. | Instruksi pengguna terbaru, D-07 | Menggantikan kesimpulan lama bahwa field mobile tidak termasuk requirement; pengecualian terhadap screenshot desktop dicatat. |
| Google SSO menjadi tahap baru; login demo tetap tersedia. | Jawaban pengguna pada percakapan saat ini | Menyupersesi penundaan Google untuk tahap baru tanpa membatalkan alur demo yang sudah diterima. |
| SSO cukup membentuk sesi; database akun belum diperlukan. | Jawaban pengguna pada percakapan saat ini | Tidak ada penyimpanan akun/profil Google yang dijanjikan pada tahap ini. |
| Backend Node milik proyek mengelola verifikasi dan sesi. | Jawaban pengguna pada percakapan saat ini | Mengubah batas lama tanpa backend; Stack Context harus memilih kemampuan yang mendukungnya. |
| Alur Google valid membuka Beranda Logged in dan bertahan saat reload; gagal/batal tetap Public. Avatar menyediakan dropdown Logout bagi demo dan Google. | Konfirmasi dan koreksi pengguna pada percakapan saat ini | Menetapkan hasil SSO dan akhir siklus sesi; mengganti penundaan perilaku avatar untuk tahap baru. |
| Perpindahan demo ↔ Google memerlukan Logout terlebih dahulu; Logout mengakhiri kedua keadaan masuk dan mempertahankan data Register demo. | Jawaban pengguna saat perencanaan tiket M4 | Menetapkan transisi UI satu jalur aktif; mengganti usulan D-10 sebelum tiket WP-12 dibekukan. |

| Route kanonis Beranda `/beranda` dengan pengalihan dari `/` dan regresi navigasi/aset. | Permintaan route pengguna dan penyelarasan saat ini | Memperluas OUT-03/DEL-03; menambah REQ-23 dan SC-11. |
| Halaman respons 4xx/5xx dan header bersama, dengan batas API/aset dan status asli. | WP-19/D-15 dan permintaan penyelarasan ini | Memperluas OUT-03/DEL-03; menambah REQ-24, REQ-25, SC-12, SC-13. |
| Newsletter menampilkan pesan pada halaman. | AM-M5-01 dan WP-14 v2 | Menyupersesi hanya bentuk presentasi alert pada REQ-19/SC-08; teks dan penyimpanan tetap. |
| M5 mengaktifkan newsletter lokal, dropdown kategori dari JSON, tautan footer, dan popup detail course; pengiriman sungguhan serta pembelian/pemutaran tetap di luar cakupan. | Catatan cakupan M5 dan permintaan penyelarasan ini | Menambah OUT-03, DEL-03, REQ-19–REQ-22, SC-08–SC-10; mengganti batas lama pada REQ-08/REQ-11 dan alur Beranda. |

## Hasil pemeriksaan dan penalaran

| Pertanyaan | Bukti atau temuan | Dampak |
| --- | --- | --- |
| Apakah sumber desain menetapkan perilaku tombol? | `figma-requirements.md` mencatat beberapa klik tidak menghasilkan perpindahan frame; perilaku lain belum terverifikasi. | Perilaku website mengikuti klarifikasi pengguna; Figma tidak membuktikan alur autentikasi atau newsletter yang berfungsi. |
| Apakah field Jenis Kelamin wajib? | Screenshot Register mobile memuatnya, desktop tidak; pengguna kemudian menetapkan field pada kedua ukuran. | Termasuk requirement aktif dengan dua opsi dan nilai awal Wanita. |
| Apa batas tahap website awal? | Pengguna mengubah objective menjadi HTML/CSS; slide meminta website tiga halaman responsif. | Hasil awal yang ditinjau adalah halaman browser, bukan file Figma. Backend belum menjadi cakupan saat keputusan itu dibuat; keputusan tahap SSO kini menyupersedinya. |
| Apakah navigasi antar halaman harus dihubungkan dalam website? | Klarifikasi pengguna menetapkan navigasi dan tombol dapat diklik, meskipun contoh Figma yang dilaporkan belum menghubungkannya. | Kebutuhan interaksi browser tetap berlaku. |
| Bagaimana peran Public dan Logged in ditampilkan? | Klarifikasi pengguna menetapkan Beranda untuk kedua peran dan kondisi header masing-masing. | Beranda Public menjadi titik awal peninjauan; Beranda Logged in memperlihatkan avatar box. |
| Sejauh mana form demo harus berfungsi? | Klarifikasi awal mengizinkan `localStorage` untuk hasil Register dan memakainya pada Login. | Simulasi akses di browser tetap tersedia; backend Node hanya menjadi bagian jalur SSO baru. |
| Bagaimana alur akses berakhir? | Klarifikasi terbaru menetapkan Beranda Public sebagai awal, Register berhasil tetap di Register dengan pesan, dan Login berhasil kembali ke Beranda dengan avatar box. | Alur utama dari Public sampai Logged in kini terdefinisi; perilaku kontrol lain belum ditetapkan. |
| Bagaimana tampilan diperiksa? | Klarifikasi pengguna menetapkan perbandingan visual dengan template Figma dan kemudian menegaskan penggunaan Playwright. | Playwright menjadi alat pemeriksaan alur dan pengambilan tangkapan layar desktop/mobile; toleransi perbedaan dan keputusan penutupan review kemudian disepakati dalam keputusan di bawah. |
| Apa yang ditunjukkan gambar kategori? | Gambar terlampir memperlihatkan lima nama kategori. Instruksi terbaru menetapkan satu JSON sebagai sumber tab/card dan filter kategori. | Dropdown hover tetap ditunda; tab Beranda kini aktif memfilter card. |
| Apakah Figma memiliki aset dropdown kategori? | Pada halaman **✨ Design**, pencarian `Tabs` menemukan layer kategori di Beranda desktop dan responsif. Pencarian `dropdown` di seluruh file menemukan tujuh hasil pada **🎨 Style Guide** saja: satu komponen form `Text Field/Dropdown Menu` dan enam instance ikon `ArrowDropDown`. `assets/dropdown-arrow.svg` dicatat untuk Register mobile. | Komponen dropdown umum bukan rancangan dropdown kategori Beranda. Dropdown kategori pada hover ditunda; tab kategori tetap ditampilkan. |
| Bagaimana review ditutup? | Pengguna menerima usulan pemeriksaan Playwright, perbandingan visual Figma, toleransi kecil yang disetujui, perbaikan kekurangan dalam cakupan, dan pengecualian fitur deferred. | Pemilik kebutuhan memutuskan penerimaan setelah melihat bukti dan perbaikan; permintaan baru dipisahkan dari kekurangan dalam cakupan. |
| Apakah sumber terbaru sudah tersedia pada code commit? | `data/course-catalog.json` dan enam screenshot `docs/requirement/` ditambahkan setelah baseline v3, pada `3b7bd3cb6b5b4f96fb222436a3ccaa3b21b122d7`. | Revisi ini mengikat sumber baru; tidak mengklaim file Figma/layer CSS sudah diperiksa langsung. |

## Trace kebutuhan dan hasil

| ID | Pernyataan dan lokasi pada Project Context | Hubungan | Sumber dan claim state |
| --- | --- | --- | --- |
| OUT-01 | Pengalaman awal Public dan Logged in dapat digunakan serta ditinjau di browser — [Context](project-v8.md#context), [Visi Produk](project-v8.md#visi-produk) | DEL-01 | Pesan terbaru dan klarifikasi pengguna; `user-intent` |
| DEL-01 | Website HTML/CSS tiga halaman responsif dengan interaksi klik — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-01 | Pesan terbaru dan klarifikasi pengguna serta slide; `user-intent` + `documented` |
| REQ-01 | Komponen Login — [Mengakses akun](project-v8.md#mengakses-akun) | DEL-01 | Slide 3; `documented` |
| REQ-02 | Komponen Register termasuk Jenis Kelamin — [Mengakses akun](project-v8.md#mengakses-akun) | DEL-01 | Slide 3 dan instruksi pengguna D-07; `documented` + `user-intent` |
| REQ-03 | Header, hero, kategori, kartu course, newsletter, footer pada Beranda — [Menjelajahi Beranda dan video course](project-v8.md#menjelajahi-beranda-dan-video-course), [Berlangganan newsletter](project-v8.md#berlangganan-newsletter) | DEL-01 | Slide 4 dan instruksi D-05; `documented` + `user-intent` |
| REQ-04 | Konten tiga halaman tersedia pada desktop dan mobile — [Context](project-v8.md#context), [Success and Acceptance](project-v8.md#success-and-acceptance) | DEL-01 | Slide 3 dan pesan pengguna; `documented` + `user-intent` |
| REQ-05 | Navigasi utama Beranda, Login, dan Register dapat digunakan — [Mengakses akun](project-v8.md#mengakses-akun), [Success and Acceptance](project-v8.md#success-and-acceptance) | DEL-01 | Klarifikasi pengguna; `user-intent`. Perilaku beberapa kontrol di luar alur utama ditunda oleh keputusan terbaru. |
| REQ-06 | Beranda tersedia untuk Public dan Logged in; header Public desktop menyediakan tombol Login/Register, menu mobile menyediakan pilihan itu, dan header Logged in desktop menampilkan avatar box — [Menjelajahi Beranda dan video course](project-v8.md#menjelajahi-beranda-dan-video-course) | DEL-01 | Klarifikasi pengguna berikutnya dan D-06; `user-intent` |
| REQ-07 | Aset template Figma yang tersedia dipakai pada website — [Context](project-v8.md#context), [Success and Acceptance](project-v8.md#success-and-acceptance) | DEL-01 | `figma-requirements.md` dan inventaris aset; `documented` |
| REQ-08 | Form Login/Register divalidasi di browser; batas newsletter tanpa penyimpanan pada tahap awal disupersesi oleh REQ-19 — [Mengakses akun](project-v8.md#mengakses-akun), [Berlangganan newsletter](project-v8.md#berlangganan-newsletter) | DEL-01 | Klarifikasi review pengguna; `user-intent`. Batas tanpa penyimpanan untuk Register diganti oleh REQ-09; perilaku newsletter kini diatur REQ-19. |
| REQ-09 | Beranda Public adalah awal; Register menyimpan data sementara di browser, Login memakai data itu, dan Login berhasil kembali ke Beranda Logged in dengan avatar box — [Alur Utama](project-v8.md#alur-utama), [Mengakses akun](project-v8.md#mengakses-akun) | DEL-01 | Klarifikasi terbaru pengguna; `user-intent`. `localStorage` diizinkan sebagai opsi. |
| REQ-10 | Register berhasil tetap di halaman Register dan menampilkan pesan "Register Berhasil" — [Mengakses akun](project-v8.md#mengakses-akun) | DEL-01 | Klarifikasi lanjutan pengguna; `user-intent` |
| REQ-11 | Usulan dropdown kategori hover tahap awal; diganti oleh dropdown tombol Kategori pada REQ-20 — [Menjelajahi Beranda dan video course](project-v8.md#menjelajahi-beranda-dan-video-course) | deferred | Usulan sebelumnya ditunda atas permintaan pengguna setelah pemeriksaan Figma; kategori pada frame Beranda tetap termasuk REQ-03; fungsi M5 diatur REQ-20. |
| SC-01 | Playwright memeriksa komponen dan alur pada desktop/mobile serta mengambil tangkapan layar untuk dibandingkan secara visual dengan enam screenshot Figma — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-01, REQ-01–REQ-04, REQ-13, REQ-14 | Misi, klarifikasi review, dan D-06/D-07; `documented` + `user-intent` |
| SC-02 | Peninjau dapat menggunakan navigasi utama dan filter tab kategori Beranda — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-01, REQ-03, REQ-05, REQ-12 | Instruksi D-05; dropdown tombol Kategori kini diatur REQ-20. |
| REQ-12 | Satu JSON master kategori/card dan filter tab, termasuk keadaan gagal muat — [Video course](project-v8.md#video-course), [Menjelajahi Beranda dan video course](project-v8.md#menjelajahi-beranda-dan-video-course) | DEL-01 | Instruksi pengguna D-05 dan fixture pada source commit; `user-intent` + `observed` |
| REQ-13 | Enam screenshot Figma menjadi acuan visual desktop/mobile — [Context](project-v8.md#context), [Success and Acceptance](project-v8.md#success-and-acceptance) | DEL-01 | Instruksi pengguna D-06 dan screenshot pada source commit; `user-intent` + `observed` |
| REQ-14 | Jenis Kelamin Wanita/Pria pada Register desktop/mobile — [Akun pengguna](project-v8.md#akun-pengguna), [Mengakses akun](project-v8.md#mengakses-akun) | DEL-01 | Instruksi pengguna D-07; `user-intent` |
| SC-03 | Peninjau dapat memulai di Beranda Public, mendaftar dan melihat pesan sukses tanpa berpindah halaman, lalu masuk memakai data itu dan melihat Beranda Logged in dengan avatar box — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-01, REQ-06, REQ-09, REQ-10 | Klarifikasi terbaru pengguna; `user-intent` |
| SC-04 | Pemilik kebutuhan menutup review setelah bukti Playwright dan Figma diperiksa, kekurangan dalam cakupan diperbaiki, dan fitur deferred dikecualikan — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-01, DEL-01, SC-01–SC-03 | Persetujuan pengguna atas aturan review; `user-intent` |
| OUT-02 | Pengguna dapat masuk melalui Google SSO nyata pada website yang sama — [Visi Produk](project-v8.md#visi-produk) | DEL-02 | Jawaban pengguna pada percakapan saat ini; `user-intent` |
| DEL-02 | Jalur Google pada Login/Register, verifikasi backend Node, dan sesi aplikasi tanpa database akun — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-02 | Jawaban pengguna pada percakapan saat ini; `user-intent` |
| REQ-15 | Google SSO tersedia sebagai jalur kedua pada Login dan Register; demo tetap tersedia — [Mengakses akun](project-v8.md#mengakses-akun) | DEL-02 | Jawaban pengguna; `user-intent` |
| REQ-16 | Identitas Google diverifikasi sebelum sesi aplikasi dibentuk — [Mengakses akun](project-v8.md#mengakses-akun) | DEL-02 | Tujuan SSO pengguna dan integrasi resmi Google; `user-intent` + `documented` |
| REQ-17 | Tahap SSO memakai backend Node milik proyek dan tidak menyimpan akun/profil Google dalam database — [Definisi Domain](project-v8.md#definisi-domain), [Success and Acceptance](project-v8.md#success-and-acceptance) | DEL-02 | Jawaban pengguna; `user-intent` |
| SC-05 | Login/Daftar dengan Google yang valid menghasilkan Beranda Logged in dan sesi tetap dikenali setelah reload; kegagalan atau pembatalan tidak menghasilkan sesi — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-02, REQ-15–REQ-17 | Konfirmasi pengguna; `user-intent`. |
| SC-06 | Alur demo Register/Login tetap bekerja setelah SSO ditambahkan — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-01, OUT-02, REQ-09, REQ-15 | Jawaban pengguna untuk mempertahankan demo; `user-intent` |
| REQ-18 | Dropdown avatar menyediakan Logout untuk login demo dan Google; perpindahan jalur masuk mensyaratkan Logout lebih dulu — [Mengakses akun](project-v8.md#mengakses-akun), [Menjelajahi Beranda](project-v8.md#menjelajahi-beranda-dan-video-course) | DEL-02 | Koreksi dan keputusan pengguna saat tiket M4; `user-intent`, menyupersesi penundaan aksi avatar dan usulan switch langsung. |
| SC-07 | Percobaan berpindah demo ↔ Google sebelum Logout tidak mengganti keadaan akun; Logout kedua jalur mengembalikan Beranda Public setelah reload sambil mempertahankan data Register demo — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-02, REQ-18 | Koreksi dan keputusan pengguna saat tiket M4; `user-intent`. |
| OUT-03 | Pengalaman M5 mencakup interaksi Beranda, navigasi kanonis, dan pemulihan dari kesalahan halaman — [Visi Produk](project-v8.md#visi-produk) | DEL-03 | Permintaan M5 dan WP-19; `user-intent` + `documented` |
| DEL-03 | Perluasan pengalaman Beranda dan halaman respons M5 — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-03 | Catatan cakupan M5; `documented` |
| REQ-19 | Newsletter menyimpan e-mail valid unik di browser, menerima Subscribe/Enter, dan menampilkan dua pesan pada halaman yang ditetapkan — [Berlangganan newsletter](project-v8.md#berlangganan-newsletter) | DEL-03 | Catatan cakupan M5; `documented` |
| REQ-20 | Dropdown tombol Kategori pada header Public/Logged in serta footer memakai kategori JSON dan filter koleksi yang sama dengan tab — [Menjelajahi Beranda](project-v8.md#menjelajahi-beranda-dan-video-course) | DEL-03 | Catatan cakupan M5; `documented` |
| REQ-21 | Kartu membuka popup rincian JSON, tutup/Escape, dan fokus kembali — [Membuka detail course](project-v8.md#membuka-detail-course) | DEL-03 | Catatan cakupan M5; `documented` |
| REQ-22 | M5 tidak mengirim newsletter sungguhan, membeli, atau memutar video — [Success and Acceptance](project-v8.md#success-and-acceptance) | DEL-03 | Catatan cakupan M5; `documented` |
| SC-08 | Newsletter valid, duplikat, tidak valid, reload, dan pesan pada halaman tanpa dialog browser diperiksa — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-03, REQ-19 | Catatan cakupan M5; `documented` |
| SC-09 | Header/footer/tab selaras dengan JSON, filter/reset, keadaan gagal, desktop/mobile — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-03, REQ-20 | Catatan cakupan M5; `documented` |
| REQ-23 | Beranda tersedia di `/beranda`; `/` mengarah ke sana dan navigasi akun tetap menuju Beranda — [Menjelajahi Beranda](project-v8.md#menjelajahi-beranda-dan-video-course) | DEL-03 | Permintaan pengguna; `user-intent`. |
| SC-11 | Redirect root, direct load/reload, alur akun, dan aset pada Public/Logged in desktop/mobile — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-03, REQ-23 | Permintaan pengguna dan verifikasi M5; `user-intent` + `documented`. |
| SC-10 | Popup detail course, tutup, Escape, fokus kembali, desktop/mobile, dan regresi akun — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-03, REQ-21 | Catatan cakupan M5; `documented` |
| REQ-24 | Halaman respons dokumen 4xx/5xx dengan status asli, teks sesuai kode atau fallback, tombol `/beranda`, serta batas API/aset — [Menangani kesalahan halaman](project-v8.md#menangani-kesalahan-halaman) | DEL-03 | WP-19/D-15; `user-intent` + `documented` |
| REQ-25 | Satu sumber header untuk Beranda, Login, Register, dan halaman respons — [Menangani kesalahan halaman](project-v8.md#menangani-kesalahan-halaman) | DEL-03 | WP-19/D-15; `user-intent` |
| SC-12 | Status, teks, fallback, tombol, HEAD, API/aset, dan batas exception diperiksa — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-03, REQ-24 | WP-19/peta teks; `documented` |
| SC-13 | Header seluruh halaman mempertahankan navigasi Public/Logged in dan mobile — [Success and Acceptance](project-v8.md#success-and-acceptance) | OUT-03, REQ-25 | WP-19/D-15; `documented` |

## Cakupan heading

| Heading | Penilaian | Gap atau langkah berikutnya |
| --- | --- | --- |
| Context | satisfied | Tahap awal, M4 SSO, dan hasil M5 dibedakan. |
| Stakeholders and Governance | satisfied | Pemilik kebutuhan meninjau hasil akhir dan memutuskan penutupan review. |
| Visi Produk | satisfied | Alur akun yang diterima dan interaksi Beranda M5 membentuk pengalaman utuh. |
| Definisi Domain | satisfied | Akun demo, sesi Google, kategori, course, dan minat newsletter dibedakan. |
| Business Workflows | satisfied | Alur akun, filter kategori, popup, dan newsletter memiliki kondisi hasil yang jelas. |
| Success and Acceptance | satisfied | Route kanonis, interaksi Beranda, halaman respons, header, dan regresi akun menjadi dasar review M5. |

## Konfirmasi yang masih diperlukan

Tidak ada keputusan produk yang menghalangi Stack Context M5. Perilaku keyboard dan tutup dropdown di luar pemilihan kategori tercatat sebagai usulan verifikasi, bukan aturan produk yang sudah disetujui; tiket M5 dapat merincinya. Masa berlaku teknis sesi sudah ditangani pada rancangan M4. Google Web Client ID dan authorized origin dibutuhkan untuk uji nyata, tetapi M4 telah ditutup dengan bukti integrasi.

## Pemicu peninjauan ulang

Perubahan URL kanonis, alias, cakupan status halaman, bentuk respons API, atau perilaku header yang diterima memicu peninjauan route dan verifikasi M5/M6. Perubahan pada misi tiga halaman, aturan akses, sumber kategori/course, penyimpanan atau pengiriman newsletter, hasil popup, penyimpanan akun Google, atau penggantian backend Node mengubah cakupan dan dasar penerimaan.
