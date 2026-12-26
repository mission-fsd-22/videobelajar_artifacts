# M6 — CSP lokal setelah M5 dan Google SSO

**Status:** `achieved` pada [M6 closure](../../../checkpoints/M6-CLOSURE-001.md), code commit `60b42ae0b12a82ba8c3efa1a7aefb9796445c813`; `WP-09` dan `WP-10` approved. Sumber produk [Project v8](../../project/project-v8.md) (`OUT-01`–`OUT-03`, `SC-01`–`SC-13`) dan batas teknis [Stack v7](../../stack/stack-v7.md) (`CD-08`, `CD-13`, `CD-17`–`CD-20`). Diagnosis CSP di bawah berasal dari masa perencanaan dan bukan bukti gate; hasil akhir menggunakan header enforced dari server serta alur Google nyata pada origin lokal terdaftar.

**Hasil yang dituju:** server aplikasi mengirim CSP yang *enforced* pada dokumen `/beranda`, `/login/`, `/register/`, dan respons kesalahan dokumen 4xx/5xx. Redirect `/` dan `/beranda/`, API, aset, serta HEAD mempertahankan status dan perilaku M5. Public, demo, Google SSO nyata, Logout, katalog, newsletter, kategori, footer, dan popup course bekerja pada desktop/mobile dengan policy tersebut. Klaim hanya untuk server lokal dan origin yang diuji; host produksi belum dipilih.

## Rekonsiliasi kode dan laporan CSP

Catatan bagian ini merekam diagnosis sebelum implementasi. Bukti akhir dan keputusan status ada pada [M6 closure](../../../checkpoints/M6-CLOSURE-001.md).

| Bukti | Temuan dan dampak |
| --- | --- |
| `beranda/beranda.js` `verifyAssets()` pada HEAD M5 dan working tree | `URL.createObjectURL(await response.blob())` masih dipakai untuk memeriksa gambar. `WP-09` perlu menghapus kebutuhan `blob:` tanpa menghilangkan deteksi aset hilang, tipe bukan gambar, gambar rusak, dan keadaan gagal katalog. Kartu serta popup memakai path cover/metadata dari JSON yang sama. |
| `server/app.mjs`, `server/csp.mjs`, `tests/csp-report.mjs`, `package.json` pada working tree | Perubahan lokal menambahkan `Content-Security-Policy-Report-Only` dari server dan perintah `npm run test:csp`. Kandidat sementara masih mengizinkan `blob:`/`data:` pada `img-src`; belum ada header `Content-Security-Policy` yang enforced. Perubahan lokal ini harus ditinjau terhadap commit aktual saat paket M6 dikerjakan. |
| `test-results/csp-report/observations.json`, Chrome 159, 25 Des 2026 17:23 UTC | Empat dokumen `/beranda`, `/login/`, `/register/`, `/missing-page` menerima report-only pada server diagnostik dengan Client ID terkontrol. Enam laporan `style-src-elem`/`style-src-attr` untuk inline style GIS pada Login/Register. `/gsi/button` memberi 403 karena Client ID tidak terdaftar; Google sign-in dan popup tidak diuji. Laporan memakai bentuk skrip sebelum field `headerSource`/`cspAssessment` ditambahkan. |
| `test-results/csp-localhost/observations.json`, Chrome 159, 25 Des 2026 17:49 UTC | Origin `http://localhost:3000` tidak mengirim report-only; `CSP_REQUIRE_HEADER=0` membuat hasil `not-assessable-missing-header`. Popup Google terbuka, tetapi dua `/gsi/button` tetap 403. Ini bukan bukti header server atau SSO berhasil. |
| `test-results/csp-injected/observations.json`, Chrome 159, 25 Des 2026 17:55 UTC | Kandidat report-only disuntikkan Playwright pada empat respons dokumen (`headerSource: playwright-injected-candidate`), enam pelanggaran inline style GIS tercatat, dan popup menuju `accounts.google.com` terbuka. Ini membuktikan observasi kandidat di browser, bukan header dari server atau sign-in selesai. |

Laporan pada `test-results/` adalah hasil lokal yang diabaikan Git. Ikat bukti gate nanti ke commit kode, policy tepat, asal header (`server`), origin terdaftar, browser, viewport, skenario, dan path artefak yang dipertahankan. Jangan menganggap hitungan violation nol, tombol terlihat, atau popup terbuka sebagai bukti Google SSO; catat hasil login, sesi, reload, dan Logout nyata secara tersanitasi. Pelanggaran inline style GIS adalah pertanyaan policy yang harus diselesaikan dari perilaku browser dan kebutuhan GIS pada origin terdaftar; allowance luas belum dapat dibenarkan oleh laporan ini.

## Execution-planning map

