# DESIRE — Toko T-Shirt Online

DESIRE adalah website e-commerce sederhana untuk toko T-shirt dengan desain orisinal, dibangun menggunakan HTML, CSS, dan JavaScript murni (vanilla). Website ini dilengkapi dengan katalog produk, keranjang belanja interaktif, form alamat pengiriman, pilihan metode pembayaran, hingga simulasi pembayaran berhasil.

## 📌 Dokumentasi Bisnis

### Latar Belakang
DESIRE adalah brand T-shirt yang mengusung konsep desain personal dan orisinal. Setiap desain pada produk merupakan karya pribadi saya yang terinspirasi dari berbagai sumber seperti tokoh publik, potongan lirik lagu, hingga tren visual di media sosial, kemudian diolah ulang menjadi desain khas menggunakan aplikasi Canva.

### Identitas Brand
| Atribut | Keterangan |
|---|---|
| Nama Brand | DESIRE |
| Pemilik | M. Laesa Razzaq |
| Jenis Produk | T-shirt desain orisinal |
| Kisaran Harga | Rp150.000 / pcs |
| Target Pasar | Anak muda yang menyukai fashion streetwear dengan desain unik dan tidak pasaran |
| Diferensiasi | Setiap desain dibuat sendiri oleh owner, sehingga tidak ada brand lain yang memiliki motif serupa |

### Target Pasar (STP Singkat)
- **Segmentation:** Remaja & dewasa muda usia 16–28 tahun, pengguna aktif media sosial (Instagram, TikTok), penggemar musik dan budaya pop.
- **Targeting:** Konsumen yang mencari T-shirt dengan desain eksklusif, bukan produk massal.
- **Positioning:** "T-shirt dengan cerita di balik setiap desain" — DESIRE memposisikan diri sebagai brand personal branding melalui karya visual, bukan sekadar pakaian polos berlogo.

### Produk yang Dijual
Seluruh produk berupa T-shirt dengan harga seragam Rp150.000, dibedakan dari desain grafisnya:

1. Desain terinspirasi dari petinju legendaris Mike Tyson
2. Desain hasil reinterpretasi dari konten yang dilihat di TikTok
3. Desain sosok manusia berkepala domba
4. Desain terinspirasi lirik lagu "Let Down" – Radiohead
5. Desain sosok manusia berkepala domba (varian lain)
6. Desain hasil reinterpretasi dari konten yang dilihat di Instagram

### Alur Bisnis (Cara Order)
1. **Pilih T-shirt** — pelanggan menelusuri katalog dan melihat detail produk.
2. **Tambah ke Keranjang** — pelanggan memilih jumlah (qty) dan menambahkan ke keranjang.
3. **Isi Alamat & Bayar** — pelanggan mengisi data pengiriman (nama, no. WhatsApp, alamat lengkap) dan memilih metode pembayaran.
4. **Konfirmasi Pembayaran** — sistem mensimulasikan proses pembayaran hingga status "Berhasil", lalu pelanggan dapat mengonfirmasi pesanan langsung ke admin melalui WhatsApp.
5. **Terima Paket** — pesanan diproses dan dikirim ke alamat pelanggan.

### Metode Pembayaran yang Didukung
| Metode | Jenis |
|---|---|
| SeaBank | Transfer Bank |
| DANA | E-Wallet |
| GoPay | E-Wallet |
| COD (Cash on Delivery) | Bayar tunai di tempat |

