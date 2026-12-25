# M5 — CSP lokal setelah Google SSO

**Arsip penomoran:** rencana ini telah dipindahkan ke [M6 CSP](M6-csp-hardening.md). Status dan rujukan M5 di bawah adalah snapshot perencanaan lama; gunakan [peta aktif](../milestones-v2.md) untuk urutan sekarang.

**Status:** `planned`; disusun ulang dari [rencana lama M4 CSP](M4-csp-hardening.md). **Source code commit:** `df2905abcef5330f420ec4f64e680a9cee997923`. **Trace:** Project v5 `OUT-01`/`OUT-02`, `SC-01`–`SC-07` → M5 → `WP-09`/`WP-10` → CSP yang benar-benar dikirim server lokal dan tidak memutus website, demo, atau Google SSO.

**Outcome:** katalog tidak membutuhkan gambar `blob:`; server HTTP aplikasi mengirim CSP yang sesuai dengan resource halaman dan Google Identity Services. Alur Public, demo, Google, Logout, dan katalog lulus di browser dengan header tersebut. Klaim ini terbatas pada server lokal hingga host produksi dipilih dan diperiksa.

**Entry dan batas:** M3 telah diterima. `WP-09` dapat maju dari baseline M3 tanpa menunggu SSO. `WP-10` memerlukan katalog yang sudah bebas `blob:` dan hasil integrasi nyata M4 `WP-13`; `WP-10` sendiri mengamati daftar resource dan perilaku popup Google saat menyusun CSP, sesuai [AM-M4-03](../../../tickets/sets/TS-M4-v4/index.md). [D-08](../architecture.md#d-08-csp-untuk-demo-browser) hanya kandidat untuk demo browser dan telah digantikan [D-11](../architecture-sso.md#d-11-csp-setelah-integrasi-google). Tidak ada perubahan model akun, database, atau keputusan host produksi di M5.

**Research dan interfaces:** amati request GIS, style/script, koneksi API, gambar, dan popup di browser serta header dari server yang benar. Bentuk policy dari bukti itu dengan sumber sesempit mungkin. Uji COOP bersamaan karena interaksi popup dapat terdampak. Interface M5 adalah katalog JSON/aset → browser, serta respons HTML server → CSP browser → halaman dan GIS. Jika integrasi GIS berubah, tinjau ulang policy sebelum aktivasi.

**Exit gate:** periksa header mentah pada `/`, `/login/`, `/register/`; jalankan regresi Public, demo, Google, Logout, katalog, kegagalan, dan desktop/mobile di bawah header yang dikirim server. Catat pelanggaran CSP/COOP, browser, origin, source commit, dan policy tepatnya. Jangan menyatakan M5 achieved bila Google belum dapat diuji sungguhan atau bila hanya policy suntikan tes yang lulus. Handoff produksi tetap terbuka sampai target delivery dan headernya diverifikasi. Kegagalan kembali ke WP terkait.

## Execution-planning map

### WP-09 — Hilangkan kebutuhan gambar `blob:` katalog

- **Trace/outcome:** `OUT-01`, `SC-02` → M5 → `WP-09` → semua course dan kegagalan aset tetap benar dengan URL gambar same-origin.
- **Scope:** ganti jalur decode sementara pada `main.js`, pertahankan validasi aset, filter, JSON master, dan pesan gagal.
- **Exclusions:** ubah skema JSON, gambar remote, autentikasi, atau policy CSP final.
- **Dependencies:** M3 catalog accepted (**preservation prerequisite**); parallel-safe dengan `WP-11`/`WP-12`.
- **Interfaces:** `data/course-catalog.json` dan `/assets/*` → verifikasi gambar → render atau pesan gagal; pensiunkan `URL.createObjectURL` untuk gambar.
- **Current boundary:** implementasi sekarang memakai `blob:` dan policy `img-src 'self'` sendiri pernah memutus katalog.
- **Fixture/replacement:** JSON dan aset lokal tetap fixture; tidak ada backend pengganti. Invariant kategori dan kegagalan gambar harus sama.
- **Evidence/handoff:** tes tab, aset valid/hilang/rusak, tampilan desktop/mobile, dan tidak ada load gambar `blob:`; serahkan jalur katalog ke `WP-10`.
- **Trigger:** bila validasi same-origin mengubah kegagalan yang diterima, revisi pendekatan sebelum policy diterapkan.

### WP-10 — Aktifkan dan buktikan CSP lokal untuk seluruh alur

- **Trace/outcome:** `OUT-01`, `OUT-02`, `SC-01`–`SC-07` → M5 → `WP-10` → header CSP server dan browser regression termasuk Google.
- **Scope:** tentukan policy dari resource teramati; kirim pada tiga HTML route dari backend HTTP aplikasi; periksa CSP/COOP, popup, API, aset, form, dan katalog pada desktop/mobile.
- **Exclusions:** klaim enforcement produksi tanpa host yang dipilih, melonggarkan sumber secara umum tanpa bukti, atau mengubah trust Google/demo.
- **Dependencies:** `WP-09` (**catalog interface**); `WP-13` (**Google integration evidence**); M3 (**regression baseline**).
- **Interfaces:** header HTTP dan error/redirect server → browser policy → resource lokal/GIS dan interaksi UI.
- **Current boundary:** server statis tes belum mengirim CSP; policy lama tidak mencakup GIS. Backend M4 menjadi jalur respons yang diuji.
- **Fixture/replacement:** tidak ada fixture produk yang diganti; tes memakai browser context segar dan alur SSO nyata hasil WP-13.
- **Evidence/handoff:** header mentah per route, teks policy, log violation, hasil positif/negatif dan popup, versi browser/origin/commit; catat batas klaim lokal.
- **Trigger:** perubahan GIS, origin, host, atau browser memicu pemeriksaan ulang policy; host produksi memerlukan verifikasi header tersendiri.

**Dependency map:** M3 → `WP-09`; `WP-09` → `WP-10`; M4 `WP-13` → `WP-10`; M3 → `WP-10` untuk regresi. `WP-09` dan `WP-11`/`WP-12` dapat maju paralel. **Fixture-replacement map:** katalog JSON/aset tetap; `blob:` dihapus oleh `WP-09`, lalu browser di bawah CSP `WP-10` membuktikan invariant tampilan/filter/gagal yang sama.