### WP-09 — Validasi gambar katalog tanpa URL `blob:`

- **Trace:** `OUT-01`, `SC-02` → M6 → `WP-09` → gambar katalog dan popup berfungsi tanpa kebutuhan `blob:`.
- **Scope:** ganti jalur `verifyAssets()` di `beranda/beranda.js`; pertahankan JSON sebagai satu sumber kategori/course, filter, path gambar same-origin, serta keadaan gagal saat aset hilang, bukan gambar, atau tidak dapat didekode. Periksa cover di kartu dan popup pada desktop/mobile.
- **Exclusions:** perubahan skema katalog, data akun, CSP final, Google, atau layanan gambar baru.
- **Dependencies:** M3 katalog dan M5 closure (**preservation prerequisite**). Tidak ada pekerjaan M5 yang masih paralel pada keadaan sekarang.
- **Interfaces/current boundary:** `data/course-catalog.json` → validasi aset → DOM kartu/popup; sumber gambar tetap aset lokal pada server aplikasi. `blob:` pada `img-src` kandidat hanya dapat dihapus setelah jalur ini terbukti.
- **Fixture/replacement:** JSON lokal adalah sumber produk MVP; tidak ada paket backend pengganti dalam scope. Jika backend katalog diminta, Project/Stack Context perlu direvisi sebelum paket pengganti ditetapkan.
- **Evidence/handoff:** hasil gambar valid, hilang, MIME keliru, decode rusak, JSON gagal, filter, popup/fokus kembali, Public/Logged in, desktop/mobile, bersama pemeriksaan tidak ada `createObjectURL` pada jalur katalog. Serahkan path/resource map kepada `WP-10`.
- **Trigger:** perubahan mekanisme gambar menuntut ulang bukti popup M5 yang terdampak.

### WP-10 — Policy CSP server dan regresi browser

- **Trace:** `OUT-01`–`OUT-03`, `SC-01`–`SC-13` → M6 → `WP-10` → header enforced, alur produk, dan hasil GIS/COOP pada origin uji.
- **Scope:** gunakan report-only sebagai diagnosis, putuskan allowance sempit dari resource dan pelanggaran yang diamati, lalu kirim header enforced dari `server/app.mjs`. Periksa dokumen sukses serta 4xx/5xx, redirect root/alias, HEAD, API, aset, katalog, form, dan jalur Google popup. Kandidat `server/csp.mjs` pada working tree bukan policy yang sudah diterima.
- **Exclusions:** host produksi, akun/database baru, layanan newsletter, transaksi course, atau perubahan perilaku produk M5.
- **Dependencies:** `WP-09` (**sequence**: hilangnya kebutuhan `blob:`); M4 `WP-13` dan M5 closure termasuk `H-M5-19` (**verification prerequisites**). Laporan report-only saat ini adalah input penelitian, bukan predecessor yang sudah meluluskan gate.
- **Interfaces/current boundary:** respons HTTP Node satu origin untuk HTML, error, API, redirect, aset dan HEAD; GIS di `accounts.google.com`; sesi Google terverifikasi di backend, demo/newsletter di browser. Pertahankan status 4xx/5xx, redirect `/` → `/beranda`, serta fungsi header bersama.
- **Fixture/replacement:** Client ID terkontrol hanya untuk diagnosis. Uji Google nyata pada origin terdaftar wajib untuk gate; tidak ada adapter backend pengganti.
- **Evidence/handoff:** header mentah dari server untuk `/beranda`, `/login/`, `/register/`, dan contoh dokumen 404/5xx terkontrol; bukti status/header redirect, HEAD, API/aset; policy tepat, violation dan request gagal, sumber GIS, COOP/popup, serta alur positif/negatif Public/demo/Google/Logout/M5 di desktop/mobile. Catat commit, origin, browser, viewport, skenario, dan hasil tanpa credential atau data pribadi. Jalankan `npm run format:check` dan `npm run lint` terpisah pada revisi kode yang sama. Hasil gate menjadi batas klaim CSP lokal.
- **Trigger:** pelanggaran GIS inline style, sumber baru, popup/COOP, origin, browser, atau perubahan host memicu penilaian policy dan regresi ulang. Jika perilaku terblokir, revisi dependensi atau policy secara terbatas dan ulangi gate.

**Dependensi yang telah dipenuhi:** M3/M5 → `WP-09` → `WP-10`; M4 `WP-13` dan M5 closure → `WP-10`. D-08 self-only [superseded](../architecture-sso.md#d-11-csp-setelah-integrasi-google) oleh D-11 yang telah dikonfirmasi untuk server lokal melalui [M6 closure](../../../checkpoints/M6-CLOSURE-001.md). Tidak ada migrasi database. Aktivasi produksi membutuhkan keputusan host dan verifikasi header pada host itu.
