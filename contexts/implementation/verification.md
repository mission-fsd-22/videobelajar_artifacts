# Verifikasi lintas milestone dan readiness

## Gerbang verifikasi

| Concern | Pemeriksaan | Bukti minimum | Bila gagal |
| --- | --- | --- | --- |
| Produk/navigasi | Beranda Public membuka Login/Register; kedua halaman saling terhubung | Alur browser dan tautan tujuan | Perbaiki `WP-01`/`WP-02` sebelum M2 |
| Course/filter | Tab dan card dirender dari satu JSON; `courses[].kategori` merujuk `categories[].id`; tiap tab menampilkan kategori yang cocok; Semua Kelas menampilkan seluruh card | Validasi referensi ID/aset pada fixture dan hasil tab desktop/mobile | Perbaiki `WP-07`/`WP-08` sebelum bukti akhir |
| Form/state | Register menampilkan Jenis Kelamin Wanita/Pria pada desktop/mobile dan menyimpan pilihan saat sukses; validasi sukses menyimpan data demo dan menampilkan teks tepat; gagal tidak sukses; Login cocok/tidak cocok mengubah state secara tepat | Hasil positif/negatif, pilihan dua opsi, screenshot form/header, pemeriksaan reload sesuai D-02 | Kembali ke `WP-02`/`WP-03`/`WP-04` |
| Visual/responsif | Tiga halaman desktop/mobile dan dua keadaan header dibandingkan enam screenshot acuan pengguna sesuai [aturan visual](visual-rules.md); aset lokal dan urutan card pada slot yang tepat | Manifest gambar acuan, screenshot website dengan viewport/browser/source commit, dan catatan selisih; chrome Safari dikecualikan | Perbaiki dalam `WP-06`, uji ulang |
| Data/privasi | Hanya data contoh dipakai; penolakan storage tidak memicu sukses palsu | Skenario gagal storage dan catatan data uji | Perbaiki `WP-03`; jangan mengklaim auth nyata |
| Operasi lokal | Halaman dan aset dibuka pada satu origin HTTP; Playwright menjalankan alur dari origin itu | URL dasar, versi Node/Playwright/browser, hasil run | Perbaiki penyajian/lingkungan lalu ulangi |
| Batas scope | Kontrol deferred terlihat sesuai requirement tetapi tidak dinilai sebagai alur aktif | Catatan review yang mengecualikan perilaku deferred | Revisi penilaian; fungsi baru memerlukan Project Context baru |

Tidak ada kebutuhan migrasi, API eksternal, monitoring produksi, atau rollback deployment pada tahap ini. Risiko perubahan UI ditangani dengan menjalankan ulang pemeriksaan terdampak. Screenshot tidak otomatis memutuskan kesesuaian visual; perbedaan kecil mengikuti aturan review Project v4.

## Readiness board

| Area | Status | Dasar |
| --- | --- | --- |
| Target produk dan outcome | complete | Instruksi JSON/filter dan acuan visual ada pada Project v4/Stack v2 |
| Project state dan preservation | complete | Greenfield; tidak ada aplikasi live pada source commit |
| Stack dan batas sistem | complete | Stack v2; HTTP satu origin, simulasi browser |
| Arsitektur dan keputusan | complete untuk M2 | D-02 confirmed untuk M2; D-05–D-07 sudah direkonsiliasi |
| Milestone dan dependensi | complete untuk M1 dan M2 | M1–M3, `WP-01`–`WP-08`; M2 `WP-03`/`WP-04` approved dan alur tersedia untuk M3 |
| Data/integrasi/transisi | complete untuk perencanaan M2 | `localStorage` lintas restart browser dan reset browser context terisolasi menurut D-02; tidak ada backend/migrasi |
| Bukti dan review | partial | Bukti dan keputusan [M1](../../checkpoints/M1-CLOSURE-001.md) dan [M2](../../checkpoints/M2-CLOSURE-001.md) tercatat; review lintas halaman dan penerimaan akhir tetap gerbang M3 |

**Implementation Context status:** M1 dan M2 `achieved` pada [M1 closure](../../checkpoints/M1-CLOSURE-001.md) dan [M2 closure](../../checkpoints/M2-CLOSURE-001.md). Project v4 dan Stack v2 tetap menjadi sumber keputusan JSON/filter, acuan visual, dan Jenis Kelamin. **Ticket-generation readiness:** M3 `ready` untuk `WP-05`/`WP-06`; alur M2 yang akan diuji tersedia dan bukti M2 mencatat origin, browser, serta code commit. Bukti akhir dan penerimaan produk tetap gerbang M3.

## Approval-needed dan change triggers

- **D-02:** confirmed sebagai `user-intent`: `localStorage` mempertahankan data Register dan state demo antar restart browser; pengujian mereset lewat browser context terisolasi. Perubahan kebijakan ini memicu penilaian ulang tiket M2/M3.
- **D-05:** Project v4 dan Stack v2 kini mewajibkan fixture JSON/filter tab dan menilai pemuatan pada origin yang sama. Perubahan struktur JSON kelak memicu penilaian ulang kontrak.
- **D-06:** Project v4 memakai enam screenshot acuan sebagai dasar visual; ukuran viewport/frame asli belum semuanya dibuktikan. Bukti tampilan M1 tercatat pada closure, sedangkan perbandingan lintas halaman tetap gerbang M3. Untuk Beranda Public, header desktop memakai Login/Register, sedangkan menu header mobile memuat dua pilihan tersebut.
- **D-07:** Project v4 memuat field Jenis Kelamin pada Register desktop/mobile dengan pilihan Wanita/Pria dan data demo saat submit. Screenshot desktop tidak menampilkan field itu, sehingga penambahannya adalah pengecualian visual yang disetujui pengguna.
- Bila Project Context menambah akun nyata, perilaku kontrol deferred, atau layanan eksternal, revisi Project dan Stack Context, lalu nilai ulang arsitektur, paket, dan status `stale`.
- Bila antarmuka M1 berubah dari hasil yang disetujui, nilai ulang dependensi dan gerbang sebelum tiket M2.
- Bila bukti M3 gagal, milestone berstatus `revisiting` dan temuan kembali ke paket terkait; status `achieved` hanya setelah gerbang dan keputusan review terpenuhi.
