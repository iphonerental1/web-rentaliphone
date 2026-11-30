---
sidebar_position: 3
title: Perencanaan Testing Frontend
description: Dokumen perencanaan pengujian (Test Plan, Test Scenario, dan Test Case) untuk Frontend Sistem Penyewaan iPhone (iRent Platform).
---

# Perencanaan Testing Frontend — iPhone Rental System (iRent Platform)

Dokumen ini memuat perencanaan pengujian (*Test Plan*), skenario pengujian (*Test Scenario*), serta rancangan kasus uji (*Test Case*) untuk aplikasi **Frontend Sistem Penyewaan iPhone (*iRent Platform*)**.

---

## 1. Informasi Umum & Lingkungan Pengujian (*Test Environment*)

| Parameter | Detail Spesifikasi |
| :--- | :--- |
| **Nama Proyek** | Sistem Penyewaan iPhone (*iPhone Rental System — iRent Platform*) |
| **Objek Pengujian** | Aplikasi Web Frontend (Portal Pelanggan Publik & Portal Admin) |
| **Peran Penguji** | QA Tester |
| **Frontend Environment** | `http://localhost:5173` (React 19 + Vite + Tailwind CSS) |
| **Backend Environment** | `http://localhost:5000` (Node.js + Express 5 + PostgreSQL 18 + Prisma ORM) |
| **Tools Pengujian** | Google Chrome Browser, Chrome DevTools & Playwright Automation |
| **Dokumen Referensi** | Frontend Guide, PRD & REST API Contract (`docs/API.md`) |
| **Total Test Scenario** | 15 Skenario Modul (*Test Suite* `TS-FE-001` s.d. `TS-FE-015`) |
| **Total Test Case** | 45 Kasus Uji (*37 Positive Test, 8 Negative Test*) |

---

## 2. Ruang Lingkup & Strategi Pengujian (*Test Scope & Strategy*)

Pengujian dilakukan menggunakan pendekatan **End-to-End (E2E) UI & Functional Testing** yang terintegrasi langsung dengan REST API Backend, mencakup dua area utama aplikasi:
1. **Portal Pelanggan Publik (`TS-FE-001` s.d. `TS-FE-006`)**: Halaman Beranda (*Landing Page*), Navigasi & Responsivitas Mobile, Halaman Statis (`Cara Sewa`, `FAQ`, `Lokasi`), Katalog iPhone (Slideshow, Pencarian, Filter Facet, Sorting, Mobile Drawer), serta Halaman Detail iPhone & Kalkulator Sewa Interaktif hingga *Checkout* ke WhatsApp.
2. **Portal Admin (`TS-FE-007` s.d. `TS-FE-015`)**: Autentikasi & Proteksi Rute (*Route Guard*), Dashboard KPI Overview, Manajemen Booking & Siklus Sewa, Inventaris Unit Fisik & Validasi IMEI, Manajemen Katalog & Visibilitas Publik, serta Laporan Transaksi & Ekspor CSV.

| Scenario ID | Modul / Fitur | Jumlah TC | Positive | Negative | Cakupan Fitur |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **TS-FE-001** | Landing Page (Beranda Publik) | 4 | 4 | 0 | 100% |
| **TS-FE-002** | Navigasi Publik, Layout & Responsivitas | 6 | 5 | 1 | 100% |
| **TS-FE-003** | Katalog iPhone — Slideshow & Pencarian | 3 | 2 | 1 | 100% |
| **TS-FE-004** | Katalog iPhone — Filter Facet, Sorting & Mobile Drawer | 3 | 3 | 0 | 100% |
| **TS-FE-005** | Detail iPhone & Kalkulator Sewa Interaktif | 2 | 2 | 0 | 100% |
| **TS-FE-006** | Detail iPhone — Validasi Tanggal, Checkout WhatsApp & Error State | 3 | 1 | 2 | 100% |
| **TS-FE-007** | Autentikasi Admin & Proteksi Rute (Route Guard) | 3 | 0 | 3 | 100% |
| **TS-FE-008** | Admin Dashboard Overview | 1 | 1 | 0 | 100% |
| **TS-FE-009** | Admin Booking — Daftar, Pencarian & Filter Status | 3 | 3 | 0 | 100% |
| **TS-FE-010** | Admin Booking — Input Booking Baru & Validasi Ketersediaan Unit | 3 | 2 | 1 | 100% |
| **TS-FE-011** | Admin Booking — Detail Transaksi & Siklus Status Sewa | 2 | 2 | 0 | 100% |
| **TS-FE-012** | Admin Inventaris Unit — Daftar, Tambah Unit & Validasi IMEI | 4 | 2 | 2 | 100% |
| **TS-FE-013** | Admin Inventaris Unit — Edit & Hapus Unit Fisik | 2 | 2 | 0 | 100% |
| **TS-FE-014** | Admin Manajemen Katalog — CRUD Model & Visibilitas Publik | 4 | 4 | 0 | 100% |
| **TS-FE-015** | Admin Laporan Transaksi, Ekspor CSV & Logout | 2 | 2 | 0 | 100% |
| **TOTAL** | **15 Modul / Skenario Fitur Frontend** | **45** | **35** | **10** | **100%** |

---

## 3. Daftar Skenario Pengujian (*Test Scenario*)

