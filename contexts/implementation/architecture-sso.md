# Architecture Overview and Decision Register — M4 baseline dan M5 Beranda

## Klaim dan target end product

**Current M5 refresh:** [Project v6](../project/project-v6.md), [Stack v5](../stack/stack-v5.md), dan [M4 closure](../../checkpoints/M4-CLOSURE-001.md) kini menjadi baseline aktif pada source commit `a0dadcc2e82bec07f8587775ac674e75d02f576a`. Uraian M4 historis di bawah menjelaskan keputusan saat integrasi berlangsung; klaim bahwa WP-12/13, Google nyata, atau setup statis masih pending tidak berlaku untuk status aktif. M5 memperluas Beranda dengan newsletter browser lokal, kategori dari JSON yang sama, dan popup course; M6 tetap memiliki gate CSP server.

`user-intent`: [Project v5](../project/project-v5.md) menambahkan Google SSO pada Login/Register, mempertahankan login demo, dan mewajibkan Logout dari dropdown avatar untuk kedua jalur. Google yang valid menghasilkan Beranda Logged in dan bertahan saat reload; kegagalan atau pembatalan tetap Public. Tidak ada database akun. [Stack v4](../stack/stack-v4.md) memilih backend Node milik proyek, Google Identity Services, `google-auth-library`, sesi memori dengan cookie opaque, Prettier 3.10.3, dan ESLint 10.17.0.

`observed`: source commit `703f6d558b3217c83a4f947bec313a1cdbe16693` telah menyelesaikan backend `WP-11` dengan route aplikasi dan sesi pada server Node; [CK WP-11](../../feedback/M4-WP11-CK-001-703f6d5.md) memberi `PASS`. Alur demo, header, dan katalog dari M3 tetap menjadi baseline; UI Google dan avatar Logout belum diterima sebagai `WP-12`. `package.json` pada commit tersebut belum memuat Prettier/ESLint. Working tree terpisah memuat konfigurasi dan script keduanya yang belum dikomit; pemeriksaan lokal `npm run format:check` dan `npm run lint` lulus pada working tree itu. Klasifikasi saat refresh tetap **existing-code**.

End product tahap baru adalah website tiga halaman yang tetap menampilkan Beranda Public, alur demo, filter course, dan tampilan responsif; pengguna juga dapat masuk melalui Google dan mendapat sesi aplikasi yang diverifikasi backend. Setelah Logout dari avatar, kedua jenis keadaan masuk berakhir dan Beranda kembali Public. Belum ada otorisasi course, database akun, atau host produksi yang dipilih. Penyelesaian SSO membutuhkan uji Google nyata pada origin terdaftar, selain uji lokal yang terisolasi.

## Current-state preservation and replacement

| Seam saat ini | Perlakuan tahap SSO | Bukti penerimaan |
| --- | --- | --- |
| Register/Login demo dan `localStorage` | Pertahankan alur dan data contoh; tambahkan penghapusan penanda masuk saat Logout. Jangan menganggapnya identitas tepercaya. | Regresi sukses/gagal demo dan Logout/reload. |
| Header Beranda Public/Logged in | Perluas sumber keadaan untuk sesi Google; cegah perpindahan jalur masuk sampai Logout. Avatar menjadi kontrol dropdown Logout. | Capture desktop/mobile untuk Public, demo, Google, dan setelah keluar; uji percobaan berpindah jalur. |
| Tiga halaman dan aset Figma | Pertahankan struktur/responsivitas; integrasikan tombol resmi Google tanpa menyamakan gambar statis dengan SSO. | Perbandingan visual dan uji keyboard/popup. |
| Katalog JSON/filter dan validasi gambar | Pertahankan perilaku; M6 `WP-09` dapat menghapus penggunaan `blob:` secara terpisah. | Seluruh tab dan kegagalan muat masih benar. |
| `tests/serve.mjs` | Tetap dapat menjadi harness M3; jalur SSO memerlukan HTTP backend yang melayani aplikasi dan antarmuka sesi pada origin yang sama. | Tes mengakses server yang benar, bukan mock static server untuk klaim SSO nyata. |
| Formatter/linter pada working tree | Prettier dan ESLint sudah dapat dijalankan lokal tetapi konfigurasi belum ada pada commit WP-11. WP-12 menghasilkan setup yang dikomit sebelum pemeriksaan statis menjadi handoff ke WP-13; WP-11 yang sudah approved tidak diberi syarat baru. | Bukti setup pada commit WP-12 dan hasil pemeriksaan scoped WP-12/WP-13. |

## Architecture Overview

