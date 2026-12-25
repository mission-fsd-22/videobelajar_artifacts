# M4 — Google SSO dan Logout dua jalur

**Catatan penomoran:** rujukan `M5 WP-09/WP-10` dalam snapshot perencanaan di bawah kini bernama [M6 CSP](M6-csp-hardening.md); lihat [peta aktif](../milestones-v2.md).

**Status:** `achieved` on code commit `a0dadcc2e82bec07f8587775ac674e75d02f576a`; [M4 closure](../../../checkpoints/M4-CLOSURE-001.md). WP-11, WP-12 and WP-13 are approved. `H-M4-13` supplies the verified Google flow and regression evidence to M5 WP-10. The planning snapshot below retains historical decisions.

**WP-13 evidence update (AM-M4-03):** [TS-M4-v4](../../../tickets/sets/TS-M4-v4/index.md) and [M4-WP13-v3](../../../tickets/M4-WP/M4-WP13-v3.md) supersede the WP-13 evidence detail below. WP-12 is approved at `8b090ebb665192af09be30abfa211d06ab501430`; the older status line below is a planning snapshot. The real Google sign-in/reload/Logout gate, local regression, and formatting/linting remain required. WP-13 records one short summary; M5 WP-10 gathers GIS resource and popup/COOP observations while designing CSP. Earlier evidence-shape instructions here are historical where they conflict with revision 3.

**Historical planning status:** `in-progress` (`WP-11` approved; `WP-12`/`WP-13` belum diterima). **Source code commit:** `703f6d558b3217c83a4f947bec313a1cdbe16693`. **Trace:** [Project v5](../../project/project-v5.md) `OUT-02`, `DEL-02`, `REQ-15`–`REQ-18`, `SC-05`–`SC-07` → M4 → `WP-11`–`WP-13` → Google SSO yang diverifikasi, sesi yang dapat diakhiri, dan regresi demo.

**Purpose and end-product outcome:** pengguna dapat memilih Google pada Login atau Register dan masuk ke Beranda Logged in hanya setelah token diverifikasi backend Node. Reload mempertahankan sesi selama berlaku; dropdown avatar mengeluarkan pengguna Google maupun demo. Tanpa M4, tombol Google tetap dekoratif dan Logout belum ada. Alur demo, halaman responsif, dan katalog yang sudah diterima tetap tersedia.

**Entry:** M3 telah diterima dan `WP-11` telah approved pada source commit di atas. Project v5 dan [Stack v4](../../stack/stack-v4.md) memilih backend Node, Google Identity Services, `google-auth-library`, sesi memori tanpa database, jalur demo yang tetap ada, Prettier, dan ESLint. Code commit dasar kini memiliki backend sesi `WP-11` di samping tiga halaman, `localStorage` demo, katalog JSON, dan Playwright M3. Konfigurasi formatter/linter yang diamati masih di working tree, belum pada commit tersebut. Web Client ID belum ada; ini tidak menghalangi pekerjaan UI/lokal tetapi menghalangi bukti Google sungguhan dan exit M4.

**Boundaries and sequence:** `WP-11` telah menghasilkan batas trust dan sesi yang dapat diuji. `WP-12` memakai antarmuka itu di Login/Register/Beranda, termasuk Logout kedua jalur. Untuk pekerjaan kode berikutnya, `WP-12` juga menjadi satu pemilik setup Prettier/ESLint yang dikomit dan dibuktikan pada scope kodenya; `WP-13` memakai output setup itu dan membuktikan scope kodenya sendiri. Kewajiban baru ini memerlukan pembaruan ticket set sebelum GO WP-12, tanpa mengubah kontrak approved WP-11. `WP-13` memeriksa alur menyeluruh dan regresi; uji Google nyata memerlukan Client ID dan origin yang terdaftar. Penghapusan `blob:` katalog di M5 `WP-09` dapat maju terpisah. Aktivasi CSP M5 `WP-10` menunggu keluaran M4. Tidak ada database akun, pengaitan akun demo/Google, pemutaran course, newsletter aktif, atau host produksi dalam milestone ini.