| Scenario ID | Module / Feature | Test Scenario | Testing Objective | Jumlah TC |
| :--- | :--- | :--- | :--- | :---: |
| **TS-FE-001** | Landing Page (Beranda Publik) | Verifikasi tampilan dan interaktivitas seluruh komponen pada halaman Beranda (Hero, Value Proposition, Katalog Unggulan, 4 Langkah Cara Kerja, Marquee Galeri, FAQ Accordion, dan CTA Bawah). | Memastikan halaman utama memuat data katalog unggulan dari REST API, menampilkan informasi layanan secara konsisten sesuai Design System, serta memverifikasi fungsi akordeon FAQ dan tombol Call-To-Action (CTA). | 4 TC |
| **TS-FE-002** | Navigasi Publik, Layout & Responsivitas | Verifikasi fungsi navigasi utama (Navbar & Footer), halaman statis (Cara Sewa, FAQ, Lokasi Google Maps), menu hamburger pada viewport Mobile, dan penanganan rute tidak valid (`404 Not Found`). | Memastikan seluruh tautan navigasi mengarah ke rute yang tepat tanpa reload penuh (SPA), tata letak header halaman tidak terpotong oleh sticky navbar, menu responsif mobile berfungsi, dan rute tidak dikenal menampilkan halaman `404`. | 6 TC |
| **TS-FE-003** | Katalog iPhone — Slideshow & Pencarian | Verifikasi komponen slideshow banner produk di halaman Katalog serta fitur pencarian kata kunci (kondisi positif maupun negatif/Empty State). | Memastikan banner slideshow memformat harga harian dengan benar, kontrol auto-slide bekerja, pencarian produk memfilter daftar secara akurat dengan debounce dan sinkronisasi URL query, serta menampilkan Empty State jika produk tidak ditemukan. | 3 TC |
| **TS-FE-004** | Katalog iPhone — Filter Facet, Sorting & Mobile Drawer | Verifikasi filter kategori (Model, Kapasitas Storage, Warna), pengurutan harga (Sorting), tombol Reset Filter, serta laci filter (Filter Drawer) pada layar Mobile. | Memastikan kombinasi filter facet dan dropdown urutan harga menyaring kartu produk secara real-time, menampilkan chip filter aktif, dan berfungsi baik pada mode desktop maupun drawer mobile. | 3 TC |
| **TS-FE-005** | Detail iPhone & Kalkulator Sewa Interaktif | Verifikasi halaman Detail iPhone (galeri multi-foto, spesifikasi teknis, pemilih varian warna/storage) dan perhitungan otomatis kalkulator sewa untuk paket Harian, Mingguan, dan Bulanan. | Memastikan pemilihan varian memperbarui galeri dan stok, serta menguji akurasi rumus kalkulasi biaya sewa (Total Sewa, Wajib DP 30%, Pelunasan 70%) pada tier Harian (`1–6 hari`), Mingguan (`7–29 hari`), dan Bulanan (`>= 30 hari`). | 2 TC |
| **TS-FE-006** | Detail iPhone — Validasi Tanggal, Checkout WhatsApp & Error State | Verifikasi validasi input tanggal sewa tidak valid (`Tanggal Selesai < Tanggal Mulai`), integrasi tombol `"Pesan via WhatsApp"`, dan penanganan slug produk tidak valid. | Memastikan sistem menolak rentang tanggal mundur/negatif dengan peringatan yang sesuai, membuka tautan `wa.me` dengan template rincian pesanan yang terenkode lengkap saat valid, dan menampilkan ErrorState saat slug tidak ditemukan (`HTTP 404`). | 3 TC |
| **TS-FE-007** | Autentikasi Admin & Proteksi Rute (Route Guard) | Verifikasi proteksi rute halaman Admin (`/admin/*`), form Login Admin (kondisi awal input, toggle lihat password, login gagal/negatif, dan login berhasil/positif). | Memastikan pengguna yang belum login diarahkan ke `/admin/login`, form login tidak mengekspos kredensial rahasia secara bawaan, menolak password salah dengan pesan error `HTTP 401`, dan menyimpan token JWT saat login valid. | 3 TC |
| **TS-FE-008** | Admin Dashboard Overview | Verifikasi pemuatan metrik KPI pada Dashboard Admin (Total Pendapatan, Unit Sedang Disewa, Booking Aktif, Menunggu Tindak), Jadwal Pengembalian, Status Unit Fisik, dan Tabel Booking Terbaru. | Memastikan halaman `/admin/dashboard` menampilkan ringkasan statistik operasional secara real-time dari endpoint `GET /api/v1/admin/dashboard/stats` tanpa error. | 1 TC |
| **TS-FE-009** | Admin Booking — Daftar, Pencarian & Filter Status | Verifikasi tabel daftar transaksi Booking, fitur pencarian pelanggan/kode order, dan konsistensi filter dropdown Status Booking. | Memastikan admin dapat mencari transaksi berdasarkan nama/nomor WA/kode booking serta memastikan kesesuaian antara opsi filter status di dropdown dengan label badge status pada tabel. | 3 TC |
| **TS-FE-010** | Admin Booking — Input Booking Baru & Validasi Ketersediaan Unit | Verifikasi pembuatan transaksi booking baru dari modal `"Input Booking Baru"` (kondisi positif dengan preview harga, konsistensi nominal tersimpan, serta kondisi negatif ketika stok unit model habis). | Memastikan form input booking dapat mengalokasikan unit `AVAILABLE`, memverifikasi konsistensi antara preview tarif paket di modal dengan nominal akhir yang disimpan database, dan menolak booking jika unit fisik model terkait sedang tidak tersedia. | 3 TC |
| **TS-FE-011** | Admin Booking — Detail Transaksi & Siklus Status Sewa | Verifikasi modal Detail Booking (stepper timeline, rincian biaya, info unit fisik) serta eksekusi tombol perubahan siklus status (`Verifikasi Pembayaran -> Serah Terima -> Proses Pengembalian`). | Memastikan perubahan status booking melalui modal detail memperbarui status transaksi dan mengembalikan status unit fisik menjadi `AVAILABLE` ketika pesanan diselesaikan (`COMPLETED`). | 2 TC |
| **TS-FE-012** | Admin Inventaris Unit — Daftar, Tambah Unit & Validasi IMEI | Verifikasi halaman Inventaris Unit Fisik (`/admin/units`), penambahan unit baru dengan IMEI valid, penolakan duplikasi IMEI (`HTTP 409`), dan pengujian validasi format IMEI tidak valid. | Memastikan daftar inventaris menampilkan Battery Health, Grade Fisik, dan Status dengan benar, menolak IMEI ganda, serta menguji apakah form memvalidasi format IMEI 15 digit numerik sesuai aturan bisnis. | 4 TC |
| **TS-FE-013** | Admin Inventaris Unit — Edit & Hapus Unit Fisik | Verifikasi fitur pengeditan data unit fisik (Battery Health, Grade, Status) dan penghapusan unit fisik melalui modal konfirmasi. | Memastikan perubahan atribut unit tersimpan melalui `PUT /api/v1/admin/units/:id` dan penghapusan unit berstatus `AVAILABLE` berhasil dilakukan melalui `DELETE /api/v1/admin/units/:id`. | 2 TC |
| **TS-FE-014** | Admin Manajemen Katalog — CRUD Model & Visibilitas Publik | Verifikasi halaman Manajemen Katalog (`/admin/katalog`), penambahan model iPhone baru, pengeditan harga/deskripsi, serta fungsi checkbox visibilitas (`"Tampilkan di katalog publik"`). | Memastikan admin dapat menambah, mengubah, dan menghapus model katalog, serta memverifikasi apakah pengaturan sembunyikan model (uncheck visibilitas) benar-benar tersimpan dan menyembunyikan model dari katalog. | 4 TC |
| **TS-FE-015** | Admin Laporan Transaksi, Ekspor CSV & Logout | Verifikasi halaman Laporan Transaksi (`/admin/laporan`) dengan filter rentang tanggal, fungsi unduh file laporan CSV, serta fungsi Logout keluar dari sesi Admin. | Memastikan metrik pendapatan dan utilisasi dihitung akurat sesuai rentang tanggal, tombol Ekspor CSV mengunduh file berformat `.csv` yang valid, dan tombol Logout menghapus token sesi serta mengarahkan kembali ke halaman Login Admin. | 2 TC |

