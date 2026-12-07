---
sidebar_position: 8
title: Hasil Pengujian (Test Results)
description: Laporan Hasil Eksekusi Pengujian (Test Evidence & Summary Report) UI/UX Design System dan Fungsional Frontend pada iRent Platform.
---

# Hasil Pengujian (*Test Summary & Evidence Report*) — iRent Platform

Halaman ini menyajikan rekapitulasi dan rincian hasil eksekusi pengujian kualitas perangkat lunak (*Quality Assurance*) pada **iRent Platform** berdasarkan skenario yang telah ditetapkan pada dokumen [Perencanaan Pengujian](./perencanaan-pengujian).

:::tip Ringkasan Capaian Kualitas (100% PASS)
Seluruh **20 Test Scenario** dan **65 Test Case** (**20 TC UI/UX Design QA** + **45 TC Fungsional Frontend**) telah dieksekusi dengan hasil **`65 PASS | 0 FAIL | Pass Rate: 100.00%`** dan **`0 Open Defect`**. Aplikasi dinyatakan **Lulus Uji (*QA Approved*)**.
:::

---

## 1. Ringkasan Eksekutif Keseluruhan

| Domain Pengujian | Total Skenario | Total Test Case | PASS | FAIL | Pass Rate (%) | Status Defect Aktif |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **A. Pengujian UI/UX & Design System** | 5 | 20 | **20** | **0** | **100.00%** | `0 Defect` |
| **B. Pengujian Fungsional Frontend** | 15 | 45 | **45** | **0** | **100.00%** | `0 Defect` |
| **TOTAL KESELURUHAN** | **20** | **65** | **65** | **0** | **100.00%** | **Lulus 100% (Siap Rilis)** |

---

## 2. Bagian A — Hasil Pengujian UI/UX & Design System (`20 TC`)

Pengujian UI/UX memverifikasi keselarasan implementasi kode Frontend terhadap **Figma Design System** (*Variables*, tipografi, layout, *state* komponen) serta kepatuhan aksesibilitas **WCAG 2.1 Level AA** dan standar area sentuh **Apple HIG**.

### 2.1 Rekapitulasi per Skenario UI/UX

| Scenario ID | Modul / Aspek UI/UX | Total TC | PASS | FAIL | Pass Rate (%) | Keterangan |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **TS-UI-001** | Design Token (Variables) & Warna Permukaan/Brand | 4 | **4** | 0 | **100%** | Seluruh 24 Figma Variables selaras 1-ke-1 dengan Tailwind CSS |
| **TS-UI-002** | Tipografi — Keluarga Font, Skala Ukuran & Bobot | 3 | **3** | 0 | **100%** | Font `'Inter'` (`400..700`) & skala H1 `60px` / `30px` / `14px` konsisten |
| **TS-UI-003** | Layout, Container, Sidebar & Grid Spasi 8pt | 3 | **3** | 0 | **100%** | Container `1200px` (`px-24px`), Sidebar Card `260px`, & Grid `8pt` sesuai |
| **TS-UI-004** | Spesifikasi 5 Komponen Dasar & Touch Target | 5 | **5** | 0 | **100%** | Button, Navbar, Card, Input, & *touch target* `>= 44x44 px` terpenuhi |
| **TS-UI-005** | Kesesuaian Visual Halaman Figma & Kontras WCAG AA | 5 | **5** | 0 | **100%** | Seluruh halaman identik & kontras teks lulus **WCAG 2.1 AA** (`>= 4.5:1`) |
| **SUBTOTAL UI/UX** | **5 Skenario Pengujian UI/UX** | **20** | **20** | **0** | **100.00%** | **0 Defect** |

### 2.2 Verifikasi Parameter Teknis & Aksesibilitas UI/UX

