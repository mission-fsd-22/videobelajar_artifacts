# Project Context — Website HTML/CSS videobelajar

## Context

videobelajar adalah website edutech yang menyediakan kumpulan video course sesuai permintaan agar pengguna dapat belajar mandiri. Misi awal menetapkan tiga halaman responsif: Login, Register, dan Beranda.

Tahap awal telah menghasilkan halaman website dengan HTML dan CSS yang dapat dibuka di browser pada ukuran desktop dan mobile. Template Figma menjadi acuan tampilan untuk komposisi, aset, dan keadaan responsif. Tahap Google Single Sign-On (SSO) pada Login dan Register telah menambah jalur masuk kedua. Tahap M5 menetapkan URL kanonis Beranda `/beranda`; kunjungan ke `/` mengarah ke sana. Tahap M5 juga memperluas Beranda: pengguna dapat menyimpan minat newsletter secara lokal, memilih kategori dari header atau footer, dan melihat detail course tanpa meninggalkan koleksi. Pengunjung yang membuka halaman tidak tersedia atau mengalami kesalahan layanan dalam kendali aplikasi mendapat halaman respons berbahasa Indonesia; header pada Beranda, Login, Register, dan halaman respons berasal dari satu sumber agar navigasi tetap konsisten. Halaman, katalog, dan alur masuk yang telah diterima tetap menjadi dasar pengalaman pengguna.

## Stakeholders and Governance

**Public** adalah pengguna sebelum masuk ke akun. Public dapat membuka Beranda, melihat koleksi video course dan newsletter, serta memakai tombol Login dan Register pada header untuk menuju halaman akses akun.

**Logged in** adalah keadaan pengguna setelah berhasil masuk melalui data demo yang didaftarkan dalam browser atau melalui Google SSO yang diverifikasi oleh layanan aplikasi. Beranda menampilkan avatar profil pada header; pengguna dapat membuka dropdown avatar untuk keluar dari sesi yang sedang aktif.

Pembuat website menyiapkan tiga halaman untuk ditinjau di browser. Pemilik kebutuhan meninjau hasil akhir dan memutuskan apakah review ditutup. Pemeriksaan mencakup kelengkapan konten, tampilan desktop dan mobile, serta perpindahan halaman dan respons kontrol dalam cakupan.

## Visi Produk

Website membuka Beranda dalam keadaan Public secara default di `/beranda`; kunjungan ke `/` mengarah ke URL tersebut. Header Public menyediakan tombol Login dan Register yang membuka halaman masing-masing. Alur demo tetap tersedia: setelah Register berhasil, pengguna tetap di halaman Register dan melihat pesan "Register Berhasil", lalu dapat membuka Login dan masuk memakai data demo. Sebagai jalur kedua, pengguna dapat memilih Google pada halaman Login atau Register. Setelah identitas Google berhasil diverifikasi dan sesi aplikasi terbentuk, Beranda ditampilkan dalam keadaan Logged in dengan avatar profil menggantikan kedua tombol. Dropdown avatar menyediakan Logout untuk kedua jalur; setelah keluar, Beranda kembali menampilkan keadaan Public. Kedua keadaan Beranda menampilkan pengenalan layanan, kategori dan kartu video course, serta ajakan berlangganan newsletter. Pengguna dapat memilih kategori dari tab, header, atau footer dengan hasil filter yang sama; membuka rincian course dalam popup; dan mendaftarkan e-mail newsletter yang disimpan di browser. Newsletter tidak mengirim e-mail sungguhan.

Saat permintaan halaman menghasilkan kesalahan 4xx atau 5xx yang dikendalikan aplikasi, pengunjung melihat kode asli, judul dan deskripsi yang sesuai, serta tombol kembali ke `/beranda`. Halaman respons menggunakan header yang sama sumbernya dengan halaman utama tanpa mengubah pilihan navigasi menurut keadaan akun. Respons API tetap berbentuk JSON; kesalahan aset statis tidak berubah menjadi halaman HTML. Daftar teks yang disetujui untuk kode respons berada pada [pemetaan M5 WP-19](../implementation/milestones/M5-WP19-response-map.md).

