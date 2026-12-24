# Architecture Overview and Decision Register — Google SSO extension

## Klaim dan target end product

`user-intent`: [Project v5](../project/project-v5.md) menambahkan Google SSO pada Login/Register, mempertahankan login demo, dan mewajibkan Logout dari dropdown avatar untuk kedua jalur. Google yang valid menghasilkan Beranda Logged in dan bertahan saat reload; kegagalan atau pembatalan tetap Public. Tidak ada database akun. [Stack v3](../stack/stack-v3.md) memilih backend Node milik proyek, Google Identity Services, `google-auth-library`, dan sesi memori dengan cookie opaque.

`observed`: source commit `df2905abcef5330f420ec4f64e680a9cee997923` memiliki halaman `/`, `/login`, `/register`; `demo-state.js` dan dua form memakai `localStorage`; `main.js` mengatur header dan memuat katalog JSON; tombol Google belum aktif; avatar bukan kontrol; `tests/serve.mjs` hanya melayani file statis. Playwright M3 telah lulus untuk alur demo desktop/mobile. Klasifikasi saat refresh adalah **existing-code**, berbeda dari keadaan greenfield pada perencanaan M1.

End product tahap baru adalah website tiga halaman yang tetap menampilkan Beranda Public, alur demo, filter course, dan tampilan responsif; pengguna juga dapat masuk melalui Google dan mendapat sesi aplikasi yang diverifikasi backend. Setelah Logout dari avatar, kedua jenis keadaan masuk berakhir dan Beranda kembali Public. Belum ada otorisasi course, database akun, atau host produksi yang dipilih. Penyelesaian SSO membutuhkan uji Google nyata pada origin terdaftar, selain uji lokal yang terisolasi.

## Current-state preservation and replacement

| Seam saat ini | Perlakuan tahap SSO | Bukti penerimaan |
| --- | --- | --- |
| Register/Login demo dan `localStorage` | Pertahankan alur dan data contoh; tambahkan penghapusan penanda masuk saat Logout. Jangan menganggapnya identitas tepercaya. | Regresi sukses/gagal demo dan Logout/reload. |
| Header Beranda Public/Logged in | Perluas sumber keadaan untuk sesi Google; cegah perpindahan jalur masuk sampai Logout. Avatar menjadi kontrol dropdown Logout. | Capture desktop/mobile untuk Public, demo, Google, dan setelah keluar; uji percobaan berpindah jalur. |
| Tiga halaman dan aset Figma | Pertahankan struktur/responsivitas; integrasikan tombol resmi Google tanpa menyamakan gambar statis dengan SSO. | Perbandingan visual dan uji keyboard/popup. |
| Katalog JSON/filter dan validasi gambar | Pertahankan perilaku; M5 dapat menghapus penggunaan `blob:` secara terpisah. | Seluruh tab dan kegagalan muat masih benar. |
| `tests/serve.mjs` | Tetap dapat menjadi harness M3; jalur SSO memerlukan HTTP backend yang melayani aplikasi dan antarmuka sesi pada origin yang sama. | Tes mengakses server yang benar, bukan mock static server untuk klaim SSO nyata. |

## Architecture Overview

- **Batas trust:** Google Identity Services memberi bukti identitas ke browser. Browser menyampaikannya ke backend Node. Backend menggunakan library resmi untuk memverifikasi token terhadap Web Client ID sebelum membuat sesi. Identitas Google di dalam sesi memakai `sub`; e-mail hanya informasi tampilan bila diperlukan.
- **Keadaan sesi:** sesi Google adalah state di memori Node yang dirujuk cookie opaque `HttpOnly`. Reload memakai cookie yang masih berlaku; Logout mencabut sesi server dan menghapus cookie. Restart proses mengakhiri sesi. Tidak ada store bersama atau database pada tahap ini.
- **Transisi dua jalur:** akun demo dan penanda masuknya tetap di browser. UI tidak memulai login Google saat demo masih masuk atau login demo saat sesi Google masih berlaku; pengguna harus Logout dulu. Logout mencabut sesi Google bila ada dan menghapus penanda demo bila ada, sehingga Beranda Public. Data Register demo tetap ada untuk login ulang. Jika kedua keadaan ditemukan akibat state lama atau request di luar UI, sesi server Google tetap menjadi sumber identitas tepercaya yang ditampilkan sampai Logout; UI tidak membuat overlap baru.
- **Antarmuka:** tiga halaman, aset, katalog, dan batas auth tetap pada satu origin HTTP. Bentuk route, payload, cookie, masa berlaku, dan penanganan error ditetapkan saat ticket design tanpa mengubah keputusan trust.
- **Keamanan browser:** request pembentukan dan pengakhiran sesi harus menolak origin/CSRF yang tidak sah. Cookie membutuhkan atribut yang sesuai untuk lingkungan. Google GIS dapat membutuhkan CSP/COOP yang berbeda dari kandidat lama M4 CSP; policy final harus diuji dari header respons server dengan Google sungguhan.
- **Bukti:** tes lokal dengan verifier yang dapat dikendalikan membuktikan kontrak token/sesi, termasuk negatif. Ini tidak menggantikan uji Google sungguhan setelah Web Client ID tersedia. Screenshot dan regresi M3 tetap menjadi dasar tampilan.

## Decision Register

