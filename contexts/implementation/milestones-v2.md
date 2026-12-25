# Peta milestone aktif — M5 pengalaman Beranda, M6 CSP

**Baseline terlaksana:** [Project v6](../project/project-v6.md), [Stack v5](../stack/stack-v5.md), source commit `a0dadcc2e82bec07f8587775ac674e75d02f576a`, dan [M4 closure](../../checkpoints/M4-CLOSURE-001.md). **Sumber perluasan:** [catatan kebutuhan M5](milestones/M5-newsletter-footer-scope-note.md). Project v6/Stack v5 telah memasukkan newsletter, dropdown kategori, dan popup course sebagai cakupan M5. [Peta awal](milestones.md) dan [rencana M5 CSP lama](milestones/M5-csp-hardening.md) adalah riwayat, bukan penomoran aktif.

**Status saat ini:** M5 `achieved` pada code commit `d8cc75c474e3e04ecdd4e00222f58649e95f1c7f` menurut [M5 closure](../../checkpoints/M5-CLOSURE-001.md). Uraian kesiapan dan urutan paket di bawah merekam rencana sebelum penutupan. M6 tetap `planned`.

| Outcome | Milestone | Paket rencana | Bukti akhir |
| --- | --- | --- | --- |
| `OUT-01`, `DEL-01`, `SC-01`–`SC-04` | M1–M3 achieved | `WP-01`–`WP-08` | [M3 closure](../../checkpoints/M3-CLOSURE-001.md) |
| `OUT-02`, `SC-05`–`SC-07` | [M4 Google SSO](milestones/M4-google-sso.md) achieved | `WP-11`–`WP-13` approved | [M4 closure](../../checkpoints/M4-CLOSURE-001.md): Google nyata, Logout dua jalur, regresi |
| `OUT-03`, `REQ-19`, `SC-08`: langganan newsletter lokal | [M5 pengalaman Beranda](milestones/M5-newsletter-footer.md) achieved | `WP-14` approved | Email valid/duplikat, pesan pada halaman, persistensi reload, input tidak valid ditolak |
| `OUT-03`, `REQ-20`, `SC-09`: footer dan dropdown kategori header | M5 achieved | `WP-15` approved | Keduanya memakai `categories` dari JSON; pilihan memfilter koleksi pada Public/Logged in, reset dan kegagalan JSON benar |
| `OUT-03`, `REQ-21`, `SC-10`: detail kartu course | M5 achieved | `WP-16` approved | Popup dari data course JSON, tutup/Escape, fokus kembali, desktop/mobile |
| `OUT-03`, `REQ-22`: keterbacaan rating dan harga kartu course | M5 achieved | `WP-17` approved | Rating, ulasan, dan harga tidak bertabrakan atau terpotong pada viewport 790 px, desktop, dan mobile |
| Permintaan route Beranda; `OUT-03` dan preservasi `SC-01`–`SC-10` | M5 achieved | `WP-18` approved | `/` redirect ke `/beranda`; halaman, aset, dan alur akun tetap bekerja setelah penataan berkas |
| `OUT-03`, `REQ-24`/`REQ-25`, `SC-12`/`SC-13`; preservasi halaman M5 | M5 achieved | `WP-19` approved | Satu halaman respons dokumen 4xx/5xx memetakan kode asli ke judul/deskripsi Bahasa Indonesia dengan fallback, tombol `/beranda`, dan header dari satu sumber |
| `OUT-01`, `SC-02` | [M6 CSP lokal](milestones/M6-csp-hardening.md) planned | `WP-09` (ID lama dipertahankan) | Katalog tanpa URL gambar `blob:` dengan perilaku sama |
| `OUT-01`/`OUT-02`, `SC-01`–`SC-07`, kebutuhan M5 | M6 planned | `WP-10` (ID lama dipertahankan) | Header CSP server pada route HTML termasuk respons 4xx/5xx WP-19; alur M1–M5 dan Google/GIS/popup lulus |

## Urutan dan dependensi

