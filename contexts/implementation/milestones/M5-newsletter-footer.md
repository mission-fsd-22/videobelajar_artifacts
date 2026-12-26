# M5 — Newsletter dan pengalaman Beranda

**Status:** `achieved` pada code commit `d8cc75c474e3e04ecdd4e00222f58649e95f1c7f`; [M5 closure](../../../checkpoints/M5-CLOSURE-001.md). **Sumber:** [Project v6](../../project/project-v6.md) (`OUT-03`, `DEL-03`, `REQ-19`–`REQ-22`, `SC-08`–`SC-10`), [Stack v5](../../stack/stack-v5.md) (`CD-14`–`CD-17`), [catatan cakupan dan visual](M5-newsletter-footer-scope-note.md), serta [M4 closure](../../../checkpoints/M4-CLOSURE-001.md). Baseline source commit `a0dadcc2e82bec07f8587775ac674e75d02f576a`. [Peta aktif](../milestones-v2.md) menempatkan CSP di M6. `WP-14`–`WP-16` bermula sebagai paket perencanaan dan kini memiliki tiket tersendiri.

**Refresh route:** `WP-18` berasal dari permintaan pengguna dan observasi source commit `4e8de03f24198a801092f2363e7d41c6eaecb0ee`. Deskripsi awal `WP-14`–`WP-16` di bawah adalah baseline perencanaan historis; tiket serta bukti paket yang telah terbit tetap otoritas eksekusinya. Route baru telah masuk Project v7/Stack v6 dan D-14 confirmed.

## Hasil produk dan batas saat ini

Beranda Public dan Logged in menerima langganan newsletter simulasi, navigasi kategori dari header/footer, dan popup rincian course. Katalog JSON lokal tetap satu sumber kategori dan course. Login/Register demo, Google SSO, Logout, filter tab, dan tampilan desktop/mobile yang diterima pada M4 tetap bekerja. Tidak ada layanan e-mail, pembelian, pemutaran video, database baru, atau host produksi dalam M5.

`observed` pada commit terikat: `index.html` memiliki form newsletter dan placeholder Kategori; `main.js` memuat `data/course-catalog.json`, memvalidasi kategori/course/aset, dan mengendalikan tab/filter. Submit newsletter belum menyimpan daftar; footer kategori dan popup course belum aktif. Keadaan gagal JSON yang sudah ada harus tetap jelas. Data demo di `localStorage` dan sesi Google dari server adalah batas terpisah.

## Entry, urutan, dan exit

- **Entry:** M4 `achieved` beserta handoff `H-M4-13`; JSON katalog dan konfigurasi Prettier/ESLint telah ada pada commit terikat. Tidak ada fixture atau adapter backend baru untuk M5.
- **Urutan:** `WP-14`, `WP-15`, dan `WP-16` dapat direncanakan paralel setelah M4. `WP-15` dan `WP-16` memakai kontrak katalog yang ada, tanpa edge keras satu sama lain. Jika M6 `WP-09` mengubah mekanisme gambar yang dipakai popup, selaraskan antarmukanya sebelum implementasi dan ulangi bukti popup.
- **Exit:** setiap paket membuktikan hasil dan kegagalan pada Public/Logged in serta desktop/mobile; `WP-18` membuktikan URL kanonis, redirect, dan pemuatan aset setelah penataan; `WP-19` membuktikan halaman respons 4xx/5xx dan header bersama. Jalur akun M4 dan katalog tetap lulus. Bukti mencatat commit, browser, origin, hasil, dan kondisi gagal. Bila gerbang gagal, perbaiki paket pemilik lalu ulangi observasi; M5 tetap `planned`.
- **Handoff:** M6 `WP-10` menguji newsletter, kategori, footer, popup, route `/beranda`, respons HTML 4xx/5xx, dan path aset/header final di bawah header CSP yang benar-benar dikirim server. Newsletter tetap hanya penyimpanan browser.

## Execution-planning map

### WP-14 — Newsletter lokal

