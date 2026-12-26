# Supporting Stack Context — videobelajar dengan Google SSO

Pasangan dokumen: [Stack Context v4](stack-v4.md). Sumber proyek: [Project Context v5](../project/project-v5.md) dan [supporting v5](../project/supporting-project-v5.md).

| Metadata | Nilai |
| --- | --- |
| Revisi / format | v4 / `create-stack-context@v5` |
| Status | `ready` untuk perencanaan; uji Google nyata menunggu Client ID |
| Code repository / source commit | `https://github.com/mission-fsd-22/videobelajar.git` / `703f6d558b3217c83a4f947bec313a1cdbe16693` |
| Pemeriksaan sumber eksternal | 2026-12-24 UTC |

Revisi v4 menambahkan penilaian dan pilihan formatter/linter untuk stack yang menghasilkan kode. Tidak ada perubahan pada case atau pilihan teknologi produk v3. [Stack v3](stack-v3.md) tetap menjadi riwayat keputusan SSO. Source commit di atas mengidentifikasi revisi kode yang diperiksa; konfigurasi Prettier/ESLint yang diamati berada di working tree dan belum ada pada commit tersebut. Status alat sebagai pilihan stack tidak menyatakan konfigurasi telah dikomit.

## Source-to-Case Coverage Ledger

| Sumber Project v5 | Aturan atau batas material | Disposisi |
| --- | --- | --- |
| `OUT-01`, `DEL-01` | Tiga halaman responsif dan alur Public/demo yang sudah diterima. | `CD-01`–`CD-08`, `CD-12`. |
| `REQ-01`, `REQ-02` | Kontrol Login/Register, termasuk pilihan Google. | `CD-02`, `CD-04`, `CD-05`, `CD-09`, `CD-10`. |
| `REQ-03`, `REQ-04`, `REQ-07`, `REQ-13` | Konten Beranda, viewport, dan aset Figma. | `CD-05`, `CD-07`. |
| `REQ-05`, `REQ-06` | Navigasi dan header Public/Logged in. | `CD-01`, `CD-03`, `CD-11`, `CD-12`. |
| `REQ-08` | Validasi browser dan newsletter tanpa penyimpanan. | `CD-02`, `CD-04`, `CD-06`. |
| `REQ-09`, `REQ-10`, `SC-03` | Register/Login demo dan hasil sukses/gagal. | `CD-02`, `CD-03`, `CD-04`, `CD-12`. |
| `REQ-11` | Dropdown kategori hover ditunda. | `CD-06`. |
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
| Project v5, Definisi Domain | Akun demo, identitas Google, sesi, course, minat newsletter. | `CD-02`–`CD-04`, `CD-08`–`CD-12`; newsletter `CD-06`. |
| Project v5, Business Workflows | Alur utama, akses akun, Beranda, newsletter, arah modul. | `CD-01`–`CD-13`; tidak ada case tambahan untuk nama menu. |
| Project v5, Success and Acceptance | Review tahap awal dan SSO; Client ID belum tersedia. | `CD-07`, `CD-09`–`CD-13`. |

Audit balik: setiap `CD-01`–`CD-13` memiliki sumber pada ledger, satu baris Case Handling, dan satu skenario validasi di [Stack v4](stack-v4.md). Semua pilihan teknologi produk pada Stack Overview dipakai oleh case; Prettier dan ESLint adalah alat pengembangan dengan dasar keputusan tersendiri di bawah. Tidak ada sumber Project v5 yang tidak mendapat disposisi. Kasus CSP adalah konsekuensi teknis integrasi Google, bukan fitur produk baru.

## Drivers, Guarantees, and Claim States