Hasil tahap awal adalah website responsif yang dibuat dengan HTML dan CSS. Form divalidasi di browser. Data Register disimpan sementara di browser, misalnya dengan `localStorage`, dan dipakai untuk memeriksa Login. Tahap SSO baru harus membedakan identitas Google yang telah diverifikasi dari keadaan akun demo tersebut; keberhasilan memilih akun Google saja belum membentuk sesi aplikasi yang tepercaya.

## Definisi Domain

### Akun pengguna

Akun demo mewakili data pendaftaran yang digunakan untuk masuk melalui simulasi browser. Form Login memakai e-mail dan kata sandi. Form Register memakai nama, e-mail, Jenis Kelamin (Wanita atau Pria), nomor HP, kata sandi, serta konfirmasi kata sandi. Jenis Kelamin wajib tampil pada desktop dan mobile, dengan Wanita sebagai pilihan awal. Data hasil Register, termasuk pilihan Jenis Kelamin, disimpan sementara di browser untuk digunakan pada Login demo.

Identitas Google mewakili pengguna yang dikenali melalui penyedia identitas Google setelah bukti masuknya diverifikasi oleh layanan aplikasi. Sesi aplikasi mewakili keadaan masuk yang diberikan layanan tersebut setelah verifikasi. Tahap SSO hanya memerlukan sesi; penyimpanan akun atau profil Google dalam database belum termasuk cakupannya. Identitas dan sesi ini berbeda dari akun demo yang dapat diubah di browser.

### Video course

Satu video course mewakili satu pilihan pembelajaran dalam koleksi. Satu file JSON lokal menjadi sumber kategori dan kartu course. Setiap course mempunyai kategori yang merujuk kategori dalam file yang sama. Beranda menampilkan tab Semua Kelas, Pemasaran, Desain, Pengembangan Diri, dan Bisnis dari sumber tersebut. Data course adalah contoh untuk tahap website ini, bukan katalog produksi.

### Kategori course

Kategori course mewakili satu pilihan pengelompokan koleksi. Daftar kategori dari JSON lokal yang sama digunakan oleh tab koleksi, dropdown header, dan tautan footer. “Semua Kelas” mewakili tampilan tanpa filter kategori.

### Minat newsletter

Minat newsletter mewakili satu alamat e-mail valid yang didaftarkan melalui form Beranda. Daftar alamat disimpan dalam `localStorage` pada browser yang digunakan; satu alamat tidak didaftarkan dua kali. Daftar ini merupakan simulasi lokal dan tidak terhubung ke layanan pengiriman e-mail.

## Business Workflows

### Alur Utama

1. Public membuka `/` dan diarahkan ke `/beranda`, atau membuka `/beranda` langsung, lalu melihat Beranda secara default untuk mengenali layanan, kategori dan kartu course, serta ajakan newsletter. Header menampilkan tombol Login dan Register.
2. Public memilih Login atau Register pada header Beranda untuk membuka halaman yang sesuai. Public dapat berpindah antara kedua halaman tersebut.
3. Pengguna dapat mengikuti alur demo: mengisi Register, melihat pesan "Register Berhasil" tanpa berpindah halaman, lalu membuka Login dan masuk memakai data yang tersimpan di browser.
4. Pengguna juga dapat memilih Google pada Login atau Register. Jika identitas Google terverifikasi, layanan aplikasi membentuk sesi dan pengguna kembali ke Beranda Logged in. Jika verifikasi gagal, keadaan Public tetap berlaku.
5. Pada kedua jalur yang berhasil, header Beranda menampilkan avatar profil sebagai pengganti tombol Login dan Register. Pengguna harus Logout sebelum berpindah dari demo ke Google atau sebaliknya. Dropdown avatar menyediakan Logout untuk kembali ke keadaan Public.
6. Pada Beranda Public atau Logged in, pengguna memilih kategori melalui tab, dropdown header, atau footer; ketiganya menuju koleksi dengan filter yang sama. Pengguna dapat membuka popup rincian dari kartu course dan menutupnya untuk kembali ke koleksi.
7. Pengguna memasukkan e-mail valid pada form newsletter; browser menyimpan alamat baru dan memberi pesan sukses, atau memberi pesan sudah terdaftar bila alamat ada.
8. Jika halaman yang diminta tidak tersedia atau layanan mengalami kesalahan yang berada dalam kendali aplikasi, pengunjung melihat halaman respons dengan status asli dan dapat kembali ke Beranda.
9. Peninjau memeriksa alur M5 dan regresi jalur akun pada desktop dan mobile.

