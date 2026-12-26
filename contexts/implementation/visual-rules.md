# Aturan visual berbasis template Figma

**Status keputusan:** `confirmed` sebagai instruksi pengguna terbaru untuk tampilan visual. **Status bukti:** enam screenshot acuan sudah disediakan pengguna di `docs/requirement/` dan diperiksa langsung; struktur frame/aset juga `documented` dalam `docs/requirement/figma-requirements.md` serta `assets/asset-inventory.md`. Akses ke properti CSS/layer pada file Figma masih belum tersedia, sehingga angka CSS yang belum dibaca tidak diklaim berasal dari Figma.

## Sumber dan batas otoritas

1. Untuk **tampilan visual** Login, Register, dan Beranda, gunakan enam screenshot pengguna dalam [manifest](#manifest-screenshot-acuan) sebagai acuan yang tersedia sekarang. File [template Figma](https://www.figma.com/design/IufFgHHmVZ2380zb1yjjlX/VideoBelajar-1.0--Copy-?node-id=3-7) dan Style Guide membantu membaca nilai layer ketika akses tersedia. Instruksi pengguna terbaru ini mengganti preferensi lama bahwa desain boleh bebas.
2. Gunakan `docs/requirement/figma-requirements.md` dan `assets/asset-inventory.md` sebagai catatan hasil pemeriksaan yang sudah ada. Bila catatan dan screenshot berbeda pada tampilan, ikuti screenshot untuk komposisi yang tampak dan catat selisihnya; jangan menebak nilai layer yang tidak terlihat.
3. Untuk **perilaku**, ikuti Project Context dan instruksi pengguna terbaru: navigasi, simulasi Register/Login, dan filter kategori dari JSON. Mode Present Figma tidak membuktikan interaksi tersebut. Jangan mengubah scope perilaku karena satu frame terlihat seperti tombol yang berfungsi.

## Aturan implementasi visual

- Pertahankan hierarki dan urutan bagian setiap halaman, tata letak desktop/mobile, proporsi area, perataan, jarak, tipografi, warna, border, radius, bayangan, serta crop gambar sebagaimana tampak pada frame yang bersesuaian. Ukuran yang belum tercatat harus dibaca dari frame/layer saat akses tersedia; jangan mengisi angka CSS seolah-olah berasal dari Figma.
- Pakai aset lokal yang dipasangkan ke slot Figma dalam `assets/asset-inventory.md`: logo, hero, banner, cover/avatar card, ikon form, rating, dan footer. Gambar serta ikon template tidak diganti dengan emoji, simbol teks, atau ilustrasi CSS. Default “Semua Kelas” menampilkan sembilan card. **Desktop** mengikuti urutan fixture/inventaris `03, 01, 02 / 04, 05, 06 / 07, 08, 10`; **mobile** mengikuti urutan yang tampak pada screenshot `02, 01, 03 / 05, 06, 04 / 10, 08, 07` (nomor cover). `courses[].mobileOrder` pada fixture mencatat urutan mobile. Filter kategori mempertahankan urutan relatif untuk viewport yang sedang dipakai.
- Tulis tampilan sebagai HTML/CSS responsif. Snippet CSS per layer dari Figma Inspect boleh dipakai sebagai referensi nilai gaya, lalu disesuaikan dengan struktur semantik, aliran konten, dan dua ukuran layar. Snippet per layer bukan bukti bahwa keseluruhan halaman sudah responsif; jangan mengganti halaman dengan satu gambar ekspor frame.
- Tampilkan seluruh konten wajib pada desktop dan mobile tanpa terpotong, bertabrakan, atau tersembunyi oleh layout. Saat frame desktop dan mobile berbeda, ikuti masing-masing komposisi. Di antara ukuran frame yang tersedia, gunakan perilaku responsif yang mempertahankan hierarki, keterbacaan, dan proporsi; breakpoint tepat tidak ditetapkan oleh bukti saat ini.
- Beranda pada screenshot adalah keadaan **Logged in**: header desktop mempunyai avatar box, sedangkan header mobile menunjukkan ikon menu. Untuk **Public**, konten Beranda tetap sama; header desktop mengganti avatar box dengan tombol Login dan Register. Pada mobile, ikon menu tetap di header dan membuka pilihan Login/Register, sesuai klarifikasi pengguna. Screenshot Public belum ada, jadi gaya dua tombol dan keadaan menu terbuka harus mengikuti gaya komponen yang ada tanpa mengklaim kecocokan pixel dengan frame yang tidak tersedia.
- Area status bar dan bilah alamat Safari yang terlihat pada screenshot mobile adalah bingkai capture, bukan bagian website. Bandingkan hanya area halaman di bawahnya. Jangan membuat status bar atau bilah alamat tiruan dalam HTML/CSS.
- Pada card desktop, ringkasan tampak di bawah judul; card mobile menampilkan gambar, judul, instruktur, rating, dan harga dengan susunan lebih padat tanpa ringkasan yang tampak. CSS responsif mengikuti perbedaan ini sambil tetap menyimpan ringkasan pada data fixture.
- Default tab “Semua Kelas” dan sembilan slot card mengikuti tampilan Figma yang tercatat. Label tab dan data card tetap berasal dari `data/course-catalog.json`; CSS tidak menggandakan daftar kategori atau menyisipkan isi course sebagai gambar.
- Perbedaan visual yang memengaruhi aset, komponen wajib, urutan bagian, jumlah kolom, hierarki teks, atau keterbacaan adalah kekurangan yang harus diperbaiki. Selisih kecil jarak/ukuran hanya dapat diterima menurut aturan review Project Context setelah bukti perbandingan ditunjukkan kepada pemilik kebutuhan.

## Manifest screenshot acuan

Screenshot berikut ditambahkan pengguna ke repo kode dan telah dibuka untuk pemeriksaan visual. Ukuran dalam tabel adalah **ukuran file gambar**, bukan ukuran viewport atau frame Figma: screenshot desktop Login/Register tampak berskala lebih besar daripada Beranda, dan screenshot mobile memuat chrome Safari. Sumber node dan tanggal ekspor Figma belum tertanam dalam gambar; jangan menganggapnya sudah diverifikasi.

| Halaman/keadaan | Path dalam repo kode | Ukuran gambar | Cakupan |
| --- | --- | --- | --- |
| Login kosong desktop | `docs/requirement/masuk-desktop.png` | 2880 × 2048 | Header logo dan form penuh |
| Login kosong mobile | `docs/requirement/masuk-mobile.png` | 719 × 1600 | Safari chrome, header, form penuh |
| Register kosong desktop | `docs/requirement/register-desktop.png` | 2880 × 2202 | Header logo dan form penuh |
| Register kosong mobile | `docs/requirement/register-mobile.png` | 720 × 2204 | Safari chrome, field Jenis Kelamin, form penuh |
| Beranda Logged in desktop | `docs/requirement/beranda-desktop.png` | 1440 × 3088 | Header avatar, hero, sembilan card, newsletter, footer |
| Beranda Logged in mobile | `docs/requirement/beranda-mobile.png` | 1152 × 9573 | Safari chrome, ikon menu, sembilan card, newsletter, footer |

Empat frame form terisi dapat ditambahkan bila pemeriksaan state form membutuhkannya. Catatan sumber menyebut frame Login mobile **360 × 800 px**, tetapi ukuran gambar di atas tidak boleh dipakai langsung sebagai ukuran CSS/viewport. Screenshot acuan ini tetap terpisah dari screenshot hasil website.

## Gerbang komparasi

1. Jalankan website pada viewport yang sama dengan frame sumber ketika ukuran frame sudah dibuktikan. Bila baru ukuran file gambar yang tersedia, cocokkan skala area konten saat membandingkan dan catat viewport uji; jangan menyebutnya ukuran Figma. Catat browser/versi, state Public atau Logged in, tab kategori, sumber fixture, dan source commit.
2. Ambil screenshot website Login, Register, Beranda Public, dan Beranda Logged in pada desktop/mobile. Untuk default “Semua Kelas”, periksa posisi, urutan per viewport, dan crop seluruh sembilan card. Periksa kategori terpilih secara terpisah; screenshot acuan hanya membuktikan default tab.
3. Bandingkan screenshot website dan gambar acuan berdampingan setelah area chrome Safari dikecualikan: struktur, urutan, aset pada slotnya, komposisi gambar, tipografi, warna, spacing, ukuran, dan keadaan responsif. Catat setiap selisih beserta gambar, elemen, dan keputusan perbaikan atau penerimaan.
4. Untuk Beranda Public, bandingkan bagian konten dengan gambar Beranda Logged in dan verifikasi pengecualian header yang diminta pengguna. Jangan klaim kecocokan pixel header Public terhadap screenshot karena sumber itu belum tersedia. Gerbang final M3 memerlukan keputusan review atas selisih yang tersisa.

**Pengecualian Register desktop yang dikonfirmasi pengguna:** screenshot mobile memuat field wajib “Jenis Kelamin”, sementara screenshot desktop tidak. Pengguna meminta field itu tampil pada **kedua** ukuran layar dengan pilihan **Wanita** dan **Pria**. Tampilan awal menunjukkan “Wanita” seperti screenshot mobile; pengguna dapat memilih “Pria”. Pada desktop, tempatkan field dalam alur form dengan gaya field lain tanpa mengklaim posisi pixel yang berasal dari screenshot; pada mobile ikuti susunan yang terlihat. Pilihan yang digunakan saat Register menjadi bagian data demo. Project/Stack Context aktif telah diselaraskan pada Project v4 dan Stack v2.