| Case | Kegagalan material | Jaminan yang dibutuhkan | Claim state |
| --- | --- | --- | --- |
| `CD-01`–`CD-08` | Perilaku website awal berubah setelah SSO ditambah. | Alur, katalog, aset, dan tampilan yang diterima tetap bekerja. | `user-intent` dan `observed` pada source; risiko regresi `inferred`. |
| `CD-09` | Browser mengklaim identitas tanpa bukti tepercaya. | Token Google diverifikasi di backend sebelum sesi dibuat. | Hasil `user-intent`; cara verifikasi `documented`. |
| `CD-10` | Token salah atau alur batal menghasilkan keadaan Logged in. | Kegagalan tidak menaikkan status sesi. | `user-intent`; contoh token buruk `inferred` dari batas keamanan. |
| `CD-11` | Reload kehilangan sesi atau Logout hanya mengubah UI. | Sesi server dikenali saat reload dan dicabut saat Logout. | `user-intent`; mekanisme memori/cookie `selected`. |
| `CD-12` | Jalur Google memutus demo, berpindah jalur tanpa Logout, atau Logout meninggalkan penanda demo. | Demo tetap berfungsi, UI mensyaratkan Logout sebelum berpindah jalur, dan kedua jalur kembali Public setelah Logout. | `user-intent`, ditegaskan pengguna saat perencanaan tiket M4. |
| `CD-13` | Popup atau script Google terblokir origin/CSP. | Integrasi bekerja pada origin terdaftar dan policy browser yang diamati. | Kebutuhan `documented`; host produksi `unknown`. |

## Authentication Boundary and Selection Record

Pengguna memilih backend Node milik proyek, library resmi Google untuk verifikasi, sesi di Node, dan tanpa database akun. Karena itu identitas dan sesi Google **independen dari platform auth terkelola**. Jalur demo tetap menggunakan `localStorage` dan tidak diberi otoritas server. `selected`: Google Identity Services, `google-auth-library`, dan sesi memori dengan cookie opaque. `excluded`: menganggap isi token yang hanya didekode browser sebagai bukti identitas. `deferred`: database akun, store sesi bersama, dan penyatuan identitas demo/Google.

Alternatif yang dipertimbangkan: layanan auth terkelola dapat menangani sesi tetapi bertentangan dengan pilihan backend Node milik proyek; verifikasi JWT buatan sendiri menambah risiko implementasi dibanding library resmi; cookie sesi bertanda tangan tanpa state server lebih mudah dipertahankan saat restart tetapi Logout tidak dapat langsung mencabut salinan cookie yang telah diambil. Sesi memori dipilih untuk Logout yang dapat dicabut tanpa database, dengan konsekuensi semua sesi berakhir saat server restart.

## Version, Compatibility, and Advisory Evidence

