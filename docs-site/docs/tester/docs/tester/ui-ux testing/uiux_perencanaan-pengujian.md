---
sidebar_position: 7
title: Perencanaan Pengujian (Test Plan)
description: Dokumen Perencanaan Pengujian (QA Test Plan) Fungsional Frontend dan Kesesuaian Desain UI/UX pada iRent Platform.
---

# Perencanaan Pengujian (*QA Test Plan*) — iRent Platform

Dokumen ini mendefinisikan rencana, ruang lingkup, strategi, lingkungan, skenario, serta kriteria kelulusan pengujian kualitas perangkat lunak (*Quality Assurance*) untuk **Sistem Penyewaan iPhone (iRent Platform)** mengacu pada standar dokumentasi pengujian **ISO/IEC/IEEE 29119**.

:::info Informasi Dokumen
- **Nama Proyek:** Sistem Penyewaan iPhone (*iPhone Rental System — iRent Platform*)
- **Versi Dokumen:** `v1.0`
- **Tim Penguji:** Quality Assurance (QA) Tester
- **Objek Pengujian:** Desain UI/UX (Figma Design System) & Aplikasi Web Frontend (`React 19 + Tailwind CSS`)
:::

---

## 1. Tujuan Pengujian

Pelaksanaan pengujian bertujuan untuk memastikan bahwa aplikasi **iRent Platform** siap digunakan oleh pelanggan (*Customer*) maupun pengelola (*Administrator*) melalui empat sasaran utama:

1. **Kesesuaian Desain UI/UX (*Design-to-Code Visual Parity*):** Memastikan implementasi antarmuka pada kode Frontend selaras 1-ke-1 terhadap spesifikasi **Figma Design System** (token warna, skala tipografi, tata letak, spasi grid, dan *state* komponen).
2. **Kepatuhan Aksesibilitas & Ergonomi:** Memastikan antarmuka memenuhi standar internasional **WCAG 2.1 Level AA** (rasio kontras teks minimal `4.5:1`), **Apple Human Interface Guidelines** (ukuran area sentuh minimal `44x44 px`), serta navigasi fokus *keyboard* (`:focus-visible`).
3. **Kebenaran Fungsional Bisnis (*Functional Accuracy*):** Memvalidasi seluruh alur pengguna publik (pencarian, penyaringan katalog, kalkulator tarif harian/mingguan/bulanan, DP `30%`, dan pemesanan via WhatsApp) serta operasional Portal Admin (autentikasi JWT, siklus transaksi *booking*, inventaris unit fisik berbasis IMEI, manajemen katalog, dan laporan CSV).
4. **Ketahanan Validasi Input (*Negative & Boundary Handling*):** Memastikan sistem mampu menolak input tidak valid (tanggal sewa mundur, format IMEI salah/duplikat, stok kosong, serta akses rute tanpa otorisasi) dengan pesan umpan balik yang informatif.

---

## 2. Ruang Lingkup Pengujian (*Test Scope*)

### 2.1 Fitur & Aspek yang Diuji (*In-Scope*)

Pengujian dibagi ke dalam **2 domain utama** dengan total **20 Test Scenario** dan **65 Test Case**:

| Domain Pengujian | Kode Skenario | Cakupan Pengujian | Jumlah Skenario | Jumlah Test Case |
| :--- | :---: | :--- | :---: | :---: |
| **Pengujian UI/UX & Design System** | `TS-UI-001` s/d `TS-UI-005` | Audit Figma Variables, palet warna permukaan/brand, tipografi `Inter`, kontainer `1200px`, Grid Spasi `8pt`, spesifikasi 5 komponen dasar, *touch target* `44x44 px`, keselarasan visual halaman, dan kontras **WCAG 2.1 AA**. | 5 | 20 |
| **Pengujian Fungsional Frontend** | `TS-FE-001` s/d `TS-FE-015` | Beranda publik, navigasi & responsivitas *mobile*, pencarian & filter katalog, kalkulator tarif & *checkout* WhatsApp, *route guard* JWT Admin, CRUD *booking*, inventaris unit fisik (IMEI), visibilitas model katalog, dan ekspor CSV. | 15 | 45 |
| **Total Cakupan QA** | **20 Skenario** | **Seluruh Modul Antarmuka & Fungsionalitas Web** | **20** | **65** |

### 2.2 Aspek di Luar Ruang Lingkup (*Out-of-Scope*)

- Pengujian beban trafik tinggi (*Load / Stress Testing* ribuan pengguna konkuren).
- Pengujian penetrasi keamanan jaringan tingkat infrastruktur server produksi (*Penetration Testing*).
- Pengujian transaksi *payment gateway* pihak ketiga secara otomatis (karena konfirmasi pembayaran DP menggunakan mekanisme unggah bukti transfer & verifikasi Admin sesuai spesifikasi sistem).

