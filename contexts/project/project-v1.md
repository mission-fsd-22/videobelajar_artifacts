# Project Context — Prototipe UI videobelajar

## Context

videobelajar adalah gagasan website edutech yang menyediakan kumpulan video course sesuai permintaan agar pengguna dapat belajar mandiri. Misi awal menetapkan tiga halaman responsif: Login, Register, dan Beranda.

Tahap proyek saat ini menghasilkan prototipe antarmuka pengguna di Figma. Prototipe memperlihatkan ketiga halaman pada ukuran desktop dan mobile, dengan tombol dan navigasi antarhalaman yang dapat diklik. Rancangan pengalaman awal dapat ditinjau sebelum pekerjaan pengembangan website. Kebebasan desain berlaku selama komponen dan isi yang ditetapkan misi tetap hadir.

## Stakeholders and Governance

**Public** adalah peran pengguna sebelum masuk ke akun. Public dapat membuka Beranda, melihat koleksi video course dan newsletter, serta memakai tombol Login dan Register pada header untuk menuju halaman akses akun.

**Logged in** adalah peran pengguna setelah memilih alur masuk atau pendaftaran dalam simulasi prototipe. Peran ini dapat membuka Beranda dengan avatar box pada header, menjelajahi video course, dan melihat form newsletter.

Perancang UI menyiapkan dan memperlihatkan pengalaman tiga halaman tersebut untuk peninjauan. Peninjau menggunakan prototipe untuk memeriksa kelengkapan konten, tampilan desktop dan mobile, serta respons klik pada tombol dan navigasi.

## Visi Produk

Prototipe memperlihatkan Beranda untuk Public dan Logged in. Kedua keadaan menampilkan pengenalan layanan, kategori dan kartu video course, serta ajakan berlangganan newsletter. Header Public menyediakan tombol Login dan Register yang dapat diklik untuk membuka halaman masing-masing; header Logged in menampilkan avatar box. Alur masuk atau daftar memperlihatkan perpindahan ke Beranda dalam keadaan Logged in.

Hasil tahap ini adalah rancangan UI interaktif yang dapat ditinjau di Figma. Perpindahan peran dalam prototipe adalah simulasi; proses autentikasi, pendaftaran akun, pemilihan course, dan pengiriman newsletter yang berfungsi di website bukan hasil operasional yang diserahkan pada tahap ini.

## Definisi Domain

### Akun pengguna

Akun pengguna mewakili identitas yang digunakan untuk masuk ke layanan. Representasi pada UI Login memakai e-mail dan kata sandi. Representasi pendaftaran memakai nama, e-mail, nomor HP, kata sandi, serta konfirmasi kata sandi.

### Video course

Satu video course mewakili satu pilihan pembelajaran dalam koleksi. Beranda menampilkan beberapa kartu course yang dapat dipilih dan mengelompokkannya melalui kategori Semua Kelas, Pemasaran, Desain, Pengembangan Diri, dan Bisnis.

### Minat newsletter

Minat newsletter mewakili alamat e-mail yang diisikan pengguna untuk menerima kabar dari videobelajar. Dalam prototipe, objek ini ditampilkan melalui form e-mail dan ajakan mengirimkan alamat tersebut.

## Business Workflows

### Alur Utama

1. Public membuka Beranda untuk mengenali layanan, kategori dan kartu course, serta ajakan newsletter.
2. Public mengklik Login atau Register pada header Beranda untuk membuka halaman akses akun yang sesuai. Public dapat berpindah antara kedua halaman tersebut.
3. Public meninjau form dan memilih tindakan masuk atau daftar; prototipe memperlihatkan perpindahan menuju Beranda dalam peran Logged in.
4. Logged in melihat koleksi dan newsletter pada Beranda yang header-nya menampilkan avatar box.
5. Peninjau mengulangi alur pada rancangan desktop dan mobile untuk memeriksa konten, kedua kondisi header, serta respons klik.

### Meninjau akses akun

Prototipe menyediakan halaman Login dengan logo videobelajar, input e-mail dan kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan masuk dengan Google. Halaman Register menyediakan logo, input nama, e-mail, nomor HP, kata sandi, dan konfirmasi kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan pendaftaran melalui Google. Kedua halaman ditampilkan pada ukuran desktop dan mobile.

