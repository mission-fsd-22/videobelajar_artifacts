# Supporting Project Context — Website HTML/CSS videobelajar

Pasangan dokumen: [Project Context v4](project-v4.md)

| Metadata | Nilai |
| --- | --- |
| Revisi dokumen | v4 |
| Format | create-project-context@v3 |
| Status | ready |
| Code repository | `https://github.com/mission-fsd-22/videobelajar.git` |
| Source code commit | `3b7bd3cb6b5b4f96fb222436a3ccaa3b21b122d7` |

Revisi v4 menambahkan filter kategori dari satu JSON, acuan visual yang lebih ketat, dan Jenis Kelamin pada Register desktop/mobile. Perubahan ini memperluas perilaku dan dasar penerimaan v3; keputusan v3 yang tidak bertentangan tetap berlaku.

## Sumber dan batas bukti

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
| Form hanya memerlukan validasi dan navigasi; data belum disimpan. | Klarifikasi pengguna sebelumnya | Keputusan tanpa penyimpanan diganti untuk Register oleh keputusan `localStorage` di bawah; newsletter tetap tanpa penyimpanan atau pengiriman data. |
| Tujuan setelah Login/Register belum ditentukan. | Klarifikasi pengguna sebelumnya | Keputusan terbaru menetapkan Login berhasil kembali ke Beranda Logged in. Tujuan otomatis setelah Register masih terbuka. |
| Beranda Public menjadi halaman default; Register disimpan sementara dan Login memakai data itu. | Klarifikasi pengguna terbaru | Header Public membuka Login/Register; Login berhasil kembali ke Beranda dan mengganti tombol header dengan avatar box. `localStorage` adalah opsi penyimpanan sementara yang diizinkan pengguna, bukan satu-satunya mekanisme yang diwajibkan. |
| Register berhasil tetap di Register dengan pesan "Register Berhasil". | Klarifikasi lanjutan pengguna | Tidak ada perpindahan otomatis ke Login; pengguna dapat memilih Masuk untuk melanjutkan. |
| Lima kontrol ditunda; kategori tampil sebagai dropdown saat hover. | Klarifikasi pengguna dan gambar terlampir | Perilaku lupa password, Google, kartu course, newsletter, dan avatar tidak masuk penerimaan tahap ini. Gambar menentukan nama pilihan dalam dropdown, bukan warna, garis bawah, atau susunannya. |
| Dropdown dan kategori pada Beranda menjalankan fungsi yang sama. | Koreksi pengguna | Keduanya menyediakan pilihan kategori yang sama bila dropdown dikerjakan kelak; hasil pemilihan tidak menjadi syarat tahap ini. |
| Dropdown kategori saat hover ditunda bila tidak ada aset khusus di Figma. | Permintaan pengguna setelah pemeriksaan Figma | Tab kategori yang ada pada frame Beranda tetap menjadi bagian tampilan; dropdown kategori saat hover tidak menjadi syarat tahap ini. Kesetaraan pilihan dan fungsi tetap menjadi arah bila dropdown dikerjakan kemudian. |
| Hasil website diperiksa dengan Playwright dan dibandingkan secara visual terhadap template Figma. | Klarifikasi pengguna sebelumnya dan koreksi berikutnya | Playwright digunakan untuk menjalankan alur pada desktop/mobile dan mengambil tangkapan layar; hasil visualnya dibandingkan dengan template Figma. |
| Pemilik kebutuhan menutup review berdasarkan bukti Playwright dan perbandingan Figma. | Persetujuan pengguna atas usulan aturan review | Kekurangan dalam cakupan diperbaiki; fitur deferred dikecualikan; perbedaan kecil pada jarak atau ukuran dapat diterima bila jelas dan responsif serta disetujui. Permintaan fungsi di luar cakupan dicatat terpisah. |
| Satu JSON lokal menjadi master kategori dan course; tab memfilter card berdasarkan kategori. | Instruksi pengguna terbaru, D-05 | Menggantikan keputusan sebelumnya bahwa tab kategori hanya tampil; dropdown hover tetap ditunda. |
| Enam screenshot Figma menjadi acuan komposisi visual website. | Instruksi pengguna terbaru, D-06 | Menggantikan kebebasan desain lama; nilai layer yang belum diperiksa tidak diklaim berasal dari Figma. |
| Register menampilkan Jenis Kelamin pada desktop/mobile, Wanita/Pria, awal Wanita. | Instruksi pengguna terbaru, D-07 | Menggantikan kesimpulan lama bahwa field mobile tidak termasuk requirement; pengecualian terhadap screenshot desktop dicatat. |

