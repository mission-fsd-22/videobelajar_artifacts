# Supporting Stack Context — Website videobelajar

Pasangan dokumen: [Stack Context v2](stack-v2.md). Sumber proyek: [Project Context v4](../project/project-v4.md), [supporting v4](../project/supporting-project-v4.md), dan [Project index](../project/index.md).

| Metadata | Nilai |
| --- | --- |
| Revisi dokumen | v2 |
| Format | `create-stack-context@v5` |
| Status | `ready` untuk simulasi browser tahap ini |
| Code repository | `https://github.com/mission-fsd-22/videobelajar.git` |
| Source code commit | `3b7bd3cb6b5b4f96fb222436a3ccaa3b21b122d7` |
| Project Context sumber | v4, format `create-project-context@v3`, status `ready` |
| Tanggal riset teknologi | 2026-12-23 |

## Source-to-Case Coverage Ledger

Ledger ini memakai tepat Project Context v4 dan supporting v4. Sumber yang berbagi jaminan teknis dikelompokkan dalam satu kasus; batas `DEL-01` dan keputusan deferred tetap ditelusuri. `inferred` di bawah adalah tekanan teknis, bukan aturan produk tambahan. Revisi ini mempertahankan pilihan stack v1 dan menambahkan kasus JSON/filter dari Project v4.

| Sumber | Aturan atau batas yang ditelusuri | Disposisi dan alasan |
| --- | --- | --- |
| `OUT-01` | Pengalaman awal Public/Logged in dapat digunakan dan ditinjau di browser. | `CD-01`, `CD-03`, `CD-05`, `CD-07`. |
| `DEL-01` | Tiga halaman HTML/CSS responsif dengan interaksi klik. | `CD-01`, `CD-05`, `CD-07`; membatasi pilihan ke website browser. |
| `REQ-01` | Komponen Login termasuk form dan pilihan tindakan. | `CD-04`, `CD-05`, `CD-06`; hanya alur Masuk/Daftar aktif. |
| `REQ-02` | Komponen Register termasuk Jenis Kelamin. | `CD-02`, `CD-04`, `CD-05`, `CD-06`. |
| `REQ-03` | Header, hero, kategori, course, newsletter, footer. | `CD-05`, `CD-06`; objek course/newsletter adalah tampilan pada tahap ini. |
| `REQ-04` | Konten tersedia pada desktop dan mobile. | `CD-05`, `CD-07`. |
| `REQ-05` | Navigasi utama Beranda, Login, Register bekerja. | `CD-01`, `CD-07`. |
| `REQ-06` | Header Public berisi Login/Register; Logged in berisi avatar. | `CD-01`, `CD-03`, `CD-04`. |
| `REQ-07` | Memakai aset lokal template Figma. | `CD-05`. |
| `REQ-08` | Validasi browser; newsletter tanpa penyimpanan atau pengiriman. | `CD-02`, `CD-04`, `CD-06`; aturan Register tanpa penyimpanan pada keputusan lama telah diganti `REQ-09`. |
| `REQ-09` | Register menyimpan sementara; Login memakai data itu; hasil cocok membuka Beranda Logged in. | `CD-02`, `CD-03`, `CD-04`; `localStorage` adalah contoh yang diizinkan, bukan syarat tunggal. |
| `REQ-10` | Register valid tetap di Register dengan pesan sukses. | `CD-02`. |
| `REQ-11` | Dropdown kategori hover dengan pilihan yang sama ditunda. | `CD-06` untuk batas review; filter tab aktif tercakup `REQ-12`/`CD-08`. |
| `REQ-12` | JSON lokal sebagai master kategori/card dan filter tab aktif. | `CD-08`; memakai HTTP satu origin dan JavaScript browser. |
| `REQ-13` | Enam screenshot Figma menjadi acuan visual desktop/mobile. | `CD-05`, `CD-07`; bukti visual tetap ditinjau manusia. |
| `REQ-14` | Jenis Kelamin pada Register desktop/mobile. | `CD-02`, `CD-05`; tidak mengubah pilihan teknologi. |
| `SC-01` | Playwright dan gambar desktop/mobile dibandingkan Figma. | `CD-05`, `CD-07`. |
| `SC-02` | Navigasi utama dan filter tab kategori dapat digunakan. | `CD-01`, `CD-07`, `CD-08`. |
| `SC-03` | Jalur Public → Register sukses → Login → Logged in; data salah tidak berhasil. | `CD-02`, `CD-03`, `CD-04`, `CD-07`. |
| `SC-04` | Pemilik kebutuhan menutup review setelah bukti dan perbaikan; deferred dikecualikan. | `CD-06`, `CD-07`; keputusan penerimaan adalah otoritas manusia, bukan kemampuan stack otomatis. |
| Project Context `Context` dan `Visi Produk` | HTML/CSS dengan JavaScript seperlunya, data Register sementara, tanpa auth backend. | `CD-02`, `CD-03`, `CD-05`; menetapkan batas teknologi. |
| Project Context `Stakeholders and Governance` | Public, Logged in, dan pemilik review. | `CD-01`, `CD-03`, `CD-07`; tidak ada peran dengan otorisasi tindakan terlindungi. |
| Project Context `Definisi Domain: Akun pengguna` | Form dan data pendaftaran untuk simulasi Login. | `CD-02`, `CD-03`, `CD-04`. |
| Project Context `Definisi Domain: Video course` | Pilihan koleksi tampil pada Beranda. | `CD-05`, `CD-06`; tidak ada pemutaran atau pemilihan course aktif. |
| Project Context `Definisi Domain: Minat newsletter` | E-mail dan tombol tampak tanpa simpan/kirim. | `CD-06`; tidak ada kebutuhan layanan eksternal. |
| Project Context `Business Workflows: Alur Utama` | Urutan Public, Register, Login, Logged in, dan pemeriksaan ulang. | `CD-01`–`CD-05`, `CD-07`. |
| Project Context `Business Workflows: Mengakses akun` | Validasi, navigasi, pesan sukses, data cocok/tidak cocok, Google/lupa password ditunda. | `CD-01`–`CD-04`, `CD-06`. |
| Project Context `Business Workflows: Menjelajahi Beranda dan video course` | Dua kondisi header, komponen Beranda, tab, aset, perilaku lain ditunda. | `CD-01`, `CD-03`, `CD-05`, `CD-06`. |
| Project Context `Business Workflows: Berlangganan newsletter` | Form tampak tanpa perilaku. | `CD-06`. |
| Project Context `Business Workflows: Arah Modul dan Menu` | Tiga area UI dalam cakupan. | `no material stack case` tambahan; seluruh area sudah terwakili `CD-01`–`CD-06`. |
| Project Context `Success and Acceptance` | Komponen, alur, visual, toleransi kecil, keputusan pemilik kebutuhan. | `CD-01`–`CD-07`; toleransi kecil dan penutupan review adalah keputusan manusia. |

