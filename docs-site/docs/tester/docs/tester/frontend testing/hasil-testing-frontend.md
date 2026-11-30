---
sidebar_position: 4
title: Hasil Testing Frontend
description: Laporan hasil eksekusi pengujian (Test Execution Report), Bug Report, Root Cause Analysis, dan hasil Re-testing pasca perbaikan bug pada Frontend iPhone Rental System (iRent Platform).
---

# Hasil Testing Frontend — iPhone Rental System (iRent Platform)

Dokumen ini memuat laporan hasil eksekusi pengujian (*Test Execution Report*), analisis 10 temuan bug (*Bug Report & Root Cause Analysis*), serta hasil pengujian ulang pasca perbaikan (*Post-Bug Fix Re-Testing*) pada aplikasi **Frontend iPhone Rental System (*iRent Platform*)**.

---

## 1. Ringkasan Eksekusi Pengujian (*Executive Summary*)

Pengujian aplikasi Frontend dilaksanakan dalam **dua siklus pengujian**:
1. **Tahap 1 — Initial Test Execution (27 November 2026)**: Pengujian awal terhadap 15 *Test Scenario* (45 *Test Case*), menghasilkan **35 PASS (77.78%)** dan **10 FAIL (22.22%)**.
2. **Tahap 2 — Post-Bug Fix Re-Testing (30 November 2026)**: Pengujian ulang setelah ke-10 bug diperbaiki pada kode sumber React/Vite, menghasilkan **45 PASS (100%)** dan **0 FAIL (0%)**.

| Metrik Pengujian | Tahap 1 (*Initial Test*) | Tahap 2 (*Post-Bug Fix Re-Test*) |
| :--- | :--- | :--- |
| **Tanggal Eksekusi** | 27 November 2026 | 30 November 2026 |
| **Frontend Environment** | `localhost:5173` (React 19 + Vite + Tailwind CSS) | `localhost:5173` (React 19 + Vite + Tailwind CSS) |
| **Backend Environment** | `localhost:5000` (Express 5 + PostgreSQL 18) | `localhost:5000` (Express 5 + PostgreSQL 18) |
| **Tools Pengujian** | Google Chrome, DevTools & Playwright Automation | Google Chrome, DevTools & Playwright Automation |
| **Total Test Scenario** | 15 Modul (*Test Suite*) | 15 Modul (*Test Suite*) |
| **Total Test Cases** | 45 | 45 |
| **Jumlah PASS** | **35** | **45** |
| **Jumlah FAIL** | **10** (`BUG-FE-001` s.d. `BUG-FE-010`) | **0** |
| **Pass Rate** | **77.78%** | **100.00%** |

---

## 2. Rekapitulasi Hasil per Modul (*Test Suite Summary*)

### 2.1 Perbandingan Hasil Tahap 1 (*Before Fix*) vs Tahap 2 (*After Fix*)

| Scenario ID | Module / Feature | Total TC | Tahap 1 (PASS / FAIL) | Pass Rate Awal | Defect / Bug ID | Tahap 2 (PASS / FAIL) | Pass Rate Akhir |
| :--- | :--- | :---: | :---: | :---: | :--- | :---: | :---: |
| **TS-FE-001** | Landing Page (Beranda Publik) | 4 | 3 / 1 | 75% | `BUG-FE-002` | 4 / 0 | **100%** |
| **TS-FE-002** | Navigasi Publik, Layout & Responsivitas | 6 | 5 / 1 | 83% | `BUG-FE-001` | 6 / 0 | **100%** |
| **TS-FE-003** | Katalog iPhone — Slideshow & Pencarian | 3 | 2 / 1 | 67% | `BUG-FE-003` | 3 / 0 | **100%** |
| **TS-FE-004** | Katalog iPhone — Filter Facet, Sorting & Mobile Drawer | 3 | 3 / 0 | 100% | - | 3 / 0 | **100%** |
| **TS-FE-005** | Detail iPhone & Kalkulator Sewa Interaktif | 2 | 1 / 1 | 50% | `BUG-FE-005` | 2 / 0 | **100%** |
| **TS-FE-006** | Detail iPhone — Validasi Tanggal, Checkout WhatsApp & Error State | 3 | 2 / 1 | 67% | `BUG-FE-004` | 3 / 0 | **100%** |
| **TS-FE-007** | Autentikasi Admin & Proteksi Rute (Route Guard) | 3 | 2 / 1 | 67% | `BUG-FE-007` | 3 / 0 | **100%** |
| **TS-FE-008** | Admin Dashboard Overview | 1 | 1 / 0 | 100% | - | 1 / 0 | **100%** |
| **TS-FE-009** | Admin Booking — Daftar, Pencarian & Filter Status | 3 | 2 / 1 | 67% | `BUG-FE-008` | 3 / 0 | **100%** |
| **TS-FE-010** | Admin Booking — Input Booking Baru & Validasi Ketersediaan Unit | 3 | 2 / 1 | 67% | `BUG-FE-006` | 3 / 0 | **100%** |
| **TS-FE-011** | Admin Booking — Detail Transaksi & Siklus Status Sewa | 2 | 2 / 0 | 100% | - | 2 / 0 | **100%** |
| **TS-FE-012** | Admin Inventaris Unit — Daftar, Tambah Unit & Validasi IMEI | 4 | 3 / 1 | 75% | `BUG-FE-009` | 4 / 0 | **100%** |
| **TS-FE-013** | Admin Inventaris Unit — Edit & Hapus Unit Fisik | 2 | 2 / 0 | 100% | - | 2 / 0 | **100%** |
| **TS-FE-014** | Admin Manajemen Katalog — CRUD Model & Visibilitas Publik | 4 | 3 / 1 | 75% | `BUG-FE-010` | 4 / 0 | **100%** |
| **TS-FE-015** | Admin Laporan Transaksi, Ekspor CSV & Logout | 2 | 2 / 0 | 100% | - | 2 / 0 | **100%** |
| **TOTAL** | **15 Modul / Skenario Fitur Frontend** | **45** | **35 / 10** | **77.78%** | **10 Bug Fixed** | **45 / 0** | **100%** |

:::tip Kesimpulan Akhir Pengujian Frontend
Seluruh **10 bug Frontend (`BUG-FE-001` s.d. `BUG-FE-010`)** yang mencakup 4 bug *High*, 5 bug *Medium*, dan 1 bug *Low* telah diperbaiki dan diverifikasi ulang pada 30 November 2026 dengan hasil akhir **45 dari 45 Test Case PASS (100% Pass Rate)**.
:::

---

## 3. Rincian Hasil Eksekusi Seluruh Test Case (*Test Evidence*)