| Parameter Spesifikasi | Nilai pada Figma Design System | Nilai Aktual pada Frontend (`Computed Styles`) | Status |
| :--- | :--- | :--- | :---: |
| **Warna Brand Utama & Hover** | `brand/accent: #0071E3` / Hover `#0077ED` | `bg-[#0071E3]` / `hover:bg-[#0077ED]` | **PASS** |
| **Latar Halaman & Permukaan Kartu** | `background/body: #F5F5F7` / `surface/card: #FFFFFF` | `bg-[#F5F5F7]` / `bg-white` (`#FFFFFF`) | **PASS** |
| **Kontras Teks Utama (WCAG AAA)** | `text/primary: #1D1D1F` (`16.98:1` di atas putih) | `text-[#1D1D1F]` (`16.98:1` — Lulus AAA) | **PASS** |
| **Kontras Teks Sekunder (WCAG AA)** | `text/secondary: #5B687C` (`5.71:1` putih / `5.23:1` `#F5F5F7`) | `text-[#5B687C]` (`>= 4.5:1` — Lulus AA) | **PASS** |
| **Kontras Chip & Badge Status** | `#0064C8` di atas `#E8F2FD` (`5.14:1`), `#047857` di atas `#ECFDF5` (`5.16:1`) | Selaras `>= 4.5:1` (Lulus WCAG 2.1 AA) | **PASS** |
| **Keluarga Font & Hero H1** | `Inter` (`400, 500, 600, 700`), Hero H1 `60px` Bold | Google Fonts `Inter`, `lg:text-6xl font-bold` (`60px`) | **PASS** |
| **Container & Padding Desktop** | `layout/container-max: 1200px`, `spacing/desktop-padding: 24px` | `max-w-container` (`1200px`), `sm:px-6` (`24px`) | **PASS** |
| **Radius Komponen Dasar** | `radius/button: 9999px`, `radius/card: 16px`, `radius/input: 12px` | `rounded-full`, `rounded-2xl` (`16px`), `rounded-xl` (`12px`) | **PASS** |
| **Area Sentuh Minimal (*Touch Target*)** | `size/touch-min: 44px` (`0` node `< 44px`) | `min-h-[44px]` & `w-11 h-11` (`44x44 px`) pada kontrol sentuh | **PASS** |

### 2.3 Rincian Eksekusi 20 Test Case UI/UX (`TC-UI-001` s/d `TC-UI-020`)