---

## 4. Rancangan Kasus Uji (*Test Case Specification*)

### 4.1 TS-FE-001: Landing Page (Beranda Publik)

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-001** | Verifikasi tampilan Hero Section, statistik ringkas, dan 4 kartu Value Proposition pada halaman Beranda | Positive | Server Frontend (`5173`) dan Backend (`5000`) berjalan aktif. | 1. Buka browser dan akses `http://localhost:5173/`<br/>2. Amati Hero Section (judul utama, subjudul, CTA, gambar iPhone 15 Pro Max, statistik).<br/>3. Gulir ke bawah untuk mengamati 4 kartu Value Proposition. | `URL: http://localhost:5173/` | Halaman Beranda tampil sempurna dengan tema gelap pada Hero (`"iPhone flagship, tanpa harus membeli."`), statistik (`17 Unit Siap Sewa`, `7 Model iPhone`, `4.9 Rating Penyewa`), dan 4 kartu keunggulan layanan. |
| **TC-FE-002** | Verifikasi pemuatan seksi Katalog Unggulan (`"Pilihan paling populer"`), 4 Langkah Sewa, dan Galeri Marquee | Positive | Database memiliki data seed model iPhone. | 1. Gulir halaman Beranda ke bagian `"Pilihan paling populer"`.<br/>2. Periksa kartu produk yang dimuat dari API.<br/>3. Gulir ke bagian `"Sewa dalam 4 langkah"` dan `"Koleksi Unit iRent"` (slideshow marquee). | `GET /api/v1/catalog` | Menampilkan 6 kartu iPhone populer lengkap dengan foto, kapasitas, warna, harga harian, dan badge `"Tersedia"`, diikuti 4 langkah sewa dan animasi marquee galeri unit. |
| **TC-FE-003** | Verifikasi interaksi buka/tutup (toggle) komponen akordeon FAQ di halaman Beranda | Positive | Berada di halaman Beranda bagian FAQ. | 1. Gulir ke bagian FAQ di halaman Beranda.<br/>2. Klik pertanyaan kedua: `"Berapa lama proses verifikasi dan pengambilan unit?"`.<br/>3. Amati perubahan tampilan panel jawaban dan ikon panah. | Item FAQ ke-2 | Panel jawaban kedua terbuka menampilkan teks penjelasan waktu verifikasi (`1–2 jam`), sementara item pertama tertutup dan ikon chevron berputar 180 derajat. |
| **TC-FE-004** | Verifikasi navigasi tombol CTA bawah `"Mulai Sekarang"` menuju halaman Katalog | Positive | Berada di bagian bawah halaman Beranda. | 1. Gulir ke banner CTA bawah pada halaman Beranda.<br/>2. Perhatikan atribut tautan pada tombol `"Mulai Sekarang"` (`/katalog#populer`).<br/>3. Klik tombol `"Mulai Sekarang"`.<br/>4. Periksa URL browser dan posisi layar setelah diklik. | `Link: /katalog#populer` | Aplikasi berpindah rute menuju halaman Katalog (`/katalog`) agar pengguna dapat mulai memilih unit iPhone. |