### 3.1 TS-FE-001: Landing Page (Beranda Publik)

| ID | Test Case | Jenis | Expected Result | Actual Result (Tahap 1) | Status Awal | Actual Result (Pasca Bug Fix) | Status Akhir |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- | :---: |
| **TC-FE-001** | Verifikasi tampilan Hero Section, statistik ringkas, dan 4 kartu Value Proposition | Positive | Halaman Beranda tampil sempurna dengan tema gelap pada Hero, statistik (`17 Unit Siap Sewa`, `7 Model iPhone`, `4.9 Rating`), dan 4 kartu keunggulan. | Hero Section, gambar unit, statistik ringkas, dan 4 kartu Value Proposition tampil sesuai desain tanpa error. | **PASS** | Hero Section, gambar unit, statistik ringkas, dan 4 kartu Value Proposition tampil sesuai desain tanpa error. | **PASS** |
| **TC-FE-002** | Verifikasi pemuatan seksi Katalog Unggulan (`"Pilihan paling populer"`), 4 Langkah Sewa, dan Galeri Marquee | Positive | Menampilkan 6 kartu iPhone populer lengkap dengan foto, kapasitas, warna, harga harian, dan badge `"Tersedia"`, diikuti 4 langkah sewa & marquee. | Tampil 6 kartu produk populer dari API backend, diikuti seksi 4 langkah cara kerja dan galeri foto unit bergerak otomatis. | **PASS** | Tampil 6 kartu produk populer dari API backend, diikuti seksi 4 langkah cara kerja dan galeri foto unit bergerak otomatis. | **PASS** |
| **TC-FE-003** | Verifikasi interaksi buka/tutup (toggle) komponen akordeon FAQ di halaman Beranda | Positive | Panel jawaban kedua terbuka menampilkan penjelasan waktu verifikasi (`1–2 jam`), item pertama tertutup, dan ikon chevron berputar 180 derajat. | Panel jawaban kedua terbuka dengan animasi rotasi ikon panah dan menampilkan teks jawaban secara lengkap. | **PASS** | Panel jawaban kedua terbuka dengan animasi rotasi ikon panah dan menampilkan teks jawaban secara lengkap. | **PASS** |
| **TC-FE-004** | Verifikasi navigasi tombol CTA bawah `"Mulai Sekarang"` menuju halaman Katalog | Positive | Aplikasi berpindah rute menuju halaman Katalog (`/katalog`) agar pengguna dapat mulai memilih unit iPhone. | Aplikasi **TIDAK** berpindah ke `/katalog` (URL tetap di `http://localhost:5173/`). Halaman hanya menggulir ke `#populer` karena `onClick` memanggil `e.preventDefault()`. | **FAIL** (`BUG-FE-002`) | Aplikasi berhasil berpindah rute menuju halaman Katalog (`http://localhost:5173/katalog`) saat tombol `"Mulai Sekarang"` diklik. | **PASS** |

### 3.2 TS-FE-002: Navigasi Publik, Layout & Responsivitas

| ID | Test Case | Jenis | Expected Result | Actual Result (Tahap 1) | Status Awal | Actual Result (Pasca Bug Fix) | Status Akhir |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- | :---: |
| **TC-FE-005** | Verifikasi navigasi menu `"Katalog iPhone"` dari Navbar dan visibilitas Header Halaman Katalog | Positive | Halaman berpindah ke `/katalog` dan menampilkan breadcrumb, judul utama `"Katalog iPhone"`, serta jumlah varian secara utuh di bawah sticky Navbar. | Halaman berpindah ke `/katalog`, namun seluruh Header halaman (breadcrumb & judul H1 `"Katalog iPhone"`) **TERTUTUP** di balik sticky Navbar akibat class `-mt-20 sm:-mt-22`. | **FAIL** (`BUG-FE-001`) | Halaman berpindah ke `/katalog` dan menampilkan breadcrumb `"Beranda / Katalog"`, judul H1 `"Katalog iPhone"` (`Y = 123.17px` di bawah Navbar `64.67px`), serta subjudul jumlah varian secara utuh. | **PASS** |
| **TC-FE-006** | Verifikasi navigasi dan tampilan halaman `"Cara Sewa"` (`/cara-sewa`) | Positive | URL berubah menjadi `/cara-sewa` dan menampilkan 4 kartu tahapan sewa (Pilih Unit, KYC, DP 30%, Pengambilan/Pengiriman). | Halaman `/cara-sewa` tampil rapi dengan 4 kartu panduan langkah penyewaan serta tautan aktif. | **PASS** | Halaman `/cara-sewa` tampil rapi dengan 4 kartu panduan langkah penyewaan serta tautan aktif. | **PASS** |
| **TC-FE-007** | Verifikasi navigasi dan interaksi daftar pertanyaan pada halaman `"FAQ"` (`/faq`) | Positive | Halaman `/faq` menampilkan 10 daftar pertanyaan umum dan membuka jawaban yang relevan ketika diklik. | Halaman `/faq` menampilkan 10 item pertanyaan; saat item pertama diklik, jawaban tampil dengan jelas. | **PASS** | Halaman `/faq` menampilkan 10 item pertanyaan; saat item pertama diklik, jawaban tampil dengan jelas. | **PASS** |
| **TC-FE-008** | Verifikasi halaman `"Lokasi"` (`/lokasi`), embed peta Google Maps, dan tombol navigasi eksternal | Positive | Halaman `/lokasi` menampilkan peta interaktif Google Maps, jam operasional (`09.00–21.00 WIB`), tombol Directions, Buka Maps, dan Chat WhatsApp. | Seluruh komponen informasi lokasi gerai IRENT Magelang, iframe peta Google Maps, dan tombol kontak tampil dan berfungsi baik. | **PASS** | Seluruh komponen informasi lokasi gerai IRENT Magelang, iframe peta Google Maps, dan tombol kontak tampil dan berfungsi baik. | **PASS** |
| **TC-FE-009** | Verifikasi tombol menu Hamburger pada viewport Mobile (`390x844`) | Positive | Menu dropdown mobile terbuka di bawah Navbar menampilkan tautan: Katalog iPhone, Cara Sewa, FAQ, dan Lokasi. | Dropdown menu mobile terbuka dengan rapi menampilkan ke-4 menu navigasi utama dan ikon tombol berubah menjadi silang (`X`). | **PASS** | Dropdown menu mobile terbuka dengan rapi menampilkan ke-4 menu navigasi utama dan ikon tombol berubah menjadi silang (`X`). | **PASS** |
| **TC-FE-010** | Verifikasi tampilan halaman `404 Not Found` saat mengakses URL yang tidak terdaftar | Negative | Menampilkan halaman 404 dengan teks `"Halaman tidak ditemukan"` dan tombol `"Kembali ke Beranda"` yang aktif. | Tampil kode `"404"`, pesan `"Halaman tidak ditemukan"`, deskripsi penjelasan, dan tombol CTA `"Kembali ke Beranda"`. | **PASS** | Tampil kode `"404"`, pesan `"Halaman tidak ditemukan"`, deskripsi penjelasan, dan tombol CTA `"Kembali ke Beranda"`. | **PASS** |

