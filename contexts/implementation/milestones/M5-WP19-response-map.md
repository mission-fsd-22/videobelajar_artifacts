# M5-WP19 — Daftar teks halaman respons

**Sumber:** [IANA HTTP Status Code Registry](https://www.iana.org/assignments/http-status-codes), diperiksa 2026-12-25, dan instruksi pengguna untuk satu halaman yang dapat digunakan ulang dengan pemetaan kode → judul → deskripsi. Daftar ini adalah teks produk yang direncanakan, bukan klaim bahwa aplikasi saat ini mengeluarkan semua kode. [Batas paket WP-19](M5-newsletter-footer.md#wp-19--halaman-respons-4xx5xx-dan-header-bersama) dan [D-15](../architecture-sso.md#d-15-header-bersama-dan-respons-kesalahan-halaman) mengatur kapan halaman dipakai.

Satu halaman menerima **kode HTTP asli**, mengambil judul dan deskripsi dari peta di bawah, lalu menampilkan header, kode, judul, deskripsi, dan tombol **Kembali ke Beranda** yang menuju `/beranda`. Respons dokumen 4xx/5xx yang berada dalam kendali aplikasi dapat memakai halaman ini. Respons API tetap JSON; aset statis yang hilang tidak berubah menjadi dokumen HTML. Kode 1xx (informasi), 2xx (sukses), dan 3xx (pengalihan) mengikuti alur HTTP normal dan tidak menampilkan halaman kesalahan.

## 4xx — Kesalahan permintaan

| Kode | Judul | Deskripsi |
| --- | --- | --- |
| 400 | Permintaan tidak valid | Maaf, permintaan ini tidak dapat diproses. Periksa kembali lalu coba lagi. |
| 401 | Perlu masuk ke akun | Silakan masuk untuk mengakses halaman ini. |
| 402 | Pembayaran diperlukan | Halaman ini memerlukan pembayaran sebelum dapat diakses. |
| 403 | Akses tidak diizinkan | Maaf, kamu tidak memiliki izin untuk membuka halaman ini. |
| 404 | Halaman tidak ditemukan | Maaf, halaman yang kamu cari tidak tersedia. |
| 405 | Metode tidak diizinkan | Cara mengakses halaman ini tidak didukung. |
| 406 | Format tidak tersedia | Halaman ini tidak tersedia dalam format yang diminta. |
| 407 | Autentikasi proxy diperlukan | Jaringan perantara meminta autentikasi sebelum melanjutkan. |
| 408 | Waktu permintaan habis | Permintaan terlalu lama. Silakan coba lagi. |
| 409 | Permintaan bertentangan | Permintaan ini bertentangan dengan keadaan halaman saat ini. |
| 410 | Halaman sudah tidak tersedia | Halaman ini telah dihapus dan tidak tersedia lagi. |
| 411 | Panjang konten diperlukan | Permintaan ini memerlukan informasi panjang konten. |
| 412 | Syarat permintaan tidak terpenuhi | Permintaan ini tidak memenuhi syarat yang diperlukan. |
| 413 | Konten terlalu besar | Konten yang dikirim melebihi batas yang diizinkan. |
| 414 | Alamat terlalu panjang | Alamat halaman yang diminta terlalu panjang. |
| 415 | Format konten tidak didukung | Format konten yang dikirim tidak dapat diproses. |
| 416 | Rentang konten tidak tersedia | Bagian konten yang diminta tidak tersedia. |
| 417 | Harapan permintaan tidak terpenuhi | Server tidak dapat memenuhi ketentuan dalam permintaan ini. |
| 421 | Permintaan salah tujuan | Permintaan ini sampai ke server yang tidak tepat. |
| 422 | Konten tidak dapat diproses | Isi permintaan dipahami, tetapi tidak dapat diproses. |
| 423 | Sumber terkunci | Halaman atau sumber ini sedang terkunci. |
| 424 | Proses sebelumnya gagal | Permintaan ini tidak dapat dilanjutkan karena proses terkait gagal. |
| 425 | Permintaan terlalu dini | Permintaan ini belum dapat diproses. Silakan coba lagi. |
| 426 | Pembaruan koneksi diperlukan | Koneksi perlu diperbarui sebelum permintaan dapat dilanjutkan. |
| 428 | Syarat permintaan diperlukan | Tambahkan syarat yang diperlukan sebelum mencoba lagi. |
| 429 | Terlalu banyak permintaan | Kamu mengirim terlalu banyak permintaan. Silakan tunggu sebentar. |
| 431 | Informasi permintaan terlalu besar | Informasi pada permintaan ini melebihi batas server. |
| 451 | Halaman tidak tersedia karena aturan hukum | Halaman ini tidak dapat diakses karena pembatasan hukum. |

## 5xx — Kesalahan layanan

| Kode | Judul | Deskripsi |
| --- | --- | --- |
| 500 | Terjadi kesalahan pada server | Maaf, ada kendala saat memuat halaman. Silakan coba lagi nanti. |
| 501 | Fitur belum didukung | Server belum mendukung cara yang diminta untuk membuka halaman ini. |
| 502 | Penghubung server bermasalah | Server menerima respons yang tidak sesuai dari layanan penghubung. Silakan coba lagi nanti. |
| 503 | Layanan sedang tidak tersedia | Layanan sedang sibuk atau dalam pemeliharaan. Silakan coba lagi nanti. |
| 504 | Waktu tunggu server habis | Server terlalu lama menunggu layanan lain. Silakan coba lagi nanti. |
| 505 | Versi HTTP tidak didukung | Server tidak mendukung versi HTTP yang digunakan. |
| 506 | Pengaturan konten bermasalah | Server mengalami kendala saat memilih versi konten. |
| 507 | Penyimpanan server tidak cukup | Server tidak memiliki ruang yang cukup untuk menyelesaikan permintaan. |
| 508 | Terjadi perulangan di server | Server menemukan proses yang berulang dan tidak dapat menyelesaikan permintaan. |
| 511 | Autentikasi jaringan diperlukan | Jaringan meminta autentikasi sebelum halaman dapat diakses. |

## Kode lain dan aturan pemetaan

- Kode 4xx yang belum terdaftar memakai judul **Permintaan tidak dapat diproses** dan deskripsi **Maaf, halaman ini tidak dapat dibuka. Periksa kembali lalu coba lagi.** Angka yang tampil dan status HTTP tetap kode aslinya.
- Kode 5xx yang belum terdaftar memakai teks umum 500, tetapi angka yang tampil dan status HTTP tetap kode aslinya.
- IANA menandai 418 sebagai *unused* dan 510 sebagai *obsoleted*; keduanya memakai fallback kelas masing-masing bila diterima, bukan teks khusus. Kode nonstandar dari gateway juga memakai fallback kelasnya jika aplikasi memiliki kendali atas respons itu.
- Pemetaan tidak membuat aplikasi mengeluarkan kode baru. Handler memilih kode sesuai kondisi sebenarnya; halaman hanya merender teksnya. `HEAD` mempertahankan status dan header respons tanpa body. Detail exception tidak ditampilkan kepada pengunjung.
- Respons 502/503/504 yang dibuat gateway di luar aplikasi tidak dapat diganti oleh halaman aplikasi tanpa konfigurasi gateway tersebut. Belum ada gateway eksternal yang dipilih dalam stack aktif.