### 4.2 TS-FE-002: Navigasi Publik, Layout & Responsivitas

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-005** | Verifikasi navigasi menu `"Katalog iPhone"` dari Navbar dan visibilitas Header Halaman Katalog | Positive | Berada di halaman Beranda pada tampilan desktop (`1366x800`). | 1. Klik menu `"Katalog iPhone"` pada Navbar atas.<br/>2. Tunggu halaman `/katalog` selesai dimuat.<br/>3. Amati bagian atas halaman Katalog (breadcrumb `"Beranda / Katalog"`, judul H1 `"Katalog iPhone"`, dan subjudul jumlah varian). | `Rute: /katalog` | Halaman berpindah ke `/katalog` dan menampilkan breadcrumb, judul utama `"Katalog iPhone"`, serta informasi jumlah varian secara utuh di bawah sticky Navbar. |
| **TC-FE-006** | Verifikasi navigasi dan tampilan halaman `"Cara Sewa"` (`/cara-sewa`) | Positive | Aplikasi berjalan normal. | 1. Klik menu `"Cara Sewa"` pada Navbar.<br/>2. Periksa URL dan konten 4 tahapan prosedur penyewaan. | `Rute: /cara-sewa` | URL berubah menjadi `/cara-sewa` dan menampilkan 4 kartu tahapan sewa (Pilih Unit, Verifikasi Identitas KYC, Pembayaran & Konfirmasi DP 30%, Pengambilan/Pengiriman Unit). |
| **TC-FE-007** | Verifikasi navigasi dan interaksi daftar pertanyaan pada halaman `"FAQ"` (`/faq`) | Positive | Aplikasi berjalan normal. | 1. Klik menu `"FAQ"` pada Navbar.<br/>2. Klik item pertanyaan pertama (`"Apa saja syarat wajib untuk menyewa iPhone di iRent?"`).<br/>3. Amati jawaban yang muncul. | `Rute: /faq` | Halaman `/faq` menampilkan 10 daftar pertanyaan umum dan membuka jawaban yang relevan ketika diklik. |
| **TC-FE-008** | Verifikasi halaman `"Lokasi"` (`/lokasi`), embed peta Google Maps, dan tombol navigasi eksternal | Positive | Aplikasi berjalan normal. | 1. Klik menu `"Lokasi"` pada Navbar.<br/>2. Periksa kartu ringkasan wilayah (Magelang), embed iframe Google Maps, tombol Directions & Buka Maps, serta kartu kontak WhatsApp/Telepon. | `Rute: /lokasi` | Halaman `/lokasi` menampilkan peta interaktif Google Maps, informasi jam operasional (`09.00–21.00 WIB`), serta tombol Directions, Buka Maps, dan Chat WhatsApp. |
| **TC-FE-009** | Verifikasi tombol menu Hamburger pada viewport Mobile (`390x844`) | Positive | Ukuran layar browser diatur ke resolusi mobile (`390x844 px`). | 1. Buka `http://localhost:5173/` pada viewport `390x844`.<br/>2. Pastikan menu tautan horizontal desktop tersembunyi.<br/>3. Klik tombol ikon Hamburger (`aria-label="Buka menu"`) di pojok kanan atas. | `Viewport: 390x844` | Menu dropdown mobile terbuka di bawah Navbar menampilkan tautan: Katalog iPhone, Cara Sewa, FAQ, dan Lokasi. |
| **TC-FE-010** | Verifikasi tampilan halaman `404 Not Found` saat mengakses URL yang tidak terdaftar | Negative | Aplikasi berjalan normal. | 1. Akses URL `http://localhost:5173/halaman-tidak-valid-404` di browser.<br/>2. Amati pesan yang ditampilkan serta tombol `"Kembali ke Beranda"`. | `URL: /halaman-tidak-valid-404` | Menampilkan halaman 404 dengan teks `"Halaman tidak ditemukan"` dan tombol `"Kembali ke Beranda"` yang aktif. |

### 4.3 TS-FE-003: Katalog iPhone (Slideshow & Pencarian)

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-011** | Verifikasi tampilan informasi harga dan kontrol pada banner Slideshow halaman Katalog | Positive | Berada di halaman Katalog (`/katalog`) dan data produk berhasil dimuat. | 1. Amati banner slideshow di bagian atas daftar katalog.<br/>2. Periksa format teks subjudul (kapasitas, warna, dan harga sewa per hari).<br/>3. Klik tombol toggle `"Auto-slide"` / `"Hentikan"` serta indikator titik slide. | `Slide aktif: iPhone 16 Pro Max` | Kontrol slide berfungsi dan teks subjudul menampilkan harga dengan satu simbol mata uang yang benar (contoh: `"256GB · Natural Titanium • Rp 480.000/hari"`). |
| **TC-FE-012** | Verifikasi pencarian produk menggunakan kata kunci valid (`"iPhone 15"`) pada halaman Katalog | Positive | Berada di halaman Katalog (`/katalog`). | 1. Ketik `"iPhone 15"` pada kolom input pencarian `"Cari model, storage, atau warna..."`.<br/>2. Tunggu proses debounce (`400ms`) selesai.<br/>3. Amati kartu produk yang tampil dan parameter URL. | `{ "q": "iPhone 15" }` | URL terbarui menjadi `/katalog?q=iPhone+15` dan grid hanya menampilkan varian dari seri iPhone 15 (iPhone 15, iPhone 15 Pro, iPhone 15 Pro Max). |
| **TC-FE-013** | Verifikasi tampilan Empty State ketika mencari kata kunci yang tidak ada (`"Nokia 3310"`) | Negative | Berada di halaman Katalog (`/katalog`). | 1. Ketik `"Nokia 3310"` pada kolom input pencarian.<br/>2. Tunggu proses pencarian selesai.<br/>3. Amati tampilan area grid produk. | `{ "q": "Nokia 3310" }` | Menampilkan komponen EmptyState dengan pesan `"Tidak ada unit yang cocok"` beserta tombol `"Reset Filter"`. |

