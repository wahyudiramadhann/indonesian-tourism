INDONESIAN TOURISM
==================

Teknologi:
- HTML5
- CSS3
- JavaScript
- Bootstrap 5 (CDN)
- LocalStorage untuk simulasi penyimpanan transaksi

CARA MENJALANKAN:
1. Ekstrak file ZIP.
2. Buka folder indonesian-tourism di VS Code.
3. Jalankan index.html menggunakan ekstensi Live Server.
4. Pastikan koneksi internet tersedia untuk Bootstrap, Google Fonts, dan gambar online.

STRUKTUR:
- index.html              : halaman utama
- pages/budaya.html       : informasi budaya
- pages/destinasi.html    : daftar destinasi wisata
- pages/hotel.html        : informasi hotel
- pages/booking.html      : formulir pemesanan
- pages/transaksi.html    : riwayat transaksi
- css/style.css           : desain website
- js/main.js              : fungsi umum
- js/booking.js           : perhitungan dan penyimpanan booking
- js/transaksi.js         : daftar dan hapus transaksi

CATATAN:
- Harga destinasi dan hotel adalah data simulasi tugas, bukan tarif resmi.
- Transaksi tersimpan di LocalStorage browser yang digunakan.
- Ini belum memproses pembayaran sungguhan dan belum menggunakan database/server.
- Untuk hosting statis, upload folder ini ke GitHub lalu import repository ke Vercel.
- Tidak perlu build command untuk project HTML statis.