| Pilihan | Bukti dan batas |
| --- | --- |
| Node.js 24.x LTS | [Jadwal rilis resmi](https://nodejs.org/en/about/previous-releases) menyatakan 24.x masih LTS pada 2026-12-24. Stack v2 mencatat [rilis keamanan 24.24.0](https://nodejs.org/en/blog/release/v24.24.0). Runtime lokal yang diamati `v24.19.0`, sehingga instalasi/eksekusi perlu diselaraskan sebelum klaim versi target. |
| Playwright Test 1.66.1 | `package.json` pada source commit mengunci 1.66.1; Stack v2 telah memeriksa kompatibilitas Node 24. Regresi harus dijalankan ulang pada runtime sebenarnya. |
| Google Identity Services | [Setup resmi Google](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid) mewajibkan Web Client ID dan origin; script dilayani Google dan tidak dipin oleh proyek. Dokumen yang sama mencatat kebutuhan CSP/COOP yang mungkin berbeda menurut UX/browser. |
| google-auth-library 11.x | [Dokumentasi verifikasi Google](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token) merekomendasikan library client. [Package sumber resmi](https://github.com/googleapis/google-cloud-node/blob/main/core/packages/google-auth-library-nodejs/package.json) mencatat 11.0.0 dengan Node `>=22`; [Open Source Insights](https://deps.dev/npm/google-auth-library) melaporkan 11.4.1 pada 2026-12-14. Kesesuaian Node 24 masuk dalam rentang; 11.4.1 perlu dikunci dan diuji pada tahap implementasi. |
| Advisory | [Open Source Insights](https://deps.dev/npm/google-auth-library) tidak melaporkan advisory langsung untuk 11.4.1 tetapi gagal memuat dependency advisory; ini bukan bukti bebas kerentanan transitif. Audit dependency saat install menjadi gerbang implementasi. |
| Browser HTML/CSS/JavaScript | Pilihan baseline dari Stack v2; Google GIS memerlukan pengujian browser pada origin yang benar. |

## Formatting and Linting Selection

| Peran | Status dan pilihan | Bukti, kompatibilitas, serta alasan |
| --- | --- | --- |
| Formatting | `selected` — Prettier 3.10.3. | `package.json` dan `package-lock.json` pada working tree mencantumkan 3.10.3; `.prettierrc.json`, `.prettierignore`, `.editorconfig`, dan `README.md` menunjukkan pemakaian proyek. [Dokumentasi Prettier](https://prettier.io/docs/) mencakup JavaScript, CSS, dan HTML. Paket lokal 3.10.3 mensyaratkan Node `>=14`, sesuai runtime lokal Node v24.19.0 dan pilihan Node 24.x. `npm run format:check` lulus pada working tree saat pemeriksaan 2026-12-24 UTC. Claim state: `observed` untuk repo dan eksekusi, `documented` untuk dukungan bahasa. |
| Linting | `selected` — ESLint 10.17.0 untuk JavaScript. | `package.json` dan `package-lock.json` pada working tree mencantumkan 10.17.0; `eslint.config.mjs` memakai flat config, `@eslint/js` recommended 10.0.1, dan `globals` 17.15.1 untuk browser/Node. [Dokumentasi ESLint](https://eslint.org/docs/latest/use/getting-started/) mensyaratkan Node `^20.19.0 || ^22.13.0 || >=24`, sesuai Node 24.x. `npm run lint` lulus pada working tree saat pemeriksaan 2026-12-24 UTC. Claim state: `observed` untuk repo dan eksekusi, `documented` untuk batas Node. |

Kedua alat dipilih karena sudah terpasang dan dipakai bersama pada working tree, dengan peran yang berbeda: [Prettier menangani tata format](https://prettier.io/docs/comparison), sedangkan ESLint memeriksa kualitas kode JavaScript. Alternatif formatter manual atau aturan gaya di ESLint menambah inkonsistensi atau duplikasi; alternatif tanpa linter menghilangkan pemeriksaan statis yang saat ini tersedia. CSS/HTML diformat oleh Prettier, tetapi linter untuk kedua bahasa itu tidak dipilih pada revisi ini. Tidak ada `CD-XX` tambahan karena Project v5 tidak menetapkan formatting atau linting sebagai kasus produk.

Pemeriksaan ini berlaku untuk working tree yang belum dikomit. Pada source commit `703f6d558b3217c83a4f947bec313a1cdbe16693`, `package.json` belum mencantumkan Prettier/ESLint dan file konfigurasi terkait belum terlacak. Karena itu klaim bahwa setup sudah tersedia pada baseline commit **tidak didukung**. Implementation Context perlu menentukan apakah setup diterima sebagai pendahulu, file yang diperiksa, entrypoint check, severity lint, baseline kode lama, dan pengecualian yang sah. Tiket yang bergantung padanya harus mengikat bukti ke commit kode yang benar. Tidak ada klaim bebas advisory dari pemeriksaan ini; verifikasi dependency pada commit implementasi tetap diperlukan.

## Simulation, Validation, and Handoff

Simulasi konseptual: pengguna memilih Google di Login atau Register; Google memberi ID token ke browser; browser meneruskannya ke Node; library resmi memverifikasi token terhadap Web Client ID; Node membuat sesi memori dan cookie. Beranda membaca status sesi melalui batas backend yang dipilih Implementation Context. Avatar menampilkan Logout; server menghapus sesi dan cookie. Jalur demo tetap memakai storage browser dan Logout menghapus penanda demo. Ini adalah rancangan untuk diuji, bukan bukti Google telah bekerja.

Pengujian lokal dengan token tiruan dapat membuktikan batas backend, kasus gagal, cookie, dan Logout tanpa Client ID. Uji Google nyata pada origin terdaftar tetap wajib sebelum SSO dinyatakan selesai. Implementation Context menentukan kontrak antarmuka, CSRF, masa berlaku sesi, penanganan state lama ketika demo dan Google sama-sama aktif, serta rencana CSP yang dahulu bernomor M4 dan kini M5. Urutan transisi UI telah dikonfirmasi pengguna: Logout wajib sebelum berpindah jalur. Tidak ada pemilihan host produksi pada Project v5.
