# M1 — Beranda Public dan halaman akses akun

**Status:** `achieved` on code commit `8d253d6b90a7ff96a1ca0531fb10779734caa4de`; [closure decision](../../../checkpoints/M1-CLOSURE-001.md). **Trace:** `OUT-01`, `DEL-01`, `REQ-01`–`REQ-07`, `REQ-11`–`REQ-14`, `SC-02` → M1 → `WP-01`/`WP-02`/`WP-07`/`WP-08` → pemeriksaan tampilan, navigasi, dan filter. Tanpa M1, pengguna belum dapat melihat website, mencapai form akun, atau menelusuri course berdasarkan kategori.

**Entry:** Project v4 dan Stack v2 aktif; aset lokal tersedia; source commit dicatat di [index](../index.md). Tidak ada code atau data live untuk dipertahankan. `WP-01` dan `WP-02` dapat berjalan paralel karena hanya bertemu pada tautan navigasi yang ditetapkan Project Context. Tentukan target tautan secara konsisten saat integrasi.

**Outcome:** Beranda Public serta halaman Login/Register terbuka di desktop/mobile dengan komponen dan aset wajib, mengikuti [aturan visual Figma](../visual-rules.md). Satu fixture `data/course-catalog.json` pada repo kode menjadi master kategori sekaligus sumber course card. Tab dihasilkan dari `categories`; setiap card dihasilkan dari `courses` dan field `kategori` merujuk `categories.id`. Klik tab kategori menampilkan card yang cocok dan menyembunyikan yang lain; “Semua Kelas” menampilkan seluruh card menurut urutan desktop/mobile yang terlihat pada screenshot. Header Beranda Public menampilkan Login/Register menggantikan avatar desktop; pada mobile ikon menu membuka dua pilihan itu. Login/Register saling terhubung. Form belum menyimpan atau mencocokkan data di milestone ini. Perilaku dropdown hover tetap ditunda.

**Penelitian/keputusan:** periksa kecocokan aset melalui `assets/asset-inventory.md` pada repo kode dan baca nilai layer/CSS snippet Figma saat akses tersedia. Nilai CSS yang belum diperiksa tidak diklaim berasal dari Figma. Tidak ada keputusan stack baru. Viewport mengikuti ukuran frame sumber yang sudah dibuktikan; breakpoint di antaranya ditetapkan agar konten tetap terbaca. Bila frame dan Project v4 bertentangan pada field atau perilaku, catat konflik tanpa menambah scope diam-diam.

**Gerbang dan handoff:** buka ketiga halaman dari satu origin, periksa komponen wajib, pasangan aset Figma, keterbacaan desktop/mobile, tombol Public pada desktop, akses Login/Register melalui menu mobile, dan hasil filter setiap tab. Pastikan card berasal dari JSON, “Semua Kelas” memulihkan seluruh daftar dalam urutan masing-masing viewport, dan kegagalan memuat JSON tidak menampilkan daftar menyesatkan. Enam screenshot acuan sudah tersedia; komparasi penuh tetap menjadi gerbang M3. Jika gagal, perbaiki paket terkait sebelum M2 bergantung pada antarmukanya. Handoff: DOM/form, navigasi, slot header untuk `WP-03`/`WP-04`, serta koleksi card/filter untuk `WP-05`. Risiko utama adalah kategori JSON tidak cocok dengan label tab, aset salah, konten terpotong, atau tautan tidak konsisten; perubahan mudah dibalik sebelum state akun ditambahkan.

## Execution-planning map

### WP-01 — Beranda Public responsif

- **Trace/outcome:** `OUT-01`, `DEL-01`, `REQ-03`–`REQ-07`, `REQ-11`, `SC-02` → M1 → `WP-01` → screenshot/inspeksi Beranda Public dan navigasi header.
- **Scope:** header berlogo dengan Login/Register menggantikan avatar pada desktop Public, ikon menu mobile dengan pilihan Login/Register, hero, wadah tab dan card course, newsletter form yang tampil, footer, aset lokal, layout desktop/mobile, dan navigasi header. Label tab serta isi card berasal dari `WP-07`; filter dari `WP-08`.
- **Exclusions:** Login state, dropdown kategori saat hover, pemilihan kartu, submit newsletter, aksi avatar, backend.
- **Dependencies:** tidak ada hard dependency; `WP-02` parallel-safe. Antarmuka target halaman disepakati dari Project v4.
- **Interfaces:** menciptakan tautan Beranda→Login/Register, wadah card/tab yang dikonsumsi `WP-07`/`WP-08`, dan slot header Public/Logged in yang dikonsumsi `WP-04`; memuat aset lokal. Tidak ada perilaku/data/runtime sebelumnya yang harus dipertahankan (`greenfield`).
- **Fixture/replacement:** not applicable.
- **Evidence/handoff:** Beranda Public pada dua ukuran layar menunjukkan struktur, komposisi, dan pasangan aset sesuai [aturan visual](../visual-rules.md) tanpa pemotongan yang menghalangi; tombol desktop dan menu mobile mencapai halaman tujuan. Handoff wadah card/tab untuk `WP-07`/`WP-08`, slot header dan navigasi untuk `WP-04`, tampilan untuk `WP-05`.
- **Trigger:** bila komponen Figma berbeda dari Project v4, catat konflik sebelum mengubah cakupan.

### WP-02 — Login dan Register responsif dengan navigasi