- **Trace:** `OUT-03` / `REQ-19`, `REQ-22`, `SC-08` → M5 → `WP-14` → bukti input, alert, daftar unik, dan reload.
- **Outcome/scope:** form Beranda Public dan Logged in menerima Subscribe/Enter; email valid baru dicatat unik di `localStorage`; email duplikat dan tidak valid tidak menambah daftar. Alert baru: “Selamat, Newsletter sudah berhasil dikirimkan, silahkan cek email ya.” Alert duplikat: “Email kamu sudah terdaftar untuk menerima Newsletter dari kami.”
- **Exclusions:** pengiriman e-mail nyata, backend, database, perubahan identitas atau sesi Google/demo.
- **Dependencies:** M4 closure (**preservation prerequisite**); tidak ada dependensi ke `WP-15` atau `WP-16` (**parallel-safe**).
- **Interfaces/current boundary:** submit form di `index.html`/`main.js` → validasi → daftar email lokal dan alert. Pertahankan form visual dan batas storage demo/sesi. Kegagalan storage dan daftar awal kosong harus dinilai tanpa menambahkan data palsu.
- **Fixture/replacement:** not applicable; daftar browser lokal adalah perilaku produk yang dipilih, bukan fixture menuju backend.
- **Evidence/handoff:** uji browser email valid, tidak valid, duplikat, Enter/klik, isi storage setelah reload, Public/Logged in, desktop/mobile, serta tidak ada request pengiriman. Hasil menjadi baseline M5 untuk `WP-10`.
- **Trigger:** bila sinkronisasi antarperangkat atau e-mail sungguhan diminta, kembali ke Project/Stack Context.

### WP-15 — Kategori header dan footer

- **Trace:** `OUT-03` / `REQ-20`, `SC-09` → M5 → `WP-15` → bukti kategori/filter/reset dan keadaan gagal.
- **Outcome/scope:** dropdown tombol Kategori di header Public/Logged in dan tautan footer memakai `categories` dari JSON yang sama dengan tab. Pilihan menuju koleksi dan mengaktifkan filter; “Semua Kelas” mereset. Interaksi klik, Escape, klik di luar, keyboard, dan keadaan aktif mengikuti acuan visual M5.
- **Exclusions:** kategori hard-coded atau sumber katalog kedua; perubahan data kategori; perubahan Login/Register, avatar, atau Logout.
- **Dependencies:** M4 closure dan kontrak JSON/filter yang diterima (**interface/preservation prerequisite**); `WP-14`/`WP-16` **parallel-safe**.
- **Interfaces/current boundary:** `data/course-catalog.json` → validasi katalog di `main.js` → tab, dropdown header, footer → satu filter koleksi. Pertahankan aturan invalid JSON/aset, navigasi akun, dan avatar.
- **Fixture/replacement:** not applicable; JSON lokal adalah sumber produk yang diterima, bukan fixture untuk backend.
- **Evidence/handoff:** uji pilihan kategori dan reset dari ketiga permukaan pada Public/Logged in, desktop/mobile, keyboard/Escape/luar, keadaan aktif, JSON gagal, serta regresi akun. Hasil menjadi baseline M5 untuk `WP-10`.
- **Trigger:** bila skema atau kepemilikan katalog berubah, perbarui keputusan D-05 dan peta paket sebelum tiket dibekukan.

### WP-16 — Popup detail course

- **Trace:** `OUT-03` / `REQ-21`, `REQ-22`, `SC-10` → M5 → `WP-16` → bukti detail, penutupan, dan fokus.
- **Outcome/scope:** pilihan kartu menampilkan cover, judul, deskripsi, instruktur, rating, dan harga dari course JSON yang sama. Tombol tutup dan Escape menutup popup serta mengembalikan fokus ke kartu pemicu.
- **Exclusions:** pembelian, pemutaran video, data detail buatan saat JSON gagal, perubahan skema course.
- **Dependencies:** M4 closure dan kontrak course/aset JSON (**interface/preservation prerequisite**); `WP-14`/`WP-15` **parallel-safe**. Koordinasi dengan M6 `WP-09` hanya bila mekanisme gambar berubah.
- **Interfaces/current boundary:** kartu course dan record tervalidasi di `main.js` → popup responsif → fokus kembali ke pemicu. Pertahankan filter, urutan kartu, validasi gambar, dan keadaan gagal katalog.
- **Fixture/replacement:** not applicable; JSON lokal tetap sumber produk. Tidak ada backend adapter pengganti.
- **Evidence/handoff:** uji tiap kartu, kesesuaian field JSON, close/Escape, fokus keyboard, desktop/mobile, JSON/aset gagal, dan regresi akun. Hasil menjadi baseline M5 untuk `WP-10`.
- **Trigger:** perubahan jalur gambar M6 `WP-09` yang memengaruhi popup memerlukan kesepakatan interface dan ulang observasi.

