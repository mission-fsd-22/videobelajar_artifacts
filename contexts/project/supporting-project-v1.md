# Supporting Project Context — Prototipe UI videobelajar

Pasangan dokumen: [Project Context v1](project-v1.md)

| Metadata | Nilai |
| --- | --- |
| Revisi dokumen | v1 |
| Format | create-project-context@v3 |
| Status | needs-review |
| Code repository | `https://github.com/mission-fsd-22/videobelajar.git` |
| Source code commit | `e981749b693d7de50be2c0c57db37d5e34d5e23b` |

## Sumber dan batas bukti

- Instruksi pengguna pada percakapan ini: buat Project Context dari dua file yang disebut; tahap ini cukup prototipe UI Figma; desain bebas selama memenuhi misi; simpan konteks yang belum lengkap di supporting context. **Claim state:** `user-intent`.
- Klarifikasi pengguna: tombol dan navigasi antarhalaman harus dapat diklik; istilah peran yang dipakai adalah **Public** dan **Logged in**. **Claim state:** `user-intent`.
- `C:\Workspace\videobelajar\slide-2-4-mission-card-3.md`: misi tiga halaman responsif dan komponen wajibnya. **Claim state:** `documented`.
- `C:\Workspace\videobelajar\figma-requirements.md`: hasil pemeriksaan contoh desain Figma, termasuk frame desktop/mobile, detail visual, dan keterbatasan interaksi yang diamati. **Claim state:** `documented`; contoh tersebut bukan keputusan desain yang mengikat.
- Kedua Markdown sumber masih untracked pada code repository saat dokumen ini dibuat. Source code commit di atas mengikat baseline repo, sedangkan isi kedua dokumen dirujuk sebagai berkas kerja yang diperiksa dan belum tercakup oleh commit tersebut.
- Tautan Google Slides dan Figma di dalam berkas sumber belum diperiksa langsung dalam penyusunan konteks ini. Klaim tentang isi sumber eksternal dibatasi pada laporan di dua berkas Markdown.

## Keputusan pengguna

| Keputusan | Sumber | Dampak |
| --- | --- | --- |
| Tahap sekarang cukup menghasilkan prototipe UI di Figma. | Pesan pengguna | Deliverable dan acceptance dibatasi pada rancangan yang dapat ditinjau, bukan website yang berfungsi. |
| Desain boleh bebas selama sesuai requirement misi. | Pesan pengguna | Warna, copy, tata letak, dan data contoh dalam `figma-requirements.md` menjadi referensi, bukan syarat penerimaan. |
| Context yang belum lengkap disimpan di supporting context. | Pesan pengguna | Gap, konflik, dan kandidat keputusan dicatat di dokumen ini, bukan sebagai placeholder di Project Context. |
| Tombol dan navigasi antarhalaman harus dapat diklik. | Klarifikasi pengguna | Deliverable dan pemeriksaan prototipe mencakup respons klik serta perpindahan Login, Register, dan Beranda. |
| Gunakan peran Public dan Logged in untuk pengguna prototipe. | Klarifikasi pengguna | Aktor pada visi, alur, domain, dan acceptance dibedakan menurut keadaan akses. |

## Hasil pemeriksaan dan penalaran

| Pertanyaan | Bukti atau temuan | Dampak |
| --- | --- | --- |
| Apakah sumber desain menetapkan perilaku tombol? | `figma-requirements.md` mencatat beberapa klik tidak menghasilkan perpindahan frame; perilaku lain belum terverifikasi. | Prototipe tidak dapat dianggap sebagai bukti alur autentikasi atau newsletter yang berfungsi. |
| Apakah field Jenis Kelamin wajib? | Hanya frame Register mobile pada laporan Figma yang memuatnya; misi slide tidak menyebutnya. | Tidak dimasukkan sebagai requirement Project Context; keputusan konsistensi layout masih dapat diambil saat desain. |
| Apa batas tahap ini? | Pengguna menyebut prototipe UI Figma dulu. | Website MVP produksi pada slide diperlakukan sebagai arah produk berikutnya, bukan deliverable sekarang. |
| Apakah navigasi antar halaman harus dihubungkan dalam prototipe? | Klarifikasi pengguna menetapkan navigasi dan tombol dapat diklik, meskipun contoh Figma yang dilaporkan belum menghubungkannya. | Kebutuhan interaksi prototipe kini eksplisit. |
| Bagaimana peran Public dan Logged in ditampilkan? | Istilah peran berasal dari klarifikasi pengguna; laporan Figma memperlihatkan avatar pada Beranda. | Draft memakai Login/Register sebagai titik Public dan Beranda sebagai contoh Logged in. Aturan akses Beranda oleh Public belum ditetapkan. |

## Trace kebutuhan dan hasil