---

## 3. Strategi & Metodologi Pengujian

### 3.1 Metode Pengujian UI/UX (*UI Design QA & Accessibility Audit*)

- **Design Token & Computed Style Inspection:** Membandingkan nilai deklarasi pada **Figma Variables** terhadap properti CSS hasil *render* aktual pada browser menggunakan **Google Chrome DevTools (`Computed Styles`)**.
- **Side-by-Side Visual Parity Comparison:** Menyandingkan tangkapan layar (*screenshot*) setiap halaman utama pada kanvas Figma (resolusi desktop `1280px`) dengan tampilan aktual aplikasi Frontend.
- **Accessibility & Ergonomic Verification:**
  - Menghitung rasio luminansi kontras warna teks utama, sekunder, dan *badge* terhadap warna latar mengacu pada ambang **WCAG 2.1 SC 1.4.3** (`>= 4.5:1` untuk teks normal dan `>= 3.0:1` untuk teks besar).
  - Mengukur dimensi *bounding box* seluruh kontrol interaktif agar memenuhi standar area sentuh minimal **`44x44 px`**.

### 3.2 Metode Pengujian Fungsional Frontend (*Black-Box Testing*)

- **Equivalence Partitioning (EP):** Menguji kelas input valid (*Positive Test Case*) dan kelas input tidak valid (*Negative Test Case*) pada kolom pencarian, filter status, kredensial login, serta validasi nomor IMEI.
- **Boundary Value Analysis (BVA):** Menguji batas durasi sewa (`0` hari / tanggal mundur, `1–6` hari paket harian, `>= 7` hari paket mingguan, `>= 30` hari paket bulanan) serta panjang digit nomor IMEI (`15–18` digit angka).
- **End-to-End User Flow Testing:** Menjalankan alur penuh mulai dari pemilihan varian produk oleh pelanggan hingga pencatatan transaksi, serah terima, pengembalian unit, dan pelaporan oleh Admin.

---

## 4. Lingkungan & Perangkat Pengujian (*Test Environment*)

### 4.1 Spesifikasi Lingkungan Uji

| Komponen | Spesifikasi yang Digunakan |
| :--- | :--- |
| **Sistem Operasi** | Windows 11 (64-bit) |
| **Aplikasi Frontend** | `http://localhost:5173` — React 19, Vite 8, Tailwind CSS 3 |
| **Aplikasi Backend API** | `http://localhost:5000` — Node.js, Express 5, Prisma ORM, PostgreSQL |
| **Referensi Desain UI/UX** | File Figma *Project SEWA IPHONE IRENT* (UI Kit, Variables, Customer Pages & Admin Panel) |
| **Resolusi Viewport Uji** | Desktop (`1280 x 800 px`) & Mobile (`390 x 844 px` — simulasi iPhone 14/15) |
| **Perangkat Bantu (*Tools*)** | Figma Inspector, Google Chrome Browser, Chrome DevTools, & Automated Browser Runner |

### 4.2 Data Uji (*Test Data*) Standar

- **Akun Administrator Uji:** Username `admin` | Password `admin123`
- **Data Katalog Uji:** `10–11` varian model iPhone (*iPhone 13* hingga *iPhone 16 Pro Max*, tarif mulai `Rp 150.000/hari` s/d `Rp 480.000/hari`).
- **Sampel Input Negatif:**
  - Kata kunci pencarian kosong/tidak terdaftar: `"Nokia 3310"`
  - Slug URL tidak valid: `/iphone/iphone-99-ultra-tidak-ada`
  - Tanggal sewa mundur: Mulai `2026-12-10`, Selesai `2026-12-05`
  - Format IMEI tidak valid: `"ABC-INVALID-3256"` dan IMEI duplikat `"359012345678901"`

---

## 5. Daftar Rencana Skenario Pengujian (*Test Scenarios*)

### 5.1 Rencana Skenario Pengujian UI/UX (`TS-UI-001` s/d `TS-UI-005`)

