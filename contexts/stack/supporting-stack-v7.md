# Supporting Stack Context — videobelajar dengan Google SSO

Pasangan dokumen: [Stack Context v7](stack-v7.md). Sumber proyek: [Project Context v8](../project/project-v8.md) dan [supporting v8](../project/supporting-project-v8.md).

| Metadata | Nilai |
| --- | --- |
| Revisi / format | v7 / `create-stack-context@v5` |
| Status | `ready` untuk perencanaan M5; uji Google nyata M4 tercatat pada closure |
| Code repository / source commit | `https://github.com/mission-fsd-22/videobelajar.git` / `75e2b4bdd4b2d721a9eefd47016c2e50395e16f6` |
| Pemeriksaan sumber eksternal | 2026-12-24 UTC |

Revisi v7 menambah CD-19/CD-20 untuk respons kesalahan dan header bersama dari Project v8; pilihan teknologi tetap. Revisi v6 menambah CD-18 untuk URL kanonis Beranda dari Project v7; teknologi terpilih tetap sama. Commit terikat v7 sudah memuat pemindahan route, sebelum implementasi WP-19. Revisi v5 menambah kasus M5 dari Project v6 tanpa memilih layanan produk baru. Revisi v4 menambahkan penilaian formatter/linter dan memilih garis `google-auth-library` 11.x sebelum M4 selesai. Source commit ini memuat konfigurasi Prettier/ESLint dan implementasi M4 dengan `google-auth-library` 10.5.0. Revisi v5 menyelaraskan pilihan library dengan baseline M4 yang diterima; v4 tetap sebagai riwayat keputusan sebelum implementasi.

## Source-to-Case Coverage Ledger

| Sumber Project v8 | Aturan atau batas material | Disposisi |
| --- | --- | --- |
| `OUT-01`, `DEL-01` | Tiga halaman responsif dan alur Public/demo yang sudah diterima. | `CD-01`–`CD-08`, `CD-12`. |
| `REQ-01`, `REQ-02` | Kontrol Login/Register, termasuk pilihan Google. | `CD-02`, `CD-04`, `CD-05`, `CD-09`, `CD-10`. |
| `REQ-03`, `REQ-04`, `REQ-07`, `REQ-13` | Konten Beranda, viewport, dan aset Figma. | `CD-05`, `CD-07`. |
| `REQ-05`, `REQ-06` | Navigasi dan header Public/Logged in. | `CD-01`, `CD-03`, `CD-11`, `CD-12`. |
| `REQ-08` | Validasi browser tahap awal; batas newsletter lama disupersesi REQ-19. | `CD-02`, `CD-04`; newsletter M5 pada `CD-14`. |
| `REQ-09`, `REQ-10`, `SC-03` | Register/Login demo dan hasil sukses/gagal. | `CD-02`, `CD-03`, `CD-04`, `CD-12`. |
| `REQ-11` | Usulan dropdown hover lama disupersesi oleh REQ-20. | `CD-15`. |
| `REQ-12`, `SC-02` | JSON kategori/course dan filter tab. | `CD-08`. |
| `REQ-14` | Jenis Kelamin pada Register desktop/mobile. | `CD-02`, `CD-05`; tidak menambah pilihan teknologi. |
| `SC-01`, `SC-04` | Playwright, visual Figma, dan keputusan review. | `CD-05`, `CD-07`. |
| `OUT-02`, `DEL-02` | Google SSO nyata melalui backend Node dan sesi tanpa database. | `CD-09`–`CD-13`. |
| `REQ-15` | Google sebagai jalur kedua, demo tetap ada. | `CD-09`, `CD-12`. |
| `REQ-16` | Verifikasi identitas mendahului sesi. | `CD-09`, `CD-10`. |
| `REQ-17` | Backend Node dan tanpa database akun. | `CD-09`, `CD-11`, `CD-13`. |
| `REQ-18`, `SC-07` | Dropdown avatar Logout untuk Google dan demo. | `CD-11`, `CD-12`. |
| `SC-05` | Google valid/gagal, reload, dan Beranda Logged in/Public. | `CD-09`–`CD-11`. |
| `SC-06` | Alur demo tetap bekerja. | `CD-12`. |
| Project v8, Definisi Domain | Akun demo, identitas Google, sesi, kategori, course, dan minat newsletter. | `CD-02`–`CD-04`, `CD-08`–`CD-12`, `CD-14`–`CD-16`. |
| Project v8, Business Workflows | Alur akun, Beranda, popup course, newsletter, respons kesalahan, dan arah modul. | `CD-01`–`CD-20`; tidak ada case tambahan untuk nama menu. |
| Project v8, Success and Acceptance | Review tahap awal, SSO, dan M5. | `CD-07`, `CD-09`–`CD-20`. |
| `OUT-03`, `DEL-03` | Pengalaman M5 meliputi Beranda, route kanonis, halaman respons, dan header bersama. | `CD-14`–`CD-20`. |
| `REQ-19`, `SC-08` | Newsletter lokal unik, pesan pada halaman, validasi, reload. | `CD-14`, `CD-17`. |
| `REQ-20`, `SC-09` | Header/footer/tab memakai kategori JSON dan filter sama, termasuk gagal muat. | `CD-15`, `CD-17`. |
| `REQ-21`, `SC-10` | Popup detail JSON, tutup/Escape/fokus, regresi desktop/mobile. | `CD-16`, `CD-17`. |
| `REQ-23`, `SC-11` | Root mengarah ke `/beranda`; direct load/reload, navigasi akun, dan aset tetap bekerja. | `CD-18`, `CD-01`, `CD-07`, `CD-17`. |
| `REQ-22` | Tanpa pengiriman e-mail, pembelian, atau pemutaran. | `CD-17`. |
| `REQ-24`, `SC-12` | Respons dokumen 4xx/5xx dengan kode asli, teks terdaftar/fallback, tombol Beranda, HEAD tanpa body, API JSON, dan batas aset. | `CD-19`, `CD-07`. |
| `REQ-25`, `SC-13` | Satu sumber header untuk Beranda, Login, Register, dan halaman respons dengan regresi keadaan akun/mobile. | `CD-20`, `CD-05`, `CD-17`. |

