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

## Hasil pemeriksaan dan penalaran

| Pertanyaan | Bukti atau temuan | Dampak |
| --- | --- | --- |
| Apakah sumber desain menetapkan perilaku tombol? | `figma-requirements.md` mencatat beberapa klik tidak menghasilkan perpindahan frame; perilaku lain belum terverifikasi. | Prototipe tidak dapat dianggap sebagai bukti alur autentikasi atau newsletter yang berfungsi. |
| Apakah field Jenis Kelamin wajib? | Hanya frame Register mobile pada laporan Figma yang memuatnya; misi slide tidak menyebutnya. | Tidak dimasukkan sebagai requirement Project Context; keputusan konsistensi layout masih dapat diambil saat desain. |
| Apa batas tahap ini? | Pengguna menyebut prototipe UI Figma dulu. | Website MVP produksi pada slide diperlakukan sebagai arah produk berikutnya, bukan deliverable sekarang. |
| Apakah navigasi antar halaman harus dihubungkan dalam prototipe? | Slide meminta halaman dan tombol; laporan Figma tidak membuktikan transisi tombol. | Menjadi keputusan terbuka. |

## Trace kebutuhan dan hasil

| ID | Pernyataan dan lokasi pada Project Context | Hubungan | Sumber dan claim state |
| --- | --- | --- | --- |
| OUT-01 | Pengalaman awal customer dapat ditinjau sebelum pengembangan website — [Context](project-v1.md#context), [Visi Produk](project-v1.md#visi-produk) | DEL-01 | Pesan pengguna; `user-intent` |
| DEL-01 | Prototipe Figma tiga halaman versi desktop dan mobile — [Success and Acceptance](project-v1.md#success-and-acceptance) | OUT-01 | Pesan pengguna dan slide; `user-intent` + `documented` |
| REQ-01 | Komponen Login — [Meninjau akses akun](project-v1.md#meninjau-akses-akun) | DEL-01 | Slide 3; `documented` |
| REQ-02 | Komponen Register — [Meninjau akses akun](project-v1.md#meninjau-akses-akun) | DEL-01 | Slide 3; `documented` |
| REQ-03 | Header, hero, kategori, kartu course, newsletter, footer pada Beranda — [Menjelajahi Beranda dan video course](project-v1.md#menjelajahi-beranda-dan-video-course), [Meninjau ajakan newsletter](project-v1.md#meninjau-ajakan-newsletter) | DEL-01 | Slide 4; `documented` |
| REQ-04 | Konten tiga halaman tersedia pada desktop dan mobile — [Context](project-v1.md#context), [Success and Acceptance](project-v1.md#success-and-acceptance) | DEL-01 | Slide 3 dan pesan pengguna; `documented` + `user-intent` |
| SC-01 | Peninjau dapat memeriksa komponen wajib pada ketiga halaman di kedua ukuran — [Success and Acceptance](project-v1.md#success-and-acceptance) | OUT-01, REQ-01–REQ-04 | Turunan langsung dari misi; `inferred`, perlu konfirmasi sebagai dasar acceptance |

## Cakupan heading

| Heading | Penilaian | Gap atau langkah berikutnya |
| --- | --- | --- |
| Context | satisfied | Batas tahap prototipe jelas. |
| Stakeholders and Governance | partial | Pihak yang memutuskan penerimaan prototipe belum ditetapkan. |
| Visi Produk | partial; to-confirm | Urutan pengalaman dan batas interaksi prototipe perlu dikonfirmasi. |
| Definisi Domain | partial | Objek ditampilkan sebagai konsep UI; status dan hubungan operasional belum diperlukan pada tahap ini. |
| Business Workflows | partial | Perilaku tautan dan tombol dalam prototipe belum diputuskan. |
| Success and Acceptance | partial | Dasar pemeriksaan ada; aturan penutupan review dan penanganan temuan belum disepakati. |

## Konfirmasi yang masih diperlukan

1. **Kedalaman prototipe:** apakah frame Figma perlu menghubungkan Beranda, Login, dan Register serta interaksi dasar tombol/tab, atau cukup menampilkan keadaan visual setiap halaman? Ini menentukan hasil yang harus dapat didemonstrasikan saat review.
2. **Visi pengalaman:** apakah perjalanan customer dalam [Visi Produk](project-v1.md#visi-produk) tepat untuk tahap ini, termasuk batas bahwa autentikasi, pemilihan course, dan newsletter hanya ditampilkan? Koreksi diperlukan bila ada alur atau hasil penting yang harus masuk prototipe.
3. **Penutupan review:** usulan pemeriksaan adalah mencocokkan prototipe desktop dan mobile dengan komponen misi; kekurangan dalam komponen wajib diperbaiki atau secara eksplisit ditunda, sedangkan permintaan fitur baru dinilai sebagai perubahan cakupan. Siapa yang mengambil keputusan akhir atas pengecualian dan apakah aturan ini sesuai?

## Pemicu peninjauan ulang

Perubahan pada misi tiga halaman, keputusan bahwa prototipe harus mendemonstrasikan perilaku tertentu, atau perpindahan deliverable dari Figma ke website berfungsi akan mengubah cakupan dan dasar penerimaan.
