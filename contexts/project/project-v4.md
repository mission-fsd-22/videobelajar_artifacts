# Project Context — Website HTML/CSS videobelajar

## Context

videobelajar adalah website edutech yang menyediakan kumpulan video course sesuai permintaan agar pengguna dapat belajar mandiri. Misi awal menetapkan tiga halaman responsif: Login, Register, dan Beranda.

Tahap proyek saat ini menghasilkan halaman website dengan HTML dan CSS yang dapat dibuka di browser pada ukuran desktop dan mobile. Template Figma menjadi acuan tampilan untuk komposisi, aset, dan keadaan responsif, sedangkan hasil yang diserahkan adalah website. Halaman perlu memuat komponen dan isi yang ditetapkan misi serta memakai aset template yang telah tersedia di proyek.

## Stakeholders and Governance

**Public** adalah pengguna sebelum masuk ke akun. Public dapat membuka Beranda, melihat koleksi video course dan newsletter, serta memakai tombol Login dan Register pada header untuk menuju halaman akses akun.

**Logged in** adalah keadaan pengguna setelah Login berhasil memakai data yang didaftarkan dalam browser. Beranda menampilkan avatar box pada header untuk keadaan tersebut.

Pembuat website menyiapkan tiga halaman untuk ditinjau di browser. Pemilik kebutuhan meninjau hasil akhir dan memutuskan apakah review ditutup. Pemeriksaan mencakup kelengkapan konten, tampilan desktop dan mobile, serta perpindahan halaman dan respons kontrol dalam cakupan.

## Visi Produk

Website membuka Beranda dalam keadaan Public secara default. Header Public menyediakan tombol Login dan Register yang membuka halaman masing-masing. Setelah Register berhasil, pengguna tetap di halaman Register dan melihat pesan "Register Berhasil". Pengguna kemudian dapat membuka Login. Jika Login berhasil, Beranda kembali ditampilkan dalam keadaan Logged in dengan avatar box menggantikan kedua tombol. Kedua keadaan Beranda menampilkan pengenalan layanan, kategori dan kartu video course, serta ajakan berlangganan newsletter.

Hasil tahap ini adalah website responsif yang dibuat dengan HTML dan CSS. Form divalidasi di browser. Data Register disimpan sementara di browser, misalnya dengan `localStorage`, dan dipakai untuk memeriksa Login. Layanan autentikasi dan pendaftaran akun di backend tidak termasuk hasil tahap ini. Kontrol yang memerlukan respons klik dapat menggunakan JavaScript seperlunya.

## Definisi Domain

### Akun pengguna

Akun pengguna mewakili data pendaftaran yang digunakan untuk masuk ke layanan pada tahap simulasi browser. Form Login memakai e-mail dan kata sandi. Form Register memakai nama, e-mail, Jenis Kelamin (Wanita atau Pria), nomor HP, kata sandi, serta konfirmasi kata sandi. Jenis Kelamin wajib tampil pada desktop dan mobile, dengan Wanita sebagai pilihan awal. Data hasil Register, termasuk pilihan Jenis Kelamin, disimpan sementara di browser untuk digunakan pada Login.

### Video course

Satu video course mewakili satu pilihan pembelajaran dalam koleksi. Satu file JSON lokal menjadi sumber kategori dan kartu course. Setiap course mempunyai kategori yang merujuk kategori dalam file yang sama. Beranda menampilkan tab Semua Kelas, Pemasaran, Desain, Pengembangan Diri, dan Bisnis dari sumber tersebut. Data course adalah contoh untuk tahap website ini, bukan katalog produksi.

### Minat newsletter

Minat newsletter mewakili alamat e-mail yang diisikan pengguna untuk menerima kabar dari videobelajar. Pada tahap ini, form e-mail dan tombol berlangganan ditampilkan tanpa penyimpanan atau pengiriman data.

## Business Workflows

### Alur Utama

1. Public membuka Beranda secara default untuk mengenali layanan, kategori dan kartu course, serta ajakan newsletter. Header menampilkan tombol Login dan Register.
2. Public memilih Login atau Register pada header Beranda untuk membuka halaman yang sesuai. Public dapat berpindah antara kedua halaman tersebut.
3. Pada Register, Public mengisi form; setelah validasi berhasil, data pendaftaran disimpan sementara di browser. Pengguna tetap di halaman Register dan melihat pesan "Register Berhasil".
4. Public membuka halaman Login, mengisi e-mail dan kata sandi. Website memvalidasi form dan memeriksanya terhadap data pendaftaran yang tersimpan.
5. Jika Login berhasil, pengguna kembali ke Beranda dalam keadaan Logged in; header menampilkan avatar box sebagai pengganti tombol Login dan Register.
6. Peninjau mengulangi alur pada ukuran desktop dan mobile untuk memeriksa konten, kedua kondisi header, serta respons kontrol.

### Mengakses akun

Halaman Login memuat logo videobelajar, input e-mail dan kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan masuk dengan Google. Halaman Register memuat logo, input nama, e-mail, Jenis Kelamin dengan pilihan Wanita/Pria, nomor HP, kata sandi, dan konfirmasi kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan pendaftaran melalui Google. Field Jenis Kelamin wajib tersedia pada desktop dan mobile; Wanita tampil sebagai pilihan awal. Kedua halaman tampil responsif. Perilaku lupa password dan Google ditunda pada tahap ini; elemen tampilannya tetap tersedia.

