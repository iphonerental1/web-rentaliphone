---
sidebar_position: 6
title: Manual Book
---

# Manual Book Penggunaan Aplikasi iRent

Panduan langkah demi langkah cara menggunakan aplikasi web **iRent** untuk **Penyewa (Customer)** dan **Administrator (Admin)**.

---

## Bagian A — Panduan Penyewa (Customer)

### 1. Menjelajahi Beranda & Katalog (`/`, `/katalog`)

1. Buka halaman utama (`http://localhost:5173`) untuk melihat daftar iPhone terpopuler, keunggulan layanan, dan cara kerja sewa.
2. Klik menu **Katalog iPhone** (atau masuk ke `/katalog`).
3. Gunakan panel filter di sebelah kiri untuk menyaring unit berdasarkan:
   - **Model iPhone**
   - **Kapasitas** (`128GB`, `256GB`, dst.)
   - **Warna**
4. Gunakan kotak pencarian di bagian atas atau dropdown urutan (**Paling Populer**, **Harga Terendah**, **Harga Tertinggi**, **Terbaru**).
5. Klik kartu iPhone yang diinginkan untuk membuka halaman detail.

### 2. Melihat Detail & Menghitung Biaya Sewa (`/iphone/:slug`)

1. Pilih **Varian Barang** (kombinasi kapasitas & warna) di panel kanan.
2. Pilih **Tanggal Mulai Sewa** dan **Tanggal Selesai Sewa**.
3. Sistem otomatis menghitung:
   - Durasi total (hari) dan paket tarif (**Harian**, **Mingguan**, atau **Bulanan**)
   - **Total Biaya Sewa**
   - **Wajib DP (30%)** dan **Pelunasan Saat Serah Terima**

### 3. Pemesanan via WhatsApp

1. Setelah tanggal dan total biaya sesuai, klik tombol hijau **Pesan via WhatsApp**.
2. Aplikasi membuka WhatsApp dengan format pesan pesanan yang sudah terisi otomatis (model, varian, tanggal sewa, durasi, dan estimasi total).
3. Lanjutkan koordinasi verifikasi identitas (KTP/Kartu Mahasiswa) dan pembayaran DP 30% dalam batas waktu **1×24 jam**.

### 4. Informasi Pendukung (`/cara-sewa`, `/faq`, `/lokasi`)

- **Cara Sewa (`/cara-sewa`):** Ringkasan 4 langkah proses sewa mulai dari pilih unit hingga pengambilan.
- **FAQ (`/faq`):** Jawaban pertanyaan umum (syarat KTP, batas DP, perpanjangan sewa, denda keterlambatan, dan kerusakan).
- **Lokasi (`/lokasi`):** Peta lokasi toko beserta tombol **Buka Maps / Directions** ke Google Maps.

---

## Bagian B — Panduan Admin Portal

### 1. Login ke Portal Admin (`/admin/login`)

1. Buka `http://localhost:5173/admin/login`.
2. Masukkan **Username / Email** dan **Password** admin (default: `admin` / `admin123`), lalu klik **Masuk Dashboard**.
3. Untuk keluar dari sesi admin, klik tombol **Logout** (ikon pintu keluar) di pojok kanan atas.

### 2. Dashboard Overview (`/admin/dashboard`)

Menampilkan ringkasan operasional secara real-time:
- **Total Pendapatan**, **Unit Sedang Disewa**, **Booking Aktif**, dan **Menunggu Tindak**
- **Jadwal Pengembalian** terdekat
- **Status Unit Fisik** (`Tersedia`, `Sedang Disewa`, `Maintenance`)
- **Booking Terbaru**

### 3. Mengelola Booking & Transaksi (`/admin/bookings`)

1. **Catat Booking Baru:** Klik **Input Booking Baru**, isi nama penyewa, nomor WhatsApp, NIK/jaminan, pilih unit, tanggal mulai–selesai, dan unggah foto bukti transfer (opsional), lalu klik **Simpan Booking**. Status unit otomatis berubah menjadi `Sedang Disewa`.
2. **Filter & Cari:** Gunakan kotak pencarian (kode booking, nama, nomor WA) atau filter status.
3. **Proses Status Booking:** Klik ikon mata (**Lihat detail & aksi**) pada baris booking untuk:
   - **Verifikasi Pembayaran**
   - **Serah Terima Unit** (mengaktifkan masa sewa)
   - **Proses Pengembalian** (menandai selesai `COMPLETED` dan mengembalikan status unit menjadi `Tersedia`)
   - **Batalkan** (membatalkan booking dan mengembalikan status unit menjadi `Tersedia`)

### 4. Mengelola Inventaris Unit Fisik (`/admin/units`)

1. Klik **Tambah Unit** untuk mendaftarkan perangkat fisik baru berdasarkan **Model**, **IMEI** (unik), **Battery Health (%)**, dan **Status**.
2. Klik ikon pensil untuk mengedit data unit atau mengubah status ke **Maintenance**, dan ikon tempat sampah untuk menghapus unit (unit yang sedang disewa tidak dapat dihapus).

### 5. Mengelola Katalog Model (`/admin/katalog`)

1. Klik **Tambah Model** untuk menambahkan seri iPhone baru beserta harga harian, deskripsi, dan foto produk.
2. Klik ikon pensil pada baris model untuk mengubah deskripsi, harga sewa harian, atau mengunggah foto produk baru—perubahan langsung tampil di halaman katalog publik.

### 6. Laporan Transaksi (`/admin/laporan`)

1. Pilih rentang **Dari Tanggal** dan **Sampai** untuk melihat rekap pendapatan, denda, total hari sewa, dan daftar transaksi pada periode tersebut.
2. Klik **Ekspor CSV** untuk mengunduh laporan transaksi dalam format `.csv`.
