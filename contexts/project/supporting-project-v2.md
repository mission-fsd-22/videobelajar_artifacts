# Supporting Project Context — Website HTML/CSS videobelajar

Pasangan dokumen: [Project Context v2](project-v2.md)

| Metadata | Nilai |
| --- | --- |
| Revisi dokumen | v2 |
| Format | create-project-context@v3 |
| Status | needs-review |
| Code repository | `https://github.com/mission-fsd-22/videobelajar.git` |
| Source code commit | `fd0b0f9630c267b9abf80c7fdfbdc6cebdf87842` |

## Sumber dan batas bukti

- Instruksi pengguna pada percakapan ini: buat Project Context dari dua file yang disebut; tahap ini cukup prototipe UI Figma; desain bebas selama memenuhi misi; simpan konteks yang belum lengkap di supporting context. **Claim state:** `user-intent`.
- Klarifikasi pengguna: tombol dan navigasi antarhalaman harus dapat diklik; istilah peran yang dipakai adalah **Public** dan **Logged in**. **Claim state:** `user-intent`.
- Klarifikasi pengguna berikutnya: Beranda tersedia untuk Public dan Logged in; header Public menampilkan tombol Login dan Register sebagai transisi, sedangkan header Logged in menampilkan avatar box. **Claim state:** `user-intent`.
- Instruksi pengguna terbaru: objective proyek adalah membuat HTML/CSS, bukan membuat Figma. Instruksi ini mengganti keputusan deliverable prototipe Figma pada v1. **Claim state:** `user-intent`.
- Klarifikasi pengguna pada review ini: form cukup divalidasi, tombol mengarah ke halaman yang akan ditentukan, dan tidak ada data yang disimpan pada tahap ini. Tampilan akan diperiksa secara visual terhadap template Figma; Playwright dapat digunakan nanti. **Claim state:** `user-intent`.
- `C:\Workspace\videobelajar\docs\requirement\slide-2-4-mission-card-3.md`: misi tiga halaman responsif dan komponen wajibnya. **Claim state:** `documented`.
- `C:\Workspace\videobelajar\docs\requirement\figma-requirements.md`: hasil pemeriksaan contoh desain Figma, termasuk frame desktop/mobile, detail visual, dan keterbatasan interaksi yang diamati. **Claim state:** `documented`; desain menjadi referensi implementasi.
- `C:\Workspace\videobelajar\assets\asset-inventory.md`: inventaris aset lokal dari Figma untuk ketiga halaman. **Claim state:** `documented`.
- Kedua Markdown sumber dan seluruh aset lokal sudah tercakup dalam source code commit di atas. Pada revisi v1, dokumen sumber masih berupa berkas kerja yang belum di-commit; pengikatan sumber v2 diperbarui setelah commit fase init proyek.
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
| Form hanya memerlukan validasi dan navigasi; data belum disimpan. | Klarifikasi pengguna pada review ini | Alur form tidak memerlukan penyimpanan atau pengiriman data. Halaman tujuan setelah tombol ditekan masih perlu ditentukan. |
| Tujuan setelah Login/Register belum ditentukan. | Klarifikasi pengguna pada review ini | Pernyataan sebelumnya tentang transisi langsung ke Beranda Logged in tidak lagi dipakai sebagai tujuan tombol yang sudah disetujui; keberadaan Beranda Logged in tetap berlaku. |
| Hasil website diperiksa secara visual terhadap template Figma; Playwright dapat dipakai nanti. | Klarifikasi pengguna pada review ini | Perbandingan visual desktop/mobile menjadi bukti review; penggunaan Playwright adalah opsi alat pemeriksaan, bukan syarat implementasi. |

## Hasil pemeriksaan dan penalaran

