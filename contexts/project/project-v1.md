# Project Context — Prototipe UI videobelajar

## Context

videobelajar adalah gagasan website edutech yang menyediakan kumpulan video course sesuai permintaan agar pengguna dapat belajar mandiri. Misi awal menetapkan tiga halaman responsif: Login, Register, dan Beranda.

Tahap proyek saat ini menghasilkan prototipe antarmuka pengguna di Figma. Prototipe memperlihatkan ketiga halaman pada ukuran desktop dan mobile, dengan tombol dan navigasi antarhalaman yang dapat diklik. Rancangan pengalaman awal dapat ditinjau sebelum pekerjaan pengembangan website. Kebebasan desain berlaku selama komponen dan isi yang ditetapkan misi tetap hadir.

## Stakeholders and Governance

**Public** adalah peran pengguna sebelum masuk ke akun. Prototipe memperlihatkan tindakan Public untuk membuka Login, berpindah ke Register, dan mengisi form akses akun.

**Logged in** adalah peran pengguna setelah memilih alur masuk atau pendaftaran dalam simulasi prototipe. Prototipe memperlihatkan Beranda dengan avatar profil, penjelajahan video course, dan form newsletter untuk peran ini.

Perancang UI menyiapkan dan memperlihatkan pengalaman tiga halaman tersebut untuk peninjauan. Peninjau menggunakan prototipe untuk memeriksa kelengkapan konten, tampilan desktop dan mobile, serta respons klik pada tombol dan navigasi.

## Visi Produk

Prototipe memperlihatkan perpindahan dari peran Public pada Login dan Register menuju tampilan Beranda untuk peran Logged in. Beranda memperkenalkan layanan, kategori dan kartu video course, serta ajakan berlangganan newsletter. Pengguna dapat mengklik tombol dan navigasi antarhalaman untuk meninjau alur tersebut.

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

1. Public membuka Login atau Register dan dapat berpindah antara kedua halaman melalui kontrol yang dapat diklik.
2. Public meninjau form dan memilih tindakan masuk atau daftar; prototipe memperlihatkan perpindahan menuju Beranda dalam peran Logged in.
3. Logged in mengenali kumpulan video belajar melalui hero, kategori, dan kartu course di Beranda.
4. Logged in melihat ajakan newsletter dan form e-mail di Beranda.
5. Peninjau mengulangi alur pada rancangan desktop dan mobile untuk memeriksa konten serta respons klik.

### Meninjau akses akun

Prototipe menyediakan halaman Login dengan logo videobelajar, input e-mail dan kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan masuk dengan Google. Halaman Register menyediakan logo, input nama, e-mail, nomor HP, kata sandi, dan konfirmasi kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan pendaftaran melalui Google. Kedua halaman ditampilkan pada ukuran desktop dan mobile.

Form tersebut menampilkan kebutuhan informasi untuk [Akun pengguna](#akun-pengguna). Tombol dan tautan dapat diklik; navigasi Login dan Register memperlihatkan perpindahan antarhalaman, sedangkan alur masuk atau daftar memperlihatkan Beranda dalam keadaan Logged in.

```mermaid
flowchart LR
  A[Public membuka akses akun] --> B{Halaman yang dipilih}
  B -->|Login| C[Form masuk]
  B -->|Register| D[Form pendaftaran]
  C -->|Berpindah halaman| D
  D -->|Berpindah halaman| C
  C -->|Simulasi masuk| E[Beranda Logged in]
  D -->|Simulasi daftar| E
```

### Menjelajahi Beranda dan video course

Beranda dimulai dengan header berlogo videobelajar dan avatar profil. Hero menjelaskan kumpulan video belajar. Bagian koleksi menampilkan menu kategori Semua Kelas, Pemasaran, Desain, Pengembangan Diri, dan Bisnis, serta kartu [Video course](#video-course) yang dapat dipilih. Footer menampilkan informasi perusahaan, tautan kategori, hak cipta, dan tautan media sosial.

Hasil proses ini adalah rancangan yang membantu Logged in mengenali koleksi dan pilihan course pada desktop maupun mobile. Tombol dan kontrol navigasi yang ditampilkan memberi respons klik dalam prototipe.

```mermaid
flowchart LR
  A[Logged in melihat Beranda] --> B[Hero menjelaskan layanan]
  B --> C[Logged in mengklik kategori]
  C --> D[Logged in mengklik kartu course]
  D --> E[Rancangan koleksi dapat ditinjau]
```

### Meninjau ajakan newsletter

Di Beranda, Logged in melihat ajakan menerima newsletter dan form [Minat newsletter](#minat-newsletter). Tindakan pengiriman dapat diklik dan memberi respons dalam prototipe; email tidak benar-benar dikirim.

```mermaid
flowchart LR
  A[Logged in melihat ajakan newsletter] --> B[Form e-mail]
  B --> C[Tindakan kirim diklik]
  C --> D[Respons prototipe terlihat]
```

### Arah Modul dan Menu

| Area antarmuka | Peran dan tujuan | Cakupan tahap ini |
| --- | --- | --- |
| Login | Public meninjau jalan masuk akun dan pilihan terkait | Prototipe desktop dan mobile, navigasi dapat diklik |
| Register | Public meninjau pendaftaran akun dan pilihan terkait | Prototipe desktop dan mobile, navigasi dapat diklik |
| Beranda | Logged in mengenali layanan, koleksi course, dan newsletter | Prototipe desktop dan mobile, kontrol dapat diklik |

## Success and Acceptance

Deliverable tahap ini adalah prototipe UI Figma yang memuat Login, Register, dan Beranda dalam rancangan desktop serta mobile, dengan tombol dan navigasi antarhalaman yang dapat diklik.

Peninjauan dapat memeriksa bahwa kedua rancangan Login memuat logo, form e-mail dan kata sandi, tautan lupa password, serta tiga pilihan tindakan yang diminta. Kedua rancangan Register memuat logo, lima input pendaftaran, tautan lupa password, dan pilihan Masuk, Daftar, serta Google.

Peninjauan Beranda dapat memeriksa header dengan logo dan avatar; hero yang menjelaskan kumpulan video belajar; kategori dan kartu course yang dapat dipilih; form e-mail newsletter; serta footer dengan informasi perusahaan, kategori, hak cipta, dan media sosial. Pemeriksaan dilakukan pada desktop dan mobile agar isi ketiga halaman tetap tersedia pada kedua ukuran.

Peninjau juga dapat mengklik navigasi Login dan Register, menjalankan simulasi menuju Beranda Logged in, serta memeriksa respons klik pada tombol dan kontrol yang ditampilkan di ketiga halaman.