**Research and decisions:** [D-09](../architecture-sso.md#d-09-batas-identitas-dan-sesi-google) menetapkan trust backend; [D-10](../architecture-sso.md#d-10-prioritas-state-dan-logout-dua-jalur) telah dikonfirmasi: UI memerlukan Logout sebelum berpindah antara demo dan Google, dan Logout menghapus kedua keadaan masuk tanpa menghapus data Register demo. Sesi Google yang valid tetap mendapat prioritas tampilan bila state lama di luar alur normal menyisakan keduanya. Tentukan masa berlaku sesi, atribut cookie, proteksi CSRF/origin, dan respons gagal dalam desain WP-11. Buktikan tombol Google resmi bekerja pada desktop/mobile dan bandingkan selisih visual dengan Figma dalam WP-12/13. Client ID dan authorized origin menjadi gerbang sebelum uji akun Google nyata. Jika sesi harus bertahan saat restart server atau beberapa instance, revisi Stack/arsitektur sebelum paket backend diputuskan.

**Interfaces and transition:** browser Google Identity Services → backend Node pada origin aplikasi → verifikasi token → sesi/cookie → status header Beranda. Jalur demo `register/register.js`, `login/login.js`, dan `demo-state.js` tetap di browser. Logout mengakhiri sesi Google di backend dan penanda demo di browser; data Register demo tidak perlu dihapus. Penyajian file statis dan JSON tetap tersedia pada origin yang sama. `tests/serve.mjs` dapat tetap untuk baseline M3, tetapi bukti SSO menggunakan backend sesungguhnya.

**Verification and observability:** uji token valid serta token salah audience/issuer/expiry/signature, kegagalan Google, cookie yang hilang atau tidak valid, reload, guard perpindahan demo ↔ Google sebelum Logout, Logout dan reload, state lama ketika demo serta Google sama-sama aktif, dan semua alur demo/katalog yang diterima. Untuk perubahan kode WP-12/13 setelah revisi ticket set, simpan hasil `npm run format:check` dan `npm run lint` secara terpisah, dengan commit, konfigurasi, file terdampak, serta exit code sesuai [D-12](../architecture-sso.md#d-12-formatting-dan-linting-untuk-pekerjaan-m4-berikutnya). Catat versi Node, library, Playwright/browser, origin, request relevan, dan screenshot desktop/mobile tanpa merekam token, cookie, atau data akun pribadi. Tes dengan verifier terkontrol adalah bukti kontrak lokal, bukan bukti Google nyata.

**Exit gate:** `WP-11`–`WP-13` diterima setelah backend hanya membentuk sesi untuk identitas valid, UI dari Login/Register bekerja, Logout kedua jalur kembali Public, regresi M3 lulus, dan uji Google sungguhan pada origin yang terdaftar berhasil. Setelah kewajiban D-12 dimasukkan ke ticket set penerus, bukti formatting dan linting WP-12/13 juga harus lulus pada commit terkait. Jika Client ID belum tersedia, M4 tetap `in-progress` dengan gerbang integrasi terbuka; jangan menyebut SSO selesai. Jika uji gagal, perbaiki batas terkait lalu ulangi bukti. Handoff ke M5 adalah daftar resource GIS yang diamati dan alur SSO yang dapat diuji di bawah CSP server.

**Risks and reversibility:** integrasi dapat memutus login demo, menampilkan Logged in hanya dari klaim client, atau gagal saat popup/CSP. Isolasi kedua jalur, tes negatif backend, regresi, dan aktivasi UI hanya setelah sesi valid membatasi risiko. Perubahan UI/server dapat dibatalkan tanpa migrasi data karena tidak ada database akun; sesi memori hilang saat server restart.

## Execution-planning map

### WP-11 — Backend verifikasi Google dan sesi yang dapat dicabut

- **Trace/outcome:** `OUT-02`, `REQ-16`, `REQ-17`, `SC-05` → M4 → `WP-11` → backend hanya menerbitkan sesi setelah token valid dan dapat mengakhirinya.
- **Scope:** penyajian aplikasi/API pada origin sama, konfigurasi Web Client ID tanpa nilai rahasia di source, verifikasi melalui library resmi, sesi memori/cookie opaque, pembacaan status sesi, Logout server, batas CSRF/origin, dan error yang tidak membocorkan token.
- **Exclusions:** UI Google, database, penyimpanan profil, auth demo di backend, klaim host produksi.
- **Dependencies:** M3 accepted routes and demo behavior (**preservation prerequisite**); D-09 dan Stack v3 adalah otoritas saat tiket dibekukan (**decision prerequisite**). Tidak bergantung pada `WP-09`; approved sebelum D-12 sehingga tidak mendapat syarat statis baru.
- **Interfaces:** browser credential → backend verification; cookie ↔ server session store; session status/Logout → UI; static assets/JSON existing routes preserved.
- **Current boundary:** backend dan endpoint sesi telah diterima pada commit `703f6d5`; `tests/serve.mjs` tetap harness M3. Alur demo storage tidak diganti.
- **Fixture/replacement:** tidak ada fixture produk yang diganti. Verifier test double hanya digunakan dalam tes lokal; library resmi tetap adapter runtime pada paket ini. Tidak ada backend replacement package.
- **Evidence/handoff:** uji valid/invalid token, cookie invalid/expired, CSRF/origin, reload, Logout, dan route statis; hasil antarmuka yang dapat dikonsumsi `WP-12`. Uji token nyata menunggu `WP-13`.
- **Trigger:** bila persyaratan sesi berubah menjadi lintas restart/multi-instance, pilih store lain sebelum implementasi mengunci kontrak.

### WP-12 — Google pada dua halaman dan dropdown Logout

- **Trace/outcome:** `OUT-02`, `REQ-15`, `REQ-18`, `SC-05`–`SC-07` → M4 → `WP-12` → pengguna dapat masuk melalui Google dan keluar dari kedua jalur pada UI responsif.
- **Scope:** tombol Google Identity Services pada Login/Register, pengiriman credential ke WP-11, keadaan loading/gagal, pembacaan sesi backend pada Beranda, guard yang memerlukan Logout sebelum berpindah jalur, prioritas sesi Google untuk overlap state lama, dropdown avatar yang dapat dipakai mouse dan keyboard, Logout yang mencabut sesi Google serta penanda demo.
- **Disiplin kode yang direncanakan:** WP-12 menjadi pemilik setup Prettier/ESLint yang dikomit, termasuk konfigurasi dan perintah check, lalu membuktikan formatting serta linting untuk kode yang diubahnya. Ini adalah usulan perubahan kontrak tiket WP-12 yang masih frozen; perlu revisi ticket set sebelum GO, bukan kewajiban retroaktif.
- **Exclusions:** verifikasi token di browser sebagai sumber trust, perubahan data course, database, fitur lupa password, pengaitan identitas demo/Google.
- **Dependencies:** `WP-11` approved (**interface prerequisite** untuk sesi dan Logout); M3 visual/header baseline (**preservation prerequisite**); D-12 dan revisi ticket set (**decision/contract gate** untuk disiplin kode). `WP-09` parallel-safe.
- **Interfaces:** Login/Register ↔ GIS dan auth API; Beranda ↔ session status/Logout; `demo-state.js` ↔ marker demo; avatar/dropdown ↔ user.
- **Current boundary:** tombol Google `aria-disabled`, avatar berupa gambar noninteraktif, header membaca hanya `localStorage`. Pertahankan alur form demo dan responsivitas.
- **Fixture/replacement:** tidak ada fixture produk baru. Saat uji UI, respons backend terkontrol dari WP-11 boleh dipakai; uji Google nyata berada di WP-13.
- **Evidence/handoff:** alur UI desktop/mobile dengan backend lokal, keadaan gagal/batal, percobaan berpindah kedua arah sebelum Logout, overlap state lama, keyboard dropdown, Logout/reload kedua jalur, dan capture selisih visual tombol resmi. Setelah revisi ticket set, hasil terpisah formatter/linter pada commit WP-12 membuktikan setup dan scope perubahannya. Handoff UI serta konfigurasi check yang diterima ke `WP-13`.
- **Trigger:** bila tombol resmi tidak bisa memenuhi fungsi sekaligus batas visual yang disepakati, catat selisih untuk keputusan review sebelum penerimaan.

### WP-13 — Bukti integrasi Google dan regresi website

- **Trace/outcome:** `OUT-01`, `OUT-02`, `SC-01`–`SC-07` → M4 → `WP-13` → keputusan M4 berdasarkan bukti browser dan backend, bukan tombol yang terlihat.
- **Scope:** jalankan tes backend negatif, alur demo dan Google, reload/Logout, header Public/Logged in, katalog/filter, route/aset, capture desktop/mobile, serta uji akun Google nyata pada origin yang didaftarkan. Dokumentasikan konfigurasi yang diperlukan tanpa menyimpan token/cookie.
- **Disiplin kode yang direncanakan:** bila WP-13 mengubah kode atau tes, konsumsi setup WP-12 dan buktikan formatting/linting pada scope perubahannya sendiri setelah kewajiban itu masuk ke ticket set. Bukti WP-12 tidak menggantikan bukti WP-13.
- **Exclusions:** mengklaim CSP produksi, database, deployment publik, atau mengganti fixture katalog.
- **Dependencies:** `WP-12` (**verification sequence** dan handoff setup formatting/linting setelah revisi ticket set), `WP-11` (**trust evidence**), Web Client ID dan authorized origin (**external decision/configuration gate**). M3 menjadi baseline regresi.
- **Interfaces:** aplikasi dan backend pada origin sama; Google GIS eksternal; Playwright/browser dan catatan bukti. Output resource browser diperlukan WP-10.
- **Current boundary:** `tests/m3-evidence.spec.cjs` sudah membuktikan alur demo; perlu diperluas atau dilengkapi untuk Google, bukan dihapus.
- **Fixture/replacement:** test double pada WP-11/12 membuktikan kasus lokal; uji Google nyata pada paket ini menggantikan klaim integrasi yang hanya berasal dari test double. Invariant: identitas valid menghasilkan sesi, identitas tidak sah tidak.
- **Evidence/handoff:** laporan positif/negatif, capture, versi, origin, dan hasil Google nyata. Handoff daftar kebutuhan CSP/COOP dan alur regresi ke `WP-10`.
- **Trigger:** jika Client ID/origin tidak tersedia, paket boleh membuktikan regresi lokal tetapi M4 tetap belum mencapai gate akhir.

**Dependency map:** M3 → `WP-11` (approved) → `WP-12` → `WP-13`; M3 → `WP-12` untuk preservasi visual; `WP-11` → `WP-13` untuk bukti trust; D-12 dan revisi ticket set → `WP-12` untuk kewajiban statis baru; `WP-12` → `WP-13` juga menghasilkan setup check. `WP-09` dari M5 parallel-safe terhadap M4. `WP-13` → M5 `WP-10` untuk CSP yang meliputi Google. Setiap edge keras di sini tercantum pada field dependensi paket; Client ID/origin adalah gerbang eksternal WP-13.

**Fixture-replacement map:** `WP-11`/`WP-12` → verifier/respons terkontrol dalam tes lokal → `WP-13` uji Google nyata → invariant: token valid untuk aplikasi menghasilkan sesi, token tidak sah tidak. Akun demo `localStorage` dan katalog JSON tidak diganti oleh backend dalam cakupan ini.