### 3.3 TS-FE-003: Katalog iPhone (Slideshow & Pencarian)

| ID | Test Case | Jenis | Expected Result | Actual Result (Tahap 1) | Status Awal | Actual Result (Pasca Bug Fix) | Status Akhir |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- | :---: |
| **TC-FE-011** | Verifikasi tampilan informasi harga dan kontrol pada banner Slideshow halaman Katalog | Positive | Kontrol slide berfungsi dan teks subjudul menampilkan harga dengan satu simbol mata uang (`"256GB · Natural Titanium • Rp 480.000/hari"`). | Kontrol slide berfungsi, namun teks harga pada banner slideshow mengalami duplikasi simbol mata uang menjadi `"Rp Rp 480.000/hari"`. | **FAIL** (`BUG-FE-003`) | Kontrol slide berfungsi dengan baik dan teks subjudul menampilkan harga harian dengan satu prefix mata uang yang benar (`"256GB · Natural Titanium • Rp 480.000/hari"`). | **PASS** |
| **TC-FE-012** | Verifikasi pencarian produk menggunakan kata kunci valid (`"iPhone 15"`) pada halaman Katalog | Positive | URL terbarui menjadi `/katalog?q=iPhone+15` dan grid hanya menampilkan varian dari seri iPhone 15. | URL tersinkronisasi menjadi `/katalog?q=iPhone+15` dan menampilkan tepat 3 kartu produk seri iPhone 15. | **PASS** | URL tersinkronisasi menjadi `/katalog?q=iPhone+15` dan menampilkan tepat 3 kartu produk seri iPhone 15. | **PASS** |
| **TC-FE-013** | Verifikasi tampilan Empty State ketika mencari kata kunci yang tidak ada (`"Nokia 3310"`) | Negative | Menampilkan komponen EmptyState dengan pesan `"Tidak ada unit yang cocok"` beserta tombol `"Reset Filter"`. | Menampilkan pesan `"Tidak ada unit yang cocok"`, deskripsi bantuan, dan tombol `"Reset Filter"` yang mengembalikan daftar saat diklik. | **PASS** | Menampilkan pesan `"Tidak ada unit yang cocok"`, deskripsi bantuan, dan tombol `"Reset Filter"` yang mengembalikan daftar saat diklik. | **PASS** |

### 3.4 TS-FE-004: Katalog iPhone (Filter & Sorting)

| ID | Test Case | Jenis | Expected Result | Actual Result | Status |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **TC-FE-014** | Verifikasi penyaringan katalog berdasarkan Kapasitas Storage (`"256GB"`) dan tampilan chip filter aktif | Positive | URL berubah menjadi `/katalog?storage=256GB`, muncul chip filter aktif `"256GB x"`, dan grid hanya menampilkan unit 256GB. | Tampil 5 kartu varian berkapasitas 256GB, chip filter aktif `"256GB"` muncul dengan tombol hapus (`X`), dan URL terbarui ke `?storage=256GB`. | **PASS** |
| **TC-FE-015** | Verifikasi fitur pengurutan katalog berdasarkan `"Harga Terendah"` (`price-asc`) | Positive | Produk diurutkan mulai dari tarif harian paling murah (`Rp 150.000/hari`) hingga paling mahal (`Rp 480.000/hari`). | Kartu pertama menampilkan iPhone 13 (`Rp 150.000/hari`), diikuti iPhone 13 Pro & iPhone 14 (`Rp 200.000/hari`) secara berurutan naik. | **PASS** |
| **TC-FE-016** | Verifikasi pembukaan laci filter (Filter Drawer) pada tampilan Mobile di halaman Katalog | Positive | Drawer modal `"Filter Katalog"` terbuka menampilkan opsi Model, Kapasitas, Warna, tombol Reset, dan tombol `"Terapkan Filter (N hasil)"`. | Drawer Filter Katalog tampil dengan backdrop blur dan menampilkan seluruh opsi filter serta tombol Terapkan Filter. | **PASS** |

### 3.5 TS-FE-005: Detail iPhone & Kalkulator Sewa

| ID | Test Case | Jenis | Expected Result | Actual Result (Tahap 1) | Status Awal | Actual Result (Pasca Bug Fix) | Status Akhir |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- | :---: |
| **TC-FE-017** | Verifikasi tampilan galeri foto, spesifikasi teknis, tabel tier tarif, dan kalkulasi sewa Harian (`1–6 hari`) | Positive | Foto utama berganti sesuai thumbnail, spesifikasi tampil lengkap, dan kalkulator 1 hari menampilkan Total `Rp 380.000`, DP 30% `Rp 114.000`, Pelunasan `Rp 266.000`. | Galeri berganti foto, spesifikasi teknis tampil akurat, dan kalkulasi 1 hari menghitung Total `Rp 380.000`, DP 30% `Rp 114.000`, dan Sisa Pelunasan `Rp 266.000`. | **PASS** | Galeri berganti foto, spesifikasi teknis tampil akurat, dan kalkulasi 1 hari menghitung Total `Rp 380.000`, DP 30% `Rp 114.000`, dan Sisa Pelunasan `Rp 266.000`. | **PASS** |
| **TC-FE-018** | Verifikasi rumus kalkulasi biaya sewa untuk durasi Mingguan (`10 hari = 1 minggu + 3 hari sisa`) | Positive | Total Sewa dihitung menggunakan rumus standar (`weeks * weeklyRate + remainingDays * dailyRate`) menghasilkan angka bulat `Rp 3.420.000`. | Kalkulator menghitung sisa hari menggunakan `(weeklyRate / 7)` sehingga menghasilkan angka pecahan ganjil: Total Sewa `Rp 3.257.143` dan Wajib DP `Rp 977.143`. | **FAIL** (`BUG-FE-005`) | Kalkulator menggunakan `calculateRentalPrice()` dari `pricingEngine.js` dan menampilkan nominal bulat: Durasi `"10 hari · mingguan"`, Total Sewa `Rp 3.420.000`, Wajib DP (30%) `Rp 1.026.000`, Pelunasan `Rp 2.394.000`. | **PASS** |

### 3.6 TS-FE-006: Validasi Tanggal & Checkout WhatsApp

