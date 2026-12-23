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

Tidak ada kebutuhan migrasi, API eksternal, monitoring produksi, atau rollback deployment pada tahap ini. Risiko perubahan UI ditangani dengan menjalankan ulang pemeriksaan terdampak. Screenshot tidak otomatis memutuskan kesesuaian visual; perbedaan kecil mengikuti aturan review Project v3.

## Readiness board

| Area | Status | Dasar |
| --- | --- | --- |
| Target produk dan outcome | conflicted | Instruksi JSON/filter terbaru mengganti batas kategori pada Project v3/Stack v1 |
| Project state dan preservation | complete | Greenfield; tidak ada aplikasi live pada source commit |
| Stack dan batas sistem | complete | Stack v1; HTTP satu origin, simulasi browser |
| Arsitektur dan keputusan | partial | D-02 proposed; D-05 baru perlu direkonsiliasi ke Project/Stack Context |
| Milestone dan dependensi | partial | M1–M3, `WP-01`–`WP-08`; peta baru menunggu penyegaran sumber |
| Data/integrasi/transisi | partial | Kebijakan umur/reset data menunggu D-02; tidak ada backend/migrasi |
| Bukti dan review | partial | Enam screenshot acuan telah tersedia dan diperiksa; hasil website serta keputusan review belum ada |

**Implementation Context status: `needs-review`** karena instruksi JSON/filter terbaru belum tercermin pada Project v3 dan Stack v1. Ini bukan klaim bahwa website sudah diimplementasikan. **Ticket-generation readiness:** M1 `not-ready` sebagai satu milestone sampai Project/Stack Context disegarkan; `WP-01`/`WP-02` tetap kandidat stabil, sedangkan `WP-07`/`WP-08` memiliki detail yang perlu dibakukan pada konteks sumber. M2 `not-ready` sampai D-02 dikunci dan keluaran antarmuka M1 tersedia; M3 `not-ready` sampai alur yang akan diuji tersedia dan versi lingkungan pemeriksaan aktual dicatat.

## Approval-needed dan change triggers

- **D-02:** putuskan umur/reset data dan state demo sebelum tiket `WP-03`/`WP-04`. Usulan `localStorage` dengan reset browser context saat pengujian selaras dengan Stack v1. Menunda keputusan aman selama M1; M2 tetap `not-ready` untuk pembuatan tiket.
- **D-05:** perbarui Project Context untuk mewajibkan fixture JSON dan filter tab, lalu Stack Context untuk menilai pemuatan JSON pada origin yang sama. Sampai keduanya aktif, jangan hasilkan tiket filter dari peta ini.
- **D-06:** perbarui Project Context agar instruksi visual source-faithful mengganti keputusan desain bebas. Enam screenshot acuan sudah tersedia; ukuran viewport/frame asli belum semuanya dibuktikan dan hasil website belum ada. Untuk Beranda Public, header desktop memakai Login/Register, sedangkan menu header mobile memuat dua pilihan tersebut.
- **D-07:** perbarui Project Context untuk field Jenis Kelamin pada Register desktop/mobile dengan pilihan Wanita/Pria dan data demo saat submit. Screenshot desktop tidak menampilkan field itu, sehingga penambahannya adalah pengecualian visual yang disetujui pengguna.
- Bila Project Context menambah akun nyata, perilaku kontrol deferred, atau layanan eksternal, revisi Project dan Stack Context, lalu nilai ulang arsitektur, paket, dan status `stale`.
- Bila source code aplikasi muncul atau antarmuka M1 berbeda dari rencana, perbarui klasifikasi project state, dependensi, dan gerbang sebelum tiket M2.
- Bila bukti M3 gagal, milestone berstatus `revisiting` dan temuan kembali ke paket terkait; status `achieved` hanya setelah gerbang dan keputusan review terpenuhi.
