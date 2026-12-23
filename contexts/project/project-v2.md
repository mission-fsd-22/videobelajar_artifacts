# Project Context — Website HTML/CSS videobelajar

## Context

videobelajar adalah website edutech yang menyediakan kumpulan video course sesuai permintaan agar pengguna dapat belajar mandiri. Misi awal menetapkan tiga halaman responsif: Login, Register, dan Beranda.

Tahap proyek saat ini menghasilkan halaman website dengan HTML dan CSS yang dapat dibuka di browser pada ukuran desktop dan mobile. Desain Figma menjadi referensi tampilan dan sumber aset, bukan hasil yang harus dibuat. Halaman perlu memuat komponen dan isi yang ditetapkan misi serta memakai aset template yang telah tersedia di proyek.

## Stakeholders and Governance

**Public** adalah pengguna sebelum masuk ke akun. Public dapat membuka Beranda, melihat koleksi video course dan newsletter, serta memakai tombol Login dan Register pada header untuk menuju halaman akses akun.

**Logged in** adalah keadaan tampilan pengguna yang memperlihatkan avatar box pada header Beranda.

Pembuat website menyiapkan tiga halaman untuk ditinjau di browser. Peninjau memeriksa kelengkapan konten, tampilan desktop dan mobile, serta perpindahan halaman dan respons kontrol.

## Visi Produk

Website menyediakan Beranda untuk Public dan Logged in. Kedua keadaan menampilkan pengenalan layanan, kategori dan kartu video course, serta ajakan berlangganan newsletter. Header Public menyediakan tombol Login dan Register yang membuka halaman masing-masing; header Logged in menampilkan avatar box.

Hasil tahap ini adalah website responsif yang dibuat dengan HTML dan CSS. Form divalidasi di browser dan tombolnya mengarahkan pengguna ke halaman tujuan alur; data tidak disimpan pada tahap ini. Autentikasi dan pendaftaran akun yang memerlukan layanan backend tidak termasuk hasil tahap ini. Kontrol yang memerlukan respons klik dapat menggunakan JavaScript seperlunya.

## Definisi Domain

### Akun pengguna

Akun pengguna mewakili identitas yang digunakan untuk masuk ke layanan. Form Login memakai e-mail dan kata sandi. Form Register memakai nama, e-mail, nomor HP, kata sandi, serta konfirmasi kata sandi.

### Video course

Satu video course mewakili satu pilihan pembelajaran dalam koleksi. Beranda menampilkan beberapa kartu course yang dapat dipilih dan mengelompokkannya melalui kategori Semua Kelas, Pemasaran, Desain, Pengembangan Diri, dan Bisnis.

### Minat newsletter

Minat newsletter mewakili alamat e-mail yang diisikan pengguna untuk menerima kabar dari videobelajar. Pada tahap ini, objek tersebut ditampilkan melalui form e-mail dan tindakan berlangganan tanpa penyimpanan atau pengiriman data.

## Business Workflows

### Alur Utama

1. Public membuka Beranda di browser untuk mengenali layanan, kategori dan kartu course, serta ajakan newsletter.
2. Public memilih Login atau Register pada header Beranda untuk membuka halaman akses akun yang sesuai. Public dapat berpindah antara kedua halaman tersebut.
3. Public mengisi form dan memilih tindakan masuk atau daftar; setelah validasi, website mengarahkan pengguna ke halaman tujuan alur.
4. Pada tampilan Logged in, pengguna melihat koleksi dan newsletter pada Beranda dengan avatar box pada header.
5. Peninjau mengulangi alur pada ukuran desktop dan mobile untuk memeriksa konten, kedua kondisi header, serta respons kontrol.

### Mengakses akun

Halaman Login memuat logo videobelajar, input e-mail dan kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan masuk dengan Google. Halaman Register memuat logo, input nama, e-mail, nomor HP, kata sandi, dan konfirmasi kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan pendaftaran melalui Google. Kedua halaman tampil responsif pada desktop dan mobile.

Public dapat mencapai kedua halaman dari header Beranda. Navigasi Login dan Register membuka halaman yang sesuai. Input form diperiksa di browser sebelum tombol masuk atau daftar mengarahkan pengguna ke halaman berikutnya.