| ID | Test Case | Jenis | Expected Result | Actual Result (Tahap 1) | Status Awal | Actual Result (Pasca Bug Fix) | Status Akhir |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- | :---: |
| **TC-FE-019** | Verifikasi validasi negatif ketika Tanggal Selesai Sewa diisi lebih awal dari Tanggal Mulai Sewa | Negative | Muncul pesan Alert peringatan `"Tanggal selesai harus minimal 1 hari setelah tanggal mulai"` dan tombol `"Pesan via WhatsApp"` dinonaktifkan (`disabled`). | Pesan peringatan **TIDAK** muncul dan tombol WhatsApp tetap aktif! Durasi justru ditampilkan sebagai `"1 hari"` (`Rp 380.000`) karena `diffInDays()` menggunakan `Math.max(1, ...)`. | **FAIL** (`BUG-FE-004`) | Sistem menolak durasi tanggal mundur, menampilkan pesan peringatan `"Tanggal selesai harus minimal 1 hari setelah tanggal mulai."`, dan menonaktifkan (`disabled`) tombol `"Pesan via WhatsApp"`. | **PASS** |
| **TC-FE-020** | Verifikasi fungsi tombol `"Pesan via WhatsApp"` dan format pesan pemesanan otomatis | Positive | Membuka tab baru ke `https://wa.me/6281225188023?text=...` dengan isi pesan terformat memuat Perangkat, Varian, Durasi, Total Sewa, Wajib DP 30%, dan Sisa Pelunasan. | Tab baru diarahkan ke `https://wa.me/6281225188023` dengan parameter teks terenkode lengkap dan akurat. | **PASS** | Tab baru diarahkan ke `https://wa.me/6281225188023` dengan parameter teks terenkode lengkap dan akurat. | **PASS** |
| **TC-FE-021** | Verifikasi penanganan Error State ketika mengakses slug model iPhone yang tidak terdaftar | Negative | API mengembalikan `HTTP 404` dan halaman menampilkan komponen ErrorState (`"Gagal memuat"`) tanpa blank screen. | Komponen ErrorState tampil dengan ikon silang merah, judul `"Gagal memuat"`, dan pesan `"Model iPhone yang Anda cari tidak ditemukan di katalog kami."` | **PASS** | Komponen ErrorState tampil dengan ikon silang merah, judul `"Gagal memuat"`, dan pesan `"Model iPhone yang Anda cari tidak ditemukan di katalog kami."` | **PASS** |

### 3.7 TS-FE-007: Autentikasi Admin (Login & Route Guard)

| ID | Test Case | Jenis | Expected Result | Actual Result (Tahap 1) | Status Awal | Actual Result (Pasca Bug Fix) | Status Akhir |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- | :---: |
| **TC-FE-022** | Verifikasi proteksi rute Admin (`RequireAdmin`) ketika diakses tanpa sesi login | Negative | Komponen `RequireAdmin` memblokir akses dan mengalihkan (redirect) browser secara otomatis ke halaman `/admin/login`. | Pengguna langsung dialihkan ke `http://localhost:5173/admin/login`. | **PASS** | Pengguna langsung dialihkan ke `http://localhost:5173/admin/login`. | **PASS** |
| **TC-FE-023** | Verifikasi kondisi awal (*initial value*) form Login Admin dan tombol lihat/sembunyikan password | Negative | Tombol ikon mata mengubah tipe input password menjadi teks, dan kolom Username serta Password seharusnya **KOSONG** secara bawaan demi keamanan. | Tombol ikon mata berfungsi, **NAMUN** kolom Username dan Password sudah terisi otomatis (*hardcoded*) dengan kredensial aktif (`"admin"` dan `"admin123"`). | **FAIL** (`BUG-FE-007`) | Kolom input Username / Email dan Password tampil kosong secara default saat halaman `/admin/login` diakses, serta tombol ikon mata berfungsi menampilkan/menyembunyikan teks password. | **PASS** |
| **TC-FE-024** | Verifikasi penolakan login ketika memasukkan password Admin yang salah | Negative | Sistem menolak login (`HTTP 401 Unauthorized`) dan menampilkan pesan error `"Kredensial tidak valid. Periksa kembali username/password."` | Status `401`, muncul pesan error `"Kredensial tidak valid. Periksa kembali username/password."` dan pengguna tetap di halaman login. | **PASS** | Status `401`, muncul pesan error `"Kredensial tidak valid. Periksa kembali username/password."` dan pengguna tetap di halaman login. | **PASS** |

### 3.8 TS-FE-008: Admin Dashboard Overview

| ID | Test Case | Jenis | Expected Result | Actual Result | Status |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **TC-FE-025** | Verifikasi login Admin menggunakan kredensial valid dan pemuatan halaman Dashboard Overview | Positive | Status `200`, token JWT disimpan di `localStorage`, dan browser beralih ke `/admin/dashboard` menampilkan 4 StatCard KPI, Jadwal Pengembalian, Status Unit Fisik, dan Booking Terbaru. | Berhasil masuk ke `/admin/dashboard` dan menampilkan statistik pendapatan, stok unit fisik, jadwal pengembalian, dan booking terbaru. | **PASS** |

### 3.9 TS-FE-009: Admin Booking (Daftar & Filter)

| ID | Test Case | Jenis | Expected Result | Actual Result (Tahap 1) | Status Awal | Actual Result (Pasca Bug Fix) | Status Akhir |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- | :---: |
| **TC-FE-026** | Verifikasi navigasi ke menu Booking (`/admin/bookings`) dan tampilan tabel daftar transaksi | Positive | Tabel menampilkan daftar seluruh pesanan sewa dengan kolom: Order, Pelanggan, Unit, Periode Sewa, Total, Status, dan tombol ikon aksi. | Tabel menampilkan 16 baris data transaksi lengkap dengan kode invoice, pelanggan, unit, periode sewa, total Rupiah, dan badge status. | **PASS** | Tabel menampilkan 16 baris data transaksi lengkap dengan kode invoice, pelanggan, unit, periode sewa, total Rupiah, dan badge status. | **PASS** |
| **TC-FE-027** | Verifikasi pencarian data transaksi berdasarkan nama pelanggan (`"Dian Permata"`) | Positive | Tabel menyaring data dan hanya menampilkan baris transaksi milik pelanggan Dian Permata (`INV-202610-001`). | Tabel menampilkan tepat 1 baris transaksi dengan kode `INV-202610-001` atas nama Dian Permata. | **PASS** | Tabel menampilkan tepat 1 baris transaksi dengan kode `INV-202610-001` atas nama Dian Permata. | **PASS** |
| **TC-FE-028** | Verifikasi kesesuaian filter dropdown Status Booking dengan label badge tabel | Positive | Baris yang ditampilkan memiliki badge status yang selaras dengan pilihan filter pada dropdown. | Saat memilih filter `"Disetujui"`, seluruh baris yang muncul justru menampilkan badge berlabel `"Pembayaran Diverifikasi"` (`ORDER_STATUS.PAID`). | **FAIL** (`BUG-FE-008`) | Opsi dropdown filter status telah diselaraskan dengan status sistem; saat memilih filter `"Pembayaran Diverifikasi"`, seluruh baris yang tampil di tabel memiliki badge `"Pembayaran Diverifikasi"`. | **PASS** |