Public dapat mencapai kedua halaman dari header Beranda. Register memvalidasi input lalu menyimpan data pendaftaran sementara di browser. Setelah berhasil, pengguna tetap di Register dengan pesan "Register Berhasil" dan dapat memilih tombol Masuk untuk membuka Login. Login memvalidasi input dan mencocokkan e-mail serta kata sandi dengan data tersebut. Login yang berhasil mengarahkan pengguna kembali ke Beranda Logged in. Login yang tidak cocok tidak mengubah tampilan Beranda menjadi Logged in.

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
```

### Menjelajahi Beranda dan video course

Beranda dimulai dengan header berlogo videobelajar. Pada desktop Public, header menampilkan tombol Login dan Register yang membuka halaman terkait; pada mobile, ikon menu membuka kedua pilihan tersebut. Setelah Login berhasil, header desktop menampilkan avatar box. Hero menjelaskan kumpulan video belajar. Bagian koleksi menampilkan kartu [Video course](#video-course) dan tab kategori dari satu JSON lokal. Tab kategori yang dipilih menampilkan hanya course dengan kategori yang cocok; Semua Kelas menampilkan seluruh course. Urutan course mengikuti tampilan desktop atau mobile yang menjadi acuan. Dropdown kategori saat hover ditunda pada tahap ini. Footer menampilkan informasi perusahaan, tautan kategori, hak cipta, dan tautan media sosial.

Beranda memakai gambar hero, cover course, avatar, ikon, dan banner newsletter dari aset proyek. Jika sumber JSON gagal dimuat, website menampilkan keadaan gagal yang jelas tanpa daftar course yang menyesatkan. Perilaku klik kartu course dan avatar ditunda pada tahap ini; keduanya tetap tampil.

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

Deliverable tahap ini adalah website HTML/CSS responsif dengan halaman Login, Register, dan Beranda yang dapat dibuka di browser pada desktop serta mobile. Navigasi utama Beranda, Login, dan Register dapat digunakan. Aset lokal dari template Figma digunakan pada bagian visual yang sesuai.

Peninjau dapat memeriksa bahwa Login memuat logo, form e-mail dan kata sandi, tautan lupa password, serta tiga pilihan tindakan yang diminta. Register memuat logo, nama, e-mail, Jenis Kelamin, nomor HP, kata sandi, konfirmasi kata sandi, tautan lupa password, dan pilihan Masuk, Daftar, serta Google. Jenis Kelamin tampil pada desktop/mobile dengan pilihan Wanita/Pria dan pilihan awal Wanita. Perilaku lupa password dan Google tidak menjadi syarat penerimaan tahap ini.

Peninjau dapat memeriksa Beranda dengan header berlogo dan tombol Login/Register untuk Public desktop, pilihan yang sama melalui menu mobile, serta avatar box untuk Logged in desktop; hero, tab kategori, kartu course, form newsletter, serta footer. Tab dan kartu berasal dari satu JSON; kategori course merujuk kategori yang tersedia. Setiap tab menampilkan course yang cocok, sementara Semua Kelas memulihkan seluruh course dalam urutan yang sesuai desktop/mobile. Kegagalan memuat JSON tidak menampilkan daftar yang menyesatkan. Dropdown kategori saat hover tidak menjadi syarat penerimaan tahap ini. Isi ketiga halaman tetap tersedia pada ukuran desktop dan mobile.

Peninjau juga dapat membuka Login dan Register dari Beranda Public. Setelah Register berhasil, halaman Register tetap terbuka dan menampilkan pesan "Register Berhasil". Peninjau dapat membuka Login dan menggunakan data tadi; Login berhasil mengembalikan pengguna ke Beranda dengan avatar box, sedangkan data yang tidak cocok tidak menghasilkan keadaan Logged in. Perilaku klik kartu course, newsletter, dan avatar tidak menjadi syarat penerimaan tahap ini.

Pemeriksaan menggunakan Playwright untuk membuka ketiga halaman pada ukuran desktop dan mobile, menjalankan alur navigasi, form, dan filter kategori, serta mengambil tangkapan layar. Tangkapan layar dibandingkan secara visual dengan enam screenshot acuan dari template Figma untuk memeriksa komponen wajib, aset, urutan, dan susunan utama. Perbedaan kecil pada jarak atau ukuran dapat diterima bila tampilan tetap jelas dan responsif serta disetujui pemilik kebutuhan. Field Jenis Kelamin pada Register desktop adalah pengecualian yang diminta meski tidak tampak pada screenshot desktop.

Kekurangan pada komponen atau alur yang disepakati diperbaiki sebelum hasil diterima. Perilaku yang ditandai ditunda tidak dihitung sebagai kekurangan tahap ini. Permintaan fungsi di luar cakupan dicatat terpisah sebagai kebutuhan baru. Pemilik kebutuhan meninjau bukti pemeriksaan dan menutup review setelah kekurangan dalam cakupan terselesaikan.