| Scenario ID | Modul / Aspek UI/UX | Fokus Verifikasi Utama | Rentang TC | Jumlah TC |
| :---: | :--- | :--- | :---: | :---: |
| **TS-UI-001** | Design Token (Variables) & Warna Dasar | Kelengkapan Figma Variables, warna *brand* `#0071E3` / *hover* `#0077ED`, latar `#F5F5F7`, permukaan kartu `#FFFFFF`, dan palet teks `#1D1D1F` / `#6B7280`. | `TC-UI-001` – `TC-UI-004` | 4 |
| **TS-UI-002** | Tipografi — Font, Skala Ukuran & Bobot | Konsistensi keluarga font `'Inter'` (`400..700`), `ui-monospace` untuk IMEI/kode, Hero H1 (`60px` Bold), judul halaman (`30px`/`24px`), isi (`14px`), dan *caption* (`12px`). | `TC-UI-005` – `TC-UI-007` | 3 |
| **TS-UI-003** | Layout, Container, Sidebar & Grid Spasi 8pt | Lebar maksimum kontainer (`1200px`), *padding* desktop (`24px`), struktur 2 kolom Katalog (`260px` *Sidebar Card* + grid 3 kolom), serta ritme Grid Spasi `8pt`. | `TC-UI-008` – `TC-UI-010` | 3 |
| **TS-UI-004** | Spesifikasi 5 Komponen Dasar & Touch Target | Indikator `:focus-visible`, properti komponen `Button` (termasuk *Disabled* `opacity 50%`), `NavbarMenu` aktif, radius `Card` (`16px`) & `Input` (`12px`), serta *touch target* minimal `44x44 px`. | `TC-UI-011` – `TC-UI-015` | 5 |
| **TS-UI-005** | Kesesuaian Visual Halaman & Kontras WCAG AA | Struktur visual Header (`64px`) & Footer publik, komponen `ProductCard`, halaman Detail Produk + Kalkulator, rasio kontras teks **WCAG 2.1 AA** (`>= 4.5:1`), serta halaman Login & Dashboard Admin. | `TC-UI-016` – `TC-UI-020` | 5 |

### 5.2 Rencana Skenario Pengujian Fungsional Frontend (`TS-FE-001` s/d `TS-FE-015`)

| Scenario ID | Modul / Fitur Aplikasi | Fokus Verifikasi Utama | Rentang TC | Jumlah TC |
| :---: | :--- | :--- | :---: | :---: |
| **TS-FE-001** | Landing Page (Beranda Publik) | Render Hero Section, statistik unit, 4 kartu *Value Proposition*, katalog populer dari API, 4 langkah sewa, galeri *marquee*, akordeon FAQ, dan navigasi CTA bawah. | `TC-FE-001` – `TC-FE-004` | 4 |
| **TS-FE-002** | Navigasi Publik, Layout & Responsivitas | Visibilitas header di bawah *sticky* Navbar, halaman `/cara-sewa`, `/faq`, `/lokasi` (embed Google Maps), menu *Hamburger* pada *mobile* (`390x844`), dan halaman `404`. | `TC-FE-005` – `TC-FE-010` | 6 |
| **TS-FE-003** | Katalog iPhone — Slideshow & Pencarian | Format harga harian dan kontrol *auto-slide* pada banner *slideshow*, pencarian kata kunci *debounced* + sinkronisasi query URL, serta tampilan *EmptyState*. | `TC-FE-011` – `TC-FE-013` | 3 |
| **TS-FE-004** | Katalog iPhone — Filter Facet & Sorting | Penyaringan kapasitas/model/warna, tampilan *chip* filter aktif, pengurutan tarif terendah (`price-asc`), serta pembukaan laci filter (*Drawer*) pada layar *mobile*. | `TC-FE-014` – `TC-FE-016` | 3 |
| **TS-FE-005** | Detail iPhone & Kalkulator Sewa Interaktif | Pergantian galeri foto produk, tabel *tier* tarif, serta akurasi rumus kalkulasi sewa Harian (`1–6` hari) dan Mingguan (`10` hari = `1` minggu + `3` hari sisa) beserta DP `30%`. | `TC-FE-017` – `TC-FE-018` | 2 |
| **TS-FE-006** | Validasi Tanggal, Checkout WA & Error State | Penolakan tanggal selesai lebih awal dari tanggal mulai, format pesan otomatis ke URL WhatsApp (`wa.me`), serta *ErrorState* saat *slug* produk tidak ditemukan. | `TC-FE-019` – `TC-FE-021` | 3 |
| **TS-FE-007** | Autentikasi Admin & Route Guard | Pengalihan rute terproteksi (`RequireAdmin`) tanpa token, kondisi form login bersih tanpa kredensial bawaan, *toggle* lihat *password*, dan penolakan *password* salah (`401`). | `TC-FE-022` – `TC-FE-024` | 3 |
| **TS-FE-008** | Admin Dashboard Overview | Login kredensial valid dan pemuatan 4 kartu KPI, jadwal pengembalian, ringkasan status unit fisik, serta daftar *booking* terbaru pada `/admin/dashboard`. | `TC-FE-025` | 1 |
| **TS-FE-009** | Admin Booking — Daftar, Cari & Filter | Pemuatan tabel transaksi, pencarian berdasarkan nama/kode *order*, serta keselarasan *dropdown* filter status dengan *badge* status pada tabel. | `TC-FE-026` – `TC-FE-028` | 3 |
| **TS-FE-010** | Admin Booking — Input Baru & Ketersediaan | Kalkulasi otomatis pada *preview* modal Input Booking, konsistensi nominal paket mingguan saat disimpan ke tabel, serta penolakan saat stok unit `AVAILABLE` kosong. | `TC-FE-029` – `TC-FE-030`, `TC-FE-033` | 3 |
| **TS-FE-011** | Admin Booking — Detail & Siklus Status | Tampilan modal detail *booking* (*timeline stepper* & identitas unit IMEI) serta eksekusi perubahan status sewa (Verifikasi Pembayaran, Serah Terima, Pengembalian). | `TC-FE-031` – `TC-FE-032` | 2 |
| **TS-FE-012** | Inventaris Unit — Tambah & Validasi IMEI | Tabel inventaris unit fisik, penambahan unit baru dengan IMEI unik `15` digit, penolakan IMEI duplikat (`409`), serta penolakan input IMEI non-angka / kurang dari `15` digit. | `TC-FE-034` – `TC-FE-037` | 4 |
| **TS-FE-013** | Inventaris Unit — Edit & Hapus Unit | Pembaruan persentase *Battery Health* / *Grade* unit fisik serta penghapusan unit melalui modal konfirmasi. | `TC-FE-038` – `TC-FE-039` | 2 |
| **TS-FE-014** | Manajemen Katalog — CRUD & Visibilitas | Tabel manajemen model iPhone, tambah model baru, serta penyimpanan pengaturan *checkbox* visibilitas publik (`Tampilkan` / `Tersembunyi`) terhadap halaman `/katalog`. | `TC-FE-040` – `TC-FE-043` | 4 |
| **TS-FE-015** | Laporan Transaksi, Ekspor CSV & Logout | Penyaringan rentang tanggal laporan pendapatan/denda/utilisasi, pengunduhan berkas `.csv`, serta penghapusan sesi JWT saat klik tombol *Logout*. | `TC-FE-044` – `TC-FE-045` | 2 |