### 3.10 TS-FE-010: Admin Booking (Input Booking Baru)

| ID | Test Case | Jenis | Expected Result | Actual Result (Tahap 1) | Status Awal | Actual Result (Pasca Bug Fix) | Status Akhir |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- | :---: |
| **TC-FE-029** | Verifikasi pengisian form modal `"Input Booking Baru"` dan tampilan estimasi harga otomatis | Positive | Modal menampilkan preview kalkulasi biaya otomatis untuk 10 hari (paket mingguan): Total Sewa `Rp 2.250.000`, Wajib DP (30%) `Rp 675.000`, Pelunasan `Rp 1.575.000`. | Kotak estimasi harga tampil di dalam modal dengan angka Total Sewa (`10 hari · mingguan`) `Rp 2.250.000`, Wajib DP `Rp 675.000`, dan Pelunasan `Rp 1.575.000`. | **PASS** | Kotak estimasi harga tampil di dalam modal dengan angka Total Sewa (`10 hari · mingguan`) `Rp 2.250.000`, Wajib DP `Rp 675.000`, dan Pelunasan `Rp 1.575.000`. | **PASS** |
| **TC-FE-030** | Verifikasi penyimpanan booking baru (10 hari paket mingguan) dan kesesuaian total harga yang tersimpan di tabel | Positive | Booking berhasil disimpan dan nilai Total pada tabel tercatat sebesar `Rp 2.250.000` sesuai dengan preview paket mingguan. | Booking tersimpan, **NAMUN** nilai Total di tabel berubah menjadi `Rp 2.500.000` (tarif harian penuh `10 × Rp 250.000`), berbeda dari preview modal (`Rp 2.250.000`). | **FAIL** (`BUG-FE-006`) | Booking 10 hari (paket mingguan) berhasil disimpan dan nilai kolom TOTAL pada tabel daftar booking tercatat sebesar `Rp 2.250.000`, sama persis dengan nominal pada preview modal. | **PASS** |
| **TC-FE-033** | Verifikasi penolakan input booking baru ketika memilih model iPhone yang tidak memiliki unit fisik `AVAILABLE` | Negative | Sistem membatalkan pembuatan booking dan menampilkan pesan error `"Tidak ada unit fisik yang berstatus AVAILABLE untuk model ini."` | Muncul pesan error berwarna merah: `"Tidak ada unit fisik yang berstatus AVAILABLE untuk model ini."` | **PASS** | Muncul pesan error berwarna merah: `"Tidak ada unit fisik yang berstatus AVAILABLE untuk model ini."` | **PASS** |

### 3.11 TS-FE-011: Admin Booking (Detail & Siklus Sewa)

| ID | Test Case | Jenis | Expected Result | Actual Result | Status |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **TC-FE-031** | Verifikasi tampilan modal Detail Booking (timeline stepper, rincian sewa, dan identitas unit fisik) | Positive | Modal menampilkan kode invoice, badge status, stepper timeline 6 langkah, kartu Rincian Sewa, dan kartu Identitas Unit Fisik (IMEI, Battery Health, Grade). | Modal detail terbuka menampilkan seluruh rincian sewa, stepper timeline, identitas unit fisik yang dialokasikan, serta tombol aksi status. | **PASS** |
| **TC-FE-032** | Verifikasi tombol aksi perubahan status booking pada modal Detail Transaksi | Positive | Status booking berhasil diperbarui, muncul toast konfirmasi, dan badge status pada modal maupun tabel ikut terbarui. | Aksi perubahan status berhasil dieksekusi, menampilkan notifikasi toast konfirmasi, dan memperbarui status transaksi secara langsung. | **PASS** |

### 3.12 TS-FE-012: Inventaris Unit (Tambah & Validasi IMEI)

| ID | Test Case | Jenis | Expected Result | Actual Result (Tahap 1) | Status Awal | Actual Result (Pasca Bug Fix) | Status Akhir |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- | :---: |
| **TC-FE-034** | Verifikasi tampilan tabel Inventaris Unit Fisik (`/admin/units`) | Positive | Tabel menampilkan seluruh unit fisik beserta nama model, kapasitas, warna, nomor IMEI, persentase baterai, badge Grade, dan badge Status. | Tabel menampilkan daftar 65 unit fisik lengkap dengan kode IMEI, persentase baterai hijau, badge Grade A, dan status ketersediaan. | **PASS** | Tabel menampilkan daftar 65 unit fisik lengkap dengan kode IMEI, persentase baterai hijau, badge Grade A, dan status ketersediaan. | **PASS** |
| **TC-FE-035** | Verifikasi penambahan unit fisik baru dengan nomor IMEI 15 digit unik dan valid | Positive | Status `201`, unit baru berhasil disimpan, modal tertutup, muncul toast `"Unit fisik iPhone berhasil ditambahkan."`, dan unit tampil di tabel. | Unit baru berhasil disimpan ke database dan muncul pada tabel inventaris. | **PASS** | Unit baru berhasil disimpan ke database dan muncul pada tabel inventaris. | **PASS** |
| **TC-FE-036** | Verifikasi penolakan penambahan unit fisik ketika menggunakan nomor IMEI yang sudah terdaftar | Negative | Status `409 Conflict`, sistem menolak penyimpanan dan menampilkan pesan error `"IMEI '359012345678901' sudah digunakan oleh unit lain."` | Status `409`, muncul pesan error merah di dalam modal: `"IMEI '359012345678901' sudah digunakan oleh unit lain."` | **PASS** | Status `409`, muncul pesan error merah di dalam modal: `"IMEI '359012345678901' sudah digunakan oleh unit lain."` | **PASS** |
| **TC-FE-037** | Verifikasi validasi format input IMEI ketika diisi huruf/karakter non-angka dan kurang dari 15 digit | Negative | Form menolak input dan menampilkan pesan validasi bahwa IMEI hanya boleh berisi angka dengan panjang minimal 15 digit. | Form **MENERIMA** dan menyimpan nilai `"ABC-INVALID-3256"` ke database tanpa pesan error serta menampilkannya di tabel inventaris. | **FAIL** (`BUG-FE-009`) | Form menolak penyimpanan unit dengan IMEI non-angka `"ABC-INVALID-3256"` dan menampilkan pesan error validasi berwarna merah: `"IMEI wajib berupa 15–18 digit angka."` | **PASS** |