Audit balik: setiap `CD-01`–`CD-20` memiliki sumber pada ledger, satu baris Case Handling, dan satu skenario validasi di [Stack v7](stack-v7.md). Semua pilihan teknologi produk pada Stack Overview dipakai oleh case; Prettier dan ESLint adalah alat pengembangan dengan dasar keputusan tersendiri di bawah. Tidak ada sumber Project v8 yang tidak mendapat disposisi. Kasus M5 memakai HTML/CSS/JavaScript browser, Web Storage, JSON same-origin, dan Playwright yang telah dipilih. REQ-24/REQ-25 serta SC-12/SC-13 tercakup oleh CD-19/CD-20. Kasus CSP adalah konsekuensi teknis integrasi Google dan handoff M6, bukan fitur produk baru.

## Drivers, Guarantees, and Claim States

| Case | Kegagalan material | Jaminan yang dibutuhkan | Claim state |
| --- | --- | --- | --- |
| `CD-01`–`CD-08` | Perilaku website awal berubah setelah SSO ditambah. | Alur, katalog, aset, dan tampilan yang diterima tetap bekerja. | `user-intent` dan `observed` pada source; risiko regresi `inferred`. |
| `CD-09` | Browser mengklaim identitas tanpa bukti tepercaya. | Token Google diverifikasi di backend sebelum sesi dibuat. | Hasil `user-intent`; cara verifikasi `documented`. |
| `CD-10` | Token salah atau alur batal menghasilkan keadaan Logged in. | Kegagalan tidak menaikkan status sesi. | `user-intent`; contoh token buruk `inferred` dari batas keamanan. |
| `CD-11` | Reload kehilangan sesi atau Logout hanya mengubah UI. | Sesi server dikenali saat reload dan dicabut saat Logout. | `user-intent`; mekanisme memori/cookie `selected`. |
| `CD-12` | Jalur Google memutus demo, berpindah jalur tanpa Logout, atau Logout meninggalkan penanda demo. | Demo tetap berfungsi, UI mensyaratkan Logout sebelum berpindah jalur, dan kedua jalur kembali Public setelah Logout. | `user-intent`, ditegaskan pengguna saat perencanaan tiket M4. |
| `CD-13` | Popup atau script Google terblokir origin/CSP. | Integrasi bekerja pada origin terdaftar dan policy browser yang diamati. | Kebutuhan `documented`; host produksi `unknown`. |
| `CD-14` | E-mail tidak valid atau duplikat masuk daftar, atau data hilang setelah reload. | Daftar lokal unik dan pesan pada halaman sesuai hasil. | `documented` pada catatan M5; penyimpanan per browser `observed` sebagai batas platform. |
| `CD-15` | Pilihan header/footer tidak cocok dengan tab atau menampilkan kategori palsu saat JSON gagal. | Satu sumber kategori dan filter dengan keadaan gagal jelas. | `documented` pada catatan M5. |
| `CD-16` | Popup tidak cocok dengan course atau fokus hilang saat tutup. | Data JSON sama dan pemulihan fokus. | `documented` pada catatan M5. |
| `CD-18` | Pemindahan Beranda dapat memutus navigasi, CSS bersama, katalog, atau aset. | HTTP satu origin dan browser memuat route kanonis beserta dependensinya dalam kedua keadaan akun. | Target `user-intent`; risiko `inferred` dari source commit. |
| `CD-17` | M5 memutus akun atau dianggap mengirim e-mail sungguhan. | Regresi M4 dan batas simulasi dibuktikan. | `documented` pada catatan dan rencana M5. |
| `CD-19` | Halaman kesalahan mengubah status, memberi teks salah, menampilkan JSON pada dokumen, atau membocorkan exception; HEAD mengirim body. | Status dan media type dipertahankan menurut jenis respons; satu peta teks dan fallback hanya untuk dokumen yang dikendalikan aplikasi. | Hasil `user-intent` pada WP-19; batas HTTP `documented`; risiko `inferred` dari server saat ini. |
| `CD-20` | Penyatuan header memutus navigasi, kategori, avatar, Logout, atau menu mobile pada salah satu halaman. | Satu sumber dengan variasi route/state mempertahankan perilaku yang diterima. | Hasil `user-intent` pada WP-19; risiko `inferred` dari markup per halaman. |