### WP-17 — Perbaikan rating dan harga kartu course

- **Sumber temuan:** komentar pengguna pada Beranda `/` di viewport 790 × 782; pada kartu pertama, bintang, teks rating `3.5 (86)`, dan harga `Rp 300K` saling menimpa. Ini adalah tambahan cakupan M5 setelah `WP-16` disetujui, bukan perubahan atas bukti persetujuan `WP-16`.
- **Outcome/scope:** susun ulang baris bawah `.course-card` agar bintang, nilai/jumlah ulasan, dan harga masing-masing terbaca penuh tanpa bertabrakan, terpotong, atau keluar dari batas kartu. Tata letak boleh beralih baris saat ruang sempit. Terapkan pada seluruh kartu dan kategori, pada Beranda Public maupun Logged in.
- **Batas:** pertahankan nilai rating/harga dari JSON, gaya visual kartu yang sudah diterima, urutan kartu, filter kategori, serta pembukaan popup detail. Tidak ada perubahan skema katalog atau data course.
- **Verifikasi keluar:** reproduksi di lebar viewport 790 px, lalu periksa desktop dan mobile pada lebar sempit dengan inspeksi visual dan batas elemen untuk setiap kartu; pastikan rating dan harga tidak saling beririsan atau melampaui kartu. Ulangi regresi filter dan popup, serta `npm run format:check`/`npm run lint` bila berkas terkait berubah.
- **Perencanaan:** buat tiket dan bukti baru untuk `WP-17` sebelum M5 gate. `WP-16` tetap approved pada commit dan kontrak tinjauannya sendiri.

### WP-18 — Route kanonis Beranda dan penataan berkas

