# M5 — Newsletter & Footer: catatan cakupan

**Status dokumen:** sumber kebutuhan historis yang telah diadopsi [rencana M5 aktif](M5-newsletter-footer.md) dan [peta milestone](../milestones-v2.md). Catatan penutup tentang peta yang belum direvisi adalah keadaan saat catatan ini pertama dibuat.

Status awal `proposed` saat catatan dibuat; Project v6/Stack v5 dan rencana M5 aktif telah mengadopsi cakupan ini. Sumber kebutuhan pengguna dan `docs/requirement/slide-2-4-mission-card-3.md` pada repositori kode. Baseline kode `a0dadcc2e82bec07f8587775ac674e75d02f576a` pada `videobelajar`.

## Newsletter

- Form Beranda menerima email valid melalui Subscribe atau Enter. Simpan daftar email di `localStorage` browser dan periksa duplikasi sebelum menyimpan.
- Email baru menampilkan alert “Selamat, Newsletter sudah berhasil dikirimkan, silahkan cek email ya.”
- Email yang sudah terdaftar menampilkan alert “Email kamu sudah terdaftar untuk menerima Newsletter dari kami.”
- Pengiriman email sungguhan berada di luar cakupan. Pesan sukses mengikuti teks yang diminta dan merupakan simulasi lokal.

## Footer dan header Kategori

- Footer memuat tautan kategori dari `data/course-catalog.json`, memakai kategori yang sama dengan tab katalog. Tautan kategori membuka bagian koleksi dengan filter yang sesuai. “Semua Kelas” adalah filter umum dan dapat dipakai untuk mereset pilihan.
- Tambahkan tombol Kategori di header Public dan Logged in. Jadikan dropdown dengan item dari `categories` pada JSON yang sama. Pilihan mengaktifkan filter katalog dan menuju koleksi. Pertahankan navigasi Login/Register serta dropdown avatar dan Logout.
- Acuan dropdown dari pengguna memakai lebar 156 px, tinggi 208 px untuk lima item, padding vertikal 4 px, latar putih, radius 10 px, serta shadow `0 18px 28px rgba(62,67,74,.15), 0 0 1px rgba(62,67,74,.31)`.
- Item memakai tinggi 40 px, padding 10px 12px, gap 5 px, DM Sans 14 px/500, line-height 140%, letter-spacing 0.2 px. Item aktif berlatar `#F4F5FA` dan teks `#222325`; item lain putih dengan teks `rgba(51,51,51,.68)`. Sesuaikan ruang untuk label panjang dan ukuran layar.
- Perilaku buka/tutup dengan klik, Escape, klik di luar, serta akses keyboard menjadi usulan verifikasi. Saat JSON gagal, jangan tampilkan kategori palsu.

## Popup course

- Saat kartu dipilih, tampilkan detail kartu course dalam popup sederhana dengan data course yang sudah tersedia dari JSON, termasuk cover, judul, deskripsi, instruktur, rating, dan harga.
- Sediakan tombol tutup dan Escape. Fokus kembali ke kartu pemicu setelah ditutup. Uji keyboard dan tampilan desktop/mobile. Pembelian dan pemutaran video tidak termasuk permintaan ini.

## Verifikasi dan urutan

- Uji email valid, duplikat, email tidak valid, dan persistensi setelah reload. Periksa kedua alert sesuai teks.
- Uji kategori header Public/Logged in, kesesuaian footer dan dropdown terhadap JSON, filter dan reset, kegagalan JSON, serta popup tiap kartu pada desktop/mobile.
- M5 mengerjakan newsletter, footer, dropdown header, dan popup. Rencana CSP yang saat ini bernama M5 dipindahkan secara konseptual ke M6; pertahankan riwayat dan ID paket lama ketika memperbarui konteks resmi. M6 perlu menguji popup, dropdown, dan newsletter di bawah CSP.
- Catatan ini merekam tambahan kebutuhan. Peta milestone, Project Context, dan tiket aktif belum direvisi oleh catatan ini.