| TC ID | Skenario | Deskripsi Pengujian | Hasil Aktual | Status |
| :---: | :---: | :--- | :--- | :---: |
| **TC-UI-001** | `TS-UI-001` | Deklarasi Design Token / Figma Variables & keselarasan nilai dengan konfigurasi Frontend | Seluruh 24 Figma Variables terdefinisi terpusat dan selaras 1-ke-1 dengan konfigurasi Tailwind Frontend. | **PASS** |
| **TC-UI-002** | `TS-UI-001` | Kesesuaian kode warna Brand Utama (`#0071E3`) dan Hover (`#0077ED`) | Warna aksi utama `#0071E3` dan state hover `#0077ED` konsisten pada Figma UI Kit maupun Frontend. | **PASS** |
| **TC-UI-003** | `TS-UI-001` | Keselarasan warna Latar Halaman (`#F5F5F7`) serta Teks Utama (`#1D1D1F`) & Deskripsi (`#6B7280`) | Figma dan Frontend menerapkan `background/body #F5F5F7`, `text/primary #1D1D1F`, dan `text/description #6B7280`. | **PASS** |
| **TC-UI-004** | `TS-UI-001` | Kesesuaian warna Latar Kartu (`#FFFFFF`) dan Teks Inverse (`#FFFFFF`) | Permukaan kartu berlatar `#FFFFFF` dan teks di atas bidang biru/gelap berwarna `#FFFFFF`. | **PASS** |
| **TC-UI-005** | `TS-UI-002` | Keseragaman keluarga font `'Inter'` (`400..700`) dan font monospace kode/IMEI | Seluruh halaman memakai font `Inter` (`400, 500, 600, 700`) dan `ui-monospace` untuk nomor IMEI/kode order. | **PASS** |
| **TC-UI-006** | `TS-UI-002` | Ukuran Judul Hero H1 (`60px` Bold `#0071E3`) & visual mockup studio cutout vertikal | Hero Section menampilkan H1 `60px` Bold, aksen `#0071E3`, foto cutout iPhone vertikal, dan 4 kartu keunggulan di bawah Hero. | **PASS** |
| **TC-UI-007** | `TS-UI-002` | Skala tipografi Judul Halaman/Seksi (`30px`/`24px`), Teks Isi (`14px`), dan Caption (`12px`) | Ukuran judul (`30px`/`24px`), isi (`14px`), dan keterangan (`12px`) proporsional dan selaras. | **PASS** |
| **TC-UI-008** | `TS-UI-003` | Lebar maksimum kontainer utama (`1200px`) dan padding horizontal desktop (`24px`) | Kontainer utama halaman publik memiliki lebar maksimum `1200px` dengan padding desktop `24px`. | **PASS** |
| **TC-UI-009** | `TS-UI-003` | Tata letak, Header H1, Card Sidebar (`260px`), & komponen kartu pada halaman Katalog (`/katalog`) | Frame Katalog Figma dan halaman `/katalog` identik: latar `#F5F5F7`, H1 `Katalog iPhone`, Card Sidebar `260px`, Toolbar Card, Slideshow, dan grid 3 kolom berisi 11 kartu unit. | **PASS** |
| **TC-UI-010** | `TS-UI-003` | Penerapan sistem spasi Grid 8pt (`8, 16, 20, 24, 32, 64px`) | Tinggi Navbar `64px`, padding seksi `64px`/`36px`, padding kontainer `24px`, dan gap grid `24px`/`20px` konsisten. | **PASS** |
| **TC-UI-011** | `TS-UI-004` | Indikator fokus aksesibilitas global (`:focus-visible`) saat navigasi keyboard | Selektor `:focus-visible` menampilkan `outline: 2px solid #0071E3` dengan `outline-offset: 2px`. | **PASS** |
| **TC-UI-012** | `TS-UI-004` | Properti dasar & state Disabled pada komponen Tombol Utama (`Button`) | Komponen `Button` memakai `16px` Medium (`500`), `rounded-full` (`9999px`), `min-h-[44px]`, dan `disabled:opacity-50`. | **PASS** |
| **TC-UI-013** | `TS-UI-004` | Properti visual komponen Menu Navigasi Aktif (`NavbarMenu`) | Menu aktif memakai `font-weight: 500`, `padding: 8px 14px`, `border-radius: 12px`, `min-h-[44px]`, dan latar `#E8F2FD`. | **PASS** |
| **TC-UI-014** | `TS-UI-004` | `border-radius` & warna border komponen `Card` (`16px`) dan `Input` (`12px`) | Komponen `Card` memakai radius `16px` (`#F3F4F6`) dan komponen `Input`/`Select` memakai radius `12px`. | **PASS** |
| **TC-UI-015** | `TS-UI-004` | Pemenuhan area sentuh minimal (`size/touch-min: 44x44px`) di seluruh kontrol interaktif | Seluruh tombol, menu, input, tombol ikon (`w-11 h-11`), dan chip filter memenuhi dimensi minimal `44x44 px`. | **PASS** |
| **TC-UI-016** | `TS-UI-005` | Struktur visual Header Navbar (`64px`) dan Footer Publik beserta kontak toko | Header (`64px`) dan Footer 3 kolom (WA `0812-2518-8023`, email `iphonerental00@gmail.com`, lokasi `iRENT, Magelang`) selaras penuh. | **PASS** |
| **TC-UI-017** | `TS-UI-005` | Visual komponen `ProductCard` & `CatalogProductCard`, hirarki harga biru, dan Badge Status | Foto unit cutout proporsional di atas kotak `#F5F5F7`, harga biru `#0071E3`, dan badge `Tersedia` tampil konsisten. | **PASS** |
| **TC-UI-018** | `TS-UI-005` | Kesesuaian visual halaman Detail Produk (`/iphone/:slug`) & Kalkulator Sewa | Galeri foto unit, kartu spesifikasi, tabel tier tarif, dan panel kalkulator sewa 2 kolom selaras dengan Figma. | **PASS** |
| **TC-UI-019** | `TS-UI-005` | Kepatuhan rasio kontras teks utama, sekunder (`#5B687C`), & badge terhadap WCAG 2.1 AA (`>= 4.5:1`) | Seluruh teks informasi aktif memenuhi rasio kontras `>= 4.5:1` (`#5B687C` = `5.71:1` di atas putih & `5.23:1` di atas `#F5F5F7`). | **PASS** |
| **TC-UI-020** | `TS-UI-005` | Kesesuaian visual halaman Login Admin & Dashboard Admin terhadap Figma Panel Admin | Split-card Login Admin serta Sidebar `256px` dan ke-4 kartu KPI Dashboard Admin tampil presisi sesuai desain Figma. | **PASS** |