- **Trace:** permintaan pengguna tentang `/` → `/beranda`, `OUT-03` (akses Beranda), dan preservasi `SC-01`–`SC-10` → M5 → `WP-18` → bukti respons HTTP, navigasi, aset, dan regresi Public/Logged in. Perubahan route telah dicatat dalam Project v7/Stack v6; keduanya telah disinkronkan dan D-14 menetapkan alias sebelum tiket dibekukan.
- **Outcome/scope:** kunjungan `GET`/`HEAD /` mengarah ke `/beranda`; `/beranda` menyajikan halaman Beranda dengan URL kanonis yang diminta. Pindahkan HTML, skrip, dan CSS Beranda ke lokasi yang koheren menurut route; `beranda/index.html` atau `beranda/beranda.html` adalah pilihan implementasi, bukan syarat produk. Perbarui pemetaan static server, referensi aset/import, tautan logo dan akun, tujuan setelah login/logout, serta harness dan dokumentasi yang memakai path lama. Pastikan CSS bersama tetap tersedia bagi Login/Register bila file dipindah.
- **Exclusions:** perubahan desain visual, skema katalog, perilaku newsletter/kategori/popup, mekanisme identitas/sesi, serta pergantian framework atau build tool. Tidak ada kewajiban mempertahankan URL berkas internal lama kecuali ada konsumen yang teridentifikasi saat pemeriksaan referensi.
- **Dependencies:** hasil `WP-14`–`WP-17` menjadi **preservation/verification prerequisite** sebelum pemindahan sumber bersama; M4 closure menjadi baseline akun. Tidak ada dependensi backend baru. M6 `WP-10` mengonsumsi route dan path aset akhir sebagai **interface prerequisite**.
- **Interfaces/current boundary:** ganti kontrak navigasi Beranda `/` yang saat ini dilayani `server/app.mjs` dari root `index.html`; `tests/serve.mjs` memakai perilaku direktori berbeda. `index.html` memuat `/main.js` dan `/styles.css`; Login/Register juga memakai `/styles.css`, sedangkan `account-auth.js` dan `login/login.js` mengarahkan ke `/`. Pertahankan keadaan Public/Logged in, API auth, katalog JSON, pemuatan aset, dan aksesibilitas halaman. Periksa seluruh referensi route/berkas sebelum menghapus path lama. Rencana kanonis: `/beranda` memberi 200, `/` redirect menuju `/beranda`; D-14 menetapkan `/beranda/` sebagai redirect 302 menuju `/beranda` dan `/index.html` sebagai 404 setelah path lama dipensiunkan.
- **Fixture/replacement:** not applicable; `tests/serve.mjs` adalah harness statis, bukan fixture data atau backend pengganti.
- **Evidence/handoff:** rekam status dan `Location` dari `GET`/`HEAD /`, respons HTML `/beranda`, navigasi langsung/reload, tautan dari Login/Register, hasil demo/Google login dan Logout, serta pemuatan CSS/JS/JSON/gambar tanpa 404 pada Public/Logged in desktop/mobile. Jalankan tes route server dan harness yang terdampak, `npm run format:check`, dan `npm run lint`. Serahkan daftar route/path aset final kepada M6 `WP-10` untuk verifikasi CSP.
- **Trigger:** konsumen eksternal dari `/index.html`, `/main.js`, atau `/styles.css`, kebijakan redirect permanen, atau perbedaan antara server aktif dan harness yang tidak dapat diselesaikan dalam cakupan paket memerlukan keputusan D-14 dan pembaruan Project/Stack sebelum tiket final.

### WP-19 — Halaman respons 4xx/5xx dan header bersama

- **Sumber dan trace:** permintaan pengguna setelah preview 404/500, klarifikasi bahwa “500” berarti berbagai status 5xx termasuk 502, dan instruksi terbaru untuk satu halaman serta daftar kode → judul → deskripsi → akses halaman yang jelas dan konsisten pada M5 → `WP-19` → bukti HTTP, tampilan, dan regresi header. Project v8 `OUT-03`/`DEL-03`/`REQ-24`/`REQ-25`/`SC-12`/`SC-13` dan Stack v7 `CD-19`/`CD-20` kini menjadi sumber bernomor; kode pada commit `75e2b4bdd4b2d721a9eefd47016c2e50395e16f6` menjadi baseline `observed`.
- **Outcome/scope:** satu halaman HTML yang dapat digunakan ulang menerima kode kesalahan dokumen 4xx/5xx dalam kendali aplikasi, lalu menampilkan **kode HTTP asli**, judul dan deskripsi Bahasa Indonesia dari [daftar pemetaan WP-19](M5-WP19-response-map.md), serta tombol **Kembali ke Beranda** menuju `/beranda`. Route halaman yang tidak ada tetap 404. Status 500, 502, dan kode kesalahan lain yang benar-benar dikeluarkan oleh server memakai layout yang sama dengan teks sesuai kode. Kode 1xx/2xx/3xx tetap mengikuti alur HTTP normal dan tidak masuk halaman kesalahan.
- **Header bersama:** buat satu sumber komponen/markup header yang dipakai Beranda, Login, Register, serta halaman respons 4xx/5xx, dengan variasi konten yang diperlukan setiap route. Pertahankan logo menuju `/beranda`, navigasi Public/Logged in, kategori, avatar, Logout, dan perilaku mobile yang telah diterima. Hindari salinan markup header per halaman; bentuk modul/rendering final adalah detail implementasi dalam stack HTML/CSS/JavaScript yang ada.
- **Batas:** pemetaan hanya mengatur teks untuk status 4xx/5xx yang memang dihasilkan; tidak membuat route, hak akses, atau status baru. Respons `/api/*` tetap JSON sesuai kontrak API; aset statis yang hilang tidak disajikan sebagai HTML halaman. Status HTTP asli dipertahankan, termasuk semantik `HEAD` tanpa body. Jangan mengubah 404 menjadi 5xx atau memaparkan detail exception kepada pengunjung. Redirect `/` dan `/beranda/` serta halaman `/beranda` tetap mengikuti D-14.
- **Dependencies dan interface:** `H-M5-18` route/path final adalah **interface/preservation prerequisite**; hasil `WP-14`–`WP-17` dan M4 adalah baseline regresi header. `server/app.mjs` memilih respons halaman/API, HTML/CSS/JavaScript memakai header bersama, dan tombol menuju `/beranda`. M6 `WP-10` mengonsumsi route/error HTML dan resource header akhir untuk pemeriksaan CSP. Tidak ada fixture/backend pengganti (`not applicable`).
- **Evidence/handoff:** uji pemetaan seluruh entri terdaftar pada daftar WP-19, fallback 4xx/5xx yang belum terdaftar, serta `GET`/`HEAD` untuk 404, 500, dan 502 yang dipicu secara terkendali; periksa status asli, angka kode yang ditampilkan, `Content-Type`, body atau body kosong untuk `HEAD`, teks Bahasa Indonesia, dan tujuan tombol. Periksa browser desktop/mobile untuk 404 dan contoh 4xx/5xx, serta Beranda Public/Logged in, Login, dan Register setelah ekstraksi header; uji kategori, menu akun, Logout, dan navigasi logo. Jalankan tes server yang terdampak, `npm run format:check`, dan `npm run lint`. Hasilnya menjadi `H-M5-19` untuk gate M5 dan M6 `WP-10`.
- **Trigger:** bila error terjadi setelah header respons terkirim, server tidak dapat mengganti status/body dengan halaman 5xx; catat dan uji batas itu tanpa mengklaim semua kegagalan dapat ditampilkan sebagai halaman. Respons 502/503 yang dibuat oleh gateway di luar aplikasi memerlukan konfigurasi gateway tersebut bila kelak digunakan; belum ada gateway yang dipilih dalam stack saat ini. Bila kebutuhan header berbeda dari variasi yang sudah ada atau aturan API berubah, revisi D-15 dan batas paket sebelum tiket dibekukan.