- **Batas trust:** Google Identity Services memberi bukti identitas ke browser. Browser menyampaikannya ke backend Node. Backend menggunakan library resmi untuk memverifikasi token terhadap Web Client ID sebelum membuat sesi. Identitas Google di dalam sesi memakai `sub`; e-mail hanya informasi tampilan bila diperlukan.
- **Keadaan sesi:** sesi Google adalah state di memori Node yang dirujuk cookie opaque `HttpOnly`. Reload memakai cookie yang masih berlaku; Logout mencabut sesi server dan menghapus cookie. Restart proses mengakhiri sesi. Tidak ada store bersama atau database pada tahap ini.
- **Transisi dua jalur:** akun demo dan penanda masuknya tetap di browser. UI tidak memulai login Google saat demo masih masuk atau login demo saat sesi Google masih berlaku; pengguna harus Logout dulu. Logout mencabut sesi Google bila ada dan menghapus penanda demo bila ada, sehingga Beranda Public. Data Register demo tetap ada untuk login ulang. Jika kedua keadaan ditemukan akibat state lama atau request di luar UI, sesi server Google tetap menjadi sumber identitas tepercaya yang ditampilkan sampai Logout; UI tidak membuat overlap baru.
- **Antarmuka:** tiga halaman, aset, katalog, dan batas auth tetap pada satu origin HTTP. Bentuk route, payload, cookie, masa berlaku, dan penanganan error ditetapkan saat ticket design tanpa mengubah keputusan trust.
- **Keamanan browser:** request pembentukan dan pengakhiran sesi harus menolak origin/CSRF yang tidak sah. Cookie membutuhkan atribut yang sesuai untuk lingkungan. Google GIS dapat membutuhkan CSP/COOP yang berbeda dari kandidat lama M4 CSP; policy final harus diuji dari header respons server dengan Google sungguhan.
- **Bukti:** tes lokal dengan verifier yang dapat dikendalikan membuktikan kontrak token/sesi, termasuk negatif. Ini tidak menggantikan uji Google sungguhan setelah Web Client ID tersedia. Screenshot dan regresi M3 tetap menjadi dasar tampilan.
- **Disiplin kode M4:** pilihan Prettier dan ESLint dari Stack v4 berlaku bagi perubahan kode berikutnya. WP-12 menjadi pemilik setup yang dikomit; WP-13 mengonsumsi perintah dan konfigurasi itu untuk cakupan kodenya sendiri. Hasil pemeriksaan statis dicatat terpisah dari bukti uji fungsional. Aturan ini memerlukan pembaruan ticket set sebelum mengikat tiket WP-12/13; kontrak WP-11 yang approved tidak berubah.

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
- **Arah:** WP-09 menghilangkan kebutuhan gambar `blob:` pada `beranda/beranda.js`. WP-10 memakai report-only sebagai diagnosis, kemudian menetapkan header CSP enforced dari resource yang benar-benar dibutuhkan `/beranda`, Login/Register, halaman respons 4xx/5xx, dan GIS. Perubahan working tree `server/csp.mjs`/`server/app.mjs` baru mengirim report-only dengan `img-src blob:` dan belum mengesahkan policy final. Laporan lokal menemukan enam pelanggaran inline style GIS; penyebab dan allowance sempit diuji pada origin terdaftar sebelum enforcement. COOP dan popup diperiksa pada browser yang digunakan. Host produksi tetap terpisah.
- **Dampak:** M6 `WP-09`/`WP-10`, setelah M4 `WP-13` dan gate M5 untuk policy final; lihat [peta aktif](milestones-v2.md).
- **Revisit:** perubahan model GIS, host, browser, resource yang diamati, atau hasil sign-in nyata di bawah policy. Lihat [rekonsiliasi bukti M6](milestones/M6-csp-hardening.md#rekonsiliasi-kode-dan-laporan-csp).

### D-12 Formatting dan linting untuk pekerjaan M4 berikutnya

- **Status:** `confirmed`; diterapkan pada revisi tiket WP-12/13 dan dibuktikan pada [M4 closure](../../checkpoints/M4-CLOSURE-001.md). Tidak berlaku surut pada WP-11 yang approved. Pilihan alat kini dicatat [Stack v5](../stack/supporting-stack-v5.md#formatting-and-linting-selection).
- **Keputusan dan otoritas:** Prettier 3.10.3 menangani formatting JavaScript/CSS/HTML; ESLint 10.17.0 dengan `@eslint/js` recommended menangani linting JavaScript browser/Node. Satu otoritas pemilihan alat adalah Stack v4; konfigurasi repo yang dikomit oleh WP-12 menjadi otoritas perintah aktual.
- **Cakupan dan owner:** WP-12 memiliki setup konfigurasi, script, dan dokumentasi pemakaian yang kini ada di working tree tetapi belum dikomit. WP-12 membuktikan file yang diubahnya; WP-13 mengonsumsi setup tersebut dan membuktikan file kode yang diubahnya. Berkas `node_modules`, hasil tes, `.agents`, dan `.atlas` bukan source yang diperiksa. M5 memiliki perencanaan tersendiri sebelum syarat baru ditambahkan ke tiketnya.
- **Entrypoint dan hasil:** pada konfigurasi working tree yang diamati, `npm run format:check` menjalankan Prettier check untuk `js/mjs/cjs/css/html`; `npm run lint` menjalankan ESLint untuk JavaScript. Setiap pemeriksaan harus selesai dengan exit code 0 dan bukti perintah, commit, serta cakupan perubahan. ESLint recommended menghasilkan error yang memblokir exit code; tidak ada kebijakan `--max-warnings 0` yang dipilih. Formatting dan linting adalah hasil terpisah; tes fungsional tidak menggantikannya.
- **Setup, baseline, dan pengecualian:** commit WP-11 belum berisi alat ini; WP-12 harus terlebih dahulu mengikat konfigurasi dan perintah ke commit kodenya. Working tree lulus kedua perintah pada 2026-12-24, tetapi itu bukan baseline commit yang diterima. Jika pemeriksaan penuh mengungkap pelanggaran lama, tentukan baseline dan cakupan perbaikan secara eksplisit sebelum mengubah tiket; jangan merapikan file tak terkait atau menganggap pengecualian sudah disetujui. Saat ini tidak ada pengecualian yang disetujui.
- **Dampak/revisit:** M4 `WP-12` → `WP-13` untuk handoff setup; ticket set M4 perlu direvisi atau disupersesi sebelum GO WP-12. Tinjau ulang bila konfigurasi yang dikomit berbeda, lint severity berubah, atau baseline lama perlu pengecualian.

### D-13 Batas data dan interaksi M5 Beranda

- **Status:** `confirmed` oleh Project v6, Stack v5, dan rencana M5 pada source commit `a0dadcc2`.
- **Keputusan:** daftar newsletter adalah state `localStorage` browser yang terpisah dari akun demo dan sesi Google; tidak ada request pengiriman. Tab, dropdown header, footer, dan popup memakai satu `data/course-catalog.json` yang sudah divalidasi. Kegagalan katalog tidak menghasilkan kategori atau detail buatan. Popup memulihkan fokus ke kartu pemicu.
- **Dampak:** M5 `WP-14`–`WP-16`; M6 `WP-10` menguji interaksi ini di bawah header CSP yang sebenarnya.
- **Revisit:** pengiriman email nyata, sinkronisasi lintas perangkat, perubahan skema/kepemilikan katalog, atau perilaku pembelian/pemutaran.

### D-14 Route kanonis dan batas berkas Beranda

- **Status:** `confirmed`. Project v7 menetapkan URL kanonis `/beranda` dan pengalihan dari `/`; Stack v6 CD-18 mempertahankan HTTP satu origin.
- **Evidence/rationale:** pada code commit `4e8de03f24198a801092f2363e7d41c6eaecb0ee`, `server/app.mjs` mengizinkan `/`, `/index.html`, `/main.js`, dan `/styles.css`; HTML Beranda ada di root. Login/Register mengonsumsi `/styles.css`, dan beberapa navigasi akun mengarah ke `/`. `tests/serve.mjs` memiliki aturan direktori sendiri. Project v7 menetapkan URL kanonis. Pemeriksaan referensi pada source commit tersebut menemukan `/index.html` hanya dalam allowlist server, sedangkan `/styles.css` dipakai Login/Register dan `/` dipakai tautan serta tujuan login/logout. Tidak ditemukan konsumen eksternal yang didokumentasikan.
- **Keputusan:** server aplikasi dan harness memberi respons 302 untuk GET/HEAD `/` dan `/beranda/` dengan `Location: /beranda`; GET/HEAD `/beranda` menyajikan Beranda dengan 200. `/index.html` tidak menjadi alias dan memberi 404 setelah berkas root lama dipensiunkan. Status 302 dipilih untuk pengalihan lokal yang tidak perlu dicache permanen. CSS bersama yang dipakai Login/Register tetap dapat dimuat; path skrip/aset Beranda mengikuti lokasi final tanpa alias file internal lama yang tidak memiliki konsumen. Bentuk berkas dan pemisahan CSS adalah detail tiket.
- **Dampak:** M5 `WP-18`, tautan Login/Register, tujuan setelah auth/Logout, harness statis, regresi M4/M5; M6 `WP-10` harus menguji CSP pada route HTML dan path aset final.
- **Revisit:** bila konsumen eksternal path berkas lama ditemukan, kebutuhan redirect permanen muncul, atau server/harness tidak dapat menyamakan route, buka ulang D-14 sebelum GO. Project v7 dan Stack v6 sudah sinkron.

### D-15 Header bersama dan respons kesalahan halaman

- **Status:** `confirmed` untuk hasil yang diminta pengguna pada `WP-19`; Project v8 `REQ-24`/`REQ-25` dan Stack v7 `CD-19`/`CD-20` sudah sinkron untuk tiket WP-19.
- **Evidence/rationale:** pada source commit `75e2b4bdd4b2d721a9eefd47016c2e50395e16f6`, `beranda/index.html`, `login/index.html`, dan `register/index.html` masing-masing menulis markup header, sedangkan `server/app.mjs` mengirim JSON untuk route halaman yang tidak dikenal dan pada catch 500. Pengguna menerima preview 404/500 dengan header, kode, judul, deskripsi, dan tombol Beranda, lalu mengklarifikasi bahwa cakupan “500” adalah berbagai status 5xx seperti 502 dan meminta satu halaman dengan pemetaan kode/judul/deskripsi. Daftar status aktif mengacu pada registry IANA di catatan WP-19.
- **Keputusan:** satu sumber header melayani halaman yang ada dan halaman error dengan variasi yang mempertahankan perilaku setiap halaman. Satu halaman respons menerima status dokumen 4xx/5xx yang benar-benar dihasilkan aplikasi; pengendali memetakan kode ke judul/deskripsi Bahasa Indonesia menurut [daftar WP-19](milestones/M5-WP19-response-map.md), dengan fallback per kelas untuk kode belum terdaftar. Halaman menampilkan kode asli dan tombol `/beranda`. API tetap JSON, aset hilang tetap dapat dibedakan dari navigasi halaman, 1xx/2xx/3xx tidak masuk halaman error, dan `HEAD` tidak mengirim body. Tidak ada framework baru yang dipilih; bentuk komponen tepatnya ditentukan pada implementasi `WP-19`.
- **Dampak:** M5 `WP-19` setelah `H-M5-18`; regresi Beranda Public/Logged in, Login/Register, kategori, avatar, Logout, dan mobile; M6 `WP-10` menguji halaman/error HTML dan resource header akhir di bawah CSP.
- **Revisit:** perubahan kontrak API, variasi header yang tidak dapat memenuhi perilaku lama, kebutuhan halaman error setelah respons HTTP terlanjur dimulai, atau gateway eksternal yang menghasilkan 5xx di luar kendali aplikasi.

## Research and uncertainty

- **R-03 — Apakah Google mengelola sesi aplikasi?** [Integrasi resmi Google](https://developers.google.com/identity/gsi/web/guides/integrate) menyatakan Google memberi ID token, sedangkan aplikasi mengelola sesi sendiri. `documented`, keyakinan tinggi. Dampak: WP-11 memiliki sesi backend; tombol di browser saja tidak memenuhi SSO.
- **R-04 — Apa syarat verifikasi?** [Panduan token resmi](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token) menjelaskan signature, audience, issuer, expiry, dan `sub`. `documented`, keyakinan tinggi. Dampak: uji negatif WP-11/WP-13.
- **R-05 — Apa yang belum tersedia?** [Setup resmi Google](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid) mensyaratkan Web Client ID dan authorized origin. `documented`; kode dan percakapan menunjukkan nilai itu belum tersedia, `observed`/`user-intent`. Dampak: WP-13 tidak dapat menutup gerbang Google nyata sampai konfigurasi ada.
- **R-06 — Apakah CSP lama cukup?** D-08 mengizinkan sumber sendiri saja, sedangkan dokumentasi setup Google menyebut resource GIS eksternal dan kemungkinan kebutuhan CSP/COOP. `documented` + `inferred`, keyakinan tinggi bahwa D-08 perlu revisi; policy final `unknown` sampai browser diuji. Dampak: WP-10 setelah integrasi.
- **R-07 — Apakah pilihan formatter/linter Stack v4 sudah menjadi baseline kode?** `git show 703f6d5:package.json` dan inventaris file terlacak menunjukkan belum; working tree memiliki Prettier/ESLint dan kedua check lokal lulus. `observed`, keyakinan tinggi untuk status repo saat refresh. Dampak: D-12 menempatkan setup di WP-12 dan melarang klaim bahwa WP-11 telah memenuhi pemeriksaan statis baru; status perlu ditinjau pada commit WP-12.