| Pertanyaan | Bukti atau temuan | Dampak |
| --- | --- | --- |
| Apakah sumber desain menetapkan perilaku tombol? | `figma-requirements.md` mencatat beberapa klik tidak menghasilkan perpindahan frame; perilaku lain belum terverifikasi. | Perilaku website mengikuti klarifikasi pengguna; Figma tidak membuktikan alur autentikasi atau newsletter yang berfungsi. |
| Apakah field Jenis Kelamin wajib? | Hanya frame Register mobile pada laporan Figma yang memuatnya; misi slide tidak menyebutnya. | Tidak dimasukkan sebagai requirement Project Context; keputusan konsistensi layout masih dapat diambil saat desain. |
| Apa batas tahap ini? | Pengguna terbaru mengubah objective menjadi HTML/CSS; slide meminta website tiga halaman responsif. | Hasil yang ditinjau adalah halaman browser, bukan file Figma. Integrasi backend belum ditetapkan. |
| Apakah navigasi antar halaman harus dihubungkan dalam website? | Klarifikasi pengguna menetapkan navigasi dan tombol dapat diklik, meskipun contoh Figma yang dilaporkan belum menghubungkannya. | Kebutuhan interaksi browser tetap berlaku. |
| Bagaimana peran Public dan Logged in ditampilkan? | Klarifikasi pengguna menetapkan Beranda untuk kedua peran dan kondisi header masing-masing. | Beranda Public menjadi titik awal peninjauan; Beranda Logged in memperlihatkan avatar box. |
| Sejauh mana form harus berfungsi? | Klarifikasi pengguna membatasi tahap ini pada validasi dan navigasi tanpa penyimpanan data. | Batas backend terjawab; tujuan tiap tombol belum diputuskan. |
| Bagaimana tampilan diperiksa? | Klarifikasi pengguna menetapkan perbandingan visual dengan template Figma dan menyebut Playwright sebagai alat yang dapat dipakai nanti. | Bukti visual desktop/mobile masuk dasar review; toleransi perbedaan dan keputusan penutupan review belum ditetapkan. |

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
| REQ-08 | Form divalidasi di browser, tombol mengarah ke halaman tujuan, dan data tidak disimpan — [Context](project-v2.md#context), [Mengakses akun](project-v2.md#mengakses-akun), [Berlangganan newsletter](project-v2.md#berlangganan-newsletter) | DEL-01 | Klarifikasi review pengguna; `user-intent` |
| SC-01 | Peninjau dapat memeriksa komponen wajib pada ketiga halaman di kedua ukuran browser dan membandingkan tampilan dengan template Figma — [Success and Acceptance](project-v2.md#success-and-acceptance) | OUT-01, REQ-01–REQ-04 | Misi dan klarifikasi review pengguna; `documented` + `user-intent` |
| SC-02 | Peninjau dapat mengklik navigasi dan mengamati respons tombol di browser — [Success and Acceptance](project-v2.md#success-and-acceptance) | OUT-01, REQ-05 | Klarifikasi pengguna; `user-intent` |
| SC-03 | Peninjau dapat membandingkan header Beranda Public dan Logged in serta membuka Login/Register dari header Public — [Success and Acceptance](project-v2.md#success-and-acceptance) | OUT-01, REQ-06 | Klarifikasi pengguna berikutnya; `user-intent` |

## Cakupan heading

| Heading | Penilaian | Gap atau langkah berikutnya |
| --- | --- | --- |
| Context | satisfied | Deliverable HTML/CSS dan peran Figma sebagai referensi jelas. |
| Stakeholders and Governance | partial | Peran dan akses Beranda jelas; pihak yang memutuskan penerimaan website belum ditetapkan. |
| Visi Produk | partial; to-confirm | Perjalanan Public dari Beranda melalui Login/Register jelas; halaman tujuan setelah validasi dan hasil tombol lain masih terbuka. |
| Definisi Domain | partial | Objek ditampilkan dalam UI; penyimpanan dan hubungan operasional belum ditetapkan untuk tahap ini. |
| Business Workflows | partial | Validasi form dan navigasi tanpa penyimpanan telah ditetapkan; tujuan tombol dan hasil khusus untuk lupa password, Google, course, kategori, newsletter, dan avatar belum ditetapkan. |
| Success and Acceptance | partial | Perbandingan visual terhadap template Figma telah ditetapkan; toleransi perbedaan, aturan penutupan review, dan penanganan temuan belum disepakati. |

## Konfirmasi yang masih diperlukan

1. **Tujuan navigasi dan respons kontrol:** ke halaman mana tombol valid pada Login, Register, dan newsletter mengarah? Untuk lupa password, Google, kategori, kartu course, dan avatar, apakah klik membuka tujuan tertentu atau cukup memberi perubahan yang terlihat di browser? Contoh perubahan lokal adalah pesan, pemilihan kategori aktif, atau pesan validasi; contoh ini belum menjadi keputusan produk.
2. **Penutupan review:** perbandingan visual desktop/mobile dengan template Figma telah disepakati dan Playwright dapat digunakan. Seberapa dekat tampilan harus mengikuti template, siapa yang menyetujui hasil akhir, dan bagaimana temuan dalam cakupan atau pengecualian ditangani? Kandidat aturan: kekurangan komponen wajib diperbaiki sebelum review ditutup, sedangkan permintaan baru dicatat terpisah.

## Pemicu peninjauan ulang

Perubahan pada misi tiga halaman, aturan akses Beranda dan tampilan header, hasil klik yang mengubah perjalanan utama, atau penambahan layanan backend akan mengubah cakupan dan dasar penerimaan.