---

## 3. Bagian B — Hasil Pengujian Fungsional Frontend (`45 TC`)

Pengujian fungsional memverifikasi seluruh alur interaksi pelanggan pada halaman publik serta operasional pengelolaan transaksi, inventaris, katalog, dan laporan pada Portal Admin.

### 3.1 Rekapitulasi per Skenario Fungsional Frontend

| Scenario ID | Modul / Fitur Frontend | Total TC | PASS | FAIL | Pass Rate (%) |
| :---: | :--- | :---: | :---: | :---: | :---: |
| **TS-FE-001** | Landing Page (Beranda Publik) | 4 | **4** | 0 | **100%** |
| **TS-FE-002** | Navigasi Publik, Layout & Responsivitas | 6 | **6** | 0 | **100%** |
| **TS-FE-003** | Katalog iPhone — Slideshow & Pencarian | 3 | **3** | 0 | **100%** |
| **TS-FE-004** | Katalog iPhone — Filter Facet, Sorting & Mobile Drawer | 3 | **3** | 0 | **100%** |
| **TS-FE-005** | Detail iPhone & Kalkulator Sewa Interaktif | 2 | **2** | 0 | **100%** |
| **TS-FE-006** | Detail iPhone — Validasi Tanggal, Checkout WhatsApp & Error State | 3 | **3** | 0 | **100%** |
| **TS-FE-007** | Autentikasi Admin & Proteksi Rute (*Route Guard*) | 3 | **3** | 0 | **100%** |
| **TS-FE-008** | Admin Dashboard Overview | 1 | **1** | 0 | **100%** |
| **TS-FE-009** | Admin Booking — Daftar, Pencarian & Filter Status | 3 | **3** | 0 | **100%** |
| **TS-FE-010** | Admin Booking — Input Booking Baru & Validasi Ketersediaan Unit | 3 | **3** | 0 | **100%** |
| **TS-FE-011** | Admin Booking — Detail Transaksi & Siklus Status Sewa | 2 | **2** | 0 | **100%** |
| **TS-FE-012** | Admin Inventaris Unit — Daftar, Tambah Unit & Validasi IMEI | 4 | **4** | 0 | **100%** |
| **TS-FE-013** | Admin Inventaris Unit — Edit & Hapus Unit Fisik | 2 | **2** | 0 | **100%** |
| **TS-FE-014** | Admin Manajemen Katalog — CRUD Model & Visibilitas Publik | 4 | **4** | 0 | **100%** |
| **TS-FE-015** | Admin Laporan Transaksi, Ekspor CSV & Logout | 2 | **2** | 0 | **100%** |
| **SUBTOTAL FRONTEND** | **15 Skenario Fungsional Frontend** | **45** | **45** | **0** | **100.00%** |

### 3.2 Rincian Eksekusi 45 Test Case Fungsional Frontend (`TC-FE-001` s/d `TC-FE-045`)

