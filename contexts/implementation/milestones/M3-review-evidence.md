# M3 — Bukti Playwright dan review visual

**Status:** `achieved` on code commit `df2905abcef5330f420ec4f64e680a9cee997923`; [closure decision](../../../checkpoints/M3-CLOSURE-001.md). **Trace:** `SC-01`–`SC-04`, `OUT-01`, `DEL-01` → M3 → `WP-05`/`WP-06` → bukti review dan keputusan akhir.

**Entry:** hasil `WP-01`–`WP-04` serta `WP-07`/`WP-08` dapat dibuka pada satu origin; D-02 sudah menetapkan reset state; runtime Playwright/Node dan browser pemeriksaan tersedia. Perbedaan versi aktual terhadap Stack v2 dicatat sebelum menafsirkan hasil.

**Outcome:** alur dan tampilan desktop/mobile diperiksa dengan Playwright; screenshot dibandingkan dengan enam screenshot acuan pengguna menurut [aturan visual](../visual-rules.md) untuk struktur, aset, tipografi, warna, spacing, komposisi, dan keterbacaan. Kekurangan dalam cakupan diperbaiki dan diuji ulang. Perbedaan kecil hanya dapat diterima sesuai keputusan pemilik kebutuhan yang tercantum pada Project v4.

**Batas/urutan:** `WP-05` membuat bukti yang dapat diulang; `WP-06` menggunakannya untuk perbaikan dan review. Pengujian alur dapat disiapkan ketika M2 berlangsung, tetapi bukti akhir harus berasal dari implementasi yang diperiksa. Kontrol deferred tidak menjadi syarat perilaku. Penilaian visual tetap memerlukan pemeriksaan manusia.

**Penelitian/keputusan:** catat viewport, browser, versi runtime, source commit, dan kondisi storage pada bukti. Bila browser atau desain rujukan berbeda dari yang diasumsikan, tentukan apakah perbandingan masih sah sebelum menutup review. Tidak ada keputusan deployment produksi.

**Gerbang dan handoff:** laporan Playwright menunjukkan alur berhasil dan gagal pada desktop/mobile; enam screenshot acuan dan screenshot website tersedia dengan area halaman yang dapat dibandingkan setelah chrome Safari dikecualikan; selisih dicatat dan kekurangan dalam cakupan selesai. Untuk Beranda Public, bagian konten dibandingkan dengan screenshot Logged in dan header diperiksa terhadap keputusan tombol/menu Public. Bila gerbang gagal, kembalikan temuan ke paket terkait, jalankan ulang, dan jangan menyatakan M3 achieved. Handoff: bukti dan keputusan review pemilik kebutuhan. Risiko utama adalah perbedaan skala ekspor screenshot, screenshot yang tidak mencakup state penting, atau perbandingan yang tidak konsisten; catatan viewport/state dan normalisasi area konten mengurangi risiko tersebut.

## Execution-planning map

### WP-05 — Pemeriksaan alur dan screenshot

- **Trace/outcome:** `SC-01`–`SC-03`, `REQ-04`, `REQ-07` → M3 → `WP-05` → hasil Playwright dan gambar desktop/mobile.
- **Scope:** jalankan navigasi Public, filter setiap tab kategori termasuk Semua Kelas pada Beranda Public dan Logged in, periksa card yang dirender dari JSON, Register valid/invalid/storage gagal, Login cocok/tidak cocok, state header, reload sesuai D-02, serta screenshot tiga halaman dan dua keadaan Beranda pada desktop/mobile. Catat kondisi browser, viewport, versi, dan source commit.
- **Exclusions:** keputusan penerimaan visual, fungsi kontrol deferred, tes backend atau autentikasi nyata.
- **Dependencies:** `WP-01`, `WP-02`, `WP-03`, `WP-04`, `WP-07`, `WP-08` (**verification prerequisites**: tampilan, data course, filter, dan alur tersedia). D-02 memengaruhi reset skenario.
- **Interfaces:** mengonsumsi halaman, navigasi, fixture JSON course, data browser, dan origin HTTP; menghasilkan bukti untuk `WP-06`. Tidak mengubah perilaku/data/runtime aplikasi (`greenfield`).
- **Fixture/replacement:** not applicable; data contoh dibuat melalui Register dan browser context direset sesuai D-02.
- **Evidence/handoff:** hasil skenario sukses/gagal serta screenshot yang dapat ditelusuri ke viewport/state/browser/source commit. Handoff daftar selisih dan bukti ke `WP-06`.
- **Trigger:** jika tes terhambat oleh versi/runtime aktual atau state tidak dapat diulang, perbarui D-02 atau Stack Context sesuai dampaknya.

### WP-06 — Penyelesaian selisih dan review

- **Trace/outcome:** `SC-04`, `OUT-01`, `DEL-01` → M3 → `WP-06` → hasil perbandingan dan keputusan review.
- **Scope:** gunakan enam screenshot acuan yang telah tersedia menurut [aturan visual](../visual-rules.md); bandingkan screenshot `WP-05` setelah skala/area konten disejajarkan; klasifikasikan selisih komponen, aset, susunan, tipografi, warna, spacing, crop, dan responsivitas; perbaiki kekurangan dalam cakupan; jalankan ulang pemeriksaan terdampak; sajikan bukti untuk keputusan pemilik kebutuhan.
- **Exclusions:** mengaktifkan perilaku deferred atau mengubah scope tanpa revisi Project Context; menyatakan review tertutup tanpa keputusan pemilik kebutuhan.
- **Dependencies:** `WP-05` (**sequence/evidence prerequisite**: hasil alur dan gambar).
- **Interfaces:** mengonsumsi bukti dan desain; dapat mengubah UI paket sebelumnya untuk koreksi, lalu menghasilkan catatan review. Tidak ada perilaku/data/runtime lama di luar scope yang harus dipertahankan (`greenfield`).
- **Fixture/replacement:** not applicable.
- **Evidence/handoff:** manifest enam screenshot acuan beserta ukuran file, matriks temuan→perbaikan→hasil ulang, gambar website akhir dengan viewport/state, dan keputusan review. Handoff website yang telah diterima atau daftar kekurangan tersisa bila gerbang gagal.
- **Trigger:** permintaan fungsi baru dicatat sebagai perubahan Project Context, bukan dimasukkan diam-diam ke M3.
