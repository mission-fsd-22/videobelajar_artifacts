# Project Context — Website HTML/CSS videobelajar

## Context

videobelajar adalah website edutech yang menyediakan kumpulan video course sesuai permintaan agar pengguna dapat belajar mandiri. Misi awal menetapkan tiga halaman responsif: Login, Register, dan Beranda.

Tahap awal telah menghasilkan halaman website dengan HTML dan CSS yang dapat dibuka di browser pada ukuran desktop dan mobile. Template Figma menjadi acuan tampilan untuk komposisi, aset, dan keadaan responsif. Tahap berikutnya menambahkan Google Single Sign-On (SSO) yang berfungsi pada pilihan Google di Login dan Register. Halaman dan alur yang sudah diterima tetap menjadi dasar pengalaman pengguna.

## Stakeholders and Governance

**Public** adalah pengguna sebelum masuk ke akun. Public dapat membuka Beranda, melihat koleksi video course dan newsletter, serta memakai tombol Login dan Register pada header untuk menuju halaman akses akun.

**Logged in** adalah keadaan pengguna setelah berhasil masuk melalui data demo yang didaftarkan dalam browser atau melalui Google SSO yang diverifikasi oleh layanan aplikasi. Beranda menampilkan avatar profil pada header; pengguna dapat membuka dropdown avatar untuk keluar dari sesi yang sedang aktif.

Pembuat website menyiapkan tiga halaman untuk ditinjau di browser. Pemilik kebutuhan meninjau hasil akhir dan memutuskan apakah review ditutup. Pemeriksaan mencakup kelengkapan konten, tampilan desktop dan mobile, serta perpindahan halaman dan respons kontrol dalam cakupan.

## Visi Produk

Website membuka Beranda dalam keadaan Public secara default. Header Public menyediakan tombol Login dan Register yang membuka halaman masing-masing. Alur demo tetap tersedia: setelah Register berhasil, pengguna tetap di halaman Register dan melihat pesan "Register Berhasil", lalu dapat membuka Login dan masuk memakai data demo. Sebagai jalur kedua, pengguna dapat memilih Google pada halaman Login atau Register. Setelah identitas Google berhasil diverifikasi dan sesi aplikasi terbentuk, Beranda ditampilkan dalam keadaan Logged in dengan avatar profil menggantikan kedua tombol. Dropdown avatar menyediakan Logout untuk kedua jalur; setelah keluar, Beranda kembali menampilkan keadaan Public. Kedua keadaan Beranda menampilkan pengenalan layanan, kategori dan kartu video course, serta ajakan berlangganan newsletter.

Hasil tahap awal adalah website responsif yang dibuat dengan HTML dan CSS. Form divalidasi di browser. Data Register disimpan sementara di browser, misalnya dengan `localStorage`, dan dipakai untuk memeriksa Login. Tahap SSO baru harus membedakan identitas Google yang telah diverifikasi dari keadaan akun demo tersebut; keberhasilan memilih akun Google saja belum membentuk sesi aplikasi yang tepercaya.

## Definisi Domain

### Akun pengguna

Akun demo mewakili data pendaftaran yang digunakan untuk masuk melalui simulasi browser. Form Login memakai e-mail dan kata sandi. Form Register memakai nama, e-mail, Jenis Kelamin (Wanita atau Pria), nomor HP, kata sandi, serta konfirmasi kata sandi. Jenis Kelamin wajib tampil pada desktop dan mobile, dengan Wanita sebagai pilihan awal. Data hasil Register, termasuk pilihan Jenis Kelamin, disimpan sementara di browser untuk digunakan pada Login demo.

Identitas Google mewakili pengguna yang dikenali melalui penyedia identitas Google setelah bukti masuknya diverifikasi oleh layanan aplikasi. Sesi aplikasi mewakili keadaan masuk yang diberikan layanan tersebut setelah verifikasi. Tahap SSO hanya memerlukan sesi; penyimpanan akun atau profil Google dalam database belum termasuk cakupannya. Identitas dan sesi ini berbeda dari akun demo yang dapat diubah di browser.

### Video course

Satu video course mewakili satu pilihan pembelajaran dalam koleksi. Satu file JSON lokal menjadi sumber kategori dan kartu course. Setiap course mempunyai kategori yang merujuk kategori dalam file yang sama. Beranda menampilkan tab Semua Kelas, Pemasaran, Desain, Pengembangan Diri, dan Bisnis dari sumber tersebut. Data course adalah contoh untuk tahap website ini, bukan katalog produksi.

### Minat newsletter

Minat newsletter mewakili alamat e-mail yang diisikan pengguna untuk menerima kabar dari videobelajar. Pada tahap ini, form e-mail dan tombol berlangganan ditampilkan tanpa penyimpanan atau pengiriman data.

## Business Workflows

### Alur Utama