Form tersebut menampilkan kebutuhan informasi untuk [Akun pengguna](#akun-pengguna). Public dapat mencapai kedua halaman dari header Beranda. Tombol dan tautan dapat diklik; navigasi Login dan Register memperlihatkan perpindahan antarhalaman, sedangkan alur masuk atau daftar memperlihatkan Beranda dalam keadaan Logged in.

```mermaid
flowchart LR
  A[Public di Beranda] --> B{Tombol header yang dipilih}
  B -->|Login| C[Form masuk]
  B -->|Register| D[Form pendaftaran]
  C -->|Berpindah halaman| D
  D -->|Berpindah halaman| C
  C -->|Simulasi masuk| E[Beranda Logged in]
  D -->|Simulasi daftar| E
```

### Menjelajahi Beranda dan video course

Beranda dimulai dengan header berlogo videobelajar. Dalam keadaan Public, header menampilkan tombol Login dan Register yang membuka halaman terkait. Dalam keadaan Logged in, kedua tombol tersebut diganti dengan avatar box. Hero menjelaskan kumpulan video belajar. Bagian koleksi menampilkan menu kategori Semua Kelas, Pemasaran, Desain, Pengembangan Diri, dan Bisnis, serta kartu [Video course](#video-course) yang dapat dipilih. Footer menampilkan informasi perusahaan, tautan kategori, hak cipta, dan tautan media sosial.

Hasil proses ini adalah rancangan yang membantu Public dan Logged in mengenali koleksi dan pilihan course pada desktop maupun mobile. Tombol dan kontrol navigasi yang ditampilkan memberi respons klik dalam prototipe.

```mermaid
flowchart LR
  A[Public atau Logged in membuka Beranda] --> B{Kondisi akses}
  B -->|Public| C[Header Login dan Register]
  B -->|Logged in| D[Header avatar box]
  C --> E[Hero dan koleksi course]
  D --> E
  E --> F[Kategori dan kartu dapat diklik]
```

### Meninjau ajakan newsletter

Di Beranda, Public dan Logged in melihat ajakan menerima newsletter dan form [Minat newsletter](#minat-newsletter). Tindakan pengiriman dapat diklik dan memberi respons dalam prototipe; email tidak benar-benar dikirim.

```mermaid
flowchart LR
  A[Public atau Logged in melihat ajakan newsletter] --> B[Form e-mail]
  B --> C[Tindakan kirim diklik]
  C --> D[Respons prototipe terlihat]
```

### Arah Modul dan Menu

| Area antarmuka | Peran dan tujuan | Cakupan tahap ini |
| --- | --- | --- |
| Login | Public meninjau jalan masuk akun dan pilihan terkait | Prototipe desktop dan mobile, navigasi dapat diklik |
| Register | Public meninjau pendaftaran akun dan pilihan terkait | Prototipe desktop dan mobile, navigasi dapat diklik |
| Beranda | Public dan Logged in mengenali layanan, koleksi course, dan newsletter; header menyesuaikan peran | Prototipe desktop dan mobile, kontrol dapat diklik |

## Success and Acceptance

Deliverable tahap ini adalah prototipe UI Figma yang memuat Login, Register, dan Beranda dalam rancangan desktop serta mobile, dengan tombol dan navigasi antarhalaman yang dapat diklik.

Peninjauan dapat memeriksa bahwa kedua rancangan Login memuat logo, form e-mail dan kata sandi, tautan lupa password, serta tiga pilihan tindakan yang diminta. Kedua rancangan Register memuat logo, lima input pendaftaran, tautan lupa password, dan pilihan Masuk, Daftar, serta Google.

Peninjauan Beranda dapat memeriksa header berlogo dengan tombol Login dan Register untuk Public serta avatar box untuk Logged in; hero yang menjelaskan kumpulan video belajar; kategori dan kartu course yang dapat dipilih; form e-mail newsletter; serta footer dengan informasi perusahaan, kategori, hak cipta, dan media sosial. Pemeriksaan dilakukan pada desktop dan mobile agar isi ketiga halaman tetap tersedia pada kedua ukuran.

Peninjau juga dapat mengklik tombol Login dan Register dari Beranda Public, berpindah di antara kedua halaman akses akun, menjalankan simulasi menuju Beranda Logged in, serta memeriksa respons klik pada tombol dan kontrol yang ditampilkan di ketiga halaman.