## Hasil pemeriksaan dan penalaran

| Pertanyaan | Bukti atau temuan | Dampak |
| --- | --- | --- |
| Apakah sumber desain menetapkan perilaku tombol? | `figma-requirements.md` mencatat beberapa klik tidak menghasilkan perpindahan frame; perilaku lain belum terverifikasi. | Perilaku website mengikuti klarifikasi pengguna; Figma tidak membuktikan alur autentikasi atau newsletter yang berfungsi. |
| Apakah field Jenis Kelamin wajib? | Screenshot Register mobile memuatnya, desktop tidak; pengguna kemudian menetapkan field pada kedua ukuran. | Termasuk requirement aktif dengan dua opsi dan nilai awal Wanita. |
| Apa batas tahap ini? | Pengguna terbaru mengubah objective menjadi HTML/CSS; slide meminta website tiga halaman responsif. | Hasil yang ditinjau adalah halaman browser, bukan file Figma. Integrasi backend belum ditetapkan. |
| Apakah navigasi antar halaman harus dihubungkan dalam website? | Klarifikasi pengguna menetapkan navigasi dan tombol dapat diklik, meskipun contoh Figma yang dilaporkan belum menghubungkannya. | Kebutuhan interaksi browser tetap berlaku. |
| Bagaimana peran Public dan Logged in ditampilkan? | Klarifikasi pengguna menetapkan Beranda untuk kedua peran dan kondisi header masing-masing. | Beranda Public menjadi titik awal peninjauan; Beranda Logged in memperlihatkan avatar box. |
| Sejauh mana form harus berfungsi? | Klarifikasi terbaru mengizinkan `localStorage` untuk hasil Register dan memakainya pada Login. | Simulasi akses di browser memiliki data pendaftaran sementara; backend tetap di luar tahap ini. |
| Bagaimana alur akses berakhir? | Klarifikasi terbaru menetapkan Beranda Public sebagai awal, Register berhasil tetap di Register dengan pesan, dan Login berhasil kembali ke Beranda dengan avatar box. | Alur utama dari Public sampai Logged in kini terdefinisi; perilaku kontrol lain belum ditetapkan. |
| Bagaimana tampilan diperiksa? | Klarifikasi pengguna menetapkan perbandingan visual dengan template Figma dan kemudian menegaskan penggunaan Playwright. | Playwright menjadi alat pemeriksaan alur dan pengambilan tangkapan layar desktop/mobile; toleransi perbedaan dan keputusan penutupan review kemudian disepakati dalam keputusan di bawah. |
| Apa yang ditunjukkan gambar kategori? | Gambar terlampir memperlihatkan lima nama kategori. Instruksi terbaru menetapkan satu JSON sebagai sumber tab/card dan filter kategori. | Dropdown hover tetap ditunda; tab Beranda kini aktif memfilter card. |
| Apakah Figma memiliki aset dropdown kategori? | Pada halaman **✨ Design**, pencarian `Tabs` menemukan layer kategori di Beranda desktop dan responsif. Pencarian `dropdown` di seluruh file menemukan tujuh hasil pada **🎨 Style Guide** saja: satu komponen form `Text Field/Dropdown Menu` dan enam instance ikon `ArrowDropDown`. `assets/dropdown-arrow.svg` dicatat untuk Register mobile. | Komponen dropdown umum bukan rancangan dropdown kategori Beranda. Dropdown kategori pada hover ditunda; tab kategori tetap ditampilkan. |
| Bagaimana review ditutup? | Pengguna menerima usulan pemeriksaan Playwright, perbandingan visual Figma, toleransi kecil yang disetujui, perbaikan kekurangan dalam cakupan, dan pengecualian fitur deferred. | Pemilik kebutuhan memutuskan penerimaan setelah melihat bukti dan perbaikan; permintaan baru dipisahkan dari kekurangan dalam cakupan. |
| Apakah sumber terbaru sudah tersedia pada code commit? | `data/course-catalog.json` dan enam screenshot `docs/requirement/` ditambahkan setelah baseline v3, pada `3b7bd3cb6b5b4f96fb222436a3ccaa3b21b122d7`. | Revisi ini mengikat sumber baru; tidak mengklaim file Figma/layer CSS sudah diperiksa langsung. |