| TC ID | Skenario | Jenis | Deskripsi Pengujian | Hasil Aktual | Status |
| :---: | :---: | :---: | :--- | :--- | :---: |
| **TC-FE-001** | `TS-FE-001` | Positive | Tampilan Hero Section, statistik ringkas, dan 4 kartu Value Proposition di Beranda | Hero Section, gambar unit, statistik (`17` unit, `7` model, rating `4.9`), dan 4 kartu keunggulan tampil sesuai desain. | **PASS** |
| **TC-FE-002** | `TS-FE-001` | Positive | Pemuatan seksi Katalog Unggulan (`GET /api/v1/catalog`), 4 Langkah Sewa, dan Galeri Marquee | Tampil 6 kartu produk populer dari API backend, diikuti 4 langkah cara sewa dan animasi galeri unit bergerak otomatis. | **PASS** |
| **TC-FE-003** | `TS-FE-001` | Positive | Interaksi buka/tutup (*toggle*) akordeon FAQ di halaman Beranda | Panel jawaban terbuka dengan animasi rotasi ikon panah `180` derajat saat pertanyaan diklik. | **PASS** |
| **TC-FE-004** | `TS-FE-001` | Positive | Navigasi tombol CTA bawah `"Mulai Sekarang"` menuju halaman Katalog | Klik tombol `"Mulai Sekarang"` berhasil menavigasi rute browser menuju `/katalog`. | **PASS** |
| **TC-FE-005** | `TS-FE-002` | Positive | Navigasi menu `"Katalog iPhone"` dari Navbar dan visibilitas Header Halaman Katalog | Halaman berpindah ke `/katalog` dan menampilkan breadcrumb `"Beranda / Katalog"` serta H1 `"Katalog iPhone"` secara utuh di bawah sticky Navbar. | **PASS** |
| **TC-FE-006** | `TS-FE-002` | Positive | Navigasi dan tampilan halaman `"Cara Sewa"` (`/cara-sewa`) | Halaman `/cara-sewa` menampilkan 4 kartu tahapan prosedur penyewaan secara lengkap. | **PASS** |
| **TC-FE-007** | `TS-FE-002` | Positive | Navigasi dan interaksi daftar pertanyaan pada halaman `"FAQ"` (`/faq`) | Halaman `/faq` menampilkan 10 daftar pertanyaan umum dan membuka jawaban relevan saat diklik. | **PASS** |
| **TC-FE-008** | `TS-FE-002` | Positive | Halaman `"Lokasi"` (`/lokasi`), embed peta Google Maps, dan tombol navigasi eksternal | Peta interaktif Google Maps, jam operasional (`09.00–21.00 WIB`), tombol *Directions*, dan kontak WhatsApp berfungsi baik. | **PASS** |
| **TC-FE-009** | `TS-FE-002` | Positive | Tombol menu Hamburger pada viewport Mobile (`390x844`) | Menu dropdown mobile terbuka menampilkan ke-4 tautan navigasi utama dan ikon berubah menjadi silang (`X`). | **PASS** |
| **TC-FE-010** | `TS-FE-002` | Negative | Tampilan halaman `404 Not Found` saat mengakses URL yang tidak terdaftar | Menampilkan kode `404`, pesan `"Halaman tidak ditemukan"`, dan tombol aktif `"Kembali ke Beranda"`. | **PASS** |
| **TC-FE-011** | `TS-FE-003` | Positive | Informasi harga dan kontrol pada banner Slideshow halaman Katalog | Kontrol slide berfungsi dan subjudul menampilkan harga terformat benar (`"256GB · Natural Titanium • Rp 480.000/hari"`). | **PASS** |
| **TC-FE-012** | `TS-FE-003` | Positive | Pencarian produk menggunakan kata kunci valid (`"iPhone 15"`) pada halaman Katalog | Query URL tersinkronisasi ke `/katalog?q=iPhone+15` dan grid menampilkan tepat 3 varian seri iPhone 15. | **PASS** |
| **TC-FE-013** | `TS-FE-003` | Negative | Tampilan *Empty State* ketika mencari kata kunci tidak terdaftar (`"Nokia 3310"`) | Menampilkan komponen *EmptyState* `"Tidak ada unit yang cocok"` beserta tombol `"Reset Filter"`. | **PASS** |
| **TC-FE-014** | `TS-FE-004` | Positive | Penyaringan katalog berdasarkan Kapasitas (`"256GB"`) dan tampilan chip filter aktif | URL terbarui ke `?storage=256GB`, chip filter aktif muncul, dan grid hanya menampilkan varian `256GB`. | **PASS** |
| **TC-FE-015** | `TS-FE-004` | Positive | Pengurutan katalog berdasarkan `"Harga Terendah"` (`price-asc`) | Kartu diurutkan naik mulai dari iPhone 13 (`Rp 150.000/hari`) hingga iPhone 16 Pro Max (`Rp 480.000/hari`). | **PASS** |
| **TC-FE-016** | `TS-FE-004` | Positive | Pembukaan laci filter (*Filter Drawer*) pada viewport Mobile (`390x844`) | Drawer modal `"Filter Katalog"` terbuka menampilkan seluruh opsi filter dan tombol `"Terapkan Filter"`. | **PASS** |
| **TC-FE-017** | `TS-FE-005` | Positive | Galeri foto, spesifikasi teknis, tabel tier tarif, dan kalkulasi sewa Harian (`1` hari) | Galeri berganti sesuai thumbnail; kalkulasi `1` hari menampilkan Total `Rp 380.000`, DP 30% `Rp 114.000`, dan Pelunasan `Rp 266.000`. | **PASS** |
| **TC-FE-018** | `TS-FE-005` | Positive | Rumus kalkulasi biaya sewa durasi Mingguan (`10` hari = `1` minggu + `3` hari sisa) | `calculateRentalPrice()` menghitung nominal bulat `"10 hari · mingguan"`: Total `Rp 3.420.000`, Wajib DP 30% `Rp 1.026.000`, dan Pelunasan `Rp 2.394.000`. | **PASS** |
| **TC-FE-019** | `TS-FE-006` | Negative | Validasi negatif saat Tanggal Selesai diisi lebih awal dari Tanggal Mulai (`2026-12-05` vs `2026-12-10`) | Muncul peringatan `"Tanggal selesai harus minimal 1 hari setelah tanggal mulai."` dan tombol `"Pesan via WhatsApp"` menjadi `disabled`. | **PASS** |
| **TC-FE-020** | `TS-FE-006` | Positive | Fungsi tombol `"Pesan via WhatsApp"` dan format pesan pemesanan otomatis | Membuka `https://wa.me/6281225188023` dengan pesan terenkode lengkap memuat perangkat, varian, durasi, total sewa, DP 30%, dan pelunasan. | **PASS** |
| **TC-FE-021** | `TS-FE-006` | Negative | Penanganan *Error State* saat mengakses slug model iPhone tidak terdaftar | API mengembalikan HTTP `404` dan halaman menampilkan komponen *ErrorState* `"Gagal memuat"` tanpa layar kosong (*blank screen*). | **PASS** |
| **TC-FE-022** | `TS-FE-007` | Negative | Proteksi rute Admin (`RequireAdmin`) ketika diakses tanpa sesi login | Akses langsung ke `/admin/dashboard` tanpa token langsung dialihkan otomatis ke `/admin/login`. | **PASS** |
| **TC-FE-023** | `TS-FE-007` | Negative | Kondisi awal form Login Admin bersih & fungsi *toggle* lihat/sembunyikan password | Kolom Username dan Password kosong secara bawaan saat halaman dibuka, dan tombol ikon mata berfungsi mengubah visibilitas password. | **PASS** |
| **TC-FE-024** | `TS-FE-007` | Negative | Penolakan login ketika memasukkan password Admin yang salah | Server mengembalikan HTTP `401` dan muncul pesan `"Kredensial tidak valid. Periksa kembali username/password."` | **PASS** |
| **TC-FE-025** | `TS-FE-008` | Positive | Login Admin kredensial valid dan pemuatan halaman Dashboard Overview | Berhasil masuk ke `/admin/dashboard` dan menampilkan 4 KPI StatCard, Jadwal Pengembalian, Status Unit Fisik, dan Booking Terbaru. | **PASS** |
| **TC-FE-026** | `TS-FE-009` | Positive | Navigasi ke menu Booking (`/admin/bookings`) dan tampilan tabel daftar transaksi | Tabel menampilkan daftar seluruh pesanan lengkap dengan kode invoice, pelanggan, unit, periode, total Rupiah, dan badge status. | **PASS** |
| **TC-FE-027** | `TS-FE-009` | Positive | Pencarian data transaksi berdasarkan nama pelanggan (`"Dian Permata"`) | Tabel menyaring data dan menampilkan tepat baris transaksi milik pelanggan terkait. | **PASS** |
| **TC-FE-028** | `TS-FE-009` | Positive | Kesesuaian filter dropdown Status Booking dengan label badge pada tabel | Memilih filter `"Pembayaran Diverifikasi"` menampilkan baris transaksi dengan badge `"Pembayaran Diverifikasi"` secara konsisten. | **PASS** |
| **TC-FE-029** | `TS-FE-010` | Positive | Pengisian form modal `"Input Booking Baru"` dan preview estimasi harga otomatis (`10` hari) | Kotak preview menampilkan estimasi otomatis `10` hari paket mingguan (`Total Rp 2.250.000`, `DP Rp 675.000`, `Pelunasan Rp 1.575.000`). | **PASS** |
| **TC-FE-030** | `TS-FE-010` | Positive | Penyimpanan booking baru (`10` hari mingguan) dan konsistensi nominal Total di tabel | Booking berhasil disimpan dan kolom `TOTAL` pada tabel mencatat `Rp 2.250.000` sama persis dengan preview modal. | **PASS** |
| **TC-FE-031** | `TS-FE-011` | Positive | Tampilan modal Detail Booking (*timeline stepper*, rincian sewa, & identitas unit IMEI) | Modal detail menampilkan kode invoice, stepper status, rincian biaya sewa, dan identitas unit fisik yang dialokasikan. | **PASS** |
| **TC-FE-032** | `TS-FE-011` | Positive | Eksekusi tombol aksi perubahan status sewa pada modal Detail Transaksi | Perubahan status berhasil disimpan melalui `PATCH /api/v1/admin/bookings/:id/status` disertai notifikasi toast dan pembaruan badge. | **PASS** |
| **TC-FE-033** | `TS-FE-010` | Negative | Penolakan input booking baru saat memilih model dengan `0` unit fisik `AVAILABLE` | Sistem menolak penyimpanan dan menampilkan pesan error `"Tidak ada unit fisik yang berstatus AVAILABLE untuk model ini."` | **PASS** |
| **TC-FE-034** | `TS-FE-012` | Positive | Tampilan tabel Inventaris Unit Fisik (`/admin/units`) | Tabel menampilkan seluruh unit fisik beserta model, kapasitas, warna, nomor IMEI, Battery Health, Grade, dan Status. | **PASS** |
| **TC-FE-035** | `TS-FE-012` | Positive | Penambahan unit fisik baru dengan nomor IMEI `15` digit unik dan valid | HTTP `201`, unit baru berhasil tersimpan ke database, muncul toast konfirmasi, dan tampil di tabel inventaris. | **PASS** |
| **TC-FE-036** | `TS-FE-012` | Negative | Penolakan penambahan unit fisik ketika menggunakan nomor IMEI duplikat | HTTP `409 Conflict`, sistem menolak penyimpanan dengan pesan bahwa nomor IMEI sudah digunakan oleh unit lain. | **PASS** |
| **TC-FE-037** | `TS-FE-012` | Negative | Validasi format input IMEI ketika diisi huruf/karakter non-angka (`"ABC-INVALID-3256"`) | Form menolak penyimpanan dan menampilkan pesan validasi `"IMEI wajib berupa 15–18 digit angka."` | **PASS** |
| **TC-FE-038** | `TS-FE-013` | Positive | Fitur Edit Unit Fisik (mengubah persentase *Battery Health* ke `85%`) | Data unit berhasil diperbarui, persentase *Battery Health* pada tabel berubah ke `85%`, dan *Grade* menyesuaikan otomatis. | **PASS** |
| **TC-FE-039** | `TS-FE-013` | Positive | Penghapusan unit fisik berstatus Tersedia melalui modal konfirmasi `"Hapus Unit?"` | Modal konfirmasi tampil dan setelah klik `"Ya, Hapus"`, unit berhasil dihapus dari tabel inventaris. | **PASS** |
| **TC-FE-040** | `TS-FE-014` | Positive | Tampilan tabel Manajemen Katalog (`/admin/katalog`) | Tabel menampilkan daftar seluruh model iPhone beserta thumbnail, slug, jumlah unit, harga mulai, badge seri, dan visibilitas. | **PASS** |
| **TC-FE-041** | `TS-FE-014` | Positive | Penambahan model iPhone baru melalui modal `"Tambah Model Baru"` | HTTP `201`, model baru berhasil dibuat melalui `POST /api/v1/admin/models` dan langsung tampil di tabel Manajemen Katalog. | **PASS** |
| **TC-FE-042** | `TS-FE-014` | Positive | Interaksi form pada modal `"Edit Model"` (ubah deskripsi & *uncheck* visibilitas publik) | Checkbox `"Tampilkan di katalog publik"` berhasil di-*uncheck* dan deskripsi baru dapat diperbarui pada form modal. | **PASS** |
| **TC-FE-043** | `TS-FE-014` | Positive | Penyimpanan status sembunyikan model dari katalog publik (`Tersembunyi`) | Kolom `VISIBILITAS` pada tabel berubah menjadi `"Tersembunyi"` dan model tidak ditampilkan di halaman `/katalog` publik. | **PASS** |
| **TC-FE-044** | `TS-FE-015` | Positive | Halaman Laporan Transaksi (`/admin/laporan`), filter tanggal, dan unduh Ekspor CSV | Menampilkan 4 kartu metrik laporan (Pendapatan, Denda, Hari Sewa, Utilisasi) dan berhasil mengunduh berkas `.csv`. | **PASS** |
| **TC-FE-045** | `TS-FE-015` | Positive | Fungsi tombol Logout untuk mengakhiri sesi Admin | Token sesi dihapus dari `localStorage` dan pengguna diarahkan kembali ke halaman `/admin/login`. | **PASS** |

