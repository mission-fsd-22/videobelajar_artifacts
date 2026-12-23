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
| CSP lokal (M4) | Header CSP dikirim oleh server HTTP lokal pada tiga HTML route; katalog, aset, filter, form, dan navigasi tetap bekerja tanpa pelanggaran tak terduga | Header mentah per route, teks policy, log pelanggaran browser, skenario positif/negatif desktop/mobile pada source commit M4 | Perbaiki `WP-09`/`WP-10` dan ulangi; jangan klaim aktivasi produksi tanpa pemeriksaan host |

Tidak ada kebutuhan migrasi, API eksternal, monitoring produksi, atau rollback deployment pada tahap ini. Risiko perubahan UI ditangani dengan menjalankan ulang pemeriksaan terdampak. Screenshot tidak otomatis memutuskan kesesuaian visual; perbedaan kecil mengikuti aturan review Project v4.

M4 menambahkan verifikasi header pada server lokal. Jalur produksi masih belum dipilih, sehingga hasil M4 lokal tidak menjadi bukti deployment produksi. Penyimpanan password demo di browser tetap batas risiko D-03 dan tidak berubah menjadi auth nyata karena CSP.

## Readiness board

| Area | Status | Dasar |
| --- | --- | --- |
| Target produk dan outcome | complete | Instruksi JSON/filter dan acuan visual ada pada Project v4/Stack v2 |
| Project state dan preservation | complete untuk baseline M4 | Greenfield pada planning awal; kode M1–M3 kini ada dan menjadi baseline regresi M4 |
| Stack dan batas sistem | complete | Stack v2; HTTP satu origin, simulasi browser |
| Arsitektur dan keputusan | partial untuk M4 | D-02/D-03 tetap confirmed untuk demo; D-08 policy CSP proposed, host produksi belum dipilih |
| Milestone dan dependensi | complete untuk rencana M4 lokal | M1–M3 achieved; M4 `WP-09` → `WP-10` masih candidate |
| Data/integrasi/transisi | complete untuk demo lokal | `localStorage` tetap data demo menurut D-02/D-03; tidak ada backend/migrasi atau auth nyata |
| Bukti dan review | partial untuk M4 | [M1](../../checkpoints/M1-CLOSURE-001.md), [M2](../../checkpoints/M2-CLOSURE-001.md), dan [M3](../../checkpoints/M3-CLOSURE-001.md) achieved; bukti header dan regresi M4 belum ada |

**Implementation Context status:** M1–M3 `achieved` pada closure masing-masing; M4 `planned` untuk CSP lokal. Project v4 dan Stack v2 tetap menjadi sumber keputusan demo browser, JSON/filter, acuan visual, dan Jenis Kelamin. **Ticket-generation readiness:** `WP-09`/`WP-10` adalah kandidat M4 yang dapat dikembangkan menjadi tiket setelah policy dan bukti yang diwajibkan di M4 dirinci; aktivasi produksi menunggu target delivery yang dipilih.

## Approval-needed dan change triggers

- **D-02:** confirmed sebagai `user-intent`: `localStorage` mempertahankan data Register dan state demo antar restart browser; pengujian mereset lewat browser context terisolasi. Perubahan kebijakan ini memicu penilaian ulang tiket M2/M3.
- **D-05:** Project v4 dan Stack v2 kini mewajibkan fixture JSON/filter tab dan menilai pemuatan pada origin yang sama. Perubahan struktur JSON kelak memicu penilaian ulang kontrak.
- **D-06:** Project v4 memakai enam screenshot acuan sebagai dasar visual; ukuran viewport/frame asli belum semuanya dibuktikan. Bukti tampilan M1 tercatat pada closure, sedangkan perbandingan lintas halaman tetap gerbang M3. Untuk Beranda Public, header desktop memakai Login/Register, sedangkan menu header mobile memuat dua pilihan tersebut.
- **D-07:** Project v4 memuat field Jenis Kelamin pada Register desktop/mobile dengan pilihan Wanita/Pria dan data demo saat submit. Screenshot desktop tidak menampilkan field itu, sehingga penambahannya adalah pengecualian visual yang disetujui pengguna.
- Bila Project Context menambah akun nyata, perilaku kontrol deferred, atau layanan eksternal, revisi Project dan Stack Context, lalu nilai ulang arsitektur, paket, dan status `stale`.
- Bila antarmuka M1 berubah dari hasil yang disetujui, nilai ulang dependensi dan gerbang sebelum tiket M2.
- Bila bukti M3 gagal, milestone berstatus `revisiting` dan temuan kembali ke paket terkait; status `achieved` hanya setelah gerbang dan keputusan review terpenuhi.