---

## 6. Kriteria Pengujian & Klasifikasi Defect

### 6.1 Kriteria Masuk & Keluar (*Entry & Exit Criteria*)

- **Entry Criteria (Syarat Mulai Pengujian):**
  1. File desain Figma (beserta koleksi Variables dan komponen UI Kit) telah siap diakses.
  2. Server Backend (`port 5000` dengan *seed data* PostgreSQL) dan Frontend (`port 5173`) berjalan tanpa kegagalan kompilasi (`vite build` sukses).
- **Exit Criteria (Syarat Lulus / Selesai Pengujian):**
  1. `100%` *Test Case* yang direncanakan (`65` TC) telah selesai dieksekusi dan memiliki dokumentasi *Test Evidence*.
  2. Tingkat kelulusan (*Pass Rate*) mencapai minimal `95%` dengan **`0` *Open Defect*** berstatus *High* maupun *Medium*.
  3. Seluruh teks aktif memenuhi rasio kontras **WCAG 2.1 Level AA** (`>= 4.5:1`) dan kontrol sentuh utama memenuhi ukuran minimal **`44x44 px`**.

### 6.2 Matriks Klasifikasi *Severity* & *Priority* Defect

| Tingkat Severity | Definisi Dampak | Target Penyelesaian |
| :---: | :--- | :--- |
| **High** | Kegagalan fungsi utama bisnis, kesalahan rumus harga/pembayaran, kebocoran keamanan kredensial, atau aplikasi gagal dimuat (*crash*). | Wajib diperbaiki segera sebelum rilis (`P1 – Urgent`). |
| **Medium** | Ketidaksesuaian komponen/layout utama antara Figma dan Frontend, validasi input form terlewat, atau ketidakpatuhan aksesibilitas kontras/area sentuh. | Wajib diperbaiki sebelum penutupan siklus QA (`P2 – High`). |
| **Low** | Perbedaan kosmetik minor (seperti *typo* label kecil atau selisih piksel non-kritis) yang tidak mengganggu alur pengguna. | Diperbaiki pada iterasi penyempurnaan antarmuka (`P3 – Medium`). |

---

## 7. Luaran Pengujian (*Test Deliverables*)

1. **Dokumen Perencanaan Pengujian (*Test Plan*)** — halaman ini.
2. **Dokumen Hasil Pengujian (*Test Summary & Execution Report*)** — dapat dilihat pada halaman [Hasil Pengujian](./hasil-pengujian).
3. **Workbook Laporan Test Evidence & Bug Report (`.xlsx`)** — lengkap dengan lampiran tangkapan layar (*embedded screenshot evidence*) untuk setiap *Test Case*.