### Mengakses akun

Halaman Login memuat logo videobelajar, input e-mail dan kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan masuk dengan Google. Halaman Register memuat logo, input nama, e-mail, Jenis Kelamin dengan pilihan Wanita/Pria, nomor HP, kata sandi, dan konfirmasi kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan pendaftaran melalui Google. Field Jenis Kelamin wajib tersedia pada desktop dan mobile; Wanita tampil sebagai pilihan awal. Kedua halaman tampil responsif. Perilaku lupa password tetap ditunda; pilihan Google menjadi fungsi tahap SSO baru.

Public dapat mencapai kedua halaman dari header Beranda. Register memvalidasi input lalu menyimpan data pendaftaran sementara di browser. Setelah berhasil, pengguna tetap di Register dengan pesan "Register Berhasil" dan dapat memilih tombol Masuk untuk membuka Login. Login memvalidasi input dan mencocokkan e-mail serta kata sandi dengan data tersebut. Login yang berhasil mengarahkan pengguna kembali ke `/beranda` dalam keadaan Logged in. Login yang tidak cocok tidak mengubah tampilan Beranda menjadi Logged in.

Pada jalur Google, pengguna memilih akun melalui Google dari Login atau Register ketika belum masuk. Layanan aplikasi memverifikasi bukti identitas Google sebelum membentuk sesi aplikasi. Keberhasilan mengarahkan pengguna ke `/beranda` dalam keadaan Logged in; kegagalan atau pembatalan tidak membuat sesi aplikasi dan tidak menampilkan keadaan Logged in. Alur demo tetap tersedia sebagai jalur terpisah. Jika pengguna telah masuk melalui salah satu jalur, pilihan masuk jalur lain tidak memulai perpindahan akun; pengguna keluar lebih dulu melalui Logout.

Pada Beranda Logged in, avatar profil membuka dropdown dengan tindakan Logout. Tindakan tersebut mengakhiri sesi Google bila ada dan menghapus penanda masuk demo bila ada, lalu mengembalikan pengguna ke `/beranda` dengan header Login dan Register. Data Register demo tetap tersedia untuk login ulang. Keadaan Public tetap dapat mengakses Beranda.

```mermaid
flowchart LR
  A[Public di Beranda] --> B{Tombol header yang dipilih}
  B -->|Login| C[Form masuk]
  B -->|Register| D[Form pendaftaran]
  C -->|Berpindah halaman| D
  D -->|Berpindah halaman| C
  D -->|Validasi berhasil| E[Data tersimpan; tetap di Register; pesan Register Berhasil]
  E -->|Pilih Masuk| C
  C -->|Data cocok| F[Beranda Logged in]
  C -->|Data tidak cocok| G[Tetap di Login]
  C -->|Pilih Google| H[Google memeriksa identitas]
  D -->|Pilih Google| H
  H -->|Bukti valid| I[Layanan membentuk sesi aplikasi]
  H -->|Gagal atau batal| J[Tetap Public]
  I --> F
  F -->|Avatar lalu Logout| J
```

### Menjelajahi Beranda dan video course

