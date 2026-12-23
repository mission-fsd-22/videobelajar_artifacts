# Supporting Project Context — Website HTML/CSS videobelajar

Pasangan dokumen: [Project Context v2](project-v2.md)

| Metadata | Nilai |
| --- | --- |
| Revisi dokumen | v2 |
| Format | create-project-context@v3 |
| Status | needs-review |
| Code repository | `https://github.com/mission-fsd-22/videobelajar.git` |
| Source code commit | `e981749b693d7de50be2c0c57db37d5e34d5e23b` |

## Sumber dan batas bukti

- Instruksi pengguna pada percakapan ini: buat Project Context dari dua file yang disebut; tahap ini cukup prototipe UI Figma; desain bebas selama memenuhi misi; simpan konteks yang belum lengkap di supporting context. **Claim state:** `user-intent`.
- Klarifikasi pengguna: tombol dan navigasi antarhalaman harus dapat diklik; istilah peran yang dipakai adalah **Public** dan **Logged in**. **Claim state:** `user-intent`.
- Klarifikasi pengguna berikutnya: Beranda tersedia untuk Public dan Logged in; header Public menampilkan tombol Login dan Register sebagai transisi, sedangkan header Logged in menampilkan avatar box. **Claim state:** `user-intent`.
- Instruksi pengguna terbaru: objective proyek adalah membuat HTML/CSS, bukan membuat Figma. Instruksi ini mengganti keputusan deliverable prototipe Figma pada v1. **Claim state:** `user-intent`.
- `C:\Workspace\videobelajar\docs\requirement\slide-2-4-mission-card-3.md`: misi tiga halaman responsif dan komponen wajibnya. **Claim state:** `documented`.
- `C:\Workspace\videobelajar\docs\requirement\figma-requirements.md`: hasil pemeriksaan contoh desain Figma, termasuk frame desktop/mobile, detail visual, dan keterbatasan interaksi yang diamati. **Claim state:** `documented`; desain menjadi referensi implementasi.
- `C:\Workspace\videobelajar\assets\asset-inventory.md`: inventaris aset lokal dari Figma untuk ketiga halaman. **Claim state:** `documented`.
- Kedua Markdown sumber masih untracked pada code repository saat dokumen ini dibuat. Source code commit di atas mengikat baseline repo, sedangkan isi kedua dokumen dirujuk sebagai berkas kerja yang diperiksa dan belum tercakup oleh commit tersebut.
- Tautan Google Slides dan Figma di dalam berkas sumber belum diperiksa langsung dalam penyusunan konteks ini. Klaim tentang isi sumber eksternal dibatasi pada laporan di dua berkas Markdown.

## Keputusan pengguna

| Keputusan | Sumber | Dampak |
| --- | --- | --- |
| Tahap ini menghasilkan halaman HTML/CSS, bukan prototipe Figma. | Pesan pengguna terbaru | Deliverable dan acceptance beralih ke website responsif yang dapat dibuka di browser; keputusan prototipe Figma pada v1 diganti. |
| Desain boleh bebas selama sesuai requirement misi. | Pesan pengguna | Warna, copy, tata letak, dan data contoh dalam `figma-requirements.md` menjadi referensi, bukan syarat penerimaan. |
| Context yang belum lengkap disimpan di supporting context. | Pesan pengguna | Gap, konflik, dan kandidat keputusan dicatat di dokumen ini, bukan sebagai placeholder di Project Context. |
| Tombol dan navigasi antarhalaman harus dapat diklik. | Klarifikasi pengguna | Deliverable dan pemeriksaan website mencakup respons klik serta perpindahan Login, Register, dan Beranda. |
| Gunakan peran Public dan Logged in untuk pengguna prototipe. | Klarifikasi pengguna | Aktor pada visi, alur, domain, dan acceptance dibedakan menurut keadaan akses. |
| Beranda dapat dilihat oleh Public dan Logged in, dengan header sesuai kondisi peran. | Klarifikasi pengguna berikutnya | Beranda memiliki dua keadaan; tombol Login dan Register pada keadaan Public membuka halaman masing-masing, sementara avatar box tampil pada keadaan Logged in. |

## Hasil pemeriksaan dan penalaran

| Pertanyaan | Bukti atau temuan | Dampak |
| --- | --- | --- |
| Apakah sumber desain menetapkan perilaku tombol? | `figma-requirements.md` mencatat beberapa klik tidak menghasilkan perpindahan frame; perilaku lain belum terverifikasi. | Perilaku website mengikuti klarifikasi pengguna; Figma tidak membuktikan alur autentikasi atau newsletter yang berfungsi. |
| Apakah field Jenis Kelamin wajib? | Hanya frame Register mobile pada laporan Figma yang memuatnya; misi slide tidak menyebutnya. | Tidak dimasukkan sebagai requirement Project Context; keputusan konsistensi layout masih dapat diambil saat desain. |
| Apa batas tahap ini? | Pengguna terbaru mengubah objective menjadi HTML/CSS; slide meminta website tiga halaman responsif. | Hasil yang ditinjau adalah halaman browser, bukan file Figma. Integrasi backend belum ditetapkan. |
| Apakah navigasi antar halaman harus dihubungkan dalam website? | Klarifikasi pengguna menetapkan navigasi dan tombol dapat diklik, meskipun contoh Figma yang dilaporkan belum menghubungkannya. | Kebutuhan interaksi browser tetap berlaku. |
| Bagaimana peran Public dan Logged in ditampilkan? | Klarifikasi pengguna menetapkan Beranda untuk kedua peran dan kondisi header masing-masing. | Beranda Public menjadi titik awal peninjauan; Beranda Logged in memperlihatkan avatar box. |