### 4.4 TS-FE-004: Katalog iPhone (Filter & Sorting)

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-014** | Verifikasi penyaringan katalog berdasarkan Kapasitas Storage (`"256GB"`) dan tampilan chip filter aktif | Positive | Berada di halaman Katalog (`/katalog`) tanpa filter aktif. | 1. Pada panel filter sebelah kiri, klik tombol kapasitas `"256GB"`.<br/>2. Amati perubahan daftar produk, chip `"Filter aktif"` di bawah kolom pencarian, serta query URL. | `{ "storage": "256GB" }` | URL berubah menjadi `/katalog?storage=256GB`, muncul chip filter aktif `"256GB x"`, dan grid hanya menampilkan unit berkapasitas 256GB. |
| **TC-FE-015** | Verifikasi fitur pengurutan katalog berdasarkan `"Harga Terendah"` (`price-asc`) | Positive | Berada di halaman Katalog (`/katalog`) dengan seluruh produk tampil. | 1. Klik dropdown pengurutan di sebelah kanan kolom pencarian.<br/>2. Pilih opsi `"Harga Terendah"`.<br/>3. Periksa urutan harga harian pada kartu produk dari kiri ke kanan. | `{ "sort": "price-asc" }` | Produk diurutkan mulai dari tarif harian paling murah (iPhone 13 `Rp 150.000/hari`) hingga paling mahal (iPhone 16 Pro Max `Rp 480.000/hari`). |
| **TC-FE-016** | Verifikasi pembukaan laci filter (Filter Drawer) pada tampilan Mobile di halaman Katalog | Positive | Membuka halaman `/katalog` pada viewport Mobile (`390x844`). | 1. Klik tombol `"Filter"` di samping dropdown urutan.<br/>2. Amati kemunculan drawer filter dari sisi kanan layar.<br/>3. Klik tombol `"Terapkan Filter"` atau ikon tutup (`X`). | `Viewport: 390x844` | Drawer modal `"Filter Katalog"` terbuka menampilkan opsi Model, Kapasitas, Warna, tombol Reset, dan tombol `"Terapkan Filter (N hasil)"`. |

### 4.5 TS-FE-005: Detail iPhone & Kalkulator Sewa

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-017** | Verifikasi tampilan galeri foto, spesifikasi teknis, tabel tier tarif, dan kalkulasi sewa Harian (`1–6 hari`) | Positive | Mengakses halaman detail iPhone 15 Pro Max (`/iphone/iphone-15-pro-max-256gb`). | 1. Klik thumbnail foto ke-2 pada galeri.<br/>2. Periksa informasi Spesifikasi Teknis (Layar, Chipset, Kamera) dan kartu Tarif Sewa (Harian `Rp 380.000`, Mingguan `Rp 2.280.000`, Bulanan `Rp 9.120.000`).<br/>3. Periksa hasil kalkulasi default 1 hari pada panel kanan. | `Model: iPhone 15 Pro Max, Durasi: 1 hari` | Foto utama berganti sesuai thumbnail, spesifikasi tampil lengkap, dan kalkulator 1 hari menampilkan Total Sewa `Rp 380.000`, Wajib DP (30%) `Rp 114.000`, serta Pelunasan `Rp 266.000`. |
| **TC-FE-018** | Verifikasi rumus kalkulasi biaya sewa untuk durasi Mingguan (`10 hari = 1 minggu + 3 hari sisa`) | Positive | Berada di halaman detail iPhone 15 Pro Max (Harian: `Rp 380.000`, Mingguan: `Rp 2.280.000`). | 1. Atur Tanggal Mulai Sewa menjadi `2026-12-01`.<br/>2. Atur Tanggal Selesai Sewa menjadi `2026-12-11` (durasi 10 hari).<br/>3. Bandingkan Total Sewa yang muncul dengan rumus PRD Section 7.2 / `pricingEngine.js` (`1 × weeklyRate + 3 × dailyRate = Rp 3.420.000`). | `startDate: 2026-12-01, endDate: 2026-12-11 (10 hari)` | Total Sewa dihitung menggunakan rumus standar aplikasi (`weeks * weeklyRate + remainingDays * dailyRate`) menghasilkan angka bulat `Rp 3.420.000`. |

### 4.6 TS-FE-006: Validasi Tanggal & Checkout WhatsApp

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-019** | Verifikasi validasi negatif ketika Tanggal Selesai Sewa diisi lebih awal dari Tanggal Mulai Sewa | Negative | Berada di halaman detail iPhone 15 Pro Max. | 1. Isi Tanggal Mulai Sewa dengan `2026-12-10`.<br/>2. Isi Tanggal Selesai Sewa secara manual dengan tanggal lebih awal, yaitu `2026-12-05`.<br/>3. Amati pesan peringatan dan status tombol `"Pesan via WhatsApp"`. | `startDate: 2026-12-10, endDate: 2026-12-05 (-5 hari)` | Muncul pesan Alert peringatan `"Tanggal selesai harus minimal 1 hari setelah tanggal mulai"` dan tombol `"Pesan via WhatsApp"` dinonaktifkan (`disabled`). |
| **TC-FE-020** | Verifikasi fungsi tombol `"Pesan via WhatsApp"` dan format pesan pemesanan otomatis | Positive | Memilih varian iPhone 15 Pro Max (`256GB - White Titanium`) dengan tanggal valid `2026-12-01` s/d `2026-12-04` (3 hari). | 1. Pastikan durasi tampil 3 hari (Total `Rp 1.140.000`, DP `Rp 342.000`, Pelunasan `Rp 798.000`).<br/>2. Klik tombol hijau `"Pesan via WhatsApp"`.<br/>3. Periksa URL WhatsApp (`wa.me`) yang dibuka oleh browser. | `startDate: 2026-12-01, endDate: 2026-12-04 (3 hari)` | Membuka tab baru ke `https://wa.me/6281225188023?text=...` dengan isi pesan terformat memuat Perangkat, Varian, Durasi, Total Sewa, Wajib DP 30%, dan Sisa Pelunasan. |
| **TC-FE-021** | Verifikasi penanganan Error State ketika mengakses slug model iPhone yang tidak terdaftar | Negative | Aplikasi berjalan normal. | 1. Akses URL `http://localhost:5173/iphone/iphone-99-ultra-tidak-ada`.<br/>2. Periksa respons API pada Network tab dan tampilan UI halaman. | `Slug: iphone-99-ultra-tidak-ada` | API mengembalikan `HTTP 404` dan halaman menampilkan komponen ErrorState (`"Gagal memuat"` / pesan error dari backend) tanpa blank screen. |