### 3.13 TS-FE-013: Inventaris Unit (Edit & Hapus Unit)

| ID | Test Case | Jenis | Expected Result | Actual Result | Status |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **TC-FE-038** | Verifikasi fitur Edit Unit Fisik (mengubah persentase Battery Health) | Positive | Data unit berhasil diperbarui, Battery Health pada tabel berubah menjadi `85%`, dan Grade menyesuaikan ke `Grade B`. | Perubahan Battery Health ke `85%` berhasil disimpan dan tampilan baris tabel langsung terbarui. | **PASS** |
| **TC-FE-039** | Verifikasi penghapusan unit fisik melalui modal konfirmasi `"Hapus Unit?"` | Positive | Modal konfirmasi tampil, dan setelah klik `"Ya, Hapus"`, unit terhapus dari tabel serta muncul notifikasi toast konfirmasi. | Modal konfirmasi tampil dengan jelas, dan unit berhasil dihapus permanen dari daftar inventaris. | **PASS** |

### 3.14 TS-FE-014: Manajemen Katalog (CRUD & Visibilitas)

| ID | Test Case | Jenis | Expected Result | Actual Result (Tahap 1) | Status Awal | Actual Result (Pasca Bug Fix) | Status Akhir |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- | :---: |
| **TC-FE-040** | Verifikasi tampilan tabel Manajemen Katalog (`/admin/katalog`) | Positive | Tabel menampilkan daftar seluruh model iPhone dengan thumbnail foto, slug, jumlah varian/unit, Harga Mulai (/hari), Badge, kolom Visibilitas, serta tombol Edit dan Hapus. | Tabel Manajemen Katalog menampilkan 14 baris model iPhone dengan seluruh kolom informasi terformat rapi. | **PASS** | Tabel Manajemen Katalog menampilkan 14 baris model iPhone dengan seluruh kolom informasi terformat rapi. | **PASS** |
| **TC-FE-041** | Verifikasi penambahan model iPhone baru melalui modal `"Tambah Model Baru"` | Positive | Status `201`, model baru berhasil ditambahkan melalui `POST /api/v1/admin/models` dan muncul di tabel Manajemen Katalog. | Model `"iPhone 16 Plus QA"` berhasil dibuat dengan slug `iphone-16-plus-qa-256gb` dan tarif `Rp 390.000/hari`. | **PASS** | Model `"iPhone 16 Plus QA"` berhasil dibuat dengan slug `iphone-16-plus-qa-256gb` dan tarif `Rp 390.000/hari`. | **PASS** |
| **TC-FE-042** | Verifikasi interaksi form pada modal `"Edit Model"` (mengubah deskripsi dan menghapus centang visibilitas publik) | Positive | Checkbox berhasil di-uncheck dan deskripsi baru dapat diketik pada textarea. | Checkbox visibilitas tidak tercentang dan teks deskripsi terisi dengan baik sebelum disimpan. | **PASS** | Checkbox visibilitas tidak tercentang dan teks deskripsi terisi dengan baik sebelum disimpan. | **PASS** |
| **TC-FE-043** | Verifikasi apakah penghapusan centang `"Tampilkan di katalog publik"` berhasil menyembunyikan model setelah disimpan | Positive | Kolom VISIBILITAS berubah menjadi `"Tersembunyi"` (ikon mata dicoret) dan model tidak ditampilkan di katalog publik. | Kolom VISIBILITAS tetap menampilkan status `"Tampil"` meskipun checkbox sudah di-uncheck dan disimpan karena `adaptModel()` meng-hardcode `isPublished: true`. | **FAIL** (`BUG-FE-010`) | Setelah checkbox di-uncheck dan perubahan disimpan, kolom VISIBILITAS pada tabel Manajemen Katalog berubah menjadi `"Tersembunyi"` dan model tidak ditampilkan di katalog publik (`/katalog`). | **PASS** |

### 3.15 TS-FE-015: Laporan Transaksi, Ekspor CSV & Logout

| ID | Test Case | Jenis | Expected Result | Actual Result | Status |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **TC-FE-044** | Verifikasi halaman Laporan Transaksi (`/admin/laporan`), filter tanggal, dan fungsi unduh Ekspor CSV | Positive | Halaman menampilkan metrik pendapatan, hari sewa, persentase utilisasi, tabel transaksi, dan mengunduh file CSV bernama `laporan-irent-<from>-<to>.csv`. | Metrik dan tabel laporan tampil akurat, serta browser berhasil mengunduh file `"laporan-irent-2026-10-28-2026-11-27.csv"`. | **PASS** |
| **TC-FE-045** | Verifikasi fungsi tombol Logout untuk mengakhiri sesi Admin | Positive | Token sesi dihapus dari `localStorage` dan pengguna diarahkan kembali ke halaman `/admin/login`. | Sesi admin dihapus dan browser langsung diarahkan kembali ke `http://localhost:5173/admin/login`. | **PASS** |

---

## 4. Laporan Bug & Analisis Akar Masalah (*Bug Report & Root Cause Analysis*)

Berikut adalah daftar **10 bug Frontend** yang ditemukan pada pengujian Tahap 1 (27 November 2026) beserta analisis penyebab dan hasil verifikasi perbaikannya pada Tahap 2 (30 November 2026).