## Trace kebutuhan dan hasil

| ID | Pernyataan dan lokasi pada Project Context | Hubungan | Sumber dan claim state |
| --- | --- | --- | --- |
| OUT-01 | Pengalaman awal Public dan Logged in dapat digunakan serta ditinjau di browser — [Context](project-v2.md#context), [Visi Produk](project-v2.md#visi-produk) | DEL-01 | Pesan terbaru dan klarifikasi pengguna; `user-intent` |
| DEL-01 | Website HTML/CSS tiga halaman responsif dengan interaksi klik — [Success and Acceptance](project-v2.md#success-and-acceptance) | OUT-01 | Pesan terbaru dan klarifikasi pengguna serta slide; `user-intent` + `documented` |
| REQ-01 | Komponen Login — [Mengakses akun](project-v2.md#mengakses-akun) | DEL-01 | Slide 3; `documented` |
| REQ-02 | Komponen Register — [Mengakses akun](project-v2.md#mengakses-akun) | DEL-01 | Slide 3; `documented` |
| REQ-03 | Header, hero, kategori, kartu course, newsletter, footer pada Beranda — [Menjelajahi Beranda dan video course](project-v2.md#menjelajahi-beranda-dan-video-course), [Berlangganan newsletter](project-v2.md#berlangganan-newsletter) | DEL-01 | Slide 4; `documented` |
| REQ-04 | Konten tiga halaman tersedia pada desktop dan mobile — [Context](project-v2.md#context), [Success and Acceptance](project-v2.md#success-and-acceptance) | DEL-01 | Slide 3 dan pesan pengguna; `documented` + `user-intent` |
| REQ-05 | Tombol dan navigasi antarhalaman dapat diklik — [Mengakses akun](project-v2.md#mengakses-akun), [Success and Acceptance](project-v2.md#success-and-acceptance) | DEL-01 | Klarifikasi pengguna; `user-intent` |
| REQ-06 | Beranda tersedia untuk Public dan Logged in; header Public menyediakan tombol Login dan Register, header Logged in menampilkan avatar box — [Menjelajahi Beranda dan video course](project-v2.md#menjelajahi-beranda-dan-video-course) | DEL-01 | Klarifikasi pengguna berikutnya; `user-intent` |
| REQ-07 | Aset template Figma yang tersedia dipakai pada website — [Context](project-v2.md#context), [Success and Acceptance](project-v2.md#success-and-acceptance) | DEL-01 | `figma-requirements.md` dan inventaris aset; `documented` |
| SC-01 | Peninjau dapat memeriksa komponen wajib pada ketiga halaman di kedua ukuran browser — [Success and Acceptance](project-v2.md#success-and-acceptance) | OUT-01, REQ-01–REQ-04 | Turunan langsung dari misi; `inferred`, perlu konfirmasi sebagai dasar acceptance |
| SC-02 | Peninjau dapat mengklik navigasi dan mengamati respons tombol di browser — [Success and Acceptance](project-v2.md#success-and-acceptance) | OUT-01, REQ-05 | Klarifikasi pengguna; `user-intent` |
| SC-03 | Peninjau dapat membandingkan header Beranda Public dan Logged in serta membuka Login/Register dari header Public — [Success and Acceptance](project-v2.md#success-and-acceptance) | OUT-01, REQ-06 | Klarifikasi pengguna berikutnya; `user-intent` |

## Cakupan heading

| Heading | Penilaian | Gap atau langkah berikutnya |
| --- | --- | --- |
| Context | satisfied | Deliverable HTML/CSS dan peran Figma sebagai referensi jelas. |
| Stakeholders and Governance | partial | Peran dan akses Beranda jelas; pihak yang memutuskan penerimaan website belum ditetapkan. |
| Visi Produk | partial; to-confirm | Perjalanan Public dari Beranda melalui Login/Register jelas; hasil khusus tombol lain masih terbuka. |
| Definisi Domain | partial | Objek ditampilkan dalam UI; penyimpanan dan hubungan operasional belum ditetapkan untuk tahap ini. |
| Business Workflows | partial | Klik diwajibkan, tetapi hasil khusus untuk lupa password, Google, course, kategori, newsletter, dan avatar belum ditetapkan. |
| Success and Acceptance | partial | Dasar pemeriksaan ada; aturan penutupan review dan penanganan temuan belum disepakati. |

## Konfirmasi yang masih diperlukan

1. **Respons tiap kontrol:** apakah lupa password, Google, kategori, kartu course, newsletter, dan avatar cukup memberi umpan balik lokal di browser, atau ada hasil klik tertentu yang harus diperlihatkan? Klik wajib, tetapi tujuan beberapa kontrol belum bersumber.
2. **Batas fungsi form:** apakah alur masuk, daftar, dan newsletter cukup berupa simulasi di browser, atau perlu menyimpan serta mengirim data? Permintaan HTML/CSS menetapkan bentuk website, tetapi tidak menetapkan layanan backend.
3. **Penutupan review:** usulan pemeriksaan adalah membuka halaman pada desktop dan mobile, mencocokkan komponen misi dan aset template, membandingkan kedua kondisi header Beranda, serta mencoba setiap kontrol; kekurangan dalam komponen wajib diperbaiki atau secara eksplisit ditunda. Siapa yang mengambil keputusan akhir atas pengecualian dan apakah aturan ini sesuai?

## Pemicu peninjauan ulang

Perubahan pada misi tiga halaman, aturan akses Beranda dan tampilan header, hasil klik yang mengubah perjalanan utama, atau penambahan layanan backend akan mengubah cakupan dan dasar penerimaan.
