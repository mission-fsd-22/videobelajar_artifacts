# VideoBelajar Artifacts

Repositori ini menyimpan konteks proyek, rencana implementasi, tiket, checkpoint, hasil review, dan bukti verifikasi untuk [repositori kode VideoBelajar](https://github.com/mission-fsd-22/videobelajar).

## Mulai menemukan konteks

1. Buka [indeks konteks](contexts/index.md) untuk melihat versi Project, Stack, dan Implementation Context yang aktif beserta commit kode sumbernya. Versi sebelumnya tetap tersedia sebagai riwayat.
2. Baca [Project Context](contexts/project/index.md) untuk tujuan produk, peran pengguna, alur, dan kriteria penerimaan.
3. Baca [Stack Context](contexts/stack/index.md) untuk pilihan teknologi, batasan, dan skenario validasi.
4. Baca [Implementation Context](contexts/implementation/index.md) untuk arsitektur, keputusan, peta milestone, serta urutan dokumen yang perlu dibaca sebelum melanjutkan pekerjaan.

## Menelusuri pekerjaan dan buktinya

| Jika ingin mengetahui… | Mulai dari |
| --- | --- |
| Cakupan dan urutan pekerjaan dalam sebuah milestone | [Indeks ticket set](tickets/sets/) |
| Tiket tertentu berdasarkan ID | [Locator tiket](tickets/by-id/), lalu ikuti tautan ke tiket efektif dan ticket set |
| Status penyelesaian milestone atau hasil pelaksanaan tiket | [Checkpoint](checkpoints/) (`M*-CLOSURE-*`, `*-GO-*`, dan `*-CFC-*`) |
| Hasil review terhadap pelaksanaan tiket | [Feedback](feedback/) (`*-CK-*`) |
| Tangkapan layar, observasi browser, dan keluaran pengujian | [Evidence](evidence/); ikuti tautan dari checkpoint atau feedback terkait |

Sebagai contoh, mulai dari [locator M7-WP23](tickets/by-id/M7-WP23.md), lalu baca [checkpoint pelaksanaan](checkpoints/M7-WP23-GO-001.md), [hasil review](feedback/M7-WP23-CK-001.md), dan [bukti visual](evidence/m7-wp23-go-001/visual-comparison.md). Untuk ringkasan hasil M7, lihat [checkpoint penutupan M7](checkpoints/M7-CLOSURE-001.md).

## Mencocokkan dengan kode

Setiap konteks, tiket, dan bukti dapat merujuk ke commit kode yang berbeda sesuai tahap pekerjaannya. Periksa commit sumber yang tertulis pada dokumen sebelum memakai kesimpulannya untuk kondisi kode saat ini. [Indeks konteks](contexts/index.md) menunjukkan dokumen aktif, sedangkan checkpoint penutupan menunjukkan commit yang diterima untuk tiap milestone.
