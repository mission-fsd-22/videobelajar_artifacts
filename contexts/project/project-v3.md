# Project Context — Website HTML/CSS videobelajar

## Context

videobelajar adalah website edutech yang menyediakan kumpulan video course sesuai permintaan agar pengguna dapat belajar mandiri. Misi awal menetapkan tiga halaman responsif: Login, Register, dan Beranda.

Tahap proyek saat ini menghasilkan halaman website dengan HTML dan CSS yang dapat dibuka di browser pada ukuran desktop dan mobile. Desain Figma menjadi referensi tampilan dan sumber aset, bukan hasil yang harus dibuat. Halaman perlu memuat komponen dan isi yang ditetapkan misi serta memakai aset template yang telah tersedia di proyek.

## Stakeholders and Governance

**Public** adalah pengguna sebelum masuk ke akun. Public dapat membuka Beranda, melihat koleksi video course dan newsletter, serta memakai tombol Login dan Register pada header untuk menuju halaman akses akun.

**Logged in** adalah keadaan pengguna setelah Login berhasil memakai data yang didaftarkan dalam browser. Beranda menampilkan avatar box pada header untuk keadaan tersebut.

Pembuat website menyiapkan tiga halaman untuk ditinjau di browser. Pemilik kebutuhan meninjau hasil akhir dan memutuskan apakah review ditutup. Pemeriksaan mencakup kelengkapan konten, tampilan desktop dan mobile, serta perpindahan halaman dan respons kontrol dalam cakupan.

## Visi Produk

Website membuka Beranda dalam keadaan Public secara default. Header Public menyediakan tombol Login dan Register yang membuka halaman masing-masing. Setelah Register berhasil, pengguna tetap di halaman Register dan melihat pesan "Register Berhasil". Pengguna kemudian dapat membuka Login. Jika Login berhasil, Beranda kembali ditampilkan dalam keadaan Logged in dengan avatar box menggantikan kedua tombol. Kedua keadaan Beranda menampilkan pengenalan layanan, kategori dan kartu video course, serta ajakan berlangganan newsletter.

Hasil tahap ini adalah website responsif yang dibuat dengan HTML dan CSS. Form divalidasi di browser. Data Register disimpan sementara di browser, misalnya dengan `localStorage`, dan dipakai untuk memeriksa Login. Layanan autentikasi dan pendaftaran akun di backend tidak termasuk hasil tahap ini. Kontrol yang memerlukan respons klik dapat menggunakan JavaScript seperlunya.

## Definisi Domain

### Akun pengguna

Akun pengguna mewakili data pendaftaran yang digunakan untuk masuk ke layanan pada tahap simulasi browser. Form Login memakai e-mail dan kata sandi. Form Register memakai nama, e-mail, nomor HP, kata sandi, serta konfirmasi kata sandi. Data hasil Register disimpan sementara di browser untuk digunakan pada Login.

### Video course

Satu video course mewakili satu pilihan pembelajaran dalam koleksi. Beranda menampilkan beberapa kartu course dalam kategori Semua Kelas, Pemasaran, Desain, Pengembangan Diri, dan Bisnis.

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

Halaman Login memuat logo videobelajar, input e-mail dan kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan masuk dengan Google. Halaman Register memuat logo, input nama, e-mail, nomor HP, kata sandi, dan konfirmasi kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan pendaftaran melalui Google. Kedua halaman tampil responsif pada desktop dan mobile. Perilaku lupa password dan Google ditunda pada tahap ini; elemen tampilannya tetap tersedia.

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

Beranda dimulai dengan header berlogo videobelajar. Secara default header menampilkan tombol Login dan Register yang membuka halaman terkait. Setelah Login berhasil, kedua tombol tersebut diganti dengan avatar box. Hero menjelaskan kumpulan video belajar. Bagian koleksi menampilkan kartu [Video course](#video-course) dan tab kategori Semua Kelas, Pemasaran, Desain, Pengembangan Diri, dan Bisnis sesuai frame Figma. Dropdown kategori saat hover ditunda pada tahap ini. Footer menampilkan informasi perusahaan, tautan kategori, hak cipta, dan tautan media sosial.

Beranda memakai gambar hero, cover course, avatar, ikon, dan banner newsletter dari aset proyek. Perilaku klik kartu course dan avatar ditunda pada tahap ini; keduanya tetap tampil.

```mermaid
flowchart LR
  A[Public atau Logged in membuka Beranda] --> B{Kondisi akses}
  B -->|Public| C[Header Login dan Register]
  B -->|Logged in| D[Header avatar box]
  C --> E[Hero dan koleksi course]
  D --> E
  E --> F[Tab kategori dan kartu course tampil]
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
| Beranda | Public dan Logged in mengenali layanan, koleksi course, dan newsletter; header menyesuaikan keadaan akses | Halaman HTML/CSS responsif; tab kategori tampil; dropdown hover ditunda |

## Success and Acceptance

Deliverable tahap ini adalah website HTML/CSS responsif dengan halaman Login, Register, dan Beranda yang dapat dibuka di browser pada desktop serta mobile. Navigasi utama Beranda, Login, dan Register dapat digunakan. Aset lokal dari template Figma digunakan pada bagian visual yang sesuai.

Peninjau dapat memeriksa bahwa Login memuat logo, form e-mail dan kata sandi, tautan lupa password, serta tiga pilihan tindakan yang diminta. Register memuat logo, lima input pendaftaran, tautan lupa password, dan pilihan Masuk, Daftar, serta Google. Perilaku lupa password dan Google tidak menjadi syarat penerimaan tahap ini.

Peninjau dapat memeriksa Beranda dengan header berlogo dan tombol Login/Register untuk Public serta avatar box untuk Logged in; hero, tab kategori, kartu course, form newsletter, serta footer. Dropdown kategori saat hover tidak menjadi syarat penerimaan tahap ini. Isi ketiga halaman tetap tersedia pada ukuran desktop dan mobile.

Peninjau juga dapat membuka Login dan Register dari Beranda Public. Setelah Register berhasil, halaman Register tetap terbuka dan menampilkan pesan "Register Berhasil". Peninjau dapat membuka Login dan menggunakan data tadi; Login berhasil mengembalikan pengguna ke Beranda dengan avatar box, sedangkan data yang tidak cocok tidak menghasilkan keadaan Logged in. Perilaku klik kartu course, newsletter, dan avatar tidak menjadi syarat penerimaan tahap ini.

Pemeriksaan menggunakan Playwright untuk membuka ketiga halaman pada ukuran desktop dan mobile, menjalankan alur navigasi dan form, serta mengambil tangkapan layar. Tangkapan layar dibandingkan secara visual dengan template Figma untuk memeriksa komponen wajib, aset, dan susunan utama. Perbedaan kecil pada jarak atau ukuran dapat diterima bila tampilan tetap jelas dan responsif serta disetujui pemilik kebutuhan.

Kekurangan pada komponen atau alur yang disepakati diperbaiki sebelum hasil diterima. Perilaku yang ditandai ditunda tidak dihitung sebagai kekurangan tahap ini. Permintaan fungsi di luar cakupan dicatat terpisah sebagai kebutuhan baru. Pemilik kebutuhan meninjau bukti pemeriksaan dan menutup review setelah kekurangan dalam cakupan terselesaikan.
