# M2 — Alur akun demo dan Beranda Logged in

**Status:** `achieved` on code commit `9018b69790f0f7d1daace2dd6eabc190381e4394`; [closure decision](../../../checkpoints/M2-CLOSURE-001.md). **Trace:** `REQ-06`, `REQ-08`–`REQ-10`, `SC-03` → M2 → `WP-03`/`WP-04` → hasil alur sukses/gagal. Tanpa M2, website hanya memiliki tampilan Public dan form tanpa hasil akun yang diminta.

**Entry:** `WP-01` menyediakan Beranda/slot header; `WP-02` menyediakan form dan navigasi; [D-02](../architecture.md#d-02-umur-dan-reset-data-contoh) telah dikonfirmasi sebelum tiket state/storage dibuat. Kedua halaman dan Beranda dilayani dari origin HTTP yang sama. Data yang dipakai untuk uji adalah data contoh.

**Outcome:** Register valid menyimpan data browser, tetap di Register dan menampilkan “Register Berhasil”; input tidak valid atau storage gagal tidak menampilkan sukses palsu. Login yang cocok kembali ke Beranda Logged in dengan avatar box; data yang salah tetap di Login dan tidak mengaktifkan header Logged in. Keadaan pada reload dalam sesi pemeriksaan mengikuti kontrak state yang diputuskan.

**Batas dan urutan:** `WP-03` menghasilkan data Register untuk `WP-04`. Validasi field dan respons gagal harus cukup jelas bagi pengguna; detail pesan di luar teks sukses tidak ditetapkan oleh Project Context dan merupakan desain lokal. Aksi Google, lupa password, newsletter, kartu course, avatar, dropdown kategori hover tetap ditunda. Tidak ada pemilik identitas atau data tepercaya di luar browser.

**Penelitian/keputusan:** D-02 memilih `localStorage` lintas restart browser dan reset pengujian lewat browser context terisolasi. Periksa bahwa storage tersedia pada origin yang digunakan dan bahwa penolakan storage tidak memicu sukses. Bila cara simpan yang dipilih tidak memenuhi alur lintas halaman, revisi keputusan dan edge paket sebelum melanjutkan.

**Gerbang dan handoff:** jalankan alur Public→Register→Login→Beranda Logged in dan skenario data tidak cocok, form tidak valid, serta storage gagal. Periksa header dan pesan pada desktop/mobile. Jika state tidak konsisten, kembali ke `WP-03`/`WP-04` dan jangan menyerahkan alur ke M3. Handoff: alur end-to-end yang dapat dijalankan oleh Playwright. Risiko: kredensial contoh dapat dibaca/diubah pemilik browser; batasi pada demo dan siapkan cara reset yang diputuskan D-02.

## Execution-planning map

### WP-03 — Register tervalidasi dan data contoh tersimpan

- **Trace/outcome:** `REQ-08`–`REQ-10`, `SC-03` → M2 → `WP-03` → Register sukses/negatif yang dapat diulang.
- **Scope:** validasi enam input Register termasuk Jenis Kelamin pada desktop/mobile dan konfirmasi kata sandi, penyimpanan data contoh browser pada origin yang sama, penanganan kegagalan simpan, dan pesan sukses persis “Register Berhasil” tanpa pindah halaman. Nilai Jenis Kelamin dibatasi pada Wanita/Pria dan pilihan saat submit disimpan sebagai bagian data demo.
- **Exclusions:** Login, Google, lupa password, layanan akun nyata, pengiriman data ke server.
- **Dependencies:** `WP-02` (**interface prerequisite**: form Register); D-02 (**decision gate**, bukan package ID) sebelum tiket dibuat.
- **Interfaces:** mengonsumsi form Register; menciptakan bentuk data browser yang dikonsumsi `WP-04` dan keadaan uji yang dikonsumsi `WP-05`. Tidak ada data/runtime lama untuk dipertahankan (`greenfield`).
- **Fixture/replacement:** not applicable; data contoh dimasukkan melalui form, bukan fixture backend.
- **Evidence/handoff:** input valid menghasilkan data yang dapat dibaca alur Login dan pesan sukses di Register; input invalid/storage ditolak tidak menghasilkan pesan sukses atau data setengah jadi. Handoff kontrak data demo ke `WP-04`.
- **Trigger:** Jika storage satu origin tidak tersedia atau D-02 berubah, nilai ulang kesiapan tiket `WP-03`.

### WP-04 — Login cocok dan header Logged in

- **Trace/outcome:** `REQ-06`, `REQ-08`, `REQ-09`, `SC-03` → M2 → `WP-04` → alur Login benar/salah dan screenshot header.
- **Scope:** validasi form Login, pencocokan dengan data dari `WP-03`, transisi sukses ke Beranda, penanda keadaan demo, avatar box sebagai pengganti tombol Public, penolakan data tidak cocok, dan konsistensi reload sesuai D-02.
- **Exclusions:** autentikasi/otorisasi nyata, logout jika tidak diputuskan sebagai reset demo, aksi avatar, Google/lupa password.
- **Dependencies:** `WP-01` (**interface prerequisite**: Beranda dan slot header); `WP-02` (**interface prerequisite**: form Login); `WP-03` (**sequence/data prerequisite**: data Register). D-02 adalah decision gate.
- **Interfaces:** mengonsumsi form dan data browser; mengubah varian header Beranda. Tidak ada perilaku/data/runtime lama untuk dipertahankan (`greenfield`).
- **Fixture/replacement:** not applicable.
- **Evidence/handoff:** data cocok membuka Beranda dengan avatar tanpa tombol Public; data salah/tidak valid tetap gagal dan tidak mengubah state; reload konsisten dengan D-02. Handoff alur end-to-end untuk `WP-05`.
- **Trigger:** kontrak data `WP-03` berubah atau D-02 berubah: nilai ulang validasi dan state.