Beranda tersedia di `/beranda` bagi Public dan Logged in, termasuk saat dibuka langsung atau dimuat ulang. Kunjungan ke `/` mengarah ke sana. Beranda dimulai dengan header berlogo videobelajar. Pada desktop Public, header menampilkan tombol Login dan Register yang membuka halaman terkait; pada mobile, ikon menu membuka kedua pilihan tersebut. Setelah pengguna masuk melalui jalur demo atau Google, header menampilkan avatar profil dengan dropdown Logout. Hero menjelaskan kumpulan video belajar. Bagian koleksi menampilkan kartu [Video course](#video-course) dan tab kategori dari satu JSON lokal. Tab kategori yang dipilih menampilkan hanya course dengan kategori yang cocok; Semua Kelas menampilkan seluruh course. Urutan course mengikuti tampilan desktop atau mobile yang menjadi acuan. Header Public dan Logged in menyediakan tombol Kategori yang membuka dropdown dengan pilihan dari [Kategori course](#kategori-course). Tautan kategori pada footer memakai daftar yang sama. Pemilihan dari tab, header, atau footer mengaktifkan filter yang sesuai dan membawa pengguna ke koleksi; Semua Kelas memulihkan seluruh course. Footer juga menampilkan informasi perusahaan, hak cipta, dan tautan media sosial.

Beranda memakai gambar hero, cover course, avatar, ikon, dan banner newsletter dari aset proyek. Jika sumber JSON gagal dimuat, website menampilkan keadaan gagal yang jelas tanpa daftar course atau kategori yang menyesatkan. Avatar tetap menjadi kontrol Logout.

```mermaid
flowchart LR
  A[Public atau Logged in membuka Beranda] --> B{Kondisi akses}
  B -->|Public| C[Header Login dan Register]
  B -->|Logged in| D[Header avatar box]
  C --> E[Hero dan koleksi course]
  D --> E
  E --> F[Tab dan kartu course berasal dari JSON]
  F --> G{Kategori dipilih}
  G -->|Semua Kelas| H[Seluruh course tampil]
  G -->|Kategori lain| I[Course berkategori cocok tampil]
```

### Membuka detail course

Public dan Logged in dapat memilih kartu [Video course](#video-course) pada koleksi. Popup menampilkan rincian dari course yang sama dalam JSON: cover, judul, deskripsi, instruktur, rating, dan harga. Kartu tidak memulai pembelian atau pemutaran video.

Tombol tutup atau Escape menutup popup dan mengembalikan fokus ke kartu yang memicunya. Bila data katalog gagal dimuat, tidak ada detail buatan yang ditampilkan.

```mermaid
flowchart LR
  A[Kartu course dipilih] --> B{Data course tersedia?}
  B -->|Tidak| C[Tidak menampilkan detail buatan]
  B -->|Ya| D[Popup detail dari JSON]
  D -->|Tutup atau Escape| E[Kembali ke kartu pemicu]
```

### Berlangganan newsletter

Public dan Logged in dapat memasukkan e-mail pada form [Minat newsletter](#minat-newsletter) di Beranda, lalu memilih Subscribe atau menekan Enter. E-mail yang tidak valid tidak didaftarkan. Browser memeriksa daftar dalam `localStorage` sebelum menyimpan.

E-mail baru disimpan dan menampilkan pesan pada halaman “Selamat, Newsletter sudah berhasil dikirimkan, silahkan cek email ya.” E-mail yang sudah terdaftar tidak disimpan lagi dan menampilkan pesan pada halaman “Email kamu sudah terdaftar untuk menerima Newsletter dari kami.” Pesan sukses adalah bagian simulasi; tidak ada pengiriman e-mail sungguhan.

```mermaid
flowchart LR
  A[Public atau Logged in mengirim e-mail] --> B{Valid?}
  B -->|Tidak| C[Tidak didaftarkan]
  B -->|Ya| D{Sudah terdaftar?}
  D -->|Ya| E[Pesan pada halaman: sudah terdaftar]
  D -->|Belum| F[Simpan lokal dan pesan sukses pada halaman]
```

### Menangani kesalahan halaman

Saat permintaan dokumen menghasilkan status 4xx atau 5xx dalam kendali aplikasi, pengunjung melihat satu tampilan respons yang menunjukkan kode HTTP asli, judul, deskripsi berbahasa Indonesia, dan tombol **Kembali ke Beranda** menuju `/beranda`. Kode yang tercantum pada [pemetaan M5 WP-19](../implementation/milestones/M5-WP19-response-map.md) memakai teks yang sesuai; kode 4xx/5xx lain memakai teks fallback kelasnya. Permintaan halaman yang tidak ada tetap berstatus 404. Halaman respons menggunakan header bersama dengan Beranda, Login, dan Register, sambil mempertahankan navigasi Public atau Logged in yang sudah berlaku. Status 1xx, 2xx, dan 3xx mengikuti alur HTTP biasa. Pemetaan teks tidak membuat aplikasi mengeluarkan status baru.

Respons API tetap JSON dan kesalahan aset statis tidak ditampilkan sebagai dokumen halaman. Kesalahan yang dibuat gateway di luar kendali aplikasi tidak dijanjikan memakai tampilan ini. Detail exception tidak ditampilkan kepada pengunjung.

```mermaid
flowchart LR
  A[Permintaan halaman] --> B{Status dari aplikasi}
  B -->|4xx atau 5xx| C[Halaman respons dengan status asli]
  C --> D[Tombol kembali ke Beranda]
  B -->|Status lain| E[Alur HTTP biasa]
```

### Arah Modul dan Menu

| Area antarmuka | Peran dan tujuan | Cakupan tahap ini |
| --- | --- | --- |
| Login | Public mengakses form masuk akun dan pilihan terkait | Halaman HTML/CSS responsif; navigasi dapat diklik |
| Register | Public mengakses form pendaftaran akun dan pilihan terkait | Halaman HTML/CSS responsif; navigasi dapat diklik |
| Beranda | Public dan Logged in menjelajahi koleksi dan newsletter; header menyesuaikan keadaan akses | Tab, dropdown tombol Kategori, dan footer memakai satu JSON; kartu membuka popup; newsletter menyimpan e-mail lokal |
| Halaman respons | Pengunjung memahami kesalahan halaman dan kembali ke Beranda | Satu tampilan 4xx/5xx berbahasa Indonesia dengan header bersama dan status asli; API tetap JSON |

## Success and Acceptance

Deliverable tahap awal adalah website HTML/CSS responsif dengan halaman Login, Register, dan Beranda yang dapat dibuka di browser pada desktop serta mobile. Navigasi utama Beranda, Login, dan Register dapat digunakan. Aset lokal dari template Figma digunakan pada bagian visual yang sesuai. Deliverable tahap SSO adalah jalur masuk Google pada Login dan Register, verifikasi identitas oleh backend Node milik proyek, sesi aplikasi tanpa database akun, dan dropdown avatar dengan Logout untuk jalur demo serta Google. Deliverable M5 adalah newsletter lokal, pilihan kategori yang terhubung pada header dan footer, popup detail course pada kedua keadaan Beranda, URL kanonis `/beranda` dengan pengalihan dari `/`, satu halaman respons 4xx/5xx untuk kesalahan dokumen yang dikendalikan aplikasi, serta satu sumber header bagi Beranda, Login, Register, dan halaman respons. Penataan berkas Beranda mempertahankan pengalaman yang sudah diterima.

Peninjau dapat memeriksa bahwa Login memuat logo, form e-mail dan kata sandi, tautan lupa password, serta tiga pilihan tindakan yang diminta. Register memuat logo, nama, e-mail, Jenis Kelamin, nomor HP, kata sandi, konfirmasi kata sandi, tautan lupa password, dan pilihan Masuk, Daftar, serta Google. Jenis Kelamin tampil pada desktop/mobile dengan pilihan Wanita/Pria dan pilihan awal Wanita. Perilaku lupa password tetap di luar penerimaan tahap ini.

Peninjau dapat memeriksa Beranda dengan header berlogo dan tombol Login/Register untuk Public desktop, pilihan yang sama melalui menu mobile, serta avatar box untuk Logged in desktop; hero, tab kategori, kartu course, form newsletter, serta footer. Tab dan kartu berasal dari satu JSON; kategori course merujuk kategori yang tersedia. Setiap tab menampilkan course yang cocok, sementara Semua Kelas memulihkan seluruh course dalam urutan yang sesuai desktop/mobile. Kegagalan memuat JSON tidak menampilkan daftar yang menyesatkan. Dropdown tombol Kategori pada header Public dan Logged in serta tautan footer memakai daftar dari JSON yang sama dengan tab. Pilihan menuju koleksi dengan filter yang sesuai; Semua Kelas mereset filter. Kegagalan JSON tidak menampilkan pilihan kategori palsu. Dropdown mengikuti acuan visual M5 untuk ukuran, warna, dan keadaan aktif serta dapat digunakan pada desktop dan mobile. Isi ketiga halaman tetap tersedia pada ukuran desktop dan mobile.

Peninjau juga dapat membuka Login dan Register dari Beranda Public. Setelah Register berhasil, halaman Register tetap terbuka dan menampilkan pesan "Register Berhasil". Peninjau dapat membuka Login dan menggunakan data tadi; Login berhasil mengembalikan pengguna ke Beranda dengan avatar box, sedangkan data yang tidak cocok tidak menghasilkan keadaan Logged in. Untuk M5, peninjau membuka detail setiap kartu dari data course JSON dan dapat menutup popup lewat tombol atau Escape, dengan fokus kembali ke kartu pemicu. Peninjau juga memeriksa Subscribe dan Enter pada e-mail valid, e-mail duplikat, e-mail tidak valid, serta daftar lokal setelah reload. Kedua pesan pada halaman memakai teks yang ditetapkan pada alur newsletter tanpa dialog browser. Tidak ada pembelian, pemutaran video, atau pengiriman newsletter sungguhan pada M5.

Untuk tahap SSO, peninjau dapat memulai dari Login maupun Register, memilih akun Google, lalu melihat Beranda Logged in hanya setelah identitas diverifikasi dan sesi aplikasi dibuat. Bukti identitas yang gagal diverifikasi dan alur yang dibatalkan tidak menghasilkan sesi. Keadaan Logged in dari Google tetap berlaku ketika halaman dimuat ulang selama sesi masih berlaku. Jalur demo Register/Login yang telah diterima tetap bekerja. Perpindahan dari demo ke Google atau sebaliknya memerlukan Logout lebih dulu; percobaan masuk jalur lain selama masih masuk tidak mengganti keadaan akun. Peninjau dapat membuka dropdown avatar dan keluar dari kedua jalur; setelah logout dan reload, Beranda kembali Public dan data Register demo tetap tersedia. Tahap SSO tidak memerlukan database akun atau profil.

Peninjau memeriksa bahwa permintaan GET dan HEAD ke `/` mengarah ke `/beranda`; Beranda termuat ketika URL kanonis dibuka langsung atau dimuat ulang. Navigasi dari Login/Register, hasil login demo/Google, Logout, serta CSS, JavaScript, JSON katalog, dan gambar tetap bekerja pada Public dan Logged in di desktop/mobile.

Peninjau memeriksa status 404 untuk halaman yang tidak ada serta contoh 4xx/5xx yang memang dihasilkan aplikasi, termasuk 500 dan 502 yang dipicu secara terkendali. Status HTTP dan angka yang ditampilkan tetap sama. Judul/deskripsi untuk kode yang terdaftar sesuai pemetaan WP-19, sedangkan kode lain memakai fallback kelasnya. Tombol kembali menuju `/beranda`; `HEAD` mempertahankan status dan header tanpa body. Respons API tetap JSON dan aset hilang tidak menjadi dokumen HTML. Header bersama mempertahankan logo, navigasi akun, kategori, avatar, Logout, dan menu mobile pada halaman yang sesuai. Pemeriksaan dilakukan pada desktop/mobile dan kedua keadaan akun tanpa menampilkan detail exception kepada pengunjung.

Pemeriksaan menggunakan Playwright untuk membuka ketiga halaman pada ukuran desktop dan mobile, menjalankan alur navigasi, form, dan filter kategori, serta mengambil tangkapan layar. Tangkapan layar dibandingkan secara visual dengan enam screenshot acuan dari template Figma untuk memeriksa komponen wajib, aset, urutan, dan susunan utama. Perbedaan kecil pada jarak atau ukuran dapat diterima bila tampilan tetap jelas dan responsif serta disetujui pemilik kebutuhan. Field Jenis Kelamin pada Register desktop adalah pengecualian yang diminta meski tidak tampak pada screenshot desktop.

Kekurangan pada komponen atau alur yang disepakati diperbaiki sebelum hasil diterima. Perilaku yang tetap ditunda tidak dihitung sebagai kekurangan tahap terkait. Permintaan fungsi di luar cakupan dicatat terpisah sebagai kebutuhan baru. Pemilik kebutuhan meninjau bukti pemeriksaan dan menutup review setelah kekurangan dalam cakupan terselesaikan.
