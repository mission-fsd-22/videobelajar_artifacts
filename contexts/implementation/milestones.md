# Peta milestone dan execution-planning map

## Traceability

Kode outcome mengikuti [supporting Stack v2](../stack/supporting-stack-v2.md#source-to-case-coverage-ledger) yang memetakan Project v4: `OUT-01` pengalaman website, `DEL-01` tiga halaman HTML/CSS, `REQ-01`–`REQ-11` komponen dan perilaku, `SC-01`–`SC-04` penerimaan. ID ini adalah alat penelusuran, bukan requirement baru.

| Outcome proyek | Milestone | Paket | Bukti akhir |
| --- | --- | --- | --- |
| `OUT-01`, `DEL-01`, `REQ-03`–`REQ-07`, `REQ-11`, `SC-02` | M1 | `WP-01` | Beranda Public responsif, aset dan tab terlihat, navigasi header bekerja |
| `DEL-01`, `REQ-01`, `REQ-02`, `REQ-04`, `REQ-05` | M1 | `WP-02` | Login/Register responsif dengan komponen wajib dan perpindahan halaman |
| Instruksi pengguna terbaru: satu JSON master kategori/course | M1 | `WP-07` | Tab berasal dari `categories`; card berasal dari `courses`; `kategori` merujuk ID master |
| Instruksi pengguna terbaru: filter kategori | M1 | `WP-08` | Tab menampilkan card berkategori cocok; Semua Kelas menampilkan semua |
| `REQ-08`–`REQ-10`, `SC-03` | M2 | `WP-03` | Register valid tersimpan, tetap di halaman dan pesan sukses; input gagal tidak sukses |
| `REQ-06`, `REQ-08`, `REQ-09`, `SC-03` | M2 | `WP-04` | Login cocok membuka Beranda Logged in; yang tidak cocok tidak mengubah state |
| `SC-01`–`SC-03`, `REQ-04`, `REQ-07` | M3 | `WP-05` | Laporan Playwright dan screenshot desktop/mobile dengan kondisi browser tercatat |
| `SC-04`, `OUT-01`, `DEL-01` | M3 | `WP-06` | Perbandingan Figma, kekurangan dalam cakupan selesai, keputusan review tercatat |
| Instruksi pengguna terbaru: aktifkan CSP tanpa merusak demo | M4 | `WP-09` | Katalog memvalidasi aset tanpa URL gambar `blob:` dan tetap memuat/filter course |
| Instruksi pengguna terbaru: aktifkan CSP tanpa merusak demo | M4 | `WP-10` | Header CSP dari server lokal, tanpa pelanggaran tak terduga; alur M3 tetap berjalan |

## Urutan dan pekerjaan paralel

```text
M1: WP-01 ─> WP-07 ─> WP-08 ───────┐
       │                           │
       └────────────> WP-04 ───────┤
    WP-02 ─> WP-03 ─> WP-04 ───────┤─> WP-05 ─> WP-06
```

Garis di atas meringkas edge hard dependency. `WP-01` dan `WP-02` **parallel-safe**; tidak ada edge di antara keduanya. Adjacency yang otoritatif: `WP-01 -> WP-04` (interface), `WP-01 -> WP-07` (interface), `WP-01 -> WP-08` (interface), `WP-01 -> WP-05` (verification), `WP-02 -> WP-03` (interface), `WP-02 -> WP-04` (interface), `WP-02 -> WP-05` (verification), `WP-07 -> WP-08` (interface/data), `WP-07 -> WP-05` (verification), `WP-08 -> WP-05` (verification), `WP-03 -> WP-04` (sequence/data), `WP-03 -> WP-05` (verification), `WP-04 -> WP-05` (verification), `WP-05 -> WP-06` (sequence/evidence). Diagram menyederhanakan beberapa edge langsung ke `WP-05`; daftar adjacency dan field dependensi paket adalah rujukan lengkap.

**Fixture-replacement map:** `WP-07` → `data/course-catalog.json` (`categories[].id/label`, `courses[].kategori`) → **tidak ada package backend dalam cakupan MVP** → invariant: tab dan card memakai satu master kategori dan filter mencocokkan ID. Penggantian backend kelak memerlukan revisi Project/Stack Context dan package pengganti yang bernama sebelum tiket transisi dibuat. Fixture akun tidak ada: data uji akun dibuat melalui form Register pada origin demo.

## Milestone

- [M1 — Halaman Public dan akses akun](milestones/M1-public-pages.md): hasil yang dapat dibuka dan ditinjau pada desktop/mobile. Memajukan `OUT-01`, `DEL-01`, `REQ-01`–`REQ-07`, `REQ-11`, serta keputusan JSON/filter terbaru. Gerbang: konten/aset/navigasi Public tersedia dan tab memfilter card dari JSON.
- [M2 — Alur akun demo](milestones/M2-account-flow.md): Register sukses dan Login cocok menghasilkan Beranda Logged in. Memajukan `REQ-06`, `REQ-08`–`REQ-10`, `SC-03`. Gerbang: skenario sukses dan gagal benar pada satu origin.
- [M3 — Bukti dan review](milestones/M3-review-evidence.md): hasil Playwright, perbandingan Figma, dan penyelesaian kekurangan dalam cakupan. Memajukan `SC-01`–`SC-04`. Gerbang: bukti lengkap dan review dapat ditutup oleh pemilik kebutuhan.
- [M4 — CSP hardening](milestones/M4-csp-hardening.md): hilangkan kebutuhan gambar `blob:`, aktifkan header CSP pada server HTTP lokal, dan buktikan alur tetap berjalan. Gerbang: header benar-benar dikirim untuk tiga halaman dan browser tidak mencatat pelanggaran tak terduga. Verifikasi produksi menunggu keputusan host/server.

Urutan ini mengikuti alur produk: tampilan dan navigasi menjadi antarmuka untuk state akun, sedangkan pemeriksaan menyeluruh memerlukan alur yang dapat dijalankan. `WP-01`/`WP-02` dapat dimulai bersama; jangan menunggu seluruh M1 selesai jika antarmuka yang dibutuhkan `WP-03` sudah diterima. Setiap hasil riset, perubahan source, atau gerbang gagal memicu penilaian ulang edge dan status milestone.

**Tambahan M4:** M3 → `WP-09` (baseline perilaku), `WP-09` → `WP-10` (interface katalog tanpa `blob:`), dan M3 → `WP-10` (baseline regresi). Hanya satu edge implementasi baru, `WP-09` → `WP-10`; keduanya milik M4 dan belum menjadi tiket. Tidak ada fixture backend pengganti dalam cakupan M4.