| ID | Pernyataan dan lokasi pada Project Context | Hubungan | Sumber dan claim state |
| --- | --- | --- | --- |
| OUT-01 | Pengalaman awal Public dan Logged in dapat ditinjau sebelum pengembangan website — [Context](project-v1.md#context), [Visi Produk](project-v1.md#visi-produk) | DEL-01 | Pesan dan klarifikasi pengguna; `user-intent` |
| DEL-01 | Prototipe Figma tiga halaman versi desktop dan mobile dengan interaksi klik — [Success and Acceptance](project-v1.md#success-and-acceptance) | OUT-01 | Pesan dan klarifikasi pengguna serta slide; `user-intent` + `documented` |
| REQ-01 | Komponen Login — [Meninjau akses akun](project-v1.md#meninjau-akses-akun) | DEL-01 | Slide 3; `documented` |
| REQ-02 | Komponen Register — [Meninjau akses akun](project-v1.md#meninjau-akses-akun) | DEL-01 | Slide 3; `documented` |
| REQ-03 | Header, hero, kategori, kartu course, newsletter, footer pada Beranda — [Menjelajahi Beranda dan video course](project-v1.md#menjelajahi-beranda-dan-video-course), [Meninjau ajakan newsletter](project-v1.md#meninjau-ajakan-newsletter) | DEL-01 | Slide 4; `documented` |
| REQ-04 | Konten tiga halaman tersedia pada desktop dan mobile — [Context](project-v1.md#context), [Success and Acceptance](project-v1.md#success-and-acceptance) | DEL-01 | Slide 3 dan pesan pengguna; `documented` + `user-intent` |
| REQ-05 | Tombol dan navigasi antarhalaman dapat diklik — [Meninjau akses akun](project-v1.md#meninjau-akses-akun), [Success and Acceptance](project-v1.md#success-and-acceptance) | DEL-01 | Klarifikasi pengguna; `user-intent` |
| SC-01 | Peninjau dapat memeriksa komponen wajib pada ketiga halaman di kedua ukuran — [Success and Acceptance](project-v1.md#success-and-acceptance) | OUT-01, REQ-01–REQ-04 | Turunan langsung dari misi; `inferred`, perlu konfirmasi sebagai dasar acceptance |
| SC-02 | Peninjau dapat mengklik navigasi dan mengamati respons tombol — [Success and Acceptance](project-v1.md#success-and-acceptance) | OUT-01, REQ-05 | Klarifikasi pengguna; `user-intent` |

## Cakupan heading

| Heading | Penilaian | Gap atau langkah berikutnya |
| --- | --- | --- |
| Context | satisfied | Batas tahap prototipe jelas. |
| Stakeholders and Governance | partial | Peran Public dan Logged in jelas sebagai label; aturan akses Beranda oleh Public dan pihak yang memutuskan penerimaan prototipe belum ditetapkan. |
| Visi Produk | partial; to-confirm | Simulasi dari Public menuju Beranda Logged in perlu konfirmasi. |
| Definisi Domain | partial | Objek ditampilkan sebagai konsep UI; status dan hubungan operasional belum diperlukan pada tahap ini. |
| Business Workflows | partial | Klik diwajibkan, tetapi hasil khusus untuk lupa password, Google, course, kategori, newsletter, dan avatar belum ditetapkan. |
| Success and Acceptance | partial | Dasar pemeriksaan ada; aturan penutupan review dan penanganan temuan belum disepakati. |

## Konfirmasi yang masih diperlukan

1. **Batas akses dan visi:** apakah Public boleh membuka Beranda sebelum masuk, atau Beranda pada prototipe hanya tampil sebagai keadaan Logged in setelah simulasi masuk/daftar? Konfirmasi ini menentukan alur awal, avatar, dan navigasi utama.
2. **Respons tiap kontrol:** apakah lupa password, Google, kategori, kartu course, newsletter, dan avatar cukup memberi umpan balik lokal dalam prototipe, atau ada hasil klik tertentu yang harus diperlihatkan? Klik wajib, tetapi tujuan beberapa kontrol belum bersumber.
3. **Penutupan review:** usulan pemeriksaan adalah mencocokkan prototipe desktop dan mobile dengan komponen misi serta mencoba setiap kontrol; kekurangan dalam komponen wajib diperbaiki atau secara eksplisit ditunda, sedangkan permintaan fitur baru dinilai sebagai perubahan cakupan. Siapa yang mengambil keputusan akhir atas pengecualian dan apakah aturan ini sesuai?

## Pemicu peninjauan ulang

Perubahan pada misi tiga halaman, keputusan atas batas peran dan hasil klik yang mengubah perjalanan utama, atau perpindahan deliverable dari Figma ke website berfungsi akan mengubah cakupan dan dasar penerimaan.