```text
M1–M3 achieved ──> M4 achieved ──> WP-14 ─────────┐
                              ├──> WP-15 ──────────┼──> WP-18 ──> WP-19 ──> M5 gate ──┐
                              └──> WP-16 → WP-17 ──┘                                    │
M3/M4 baseline ─────────────────────────────> WP-09 ─────────────────────────────────────┼──> WP-10 ──> M6 gate
M4 WP-13 ─────────────────────────────────────────────────────────────────────────────────┘
```

`WP-19` mengikuti `WP-18` dan mendahului M5 gate. `H-M5-18` menyediakan route `/beranda` dan path aset akhir; `WP-19` menambahkan satu halaman respons 4xx/5xx dengan [pemetaan teks](milestones/M5-WP19-response-map.md) serta satu sumber header untuk seluruh halaman. Project v8 `REQ-24`/`REQ-25` dan Stack v7 `CD-19`/`CD-20` menjadi sumbernya. `WP-19` memberi `H-M5-19` kepada M6 `WP-10` untuk pemeriksaan CSP. Lihat [rincian paket](milestones/M5-newsletter-footer.md#wp-19--halaman-respons-4xx5xx-dan-header-bersama) dan D-15.

Tambahan setelah persetujuan `WP-16`: [perbaikan tata letak kartu `WP-17`](milestones/M5-newsletter-footer.md#wp-17--perbaikan-rating-dan-harga-kartu-course) mengikuti hasil kartu `WP-16` dan harus selesai sebelum M5 gate.

Permintaan route baru menjadi [paket `WP-18`](milestones/M5-newsletter-footer.md#wp-18--route-kanonis-beranda-dan-penataan-berkas). `WP-18` mengikuti hasil `WP-14`–`WP-17` agar pemindahan berkas dapat diuji terhadap perilaku Beranda yang lengkap. `WP-18` kemudian menjadi bagian dari M5 gate dan masukan path final untuk M6 `WP-10`. Project v7/Stack v6 serta D-14 telah menyelaraskan URL dan alias sebelum tiket `WP-18` dibekukan.

`WP-14`, `WP-15`, dan `WP-16` adalah ID perencanaan, belum tiket atau kontrak yang disetujui. Ketiganya dapat dikerjakan paralel berdasarkan Project v6/Stack v5 dan M4 closure. `WP-15` memakai master kategori yang sama dengan tab; `WP-16` memakai course dari JSON dan mekanisme gambar katalog. Bila `WP-09` mengubah mekanisme gambar yang dipakai popup, koordinasikan interface `WP-09`/`WP-16` sebelum implementasi. Tidak ada hard edge antar ketiga paket M5.

Adjacency keras untuk M6: M3 → `WP-09` (baseline katalog); `WP-09` → `WP-10` (gambar tanpa `blob:`); M4 `WP-13` → `WP-10` (GIS dan sesi nyata); M5 gate → `WP-10` (perilaku baru yang harus lolos CSP). M3/M4 juga baseline regresi `WP-10`. `WP-09` boleh berjalan paralel dengan M5; penyelesaian M5 diperlukan sebelum gate akhir `WP-10`. ID `WP-09`/`WP-10` dipertahankan untuk keterlacakan rancangan CSP lama.

**Fixture dan handoff:** JSON kategori/course serta aset lokal tetap sumber Beranda. `WP-15` dan `WP-16` mengonsumsi sumber itu; `WP-09` mengganti jalur gambar sementara tanpa mengubah skema atau perilaku gagal. Newsletter menyimpan email di `localStorage` browser sebagai simulasi, tanpa layanan pengiriman. `WP-10` membuktikan UI baru, katalog, demo, dan Google tetap bekerja di bawah policy server. Data akun demo tidak bermigrasi ke backend.

**Readiness:** M4 dan M5 achieved. `WP-14`–`WP-19` approved dan [gate M5](../../checkpoints/M5-CLOSURE-001.md) telah lulus. M6 `WP-10` menunggu `WP-09` dan menggunakan route, header, serta bukti M5 dan hasil M4 `WP-13`. `H-M4-13` tersedia untuk pengujian M6. Klaim CSP hanya untuk server lokal sampai host produksi dipilih dan headernya diverifikasi.