| Bug ID | Ref TC | Module / Feature | Judul Bug | Severity | Priority | Status Akhir |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: |
| **BUG-FE-001** | **TC-FE-005** | Navigasi & Layout Katalog (`/katalog`) | Header Halaman Katalog (Breadcrumb & Judul H1 `"Katalog iPhone"`) Tertutup oleh Sticky Navbar | Medium | P2 – High | **Resolved** |
| **BUG-FE-002** | **TC-FE-004** | Landing Page (`/`) | Tombol CTA `"Mulai Sekarang"` di Bagian Bawah Landing Page Gagal Menavigasi ke Halaman Katalog | Medium | P3 – Medium | **Resolved** |
| **BUG-FE-003** | **TC-FE-011** | Katalog iPhone — Slideshow (`/katalog`) | Duplikasi Prefix Mata Uang `"Rp Rp"` pada Banner Slideshow Halaman Katalog | Low | P3 – Medium | **Resolved** |
| **BUG-FE-004** | **TC-FE-019** | Detail iPhone — Kalkulator Sewa (`/iphone/:slug`) | Kalkulator Sewa Menerima Tanggal Selesai Lebih Awal dari Tanggal Mulai dan Menganggapnya 1 Hari Sewa | High | P1 – Urgent | **Resolved** |
| **BUG-FE-005** | **TC-FE-018** | Detail iPhone — Kalkulator Sewa (`/iphone/:slug`) | Inkonsistensi Rumus Tarif Mingguan/Bulanan pada Halaman Detail Menghasilkan Nominal Rupiah Pecahan Ganjil | High | P2 – High | **Resolved** |
| **BUG-FE-006** | **TC-FE-030** | Admin Booking (`/admin/bookings`) | Total Biaya Sewa Paket Mingguan/Bulanan pada Preview Modal Input Booking Admin Berbeda dengan Nominal yang Tersimpan | High | P1 – Urgent | **Resolved** |
| **BUG-FE-007** | **TC-FE-023** | Admin Login (`/admin/login`) | Kredensial Login Admin Aktif (`"admin"` / `"admin123"`) Terisi Otomatis (*Hardcoded*) pada Form Login Admin | High | P1 – Urgent | **Resolved** |
| **BUG-FE-008** | **TC-FE-028** | Admin Booking (`/admin/bookings`) | Ketidaksesuaian Filter Dropdown Status Booking (`"Disetujui"`) dengan Label Badge Status pada Tabel (`"Pembayaran Diverifikasi"`) | Medium | P3 – Medium | **Resolved** |
| **BUG-FE-009** | **TC-FE-037** | Admin Inventaris Unit (`/admin/units`) | Form Tambah/Edit Unit Fisik Tidak Memvalidasi Format IMEI (Menerima Huruf dan Kurang dari 15 Digit) | Medium | P2 – High | **Resolved** |
| **BUG-FE-010** | **TC-FE-043** | Admin Manajemen Katalog (`/admin/katalog`) | Pengaturan Checkbox `"Tampilkan di katalog publik"` pada Edit Model Katalog Tidak Tersimpan (Selalu Tampil) | Medium | P2 – High | **Resolved** |

---

### 4.1 BUG-FE-001: Header Halaman Katalog Tertutup oleh Sticky Navbar

- **Related Test Case**: `TC-FE-005`
- **Severity / Priority**: Medium / P2 – High
- **Lokasi Kode**: `src/pages/CatalogPage.jsx` (baris 213)
- **Root Cause**: Container utama menggunakan class Tailwind margin-top negatif yang terlalu besar (`-mt-20 sm:-mt-22`). Akibatnya, elemen breadcrumb `"Beranda / Katalog"`, judul utama H1 `"Katalog iPhone"`, dan subjudul jumlah varian tertarik ke atas (`Y = 3.5px`) dan tertutup sepenuhnya di balik sticky Navbar (`tinggi 65px`, `z-50`).
- **Perbaikan & Verifikasi**: Menghapus margin-top negatif yang berlebih pada `CatalogPage.jsx`. Saat diuji ulang, judul H1 `"Katalog iPhone"` berada pada posisi `Y = 123.17px` di bawah Navbar (`64.67px`) dan terbaca secara utuh.

### 4.2 BUG-FE-002: Tombol CTA "Mulai Sekarang" Gagal Menavigasi ke Halaman Katalog

- **Related Test Case**: `TC-FE-004`
- **Severity / Priority**: Medium / P3 – Medium
- **Lokasi Kode**: `src/pages/LandingPage.jsx` (baris 340)
- **Root Cause**: Komponen `<Link to="/katalog#populer">` memiliki event handler `onClick={(e) => { e.preventDefault(); document.getElementById("populer")?.scrollIntoView(...); }}`. Pemanggilan `e.preventDefault()` membatalkan navigasi React Router ke `/katalog` dan hanya menggulir layar ke elemen `#populer` di halaman Beranda.
- **Perbaikan & Verifikasi**: Menghapus `e.preventDefault()` dan mengarahkan `<Link to="/katalog">` secara langsung sehingga klik tombol berpindah rute ke `http://localhost:5173/katalog`.

### 4.3 BUG-FE-003: Duplikasi Prefix Mata Uang "Rp Rp" pada Banner Slideshow Katalog

- **Related Test Case**: `TC-FE-011`
- **Severity / Priority**: Low / P3 – Medium
- **Lokasi Kode**: `src/pages/CatalogPage.jsx` (baris 72)
- **Root Cause**: Properti `subtitle` untuk slideshow ditulis menggunakan template literal `` `${v.storageCapacity} · ${v.colorName} • Rp ${formatRupiah(v.dailyRate)}/hari` ``. Karena fungsi `formatRupiah()` secara default sudah menyertakan prefix `"Rp "`, teks yang tampil menjadi `"Rp Rp 480.000/hari"`.
- **Perbaikan & Verifikasi**: Menghapus prefix `"Rp "` manual di depan pemanggilan `${formatRupiah(v.dailyRate)}`. Teks kini tampil `"256GB · Natural Titanium • Rp 480.000/hari"`.

### 4.4 BUG-FE-004: Kalkulator Sewa Menerima Tanggal Selesai Lebih Awal dari Tanggal Mulai

- **Related Test Case**: `TC-FE-019`
- **Severity / Priority**: High / P1 – Urgent
- **Lokasi Kode**: `src/utils/formatter.js` (baris 75) & `src/pages/IphoneDetailPage.jsx` (baris 86)
- **Root Cause**: Fungsi `diffInDays(startDate, endDate)` mengembalikan `Math.max(1, Math.ceil(ms / (24 * 3600 * 1000)))`. Ketika pengguna memasukkan Tanggal Selesai yang lebih awal daripada Tanggal Mulai (`ms < 0`), `diffInDays` tetap mengembalikan nilai `1` (bukan `<= 0`). Akibatnya pengecekan `if (days <= 0) return null;` pada `IphoneDetailPage.jsx` tidak pernah terpenuhi dan tombol WhatsApp tetap aktif.
- **Perbaikan & Verifikasi**: Mengembalikan selisih hari sebenarnya pada `diffInDays()` atau memvalidasi `endDate <= startDate` sebelum perhitungan. Saat tanggal mundur dimasukkan (`10/12/2026` s/d `05/12/2026`), muncul peringatan `"Tanggal selesai harus minimal 1 hari setelah tanggal mulai."` dan tombol `"Pesan via WhatsApp"` dinonaktifkan (`disabled`).

### 4.5 BUG-FE-005: Inkonsistensi Rumus Tarif Mingguan/Bulanan Menghasilkan Nominal Rupiah Pecahan Ganjil