| ID | Status | Keputusan dan cakupan saat ini | Dampak / pemicu tinjau ulang |
| --- | --- | --- | --- |
| D-01 | confirmed | Origin yang sama untuk halaman, aset, dan state; [catatan awal](architecture.md#d-01-batas-aplikasi). | Diperluas ke antarmuka backend; revisi bila host berubah. |
| D-02 | confirmed | Data dan penanda demo memakai `localStorage`; [catatan awal](architecture.md#d-02-umur-dan-reset-data-contoh). | Logout menghapus penanda, bukan data Register; WP-12. |
| D-03 | confirmed | Login demo hanya simulasi UI; [catatan awal](architecture.md#d-03-batas-simulasi-akun). | Google adalah jalur trust terpisah, bukan peningkatan kepercayaan demo. |
| D-04 | confirmed | Bukti browser dan review visual; [catatan awal](architecture.md#d-04-bukti-review). | Diperluas ke bukti SSO dan Logout; WP-13. |
| D-05 | confirmed | JSON katalog dan filter; [catatan awal](architecture.md#d-05-fixture-course-dan-filter-kategori). | Perilaku dipertahankan di WP-09/WP-13. |
| D-06 | confirmed | Aset dan capture Figma; [aturan visual](visual-rules.md). | Tombol Google resmi memerlukan review selisih visual yang jelas. |
| D-07 | confirmed | Jenis Kelamin pada Register demo; [catatan awal](architecture.md#d-07-jenis-kelamin-pada-register). | Jalur Google tidak meminta form demo; WP-12. |
| D-08 | superseded | Kandidat CSP hanya `'self'` untuk demo pada [catatan awal](architecture.md#d-08-csp-untuk-demo-browser) tidak mencakup Google. | Diganti D-11; WP-10 tidak boleh memakai policy lama tanpa uji GIS. |

### D-09 Batas identitas dan sesi Google

- **Status:** `confirmed` oleh Project v5 dan Stack v3.
- **Keputusan:** backend Node memverifikasi ID token dengan `google-auth-library`, lalu membuat sesi memori yang dirujuk cookie opaque. Tidak ada database akun. Demo tetap terpisah.
- **Dampak:** M4 `WP-11`–`WP-13`; antarmuka backend, cookie, sesi, dan uji positif/negatif. Mengaktifkan paket backend tanpa memilih host produksi.
- **Revisit:** kebutuhan restart/multi-instance mempertahankan sesi, penyimpanan profil, atau akses terlindungi baru.

### D-10 Prioritas state dan Logout dua jalur

- **Status:** `confirmed` oleh pilihan pengguna saat perencanaan tiket M4; arah lama yang mengizinkan perpindahan tanpa Logout diganti.
- **Keputusan:** UI menolak memulai jalur masuk lain selagi demo atau Google masih masuk; pengguna harus Logout lebih dulu. Logout mencabut sesi Google bila ada dan menghapus penanda demo bila ada, tetapi mempertahankan data Register demo. Bila state lama atau request di luar UI meninggalkan kedua keadaan sekaligus, sesi Google yang diverifikasi backend mendapat prioritas tampilan sampai Logout; UI tidak boleh membuat overlap melalui alur normal.
- **Dampak:** M4 `WP-12`/`WP-13`; uji guard kedua arah, state overlap lama, Logout/reload dan data Register demo. Backend tetap tidak mempercayai penanda demo dan tidak dapat menggunakannya untuk memutuskan penerbitan sesi Google.
- **Revisit:** keputusan produk kemudian mengizinkan perpindahan akun tanpa Logout atau mengubah penanganan state overlap lama.

### D-11 CSP setelah integrasi Google

- **Status:** `proposed`; mengganti D-08.
- **Arah:** WP-09 menghilangkan kebutuhan gambar `blob:`. WP-10 kemudian menetapkan header CSP lokal dari resource yang benar-benar dibutuhkan tiga halaman dan Google GIS; jangan membuka sumber luas hanya agar tes lulus. COOP dan popup diperiksa pada browser yang digunakan. Host produksi tetap terpisah.
- **Dampak:** M5 `WP-09`/`WP-10`, setelah M4 `WP-13` untuk policy final.
- **Revisit:** perubahan model GIS, host, browser, atau resource yang diamati.

## Research and uncertainty

- **R-03 — Apakah Google mengelola sesi aplikasi?** [Integrasi resmi Google](https://developers.google.com/identity/gsi/web/guides/integrate) menyatakan Google memberi ID token, sedangkan aplikasi mengelola sesi sendiri. `documented`, keyakinan tinggi. Dampak: WP-11 memiliki sesi backend; tombol di browser saja tidak memenuhi SSO.
- **R-04 — Apa syarat verifikasi?** [Panduan token resmi](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token) menjelaskan signature, audience, issuer, expiry, dan `sub`. `documented`, keyakinan tinggi. Dampak: uji negatif WP-11/WP-13.
- **R-05 — Apa yang belum tersedia?** [Setup resmi Google](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid) mensyaratkan Web Client ID dan authorized origin. `documented`; kode dan percakapan menunjukkan nilai itu belum tersedia, `observed`/`user-intent`. Dampak: WP-13 tidak dapat menutup gerbang Google nyata sampai konfigurasi ada.
- **R-06 — Apakah CSP lama cukup?** D-08 mengizinkan sumber sendiri saja, sedangkan dokumentasi setup Google menyebut resource GIS eksternal dan kemungkinan kebutuhan CSP/COOP. `documented` + `inferred`, keyakinan tinggi bahwa D-08 perlu revisi; policy final `unknown` sampai browser diuji. Dampak: WP-10 setelah integrasi.