### 4.7 TS-FE-007: Autentikasi Admin (Login & Route Guard)

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-022** | Verifikasi proteksi rute Admin (`RequireAdmin`) ketika diakses tanpa sesi login | Negative | Pengguna belum login (`localStorage` kosong). | 1. Hapus sesi `localStorage` browser.<br/>2. Akses URL `http://localhost:5173/admin/dashboard` secara langsung.<br/>3. Periksa URL akhir tempat pengguna diarahkan. | `URL: /admin/dashboard (Tanpa Token)` | Komponen `RequireAdmin` memblokir akses dan mengalihkan (redirect) browser secara otomatis ke halaman `/admin/login`. |
| **TC-FE-023** | Verifikasi kondisi awal (*initial value*) form Login Admin dan tombol lihat/sembunyikan password | Negative | Berada di halaman Login Admin (`/admin/login`). | 1. Buka halaman `http://localhost:5173/admin/login`.<br/>2. Periksa isi awal kolom input `"Username / Email"` dan `"Password"`.<br/>3. Klik tombol ikon mata (Tampilkan password) pada kolom password. | `Rute: /admin/login` | Tombol ikon mata mengubah tipe input password menjadi teks, dan kolom Username serta Password seharusnya **KOSONG** secara bawaan demi keamanan. |
| **TC-FE-024** | Verifikasi penolakan login ketika memasukkan password Admin yang salah | Negative | Berada di halaman Login Admin (`/admin/login`). | 1. Masukkan Username `"admin"`.<br/>2. Masukkan Password yang salah `"passwordsalah999"`.<br/>3. Klik tombol `"Masuk Dashboard"`.<br/>4. Amati pesan error yang muncul. | `{ "username": "admin", "password": "passwordsalah999" }` | Sistem menolak login (`HTTP 401 Unauthorized`) dan menampilkan pesan error `"Kredensial tidak valid. Periksa kembali username/password."` |

### 4.8 TS-FE-008: Admin Dashboard Overview

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-025** | Verifikasi login Admin menggunakan kredensial valid dan pemuatan halaman Dashboard Overview | Positive | Admin terdaftar di DB. | 1. Masukkan Username `"admin"` dan Password `"admin123"`.<br/>2. Klik tombol `"Masuk Dashboard"`.<br/>3. Amati pengalihan halaman dan data pada `/admin/dashboard`. | `{ "username": "admin", "password": "admin123" }` | Status `200`, token JWT disimpan di `localStorage`, dan browser beralih ke `/admin/dashboard` menampilkan 4 StatCard KPI, Jadwal Pengembalian, Status Unit Fisik, dan Booking Terbaru. |

### 4.9 TS-FE-009: Admin Booking (Daftar & Filter)

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-026** | Verifikasi navigasi ke menu Booking (`/admin/bookings`) dan tampilan tabel daftar transaksi | Positive | Admin sudah login. | 1. Klik menu `"Booking"` pada sidebar kiri.<br/>2. Periksa kolom-kolom pada tabel Booking & Transaksi. | `GET /api/v1/admin/bookings` | Tabel menampilkan daftar seluruh pesanan sewa dengan kolom: Order, Pelanggan, Unit, Periode Sewa, Total, Status, dan tombol ikon aksi. |
| **TC-FE-027** | Verifikasi pencarian data transaksi berdasarkan nama pelanggan (`"Dian Permata"`) | Positive | Admin berada di halaman `/admin/bookings`. | 1. Ketik `"Dian Permata"` pada kolom pencarian `"Cari no. order, nama, atau nomor WA..."`.<br/>2. Tunggu hasil penyaringan tabel. | `{ "search": "Dian Permata" }` | Tabel menyaring data dan hanya menampilkan baris transaksi milik pelanggan Dian Permata (`INV-202610-001`). |
| **TC-FE-028** | Verifikasi kesesuaian filter dropdown Status Booking (`"Disetujui"`) dengan label badge tabel | Positive | Admin berada di halaman `/admin/bookings`. | 1. Klik dropdown filter status di sebelah kanan kolom pencarian.<br/>2. Pilih opsi `"Disetujui"` (`APPROVED`).<br/>3. Perhatikan label badge status pada baris-baris yang muncul di tabel. | `Filter: "Disetujui" (ORDER_STATUS.APPROVED)` | Baris yang ditampilkan memiliki badge status yang selaras dengan pilihan filter. |