### Kontak & Media Sosial
- **WhatsApp:** 088802338141
- **Instagram:** [@DESIRE](https://instagram.com/DESIRE)

---

## 🛠️ Dokumentasi Teknis

### Teknologi yang Digunakan
- **HTML5** — struktur halaman
- **CSS3** (vanilla, tanpa framework CSS tambahan selain Bootstrap) — styling & animasi
- **JavaScript (Vanilla JS / ES6)** — seluruh logika interaktif (tanpa framework seperti React/Vue)
- **Bootstrap 5.3.8** — komponen modal dan sistem grid responsif (diambil dari CDN)
- **Google Fonts** — `Playfair Display` (judul/heading) dan `Lato` (teks umum)

### Struktur Folder Project
```
desire.co/
├── index.html          → struktur halaman utama
├── style.css           → seluruh styling website
├── script.js           → seluruh logika interaktif (cart, checkout, payment simulation)
├── README.md           → dokumentasi project (file ini)
└── images/             → seluruh aset gambar
    ├── banner.jpg       (gambar background hero)
    ├── about-us.png     (foto/logo di section Tentang Kami)
    ├── baju1.jpg
    ├── baju2.jpg
    ├── baju3.jpg
    ├── baju4.jpg
    ├── baju5.jpg
    └── baju6.jpg
```

### Penjelasan Fitur & Cara Kerja

**1. Katalog Produk**
Data produk disimpan dalam array JavaScript (`books`) berisi objek `id`, `name`, `genre`, `price`, `img`, dan `desc`. Array ini di-render secara dinamis ke dalam grid menggunakan `forEach()` dan template literal, sehingga menambah/mengubah produk cukup dilakukan di satu tempat pada `script.js`.

**2. Detail Produk (Modal)**
Saat pelanggan mengklik kartu produk atau tombol "Lihat Detail", fungsi `openDetail(id)` akan mencari data produk sesuai `id` lalu menampilkannya di dalam modal Bootstrap, lengkap dengan kontrol jumlah (quantity) sebelum ditambahkan ke keranjang.

**3. Keranjang Belanja**
State keranjang disimpan dalam variabel array `cart` di memori (bukan localStorage). Fungsi utama:
- `addToCart()` — menambahkan produk ke keranjang atau menambah qty jika produk sudah ada
- `changeQty()` — mengubah jumlah item
- `removeItem()` — menghapus item dari keranjang
- `updateCartUI()` & `renderCartItems()` — merender ulang tampilan panel keranjang dan badge jumlah item secara real-time

**4. Checkout: Alamat Pengiriman**
Modal checkout menampilkan form input Nama, No. WhatsApp, dan Alamat Lengkap. Sebelum lanjut ke pembayaran, sistem melakukan validasi sederhana — jika ada field yang kosong, pesan error akan ditampilkan (`checkoutError`) dan proses dihentikan.

**5. Metode Pembayaran**
Pelanggan memilih salah satu dari 4 kartu metode pembayaran (SeaBank, DANA, GoPay, COD). Setiap metode memiliki objek `paymentInfo` berisi label dan detail instruksi pembayaran (nomor rekening/e-wallet dengan tombol salin nomor menggunakan `navigator.clipboard`), yang ditampilkan secara dinamis saat kartu dipilih.

**6. Simulasi Pembayaran Berhasil**
Setelah form dan metode pembayaran valid, tombol "Konfirmasi & Bayar Sekarang" akan:
1. Menyembunyikan form dan menampilkan animasi loading (`checkoutProcessStep`) selama ±1.8 detik menggunakan `setTimeout()` — mensimulasikan proses verifikasi pembayaran.
2. Menampilkan halaman sukses (`checkoutSuccessStep`) lengkap dengan **Nomor Pesanan** unik yang digenerate dari `Date.now()`, ringkasan item, metode bayar, dan total pembayaran.
3. Mengosongkan keranjang secara otomatis setelah transaksi "berhasil".

**7. Konfirmasi via WhatsApp**
Setelah pembayaran berhasil, pelanggan dapat menekan tombol "Konfirmasi via WhatsApp" yang akan membuka `wa.me` dengan pesan otomatis (nomor pesanan, data pelanggan, rincian item, dan total) yang sudah terisi (`encodeURIComponent`), siap dikirim ke nomor admin.

**8. Navigasi & Responsivitas**
- Navbar menggunakan smooth scroll ke setiap section (`scrollIntoView`)
- Menu hamburger otomatis muncul di layar mobile (`@media max-width: 767px`)
- Layout grid produk otomatis menyesuaikan jumlah kolom (3 kolom desktop → 2 kolom tablet → 1 kolom mobile) menggunakan class Bootstrap `row-cols-*`

### Batasan (Known Limitations)
- Pembayaran bersifat **simulasi**, belum terhubung ke payment gateway sungguhan (Midtrans, Xendit, dll).
- Data keranjang disimpan di memori browser (JavaScript variable), sehingga akan hilang jika halaman di-refresh (belum menggunakan localStorage/database).
- Belum ada sistem login/akun pelanggan maupun dashboard admin.

### Rencana Pengembangan Selanjutnya
- Integrasi payment gateway asli (Midtrans/Xendit) untuk pembayaran otomatis
- Penyimpanan keranjang menggunakan `localStorage` agar data tidak hilang saat refresh
- Halaman admin untuk mengelola stok dan pesanan masuk
- Sistem ulasan/rating produk dari pelanggan

---

## 🚀 Cara Menjalankan Project

1. Download/clone seluruh folder project ini.
2. Pastikan semua gambar sudah ada di dalam folder `images/` sesuai nama file yang tertulis di `script.js` (`baju1.jpg` s.d. `baju6.jpg`, `banner.jpg`, `about-us.png`).
3. Buka file `index.html` langsung menggunakan browser (double click), atau jalankan lewat live server.
4. Tidak diperlukan instalasi tambahan (npm/backend) karena seluruh kode berjalan di sisi client (client-side only).

---

© 2026 DESIRE — Seluruh hak cipta desain dilindungi oleh pemilik brand.