## Trace kebutuhan dan hasil

| ID | Pernyataan dan lokasi pada Project Context | Hubungan | Sumber dan claim state |
| --- | --- | --- | --- |
| OUT-01 | Pengalaman awal Public dan Logged in dapat digunakan serta ditinjau di browser — [Context](project-v4.md#context), [Visi Produk](project-v4.md#visi-produk) | DEL-01 | Pesan terbaru dan klarifikasi pengguna; `user-intent` |
| DEL-01 | Website HTML/CSS tiga halaman responsif dengan interaksi klik — [Success and Acceptance](project-v4.md#success-and-acceptance) | OUT-01 | Pesan terbaru dan klarifikasi pengguna serta slide; `user-intent` + `documented` |
| REQ-01 | Komponen Login — [Mengakses akun](project-v4.md#mengakses-akun) | DEL-01 | Slide 3; `documented` |
| REQ-02 | Komponen Register termasuk Jenis Kelamin — [Mengakses akun](project-v4.md#mengakses-akun) | DEL-01 | Slide 3 dan instruksi pengguna D-07; `documented` + `user-intent` |
| REQ-03 | Header, hero, kategori, kartu course, newsletter, footer pada Beranda — [Menjelajahi Beranda dan video course](project-v4.md#menjelajahi-beranda-dan-video-course), [Berlangganan newsletter](project-v4.md#berlangganan-newsletter) | DEL-01 | Slide 4 dan instruksi D-05; `documented` + `user-intent` |
| REQ-04 | Konten tiga halaman tersedia pada desktop dan mobile — [Context](project-v4.md#context), [Success and Acceptance](project-v4.md#success-and-acceptance) | DEL-01 | Slide 3 dan pesan pengguna; `documented` + `user-intent` |
| REQ-05 | Navigasi utama Beranda, Login, dan Register dapat digunakan — [Mengakses akun](project-v4.md#mengakses-akun), [Success and Acceptance](project-v4.md#success-and-acceptance) | DEL-01 | Klarifikasi pengguna; `user-intent`. Perilaku beberapa kontrol di luar alur utama ditunda oleh keputusan terbaru. |
| REQ-06 | Beranda tersedia untuk Public dan Logged in; header Public desktop menyediakan tombol Login/Register, menu mobile menyediakan pilihan itu, dan header Logged in desktop menampilkan avatar box — [Menjelajahi Beranda dan video course](project-v4.md#menjelajahi-beranda-dan-video-course) | DEL-01 | Klarifikasi pengguna berikutnya dan D-06; `user-intent` |
| REQ-07 | Aset template Figma yang tersedia dipakai pada website — [Context](project-v4.md#context), [Success and Acceptance](project-v4.md#success-and-acceptance) | DEL-01 | `figma-requirements.md` dan inventaris aset; `documented` |
| REQ-08 | Form Login/Register divalidasi di browser; newsletter tidak menyimpan atau mengirim data — [Mengakses akun](project-v4.md#mengakses-akun), [Berlangganan newsletter](project-v4.md#berlangganan-newsletter) | DEL-01 | Klarifikasi review pengguna; `user-intent`. Batas tanpa penyimpanan untuk Register diganti oleh REQ-09; perilaku newsletter ditunda. |
| REQ-09 | Beranda Public adalah awal; Register menyimpan data sementara di browser, Login memakai data itu, dan Login berhasil kembali ke Beranda Logged in dengan avatar box — [Alur Utama](project-v4.md#alur-utama), [Mengakses akun](project-v4.md#mengakses-akun) | DEL-01 | Klarifikasi terbaru pengguna; `user-intent`. `localStorage` diizinkan sebagai opsi. |
| REQ-10 | Register berhasil tetap di halaman Register dan menampilkan pesan "Register Berhasil" — [Mengakses akun](project-v4.md#mengakses-akun) | DEL-01 | Klarifikasi lanjutan pengguna; `user-intent` |
| REQ-11 | Dropdown kategori pada hover dengan pilihan dan fungsi yang sama seperti tab kategori Beranda — [Menjelajahi Beranda dan video course](project-v4.md#menjelajahi-beranda-dan-video-course) | deferred | Usulan sebelumnya ditunda atas permintaan pengguna setelah pemeriksaan Figma; kategori pada frame Beranda tetap termasuk REQ-03. |
| SC-01 | Playwright memeriksa komponen dan alur pada desktop/mobile serta mengambil tangkapan layar untuk dibandingkan secara visual dengan enam screenshot Figma — [Success and Acceptance](project-v4.md#success-and-acceptance) | OUT-01, REQ-01–REQ-04, REQ-13, REQ-14 | Misi, klarifikasi review, dan D-06/D-07; `documented` + `user-intent` |
| SC-02 | Peninjau dapat menggunakan navigasi utama dan filter tab kategori Beranda — [Success and Acceptance](project-v4.md#success-and-acceptance) | OUT-01, REQ-03, REQ-05, REQ-12 | Instruksi D-05; dropdown hover dari REQ-11 tetap ditunda. |
| REQ-12 | Satu JSON master kategori/card dan filter tab, termasuk keadaan gagal muat — [Video course](project-v4.md#video-course), [Menjelajahi Beranda dan video course](project-v4.md#menjelajahi-beranda-dan-video-course) | DEL-01 | Instruksi pengguna D-05 dan fixture pada source commit; `user-intent` + `observed` |
| REQ-13 | Enam screenshot Figma menjadi acuan visual desktop/mobile — [Context](project-v4.md#context), [Success and Acceptance](project-v4.md#success-and-acceptance) | DEL-01 | Instruksi pengguna D-06 dan screenshot pada source commit; `user-intent` + `observed` |
| REQ-14 | Jenis Kelamin Wanita/Pria pada Register desktop/mobile — [Akun pengguna](project-v4.md#akun-pengguna), [Mengakses akun](project-v4.md#mengakses-akun) | DEL-01 | Instruksi pengguna D-07; `user-intent` |
| SC-03 | Peninjau dapat memulai di Beranda Public, mendaftar dan melihat pesan sukses tanpa berpindah halaman, lalu masuk memakai data itu dan melihat Beranda Logged in dengan avatar box — [Success and Acceptance](project-v4.md#success-and-acceptance) | OUT-01, REQ-06, REQ-09, REQ-10 | Klarifikasi terbaru pengguna; `user-intent` |
| SC-04 | Pemilik kebutuhan menutup review setelah bukti Playwright dan Figma diperiksa, kekurangan dalam cakupan diperbaiki, dan fitur deferred dikecualikan — [Success and Acceptance](project-v4.md#success-and-acceptance) | OUT-01, DEL-01, SC-01–SC-03 | Persetujuan pengguna atas aturan review; `user-intent` |

## Cakupan heading

| Heading | Penilaian | Gap atau langkah berikutnya |
| --- | --- | --- |
| Context | satisfied | Deliverable HTML/CSS, penyimpanan sementara Register, dan peran Figma sebagai referensi jelas. |
| Stakeholders and Governance | satisfied | Pemilik kebutuhan meninjau hasil akhir dan memutuskan penutupan review. |
| Visi Produk | satisfied | Alur utama ditetapkan melalui keputusan eksplisit pengguna; batas perilaku deferred dan hasil yang dinilai juga telah disepakati. |
| Definisi Domain | satisfied | Akun mencakup Jenis Kelamin; kategori/course bersumber dari satu JSON; minat newsletter tetap objek tampilan. |
| Business Workflows | satisfied | Alur akses utama jelas; tab kategori aktif memfilter card. Dropdown hover dan lima kontrol lain ditunda. |
| Success and Acceptance | satisfied | Bukti Playwright, filter JSON, perbandingan enam screenshot Figma, toleransi kecil yang disetujui, perbaikan kekurangan, pengecualian deferred, dan keputusan penutupan telah ditetapkan. |

## Konfirmasi yang masih diperlukan

Tidak ada keputusan project-level yang masih diperlukan untuk memulai implementasi dan pemeriksaan sesuai cakupan ini.

## Pemicu peninjauan ulang

Perubahan pada misi tiga halaman, aturan akses Beranda dan tampilan header, hasil klik yang mengubah perjalanan utama, atau penambahan layanan backend akan mengubah cakupan dan dasar penerimaan.