## Authentication Boundary and Selection Record

Pengguna memilih backend Node milik proyek, library resmi Google untuk verifikasi, sesi di Node, dan tanpa database akun. Karena itu identitas dan sesi Google **independen dari platform auth terkelola**. Jalur demo tetap menggunakan `localStorage` dan tidak diberi otoritas server. `selected`: Google Identity Services, `google-auth-library`, dan sesi memori dengan cookie opaque. `excluded`: menganggap isi token yang hanya didekode browser sebagai bukti identitas. `deferred`: database akun, store sesi bersama, dan penyatuan identitas demo/Google.

Alternatif yang dipertimbangkan: layanan auth terkelola dapat menangani sesi tetapi bertentangan dengan pilihan backend Node milik proyek; verifikasi JWT buatan sendiri menambah risiko implementasi dibanding library resmi; cookie sesi bertanda tangan tanpa state server lebih mudah dipertahankan saat restart tetapi Logout tidak dapat langsung mencabut salinan cookie yang telah diambil. Sesi memori dipilih untuk Logout yang dapat dicabut tanpa database, dengan konsekuensi semua sesi berakhir saat server restart.

## Version, Compatibility, and Advisory Evidence

| Pilihan | Bukti dan batas |
| --- | --- |
| Node.js 24.x LTS | [Jadwal rilis resmi](https://nodejs.org/en/about/previous-releases) menyatakan 24.x masih LTS pada 2026-12-24. Stack v2 mencatat [rilis keamanan 24.24.0](https://nodejs.org/en/blog/release/v24.24.0). Runtime lokal yang diamati `v24.19.0`, sehingga instalasi/eksekusi perlu diselaraskan sebelum klaim versi target. |
| Playwright Test 1.66.1 | `package.json` pada source commit mengunci 1.66.1; Stack v2 telah memeriksa kompatibilitas Node 24. Regresi harus dijalankan ulang pada runtime sebenarnya. |
| Google Identity Services | [Setup resmi Google](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid) mewajibkan Web Client ID dan origin; script dilayani Google dan tidak dipin oleh proyek. Dokumen yang sama mencatat kebutuhan CSP/COOP yang mungkin berbeda menurut UX/browser. |
| google-auth-library 10.5.0 | `package.json`, `package-lock.json`, dan `npm ls google-auth-library --depth=0` pada source commit terikat menunjukkan 10.5.0. [Package resmi v10.5.0](https://github.com/googleapis/google-auth-library-nodejs/blob/main/package.json) mensyaratkan Node `>=18`, sehingga Node 24.x sesuai. [Dokumentasi verifikasi Google](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token) merekomendasikan library client. Closure M4 merekam uji integrasi nyata. |
| Advisory | [Daftar versi Snyk](https://security.snyk.io/package/npm/google-auth-library/versions?page=1) tidak mencantumkan kerentanan langsung untuk 10.5.0 saat diperiksa. Ini bukan bukti bebas kerentanan transitif; audit lockfile pada pemasangan berikutnya tetap diperlukan. |
| Browser HTML/CSS/JavaScript | Pilihan baseline dari Stack v2; Google GIS memerlukan pengujian browser pada origin yang benar. |

## Formatting and Linting Selection

| Peran | Status dan pilihan | Bukti, kompatibilitas, serta alasan |
| --- | --- | --- |
| Formatting | `selected` — Prettier 3.10.3. | `package.json` dan `package-lock.json` pada working tree mencantumkan 3.10.3; `.prettierrc.json`, `.prettierignore`, `.editorconfig`, dan `README.md` menunjukkan pemakaian proyek. [Dokumentasi Prettier](https://prettier.io/docs/) mencakup JavaScript, CSS, dan HTML. Paket lokal 3.10.3 mensyaratkan Node `>=14`, sesuai runtime lokal Node v24.19.0 dan pilihan Node 24.x. `npm run format:check` lulus pada working tree saat pemeriksaan 2026-12-24 UTC. Claim state: `observed` untuk repo dan eksekusi, `documented` untuk dukungan bahasa. |
| Linting | `selected` — ESLint 10.17.0 untuk JavaScript. | `package.json` dan `package-lock.json` pada working tree mencantumkan 10.17.0; `eslint.config.mjs` memakai flat config, `@eslint/js` recommended 10.0.1, dan `globals` 17.15.1 untuk browser/Node. [Dokumentasi ESLint](https://eslint.org/docs/latest/use/getting-started/) mensyaratkan Node `^20.19.0 || ^22.13.0 || >=24`, sesuai Node 24.x. `npm run lint` lulus pada working tree saat pemeriksaan 2026-12-24 UTC. Claim state: `observed` untuk repo dan eksekusi, `documented` untuk batas Node. |

Kedua alat dipilih karena sudah terpasang dan dipakai bersama pada working tree, dengan peran yang berbeda: [Prettier menangani tata format](https://prettier.io/docs/comparison), sedangkan ESLint memeriksa kualitas kode JavaScript. Alternatif formatter manual atau aturan gaya di ESLint menambah inkonsistensi atau duplikasi; alternatif tanpa linter menghilangkan pemeriksaan statis yang saat ini tersedia. CSS/HTML diformat oleh Prettier, tetapi linter untuk kedua bahasa itu tidak dipilih pada revisi ini. Tidak ada `CD-XX` tambahan karena Project v8 tidak menetapkan formatting atau linting sebagai kasus produk.

Pada source commit `75e2b4bdd4b2d721a9eefd47016c2e50395e16f6`, `package.json` dan konfigurasi Prettier/ESLint sudah terlacak. Tiket M5 dapat memakai setup tersebut dan perlu mencatat hasil pemeriksaan terhadap perubahan kodenya sendiri. Tidak ada klaim bebas advisory transitif dari pemeriksaan ini.

## Simulation, Validation, and Handoff

Simulasi konseptual M5: pengguna membuka Beranda dalam keadaan Public atau Logged in. JavaScript browser memakai JSON katalog yang sama untuk tab, dropdown header, footer, dan popup; ketidaktersediaan JSON menghasilkan keadaan gagal yang jelas. Form newsletter memakai Web Storage browser untuk daftar alamat unik dan pesan pada halaman sesuai hasil, tanpa jaringan pengiriman. Playwright memeriksa hasil M5 dan alur akun yang telah diterima. M6 kelak menilai interaksi ini di bawah CSP server.

Untuk CD-18, simulasi HTTP satu origin mengarahkan root ke `/beranda`; browser memuat halaman dan asetnya, sementara login/logout kembali ke URL kanonis. Respons HTTP dan browser membuktikan hasil pada dua keadaan akun dan viewport. Status redirect serta alias tetap pada D-14.

Untuk CD-19/CD-20, server memilih status dokumen asli dan teks dari peta WP-19, lalu HTML/CSS menampilkan satu halaman respons dengan header yang juga dipakai halaman utama. API tetap JSON, aset hilang tidak berubah menjadi dokumen, dan HEAD tidak mengirim body. Uji HTTP serta browser mengamati status, teks, navigasi, dan regresi kedua keadaan akun. Gateway luar atau kegagalan setelah header terkirim tidak dapat dipenuhi oleh halaman aplikasi tanpa perubahan batas sistem.

M4 telah menutup uji Google nyata pada origin terdaftar. Implementation Context M5 menentukan rincian interaksi dan bukti browser; M6 menangani CSP yang dahulu bernomor M4/M5. Urutan transisi UI tetap mensyaratkan Logout sebelum berpindah jalur. Host produksi belum dipilih pada Project v8.