- **Related Test Case**: `TC-FE-018`
- **Severity / Priority**: High / P2 – High
- **Lokasi Kode**: `src/pages/IphoneDetailPage.jsx` (baris 98 & 105) vs `src/utils/pricingEngine.js`
- **Root Cause**: Terdapat dua implementasi rumus harga sewa yang berbeda di Frontend. Pada `src/utils/pricingEngine.js` (sesuai PRD Section 7.2), sisa hari di luar kelipatan minggu/bulan dikalikan dengan tarif harian (`remainingDays * dailyRate`). Namun pada `IphoneDetailPage.jsx`, sisa hari dikalikan dengan `(weeklyRate / 7)` atau `(monthlyRate / 30)`. Karena `weeklyRate = 6 * dailyRate`, pembagian dengan `7` menghasilkan angka pecahan ganjil (`Rp 3.257.143` dan DP `Rp 977.143`).
- **Perbaikan & Verifikasi**: Menyatukan kalkulasi harga pada `IphoneDetailPage.jsx` agar memanggil fungsi terpusat `calculateRentalPrice()` dari `src/utils/pricingEngine.js`. Untuk sewa 10 hari iPhone 15 Pro Max, kalkulator kini menampilkan nominal bulat `Rp 3.420.000` (DP `Rp 1.026.000`, Pelunasan `Rp 2.394.000`).

### 4.6 BUG-FE-006: Total Biaya Sewa Paket Mingguan/Bulanan pada Preview Modal Input Booking Berbeda dengan Nominal Tersimpan

- **Related Test Case**: `TC-FE-030`
- **Severity / Priority**: High / P1 – Urgent
- **Lokasi Kode**: `src/services/adminApi.js` (`createBooking`) & `src/pages/admin/AdminBookingsPage.jsx`
- **Root Cause**: Pada modal `"Input Booking Baru"`, preview harga dihitung menggunakan `calculateRentalPrice()` yang menerapkan diskon paket Mingguan/Bulanan (`10 hari` iPhone 15 = `Rp 2.250.000`). Namun ketika disimpan, `adminApi.createBooking()` tidak menyertakan/menyinkronkan `totalPrice` hasil kalkulasi paket, sehingga tercatat menggunakan tarif harian penuh (`10 × Rp 250.000 = Rp 2.500.000`).
- **Perbaikan & Verifikasi**: Menyertakan dan menyinkronkan perhitungan `totalPrice` paket mingguan/bulanan saat penyimpanan booking baru sehingga kolom `TOTAL` pada tabel daftar booking tercatat `Rp 2.250.000` sesuai preview modal.

### 4.7 BUG-FE-007: Kredensial Login Admin Aktif ("admin" / "admin123") Terisi Otomatis (Hardcoded)

- **Related Test Case**: `TC-FE-023`
- **Severity / Priority**: High / P1 – Urgent
- **Lokasi Kode**: `src/pages/admin/AdminLoginPage.jsx` (baris 24–25)
- **Root Cause**: State awal input didefinisikan sebagai `useState("admin")` dan `useState("admin123")`. Hal ini menyebabkan siapa pun yang mengakses `/admin/login` dapat langsung melihat password aktif menggunakan tombol ikon mata dan masuk ke dashboard Admin tanpa mengetahui kredensial.
- **Perbaikan & Verifikasi**: Mengubah nilai awal state menjadi string kosong `useState("")` untuk `username` dan `password`. Saat diuji ulang, kedua kolom input tampil kosong secara default.

### 4.8 BUG-FE-008: Ketidaksesuaian Filter Dropdown Status Booking dengan Label Badge Status pada Tabel

- **Related Test Case**: `TC-FE-028`
- **Severity / Priority**: Medium / P3 – Medium
- **Lokasi Kode**: `src/pages/admin/AdminBookingsPage.jsx` & `src/services/adminApi.js`
- **Root Cause**: Dropdown filter status menyediakan opsi `"Disetujui"` (`APPROVED`) dan `"Lunas"` (`PAID`), yang keduanya dipetakan ke status backend `"BOOKED"`. Namun `fromBackendBookingStatus()` selalu memetakan `"BOOKED"` menjadi `ORDER_STATUS.PAID` yang berlabel badge `"Pembayaran Diverifikasi"`.
- **Perbaikan & Verifikasi**: Menyelaraskan opsi dropdown filter status dengan mapping status aktual sistem sehingga saat memilih filter `"Pembayaran Diverifikasi"`, seluruh baris pada tabel menampilkan badge `"Pembayaran Diverifikasi"` secara konsisten.

### 4.9 BUG-FE-009: Form Tambah/Edit Unit Fisik Tidak Memvalidasi Format IMEI (Menerima Huruf & Kurang dari 15 Digit)

- **Related Test Case**: `TC-FE-037`
- **Severity / Priority**: Medium / P2 – High
- **Lokasi Kode**: `src/pages/admin/AdminUnitsPage.jsx` & `src/utils/validators.js`
- **Root Cause**: Walaupun `src/utils/validators.js` sudah mendefinisikan `unitSchema` dengan aturan IMEI 15–18 digit angka (`/^[0-9]+$/`), komponen `AdminUnitsPage.jsx` tidak memanggil validasi tersebut sebelum memanggil API, sehingga nilai `"ABC-INVALID-3256"` lolos dan tersimpan ke database.
- **Perbaikan & Verifikasi**: Menambahkan validasi regex `/^[0-9]{15,18}$/` (atau `unitSchema`) pada handler submit di `AdminUnitsPage.jsx`. Input `"ABC-INVALID-3256"` kini ditolak dengan pesan error `"IMEI wajib berupa 15–18 digit angka."`.

### 4.10 BUG-FE-010: Pengaturan Checkbox "Tampilkan di katalog publik" pada Edit Model Katalog Tidak Tersimpan

- **Related Test Case**: `TC-FE-043`
- **Severity / Priority**: Medium / P2 – High
- **Lokasi Kode**: `src/services/adminApi.js` (`updateModel` & `adaptModel`)
- **Root Cause**: Pada modal Edit Model (`/admin/katalog`), terdapat checkbox `"Tampilkan di katalog publik"` (`editForm.isPublished`). Namun `adminApi.updateModel()` mengabaikan field `isPublished`, dan fungsi `adaptModel()` selalu menetapkan `isPublished: true` secara *hardcoded*.
- **Perbaikan & Verifikasi**: Menyimpan dan memetakan status `isPublished` / `isActive` pada `adminApi.updateModel()` dan `adaptModel()`, serta memfilter model yang disembunyikan dari katalog publik. Saat diuji ulang, penghapusan centang mengubah kolom `VISIBILITAS` menjadi `"Tersembunyi"` dan menyembunyikan model dari `/katalog`.