---

## 4. Evaluasi Exit Criteria & Kesimpulan Akhir (*QA Sign-Off*)

| Kriteria Kelulusan (*Exit Criteria*) | Target | Capaian Aktual | Status |
| :--- | :---: | :---: | :---: |
| Eksekusi seluruh *Test Case* terencana (`UI/UX` + `Frontend`) | `100%` (`65/65` TC) | **`100%` (`65/65` TC)** | **Terpenuhi** |
| Tingkat kelulusan (*Pass Rate*) minimal | `>= 95.00%` | **`100.00%`** | **Terpenuhi** |
| Jumlah *Open Defect* kategori *High* & *Medium* | `0` Defect | **`0` Defect** | **Terpenuhi** |
| Kepatuhan kontras teks **WCAG 2.1 Level AA** (`>= 4.5:1`) & *Touch Target* (`>= 44px`) | `100%` Patuh | **`100%` Patuh** | **Terpenuhi** |

Berdasarkan hasil pengujian menyeluruh di atas, baik aspek **kesesuaian desain UI/UX & aksesibilitas** maupun **fungsionalitas aplikasi web Frontend** pada **iRent Platform** telah memenuhi seluruh persyaratan kualitas tanpa ditemukan *defect* terbuka dan dinyatakan **layak rilis (*Ready for Release*)**.