```mermaid
flowchart LR
  A[Public di Beranda] --> B{Tombol header yang dipilih}
  B -->|Login| C[Form masuk]
  B -->|Register| D[Form pendaftaran]
  C -->|Berpindah halaman| D
  D -->|Berpindah halaman| C
  C -->|Validasi lalu masuk| E[Halaman berikutnya]
  D -->|Validasi lalu daftar| E
```

### Menjelajahi Beranda dan video course

Beranda dimulai dengan header berlogo videobelajar. Dalam keadaan Public, header menampilkan tombol Login dan Register yang membuka halaman terkait. Dalam keadaan Logged in, kedua tombol tersebut diganti dengan avatar box. Hero menjelaskan kumpulan video belajar. Bagian koleksi menampilkan menu kategori Semua Kelas, Pemasaran, Desain, Pengembangan Diri, dan Bisnis, serta kartu [Video course](#video-course) yang dapat dipilih. Footer menampilkan informasi perusahaan, tautan kategori, hak cipta, dan tautan media sosial.

Beranda memakai gambar hero, cover course, avatar, ikon, dan banner newsletter dari aset proyek. Kontrol navigasi yang ditampilkan memberi respons saat diklik di browser.

```mermaid
flowchart LR
  A[Public atau Logged in membuka Beranda] --> B{Kondisi akses}
  B -->|Public| C[Header Login dan Register]
  B -->|Logged in| D[Header avatar box]
  C --> E[Hero dan koleksi course]
  D --> E
  E --> F[Kategori dan kartu dapat diklik]
```

### Berlangganan newsletter

Di Beranda, Public dan Logged in melihat ajakan menerima newsletter dan form [Minat newsletter](#minat-newsletter). Input e-mail divalidasi di browser sebelum tombol berlangganan mengarahkan pengguna ke halaman tujuan alur. Alamat e-mail tidak disimpan atau dikirim ke layanan newsletter pada tahap ini.

```mermaid
flowchart LR
  A[Public atau Logged in melihat ajakan newsletter] --> B[Form e-mail]
  B --> C{Validasi e-mail}
  C -->|Valid| D[Halaman tujuan alur]
  C -->|Tidak valid| E[Pesan validasi]
```

### Arah Modul dan Menu

| Area antarmuka | Peran dan tujuan | Cakupan tahap ini |
| --- | --- | --- |
| Login | Public mengakses form masuk akun dan pilihan terkait | Halaman HTML/CSS responsif; navigasi dapat diklik |
| Register | Public mengakses form pendaftaran akun dan pilihan terkait | Halaman HTML/CSS responsif; navigasi dapat diklik |
| Beranda | Public dan Logged in mengenali layanan, koleksi course, dan newsletter; header menyesuaikan keadaan akses | Halaman HTML/CSS responsif; kontrol dapat diklik |

## Success and Acceptance

Deliverable tahap ini adalah website HTML/CSS responsif dengan halaman Login, Register, dan Beranda yang dapat dibuka di browser pada desktop serta mobile. Tombol dan navigasi antarhalaman dapat diklik. Aset lokal dari template Figma digunakan pada bagian visual yang sesuai.

Peninjau dapat memeriksa bahwa Login memuat logo, form e-mail dan kata sandi, tautan lupa password, serta tiga pilihan tindakan yang diminta. Register memuat logo, lima input pendaftaran, tautan lupa password, dan pilihan Masuk, Daftar, serta Google.

Peninjau dapat memeriksa Beranda dengan header berlogo dan tombol Login/Register untuk Public serta avatar box untuk Logged in; hero, kategori dan kartu course, form newsletter, serta footer. Isi ketiga halaman tetap tersedia pada ukuran desktop dan mobile.

Peninjau juga dapat membuka Login dan Register dari Beranda Public, berpindah di antara keduanya, menguji validasi form dan arah tombol, serta memeriksa respons kontrol yang ditampilkan di browser.

Tampilan desktop dan mobile dibandingkan secara visual dengan template Figma, termasuk penggunaan aset dan susunan komponen. Pemeriksaan dapat dibantu dengan Playwright.