### 4.10 TS-FE-010: Admin Booking (Input Booking Baru)

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-029** | Verifikasi pengisian form modal `"Input Booking Baru"` dan tampilan estimasi harga otomatis | Positive | Admin berada di halaman `/admin/bookings`. | 1. Klik tombol `"+ Input Booking Baru"`.<br/>2. Isi Nama Penyewa `"Budi Tester QA"`, No WA `"081234560000"`, NIK `"3308011234560001"`.<br/>3. Pilih varian `"iPhone 15 · 128GB · Pink (Rp 250.000/hari)"`.<br/>4. Isi Mulai Sewa `"2026-12-01"` dan Selesai Sewa `"2026-12-11"` (10 hari).<br/>5. Periksa kotak preview estimasi harga di bawah form. | `Pelanggan: Budi Tester QA, Unit: iPhone 15 128GB, Durasi: 10 hari` | Modal menampilkan preview kalkulasi biaya otomatis untuk 10 hari (paket mingguan): Total Sewa `Rp 2.250.000`, Wajib DP (30%) `Rp 675.000`, dan Pelunasan `Rp 1.575.000`. |
| **TC-FE-030** | Verifikasi penyimpanan booking baru (10 hari paket mingguan) dan kesesuaian total harga yang tersimpan di tabel | Positive | Form pada modal `"Input Booking Baru"` telah terisi lengkap dari TC-FE-029 (Preview Total: `Rp 2.250.000`). | 1. Klik tombol `"Simpan Booking"` pada modal Input Booking Baru.<br/>2. Amati notifikasi toast dan baris paling atas pada tabel Booking & Transaksi.<br/>3. Bandingkan kolom `"TOTAL"` pada tabel dengan angka `"Total Biaya Sewa"` pada preview modal. | `Durasi: 10 hari (Paket Mingguan), Preview: Rp 2.250.000` | Booking berhasil disimpan dan nilai Total pada tabel tercatat sebesar `Rp 2.250.000` sesuai dengan preview paket mingguan. |
| **TC-FE-033** | Verifikasi penolakan input booking baru ketika memilih model iPhone yang tidak memiliki unit fisik `AVAILABLE` | Negative | Model `"iPhone 13 Pro · 128GB"` memiliki 0 unit `AVAILABLE`. | 1. Klik `"+ Input Booking Baru"`.<br/>2. Isi Nama Penyewa `"Pelanggan Gagal Unit"` dan No WA `"081200009999"`.<br/>3. Pilih varian `"iPhone 13 Pro · 128GB · Standard"`.<br/>4. Pilih tanggal mulai `2026-12-05` dan selesai `2026-12-07`, lalu klik `"Simpan Booking"`. | `Model: iPhone 13 Pro 128GB (0 unit AVAILABLE)` | Sistem membatalkan pembuatan booking dan menampilkan pesan error `"Tidak ada unit fisik yang berstatus AVAILABLE untuk model ini."` |

### 4.11 TS-FE-011: Admin Booking (Detail & Siklus Sewa)

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-031** | Verifikasi tampilan modal Detail Booking (timeline stepper, rincian sewa, dan identitas unit fisik) | Positive | Admin berada di halaman `/admin/bookings`. | 1. Klik tombol ikon mata (`"Lihat detail & aksi"`) pada baris booking Budi Tester QA.<br/>2. Periksa informasi pada modal detail yang terbuka. | `Order: INV-20261127-554` | Modal menampilkan kode invoice, badge status, stepper timeline 6 langkah, kartu Rincian Sewa, dan kartu Identitas Unit Fisik (IMEI, Battery Health, Grade). |
| **TC-FE-032** | Verifikasi tombol aksi perubahan status booking pada modal Detail Transaksi | Positive | Modal detail transaksi sedang terbuka. | 1. Klik tombol aksi perubahan status yang tersedia di footer modal (Verifikasi Pembayaran / Serah Terima Unit / Proses Pengembalian).<br/>2. Amati perubahan badge status dan notifikasi toast. | `PATCH /api/v1/admin/bookings/:id/status` | Status booking berhasil diperbarui, muncul toast konfirmasi, dan badge status pada modal maupun tabel ikut terbarui. |

### 4.12 TS-FE-012: Inventaris Unit (Tambah & Validasi IMEI)

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-034** | Verifikasi tampilan tabel Inventaris Unit Fisik (`/admin/units`) | Positive | Admin sudah login. | 1. Klik menu `"Inventaris Unit"` pada sidebar kiri.<br/>2. Periksa daftar unit fisik, kolom IMEI, indikator Battery Health, Grade Fisik, dan Status. | `GET /api/v1/admin/units` | Tabel menampilkan seluruh unit fisik beserta nama model, kapasitas, warna, nomor IMEI, persentase baterai, badge Grade, dan badge Status. |
| **TC-FE-035** | Verifikasi penambahan unit fisik baru dengan nomor IMEI 15 digit unik dan valid | Positive | Admin berada di halaman `/admin/units`. | 1. Klik tombol `"+ Tambah Unit"`.<br/>2. Pilih varian model pertama dari dropdown.<br/>3. Masukkan 15 digit angka IMEI unik, Battery Health `96%`, Grade `A`, dan catatan.<br/>4. Klik tombol `"Tambah Unit"`. | `{ "imei": "359988777399408", "batteryHealth": 96 }` | Status `201`, unit baru berhasil disimpan, modal tertutup, muncul toast `"Unit fisik iPhone berhasil ditambahkan."`, dan unit tampil di tabel. |
| **TC-FE-036** | Verifikasi penolakan penambahan unit fisik ketika menggunakan nomor IMEI yang sudah terdaftar | Negative | IMEI `359012345678901` sudah terdaftar di database. | 1. Klik `"+ Tambah Unit"` dan pilih varian model iPhone.<br/>2. Masukkan nomor IMEI duplikat `"359012345678901"`.<br/>3. Klik tombol `"Tambah Unit"`. | `{ "imei": "359012345678901" }` | Status `409 Conflict`, sistem menolak penyimpanan dan menampilkan pesan error `"IMEI '359012345678901' sudah digunakan oleh unit lain."` |
| **TC-FE-037** | Verifikasi validasi format input IMEI ketika diisi huruf/karakter non-angka dan kurang dari 15 digit | Negative | Placeholder bertuliskan `"15 digit nomor IMEI"` dan `unitSchema` mewajibkan 15–18 digit angka. | 1. Klik `"+ Tambah Unit"` dan pilih varian model iPhone.<br/>2. Ketik teks non-numerik tidak valid `"ABC-INVALID-3256"` pada kolom IMEI.<br/>3. Klik tombol `"Tambah Unit"`.<br/>4. Cari teks `"ABC-INVALID-3256"` pada tabel inventaris. | `{ "imei": "ABC-INVALID-3256" }` | Form menolak input dan menampilkan pesan validasi bahwa IMEI hanya boleh berisi angka dengan panjang minimal 15 digit. |