1. Public membuka Beranda secara default untuk mengenali layanan, kategori dan kartu course, serta ajakan newsletter. Header menampilkan tombol Login dan Register.
2. Public memilih Login atau Register pada header Beranda untuk membuka halaman yang sesuai. Public dapat berpindah antara kedua halaman tersebut.
3. Pengguna dapat mengikuti alur demo: mengisi Register, melihat pesan "Register Berhasil" tanpa berpindah halaman, lalu membuka Login dan masuk memakai data yang tersimpan di browser.
4. Pengguna juga dapat memilih Google pada Login atau Register. Jika identitas Google terverifikasi, layanan aplikasi membentuk sesi dan pengguna kembali ke Beranda Logged in. Jika verifikasi gagal, keadaan Public tetap berlaku.
5. Pada kedua jalur yang berhasil, header Beranda menampilkan avatar profil sebagai pengganti tombol Login dan Register. Pengguna harus Logout sebelum berpindah dari demo ke Google atau sebaliknya. Dropdown avatar menyediakan Logout untuk kembali ke keadaan Public.
6. Peninjau mengulangi kedua jalur, termasuk logout, pada ukuran desktop dan mobile untuk memeriksa konten, kondisi header, serta respons kontrol.

### Mengakses akun

Halaman Login memuat logo videobelajar, input e-mail dan kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan masuk dengan Google. Halaman Register memuat logo, input nama, e-mail, Jenis Kelamin dengan pilihan Wanita/Pria, nomor HP, kata sandi, dan konfirmasi kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan pendaftaran melalui Google. Field Jenis Kelamin wajib tersedia pada desktop dan mobile; Wanita tampil sebagai pilihan awal. Kedua halaman tampil responsif. Perilaku lupa password tetap ditunda; pilihan Google menjadi fungsi tahap SSO baru.

Public dapat mencapai kedua halaman dari header Beranda. Register memvalidasi input lalu menyimpan data pendaftaran sementara di browser. Setelah berhasil, pengguna tetap di Register dengan pesan "Register Berhasil" dan dapat memilih tombol Masuk untuk membuka Login. Login memvalidasi input dan mencocokkan e-mail serta kata sandi dengan data tersebut. Login yang berhasil mengarahkan pengguna kembali ke Beranda Logged in. Login yang tidak cocok tidak mengubah tampilan Beranda menjadi Logged in.

Pada jalur Google, pengguna memilih akun melalui Google dari Login atau Register ketika belum masuk. Layanan aplikasi memverifikasi bukti identitas Google sebelum membentuk sesi aplikasi. Keberhasilan mengarahkan pengguna ke Beranda Logged in; kegagalan atau pembatalan tidak membuat sesi aplikasi dan tidak menampilkan keadaan Logged in. Alur demo tetap tersedia sebagai jalur terpisah. Jika pengguna telah masuk melalui salah satu jalur, pilihan masuk jalur lain tidak memulai perpindahan akun; pengguna keluar lebih dulu melalui Logout.

Pada Beranda Logged in, avatar profil membuka dropdown dengan tindakan Logout. Tindakan tersebut mengakhiri sesi Google bila ada dan menghapus penanda masuk demo bila ada, lalu mengembalikan header ke pilihan Login dan Register. Data Register demo tetap tersedia untuk login ulang. Keadaan Public tetap dapat mengakses Beranda.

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

