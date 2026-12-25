# M6 — CSP lokal setelah M5 dan Google SSO

**Status:** `planned`; penerus [rencana M5 CSP lama](M5-csp-hardening.md). [Peta aktif](../milestones-v2.md) mempertahankan ID `WP-09`/`WP-10` untuk keterlacakan. Baseline M3/M4 diterima; M5 menjadi baseline tambahan untuk gate akhir M6.

**Outcome:** katalog tidak membutuhkan URL gambar `blob:` dan server HTTP aplikasi mengirim Content Security Policy pada `/`, `/login/`, dan `/register/`. Public, demo, Google SSO, Logout, katalog, newsletter, dropdown kategori, footer, dan popup course lulus di browser dengan header itu. Klaim terbatas pada server lokal sampai host produksi dipilih dan diverifikasi.

| Paket | Lingkup dan handoff |
| --- | --- |
| `WP-09` | Hapus `URL.createObjectURL` dari jalur gambar katalog pada `main.js` sambil mempertahankan validasi aset, filter, keadaan gagal, dan gambar same-origin. Uji gambar valid/hilang/rusak serta desktop/mobile. Dapat berjalan paralel dengan M5, tetapi perubahan mekanisme gambar perlu dikoordinasikan dengan popup course M5. |
| `WP-10` | Susun policy dari request resource yang diamati, lalu kirim sebagai header HTTP dari server aplikasi untuk ketiga HTML route. Periksa resource lokal, GIS, koneksi API, popup Google/COOP, serta seluruh alur M1–M5 pada desktop/mobile. Kumpulkan header mentah, teks policy, pelanggaran CSP/COOP, browser, origin, dan source commit. |

**Dependensi:** M3 → `WP-09`; `WP-09`, M4 `WP-13`, dan M5 gate → `WP-10`. `WP-09` tidak perlu menunggu M5, sedangkan gate `WP-10` harus mencakup perilaku M5 yang selesai. [D-08](../architecture.md#d-08-csp-untuk-demo-browser) telah digantikan [D-11](../architecture-sso.md#d-11-csp-setelah-integrasi-google); policy lama hanya untuk demo dan tidak membuktikan GIS. Katalog JSON dan aset lokal tetap fixture, data akun demo tetap di browser, dan tidak ada migrasi database.

**Exit gate:** periksa header yang benar-benar dikirim server pada tiga route, bukan hanya policy suntikan tes. Jalankan uji positif/negatif Public, demo, Google nyata, Logout, katalog, kegagalan resource, dan M5; periksa pelanggaran CSP/COOP serta popup pada browser yang digunakan. Bila perilaku atau resource terblokir, perbaiki dependensi atau policy sempit berdasarkan bukti lalu ulangi. Perubahan GIS, origin, browser, atau host memicu pemeriksaan ulang. Produksi memerlukan pemeriksaan header tersendiri.