### 4.13 TS-FE-013: Inventaris Unit (Edit & Hapus Unit)

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-038** | Verifikasi fitur Edit Unit Fisik (mengubah persentase Battery Health) | Positive | Admin berada di halaman `/admin/units`. | 1. Klik tombol ikon pensil (`"Edit unit"`) pada baris unit pengujian.<br/>2. Ubah nilai Battery Health menjadi `85%`.<br/>3. Klik tombol `"Simpan Perubahan"`. | `{ "batteryHealth": 85 }` | Data unit berhasil diperbarui, Battery Health pada tabel berubah menjadi `85%`, dan Grade menyesuaikan ke `Grade B`. |
| **TC-FE-039** | Verifikasi penghapusan unit fisik melalui modal konfirmasi `"Hapus Unit?"` | Positive | Memilih unit berstatus Tersedia (`AVAILABLE`). | 1. Klik tombol ikon tempat sampah (`"Hapus unit"`) pada baris unit pengujian.<br/>2. Pastikan modal konfirmasi `"Hapus Unit?"` muncul.<br/>3. Klik tombol merah `"Ya, Hapus"`. | `DELETE /api/v1/admin/units/:id` | Modal konfirmasi tampil, dan setelah klik `"Ya, Hapus"`, unit terhapus dari tabel serta muncul notifikasi toast konfirmasi. |

### 4.14 TS-FE-014: Manajemen Katalog (CRUD & Visibilitas)

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-040** | Verifikasi tampilan tabel Manajemen Katalog (`/admin/katalog`) | Positive | Admin sudah login. | 1. Klik menu `"Katalog"` pada sidebar kiri.<br/>2. Periksa daftar model iPhone, jumlah varian, harga mulai, badge seri, dan status visibilitas. | `GET /api/v1/admin/models` | Tabel menampilkan daftar seluruh model iPhone dengan thumbnail foto, slug, jumlah varian/unit, Harga Mulai (/hari), Badge, kolom Visibilitas, serta tombol Edit dan Hapus. |
| **TC-FE-041** | Verifikasi penambahan model iPhone baru melalui modal `"Tambah Model Baru"` | Positive | Admin berada di halaman `/admin/katalog`. | 1. Klik tombol `"+ Tambah Model"`.<br/>2. Isi Nama Model `"iPhone 16 Plus QA"`, Kapasitas `"256GB"`, Warna `"Ultramarine"`, Harga Harian `"390000"`, Badge `"iPhone 16 Series"`, dan Deskripsi.<br/>3. Klik tombol `"Tambah Model"`. | `{ "name": "iPhone 16 Plus QA", "pricePerDay": 390000 }` | Status `201`, model baru berhasil ditambahkan melalui `POST /api/v1/admin/models` dan muncul di tabel Manajemen Katalog. |
| **TC-FE-042** | Verifikasi interaksi form pada modal `"Edit Model"` (mengubah deskripsi dan menghapus centang visibilitas publik) | Positive | Model `"iPhone 16 Plus QA"` tersedia di tabel `/admin/katalog`. | 1. Cari `"iPhone 16 Plus QA"` pada kolom pencarian katalog.<br/>2. Klik tombol ikon pensil (`"Edit model"`).<br/>3. Hapus centang (uncheck) pada kotak `"Tampilkan di katalog publik"` dan perbarui teks Deskripsi. | `{ "isPublished": false }` | Checkbox berhasil di-uncheck dan deskripsi baru dapat diketik pada textarea. |
| **TC-FE-043** | Verifikasi apakah penghapusan centang `"Tampilkan di katalog publik"` berhasil menyembunyikan model setelah disimpan | Positive | Checkbox `"Tampilkan di katalog publik"` telah di-uncheck pada TC-FE-042. | 1. Klik tombol `"Simpan Perubahan"` pada modal Edit Model.<br/>2. Tunggu toast `"Model iPhone berhasil diperbarui."` muncul dan tabel dimuat ulang.<br/>3. Periksa kolom `"VISIBILITAS"` pada baris model `"iPhone 16 Plus QA"`. | `Expected Visibility: "Tersembunyi"` | Kolom VISIBILITAS berubah menjadi `"Tersembunyi"` (ikon mata dicoret) dan model tidak ditampilkan di katalog publik. |

### 4.15 TS-FE-015: Laporan Transaksi, Ekspor CSV & Logout

| ID | Test Case | Jenis | Pre-Condition | Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TC-FE-044** | Verifikasi halaman Laporan Transaksi (`/admin/laporan`), filter tanggal, dan fungsi unduh Ekspor CSV | Positive | Admin sudah login. | 1. Klik menu `"Laporan"` pada sidebar kiri.<br/>2. Amati 4 kartu ringkasan laporan (Pendapatan, Denda, Hari Sewa, Utilisasi Unit) dan tabel rincian transaksi.<br/>3. Klik tombol `"Ekspor CSV"`. | `Rentang Tanggal: 2026-10-28 s/d 2026-11-27` | Halaman menampilkan metrik pendapatan, hari sewa, persentase utilisasi, tabel transaksi, dan mengunduh file CSV bernama `laporan-irent-<from>-<to>.csv`. |
| **TC-FE-045** | Verifikasi fungsi tombol Logout untuk mengakhiri sesi Admin | Positive | Admin sedang login di Portal Admin. | 1. Klik tombol ikon Logout (`title="Keluar dari Admin"`) di pojok kanan atas header Admin.<br/>2. Periksa pengalihan halaman dan isi `localStorage`. | Klik tombol Logout | Token sesi dihapus dari `localStorage` dan pengguna diarahkan kembali ke halaman `/admin/login`. |