Beranda dimulai dengan header berlogo videobelajar. Pada desktop Public, header menampilkan tombol Login dan Register yang membuka halaman terkait; pada mobile, ikon menu membuka kedua pilihan tersebut. Setelah pengguna masuk melalui jalur demo atau Google, header menampilkan avatar profil dengan dropdown Logout. Hero menjelaskan kumpulan video belajar. Bagian koleksi menampilkan kartu [Video course](#video-course) dan tab kategori dari satu JSON lokal. Tab kategori yang dipilih menampilkan hanya course dengan kategori yang cocok; Semua Kelas menampilkan seluruh course. Urutan course mengikuti tampilan desktop atau mobile yang menjadi acuan. Dropdown kategori saat hover ditunda pada tahap ini. Footer menampilkan informasi perusahaan, tautan kategori, hak cipta, dan tautan media sosial.

Beranda memakai gambar hero, cover course, avatar, ikon, dan banner newsletter dari aset proyek. Jika sumber JSON gagal dimuat, website menampilkan keadaan gagal yang jelas tanpa daftar course yang menyesatkan. Perilaku klik kartu course tetap ditunda; avatar menjadi kontrol Logout pada tahap baru.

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

### Berlangganan newsletter

Di Beranda, Public dan Logged in melihat ajakan menerima newsletter dan form [Minat newsletter](#minat-newsletter). Perilaku berlangganan ditunda pada tahap ini; alamat e-mail tidak disimpan atau dikirim ke layanan newsletter.

```mermaid
flowchart LR
  A[Public atau Logged in melihat ajakan newsletter] --> B[Form e-mail]
  B --> C[Tampilan form newsletter]
  C --> D[Perilaku berlangganan ditunda]
```

### Arah Modul dan Menu

| Area antarmuka | Peran dan tujuan | Cakupan tahap ini |
| --- | --- | --- |
| Login | Public mengakses form masuk akun dan pilihan terkait | Halaman HTML/CSS responsif; navigasi dapat diklik |
| Register | Public mengakses form pendaftaran akun dan pilihan terkait | Halaman HTML/CSS responsif; navigasi dapat diklik |
| Beranda | Public dan Logged in mengenali layanan, koleksi course, dan newsletter; header menyesuaikan keadaan akses | Halaman HTML/CSS responsif; tab dan kartu course dari satu JSON; filter kategori aktif; dropdown hover ditunda |

## Success and Acceptance

Deliverable tahap awal adalah website HTML/CSS responsif dengan halaman Login, Register, dan Beranda yang dapat dibuka di browser pada desktop serta mobile. Navigasi utama Beranda, Login, dan Register dapat digunakan. Aset lokal dari template Figma digunakan pada bagian visual yang sesuai. Deliverable tahap SSO baru adalah jalur masuk Google yang berfungsi pada Login dan Register, verifikasi identitas oleh backend Node milik proyek, sesi aplikasi tanpa database akun, dan dropdown avatar dengan Logout untuk jalur demo serta Google.

Peninjau dapat memeriksa bahwa Login memuat logo, form e-mail dan kata sandi, tautan lupa password, serta tiga pilihan tindakan yang diminta. Register memuat logo, nama, e-mail, Jenis Kelamin, nomor HP, kata sandi, konfirmasi kata sandi, tautan lupa password, dan pilihan Masuk, Daftar, serta Google. Jenis Kelamin tampil pada desktop/mobile dengan pilihan Wanita/Pria dan pilihan awal Wanita. Perilaku lupa password tetap di luar penerimaan tahap ini.

Peninjau dapat memeriksa Beranda dengan header berlogo dan tombol Login/Register untuk Public desktop, pilihan yang sama melalui menu mobile, serta avatar box untuk Logged in desktop; hero, tab kategori, kartu course, form newsletter, serta footer. Tab dan kartu berasal dari satu JSON; kategori course merujuk kategori yang tersedia. Setiap tab menampilkan course yang cocok, sementara Semua Kelas memulihkan seluruh course dalam urutan yang sesuai desktop/mobile. Kegagalan memuat JSON tidak menampilkan daftar yang menyesatkan. Dropdown kategori saat hover tidak menjadi syarat penerimaan tahap ini. Isi ketiga halaman tetap tersedia pada ukuran desktop dan mobile.

Peninjau juga dapat membuka Login dan Register dari Beranda Public. Setelah Register berhasil, halaman Register tetap terbuka dan menampilkan pesan "Register Berhasil". Peninjau dapat membuka Login dan menggunakan data tadi; Login berhasil mengembalikan pengguna ke Beranda dengan avatar box, sedangkan data yang tidak cocok tidak menghasilkan keadaan Logged in. Perilaku klik kartu course dan newsletter tetap di luar penerimaan tahap ini.

Untuk tahap SSO, peninjau dapat memulai dari Login maupun Register, memilih akun Google, lalu melihat Beranda Logged in hanya setelah identitas diverifikasi dan sesi aplikasi dibuat. Bukti identitas yang gagal diverifikasi dan alur yang dibatalkan tidak menghasilkan sesi. Keadaan Logged in dari Google tetap berlaku ketika halaman dimuat ulang selama sesi masih berlaku. Jalur demo Register/Login yang telah diterima tetap bekerja. Perpindahan dari demo ke Google atau sebaliknya memerlukan Logout lebih dulu; percobaan masuk jalur lain selama masih masuk tidak mengganti keadaan akun. Peninjau dapat membuka dropdown avatar dan keluar dari kedua jalur; setelah logout dan reload, Beranda kembali Public dan data Register demo tetap tersedia. Tahap SSO tidak memerlukan database akun atau profil.

Pemeriksaan menggunakan Playwright untuk membuka ketiga halaman pada ukuran desktop dan mobile, menjalankan alur navigasi, form, dan filter kategori, serta mengambil tangkapan layar. Tangkapan layar dibandingkan secara visual dengan enam screenshot acuan dari template Figma untuk memeriksa komponen wajib, aset, urutan, dan susunan utama. Perbedaan kecil pada jarak atau ukuran dapat diterima bila tampilan tetap jelas dan responsif serta disetujui pemilik kebutuhan. Field Jenis Kelamin pada Register desktop adalah pengecualian yang diminta meski tidak tampak pada screenshot desktop.

Kekurangan pada komponen atau alur yang disepakati diperbaiki sebelum hasil diterima. Perilaku yang tetap ditunda tidak dihitung sebagai kekurangan tahap terkait. Permintaan fungsi di luar cakupan dicatat terpisah sebagai kebutuhan baru. Pemilik kebutuhan meninjau bukti pemeriksaan dan menutup review setelah kekurangan dalam cakupan terselesaikan.