- **Trace/outcome:** `DEL-01`, `REQ-01`, `REQ-02`, `REQ-04`, `REQ-05` → M1 → `WP-02` → inspeksi dua halaman dan tautan antarhalaman.
- **Scope:** logo, input Login e-mail/kata sandi, input Register nama/e-mail/Jenis Kelamin/HP/kata sandi/konfirmasi, elemen lupa password dan Google, aksi Masuk/Daftar yang tampil, layout desktop/mobile, serta navigasi antarhalaman. Jenis Kelamin muncul pada kedua ukuran dengan pilihan Wanita/Pria dan tampilan awal Wanita seperti screenshot mobile; screenshot desktop menjadi acuan gaya form, bukan bukti bahwa field itu sudah ada di frame.
- **Exclusions:** penyimpanan Register, kecocokan Login, fungsi Google/lupa password, redirect sukses.
- **Dependencies:** tidak ada hard dependency; `WP-01` parallel-safe.
- **Interfaces:** menyediakan form dan target navigasi yang dikonsumsi `WP-03`/`WP-04`; memuat aset lokal. Tidak ada perilaku/data/runtime sebelumnya yang harus dipertahankan (`greenfield`).
- **Fixture/replacement:** not applicable.
- **Evidence/handoff:** kedua halaman mengikuti komposisi dan pasangan aset dalam [aturan visual](../visual-rules.md) serta dapat dibaca pada desktop/mobile; field dan kontrol wajib termasuk Jenis Kelamin pada kedua ukuran terlihat; perpindahan Login↔Register bekerja. Handoff form untuk alur M2 dan tampilan untuk `WP-05`.
- **Trigger:** bila detail field tambahan dari Figma dianggap wajib, revisi Project Context sebelum menambah scope.

### WP-07 — Fixture JSON dan render course card

- **Trace/outcome:** instruksi pengguna terbaru tentang JSON, `REQ-03`, `REQ-07` → M1 → `WP-07` → card yang terlihat berasal dari setiap entri JSON, termasuk kategori dan aset yang sesuai.
- **Scope:** satu fixture `data/course-catalog.json` berisi `categories` sebagai master lima tab dan `courses` sebagai data card. Render tab dari `categories`, render card dari `courses`; setiap `courses[].kategori` wajib merujuk `categories[].id` selain `semua-kelas`. Urutan array adalah urutan desktop; `courses[].mobileOrder` mencatat urutan mobile dari screenshot. Sembilan entri awal memakai aset lokal sesuai inventaris. Judul/metadata berulang dan pemetaan kategori pada fixture adalah data contoh, bukan katalog produksi.
- **Exclusions:** backend katalog, penyimpanan course, klik card, filter kategori, dan pengelolaan data oleh pengguna.
- **Dependencies:** `WP-01` (**interface prerequisite**: wadah card Beranda). `WP-02` parallel-safe.
- **Interfaces:** menciptakan kontrak `categories[].id/label` → tab dan `courses[].kategori` → kategori card, serta mengonsumsi aset lokal; hasil render dikonsumsi `WP-08`/`WP-05`. Tidak ada data/runtime sebelumnya yang harus dipertahankan (`greenfield`).
- **Fixture/replacement:** fixture JSON lokal adalah sumber data untuk MVP ini. Penggantian backend **di luar cakupan**, sehingga package pengganti belum ada; invariant untuk perubahan kelak adalah kategori card tetap dapat dicocokkan dengan tab. Jika backend masuk cakupan, revisi Project/Stack Context dan tetapkan package pengganti sebelum membuat tiket transisi.
- **Evidence/handoff:** lima label tab berasal dari master kategori; setiap card yang tampil dapat ditelusuri ke entri JSON; seluruh `kategori` merujuk ID valid, `mobileOrder` unik 1–9, dan aset ada. Gambar/judul/metadata tampil; kegagalan memuat JSON memberi keadaan yang jelas dan tidak merusak Beranda. Handoff master kategori, data/render card untuk `WP-08` dan pemeriksaan `WP-05`.
- **Trigger:** perubahan struktur JSON atau kategori memerlukan pembaruan kontrak dan pengujian filter.

### WP-08 — Filter tab kategori

- **Trace/outcome:** instruksi pengguna terbaru tentang filter, `REQ-03`, `SC-02` → M1 → `WP-08` → setiap tab menampilkan card sesuai field `kategori`.
- **Scope:** klik tab aktif memfilter card dengan membandingkan ID tab dari master kategori terhadap `courses[].kategori`; “Semua Kelas” menampilkan seluruh card dalam urutan desktop atau `mobileOrder` sesuai viewport; hasil kategori lain mempertahankan urutan relatif tersebut. Keadaan tab terpilih terlihat dan dapat digunakan dengan keyboard. Tidak ada daftar label kategori kedua di kode UI.
- **Exclusions:** dropdown kategori saat hover, pencarian, multi-kategori, klik card, backend.
- **Dependencies:** `WP-01` (**interface prerequisite**: tab dan wadah card); `WP-07` (**interface/data prerequisite**: card dan kategori dari JSON).
- **Interfaces:** mengonsumsi `categories[].id/label` dan `courses[].kategori` dari fixture yang sama; mengubah card yang terlihat tanpa mengubah data asal. Tidak ada perilaku/data/runtime sebelumnya yang harus dipertahankan (`greenfield`).
- **Fixture/replacement:** mengonsumsi fixture `WP-07`; backend replacement di luar cakupan. Invariant: keputusan tampil/sembunyi mengikuti kategori card yang disediakan sumber data.
- **Evidence/handoff:** pada setiap tab hanya card dengan kategori cocok yang terlihat; “Semua Kelas” memulihkan seluruh card; hasil sama pada desktop/mobile dan state tab terbaca. Handoff perilaku filter untuk `WP-05`.
- **Trigger:** bila satu card perlu beberapa kategori atau label kategori berubah, kontrak fixture/filter harus ditinjau sebelum tiket dibuat.