**Dependency map:** M4 closure → `WP-14`, `WP-15`, `WP-16`; hasil kartu `WP-16` → `WP-17`; `WP-14`, `WP-15`, `WP-16`, `WP-17` → `WP-18` → `WP-19` → M5 gate → M6 `WP-10`. Kontrak JSON/filter yang sudah diterima → `WP-15`/`WP-16`. Tidak ada fixture-replacement package pada M5. Edge `WP-18` → `WP-19` menjaga route kanonis dan header yang sudah berjalan ketika halaman error ditambahkan.

## Disiplin kode dan verifikasi lintas paket

[Stack v5](../../stack/supporting-stack-v5.md#formatting-and-linting-selection) memilih Prettier 3.10.3 dan ESLint 10.17.0. Setup dan perintah `npm run format:check` serta `npm run lint` telah dikomit pada baseline M4; `WP-14`–`WP-16` mengonsumsi konfigurasi itu dan masing-masing mencatat hasil untuk kode yang diubah. Formatting mencakup JS/MJS/CJS/CSS/HTML; linting JavaScript mengikuti `eslint.config.mjs` dan severity yang diterima, tanpa menambah `--max-warnings 0`. Keduanya memerlukan exit code 0 dan bukti terpisah dari uji fungsional. Jika pemeriksaan penuh menemukan pelanggaran lama di luar scope, tentukan baseline atau pengecualian melalui planning sebelum membekukan tiket; jangan lakukan cleanup repo menyeluruh.

Uji browser harus menggunakan route produksi lokal dan interaksi nyata, bukan hanya unit test. Perbandingan visual memakai [aturan visual](../visual-rules.md) serta acuan dropdown di catatan cakupan. Bukti M4 yang stabil boleh menjadi baseline regresi; perilaku M5 yang baru memerlukan observasi pada revisi kodenya sendiri. CSP aktual tetap gate M6.
