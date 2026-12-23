# Project Context — Prototipe UI videobelajar

## Context

videobelajar adalah gagasan website edutech yang menyediakan kumpulan video course sesuai permintaan agar customer dapat belajar mandiri. Misi awal menetapkan tiga halaman responsif: Login, Register, dan Beranda.

Tahap proyek saat ini menghasilkan prototipe antarmuka pengguna di Figma. Prototipe memperlihatkan ketiga halaman pada ukuran desktop dan mobile, sehingga rancangan pengalaman awal dapat ditinjau sebelum pekerjaan pengembangan website. Kebebasan desain berlaku selama komponen dan isi yang ditetapkan misi tetap hadir.

## Stakeholders and Governance

Customer adalah pengguna yang hendak mengakses akun dan menemukan video pembelajaran. Dalam prototipe, mereka diwakili oleh alur masuk, pendaftaran, penjelajahan beranda, dan pengisian email newsletter.

Perancang UI menyiapkan dan memperlihatkan pengalaman tiga halaman tersebut untuk peninjauan. Peninjau menggunakan prototipe untuk memeriksa kelengkapan konten serta tampilan desktop dan mobile.

## Visi Produk

Prototipe memperlihatkan pengalaman awal customer videobelajar melalui tiga halaman. Beranda memperkenalkan layanan, kategori dan kartu video course, serta ajakan berlangganan newsletter. Login dan Register memperlihatkan informasi yang perlu diisi dan pilihan tindakan yang tersedia.

Hasil tahap ini adalah rancangan UI yang dapat ditinjau di Figma. Proses autentikasi, pendaftaran akun, pemilihan course, dan pengiriman newsletter di luar tampilan prototipe bukan hasil operasional yang diserahkan pada tahap ini.

## Definisi Domain

### Akun customer

Akun customer mewakili identitas yang digunakan untuk masuk ke layanan. Representasi pada UI Login memakai e-mail dan kata sandi. Representasi pendaftaran memakai nama, e-mail, nomor HP, kata sandi, serta konfirmasi kata sandi.

### Video course

Satu video course mewakili satu pilihan pembelajaran dalam koleksi. Beranda menampilkan beberapa kartu course yang dapat dipilih dan mengelompokkannya melalui kategori Semua Kelas, Pemasaran, Desain, Pengembangan Diri, dan Bisnis.

### Minat newsletter

Minat newsletter mewakili alamat e-mail yang diisikan customer untuk menerima kabar dari videobelajar. Dalam prototipe, objek ini ditampilkan melalui form e-mail dan ajakan mengirimkan alamat tersebut.

## Business Workflows

### Alur Utama

1. Customer meninjau rancangan Beranda untuk mengenali kumpulan video belajar.
2. Customer meninjau kategori dan kartu video course untuk mengenali pilihan pembelajaran.
3. Customer melihat ajakan newsletter dan form e-mail di Beranda.
4. Customer meninjau Login dan Register sebagai dua tampilan akses akun.
5. Peninjau memeriksa ketiga halaman pada rancangan desktop dan mobile, termasuk kelengkapan komponen masing-masing.

### Meninjau akses akun

Prototipe menyediakan halaman Login dengan logo videobelajar, input e-mail dan kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan masuk dengan Google. Halaman Register menyediakan logo, input nama, e-mail, nomor HP, kata sandi, dan konfirmasi kata sandi, tautan lupa password, serta tombol Masuk, Daftar, dan pendaftaran melalui Google. Kedua halaman ditampilkan pada ukuran desktop dan mobile.

Form tersebut menampilkan kebutuhan informasi untuk [Akun customer](#akun-customer). Hasil proses pada tahap ini adalah tampilan dan titik pilihan yang dapat diperiksa dalam prototipe.

```mermaid
flowchart LR
  A[Customer meninjau akses akun] --> B{Halaman yang dipilih}
  B -->|Login| C[Form masuk dan pilihan terkait]
  B -->|Register| D[Form pendaftaran dan pilihan terkait]
  C --> E[Tampilan dapat ditinjau di desktop dan mobile]
  D --> E
```

### Menjelajahi Beranda dan video course

Beranda dimulai dengan header berlogo videobelajar dan avatar profil. Hero menjelaskan kumpulan video belajar. Bagian koleksi menampilkan menu kategori Semua Kelas, Pemasaran, Desain, Pengembangan Diri, dan Bisnis, serta kartu [Video course](#video-course) yang dapat dipilih. Footer menampilkan informasi perusahaan, tautan kategori, hak cipta, dan tautan media sosial.

Hasil proses ini adalah rancangan yang membantu customer mengenali koleksi dan pilihan course pada desktop maupun mobile.

```mermaid
flowchart LR
  A[Customer melihat Beranda] --> B[Hero menjelaskan layanan]
  B --> C[Customer meninjau kategori]
  C --> D[Customer melihat kartu course]
  D --> E[Rancangan koleksi dapat ditinjau]
```

### Meninjau ajakan newsletter

Di Beranda, customer melihat ajakan menerima newsletter, mengisi e-mail pada form [Minat newsletter](#minat-newsletter), lalu melihat tindakan untuk mengirimnya. Hasil tahap ini adalah rancangan form dan ajakan yang dapat diperiksa; pengiriman email tidak termasuk hasil prototipe.

```mermaid
flowchart LR
  A[Customer melihat ajakan newsletter] --> B[Form e-mail]
  B --> C[Tindakan kirim ditampilkan]
  C --> D[Rancangan dapat ditinjau]
```

### Arah Modul dan Menu

| Area antarmuka | Tujuan bagi customer | Cakupan tahap ini |
| --- | --- | --- |
| Login | Meninjau jalan masuk akun dan pilihan terkait | Prototipe desktop dan mobile |
| Register | Meninjau pendaftaran akun dan pilihan terkait | Prototipe desktop dan mobile |
| Beranda | Mengenali layanan, koleksi course, dan newsletter | Prototipe desktop dan mobile |

## Success and Acceptance

Deliverable tahap ini adalah prototipe UI Figma yang memuat Login, Register, dan Beranda dalam rancangan desktop serta mobile.

Peninjauan dapat memeriksa bahwa kedua rancangan Login memuat logo, form e-mail dan kata sandi, tautan lupa password, serta tiga pilihan tindakan yang diminta. Kedua rancangan Register memuat logo, lima input pendaftaran, tautan lupa password, dan pilihan Masuk, Daftar, serta Google.

Peninjauan Beranda dapat memeriksa header dengan logo dan avatar; hero yang menjelaskan kumpulan video belajar; kategori dan kartu course yang dapat dipilih; form e-mail newsletter; serta footer dengan informasi perusahaan, kategori, hak cipta, dan media sosial. Pemeriksaan dilakukan pada desktop dan mobile agar isi ketiga halaman tetap tersedia pada kedua ukuran.