Audit balik: `CD-01`–`CD-08` masing-masing memiliki sumber di atas, hasil yang diperlukan di [Case Discovery](stack-v2.md#case-discovery-inventory), satu baris [Case Handling](stack-v2.md#case-handling), dan skenario [validasi](stack-v2.md#validation-scenarios-and-residual-risks). Seluruh pilihan Stack Overview berkontribusi pada setidaknya satu kasus. Tidak ada sumber material tanpa disposisi atau gap yang memblokir pemilihan untuk cakupan v4.

## Drivers, Guarantees, and Claim States

| Kasus | Pemicu dan akibat bila gagal | Jaminan atau respons yang diperlukan | Kapabilitas | Claim state |
| --- | --- | --- | --- | --- |
| `CD-01` | Tautan salah membuat perjalanan utama terputus. | Tujuan navigasi tepat dan dapat dibuka. | Halaman dan tautan browser; pemeriksaan alur. | Aturan `user-intent`; risiko `inferred`. |
| `CD-02` | Input valid tetapi penyimpanan ditolak atau pesan sukses muncul terlalu awal. | Pesan sukses hanya setelah hasil Register simulasi tersedia untuk Login. | Validasi, storage, penanganan kegagalan. | Hasil `user-intent`; kondisi gagal `inferred`. |
| `CD-03` | Data cocok tetapi header tetap Public, atau keadaan hilang saat kembali ke Beranda. | Keadaan Logged in dan header konsisten pada alur yang diperiksa. | Pencocokan browser, keadaan UI, storage satu origin. | Hasil `user-intent`; muat ulang `inferred`. |
| `CD-04` | Data salah mengaktifkan header Logged in. | Alur gagal tidak meningkatkan keadaan simulasi. | Validasi dan pembatasan transisi client. | Aturan `user-intent`; risiko `inferred`. |
| `CD-05` | Aset gagal dimuat atau konten terpotong pada viewport mobile. | Komponen dan susunan utama terlihat dan terbaca. | HTML/CSS responsif, aset lokal. | `documented` + `user-intent`; risiko `inferred`. |
| `CD-06` | Tampilan kontrol ditunda disangka fungsi aktif atau syarat penerimaan. | Review mengikuti batas yang disepakati. | Cakupan perilaku UI dan catatan pemeriksaan. | `user-intent`. |
| `CD-07` | Review tidak punya bukti alur atau perbandingan visual. | Hasil uji dan gambar dapat diamati; keputusan tetap pada pemilik kebutuhan. | Playwright, browser, perbandingan visual. | `user-intent`. |
| `CD-08` | JSON tidak termuat atau kategori card tidak merujuk master sehingga tab/card salah. | Satu fixture dimuat pada origin yang sama, referensi kategori valid, filter menampilkan card yang cocok, dan gagal muat terlihat jelas. | HTTP satu origin, JavaScript browser, JSON lokal, Playwright. | Aturan `user-intent`; risiko `inferred`. |

## Authentication Boundary and Security

Project Context v4 secara eksplisit mengecualikan layanan autentikasi/pendaftaran backend dan mengizinkan data Register disimpan sementara di browser untuk dicocokkan pada Login. Dengan demikian batas kepemilikan identitas dan sesi pada tahap ini adalah **simulasi mandiri di browser**, bukan platform auth. `selected`: pencocokan kredensial di browser dan Web Storage API sebagai kemampuan untuk demo. Tidak ada otorisasi atas tindakan terlindungi dalam Project Context. Tampilan Logged in adalah keadaan UI, bukan bukti identitas yang dapat dipercaya.

Penyimpanan kredensial contoh di sisi client memiliki risiko terbuka: script satu origin atau orang dengan akses ke profil browser dapat membaca/mengubahnya. OWASP menyarankan agar informasi sensitif tidak disimpan di local storage. Karena alur ini eksplisit untuk simulasi, risiko diterima hanya dengan **data contoh yang tidak dipakai di akun nyata**. Jika proyek kelak memerlukan akun sungguhan, Project Context perlu menetapkan pemilik identitas/sesi serta hasil bisnisnya, lalu stack autentikasi dipilih ulang. Tidak ada keputusan platform auth, library seperti Better Auth, provider Google, atau kebijakan akun nyata yang diinferensikan dari pilihan storage.

## Selection Record and Alternatives

| Pilihan | Status | Kebutuhan dan alasan | Alternatif atau batas |
| --- | --- | --- | --- |
| HTML Living Standard | `selected` | `DEL-01`, `REQ-01`–`REQ-05`: struktur halaman/form langsung di browser. | Framework UI `excluded` dari baseline karena tidak ada kebutuhan rendering kompleks atau data layanan. |
| CSS Snapshot 2026 | `selected` | `REQ-04`, `REQ-07`, `SC-01`: tata letak responsif dan aset Figma. | Framework CSS `excluded` dari baseline; dapat ditinjau ulang bila cakupan berubah. Snapshot adalah peta spesifikasi, bukan klaim kompatibilitas setiap fitur. |
| JavaScript browser / ECMAScript 2026 | `selected` | `REQ-08`–`REQ-10`, `REQ-12`: validasi, hasil klik, pemuatan JSON, filter, perubahan keadaan. | Kode browser native dipilih sesuai batas JavaScript seperlunya; framework state tidak diperlukan. |
| Web Storage API | `selected` | `REQ-09`: data Register sementara dapat dibaca oleh Login pada origin yang sama. | `sessionStorage` bisa membatasi satu tab, namun alur kembali antarhalaman dan kemungkinan pemeriksaan ulang lebih cocok dengan storage per origin. Pilihan umur data dan reset detail ditunda. |
| Penyajian HTTP satu origin | `selected` | `CD-02`/`CD-03`: storage antarhalaman konsisten; `CD-08`: fixture JSON tersedia bagi browser. | Membuka halaman langsung dengan `file:` berisiko untuk storage dan pemuatan JSON. Produk server tertentu tidak dipilih. |
| Pencocokan kredensial di browser | `selected` | `REQ-09`, `SC-03`: simulasi sukses/gagal Login tanpa backend. | Tidak aman sebagai auth nyata; layanan auth platform dan backend ditunda sampai cakupan berubah. |
| Playwright Test 1.66.1 | `selected` | `SC-01`, `SC-04`: pemeriksaan alur dan gambar desktop/mobile. | Pemeriksaan manual saja kurang dapat diulang; hasil gambar tetap memerlukan penilaian manusia. |
| Node.js 24.24.0 LTS | `selected` | Runtime resmi yang didukung Playwright; hanya untuk pemeriksaan. | Node 26.x juga didukung, tetapi Node 24 LTS sudah cukup dan rilis 24.24.0 mencakup pembaruan keamanan Desember 2026. |

Tidak ada `experimental` candidate. Tidak ada opsi produksi penyedia yang memerlukan uji manual. Preferensi open-source versus managed, gratis versus berbayar, dan local versus cloud untuk produksi belum menjadi sumbu keputusan karena Project Context tidak menetapkan layanan produksi. Lingkungan pemeriksaan lokal pada satu origin cukup untuk membuktikan tahap ini; tidak ada klaim tentang layanan cloud produksi.

## Version, Compatibility, and Advisory Evidence

Semua sumber di bawah diperiksa pada 2026-12-23. Versi standar menunjuk edisi atau snapshot rujukan, bukan fitur minimum browser yang otomatis tersedia.

| Pilihan | Sumber otoritatif dan hasil | Status klaim |
| --- | --- | --- |
| HTML | [WHATWG HTML Living Standard](https://html.spec.whatwg.org/), diperbarui berkelanjutan dan memuat form serta Web Storage. | `documented` |
| CSS | [W3C CSS Snapshot 2026](https://www.w3.org/TR/css-2026/) merangkum modul CSS pada tahun 2026; kesiapan implementasi berbeda per fitur. | `documented` |
| JavaScript browser | [ECMAScript 2026](https://tc39.es/ecma262/2026/) adalah edisi bahasa; penggunaan fitur browser tetap memerlukan cek kompatibilitas. | `documented` |
| Web Storage API | [WHATWG HTML](https://html.spec.whatwg.org/) dan [MDN Web Storage](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API) menjelaskan storage per origin. [MDN localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) menyatakan perilaku `file:` tidak terdefinisi dan storage dapat bertahan antar sesi browser. | `documented` |
| Penyajian HTTP satu origin | Turunan dari batas origin pada dokumentasi localStorage di atas. Tidak menetapkan paket server atau deployment. | `inferred` dari batas teknis yang didokumentasikan |
| Pencocokan kredensial di browser | Project Context v4 mengatur hasil simulasi; [OWASP HTML5 Security](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html) memperingatkan data sensitif pada local storage. | Pilihan cakupan `user-intent`; risiko `documented` |
| Playwright Test 1.66.1 | [Rilis 1.66.1](https://github.com/microsoft/playwright/releases/tag/v1.66.1), [persyaratan sistem](https://playwright.dev/docs/intro) mendukung Node 22/24/26, [browser support](https://playwright.dev/docs/browsers) menjelaskan browser bawaan yang terikat rilis. [Advisory Playwright](https://github.com/microsoft/playwright/security/advisories) tidak menampilkan advisory terbit pada pemeriksaan ini; itu bukan jaminan bebas kerentanan, dan browser bawaan perlu diperbarui sesuai rilis. | `documented` |
| Node.js 24.24.0 LTS | [Rilis keamanan 24.24.0](https://nodejs.org/en/blog/release/v24.24.0) dan [jadwal dukungan](https://nodejs.org/en/about/previous-releases). Kompatibel dengan garis 24.x yang didukung Playwright. | `documented` |

Pemeriksaan silang: HTML/CSS/JavaScript/Web Storage berjalan di browser; Playwright Test berjalan di Node dan mengendalikan browser untuk memeriksa hasil. Tidak ada ketergantungan runtime Node pada website. Satu origin HTTP menghindari ambiguitas storage lintas halaman. Risiko advisory yang material untuk runtime pemeriksaan ditangani dengan rilis keamanan Node 24.24.0; status advisori dan browser perlu dicek ulang saat implementasi memasang dependensi, karena paket dan browser yang benar-benar terpasang belum ada di repo.

## Simulation, Validation, and Handoff

Simulasi konseptual: HTML memuat komponen, CSS menyesuaikan desktop/mobile, JavaScript memuat JSON lokal, membentuk tab/card dan memfilter kategori, menilai form dan mengubah tampilan, Web Storage menyediakan data contoh bagi Login, dan pencocokan browser mengembalikan hasil demo. Playwright pada Node mengamati alur, termasuk kegagalan Login dan JSON, kemudian menghasilkan gambar untuk perbandingan Figma. Bukti yang dapat menggugurkan pilihan adalah setiap hasil dalam [Validation Scenarios](stack-v2.md#validation-scenarios-and-residual-risks) yang tidak tercapai. Simulasi ini tidak membuktikan implementasi atau keamanan akun nyata.

Yang dapat diputuskan Implementation Context: detail validasi field, masa berlaku/reset data contoh, pemilihan subset fitur browser, mekanisme penyajian pada satu origin, cakupan browser/viewport pemeriksaan, dan bentuk bukti Playwright. Perubahan ke auth nyata, pengiriman newsletter, atau perilaku kontrol deferred memerlukan revisi Project Context dan penilaian ulang Stack Context. Tidak ada keputusan stack-level yang memblokir Implementation Context M1 untuk baseline Project v4.
