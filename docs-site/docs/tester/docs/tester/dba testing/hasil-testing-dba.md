---
sidebar_position: 6
title: Hasil Testing Database (DBA)
description: Laporan hasil pengujian skema, struktur tabel, tipe data, constraint, relasi Foreign Key, dan Unique Index pada database PostgreSQL 18.6 iPhone Rental System.
---

# Hasil Testing Database (DBA) — iPhone Rental System

Dokumen ini memuat laporan hasil pengujian skema (*Schema Audit*), struktur tabel, kesesuaian tipe data untuk seluruh 45 kolom, pengujian relasi antar tabel (*Foreign Key*), serta indeks unik (*Unique Index*) pada basis data **PostgreSQL 18.6 Sistem Penyewaan iPhone (*iPhone Rental System*)**.

---

## 1. Ringkasan Eksekusi Pengujian Database (*Executive Summary*)

| Parameter | Detail Hasil Pengujian |
| :--- | :--- |
| **Project** | Sistem Penyewaan iPhone (*iPhone Rental System*) |
| **Nama Database & File** | `iphone_rental_db` (Sumber: `iphone_rental_db`) |
| **DBMS & ORM** | PostgreSQL 18.6 (`Encoding: UTF8`) · Prisma ORM |
| **Fokus Pengujian** | Kesesuaian Skema (*Schema*), Struktur Tabel, Constraint, Relasi, dan Penggunaan Tipe Data |
| **Tester / Tanggal** | QA / DBA Tester · 20 Oktober 2026 |
| **Total Skenario & Kasus Uji** | 6 Test Scenario (`TS-DBA-001` s.d. `TS-DBA-006`) · 18 Test Case (`TC-DBA-001` s.d. `TC-DBA-018`) |
| **Hasil Pengujian Skema** | **PASS (100%)** — 4 Tabel, 45 Kolom Total, 2 Tipe `ENUM`, 4 `Primary Key`, 6 `Unique Index`, & 2 `Foreign Key` Sesuai |

### Rekapitulasi Hasil per Skenario (*Test Suite Summary*)

| Scenario ID | Area Pengujian (*Test Suite*) | Objek yang Diaudit | Total TC | PASS | FAIL | Pass Rate |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| **TS-DBA-001** | Konfigurasi Skema & Tipe Data Kustom (`ENUM`) | Skema `public`, `UnitStatus`, `BookingStatus` | 3 | 3 | 0 | **100%** |
| **TS-DBA-002** | Struktur & Tipe Data Tabel `public.admins` | 7 Kolom, 1 PK, 2 Unique Index | 3 | 3 | 0 | **100%** |
| **TS-DBA-003** | Struktur & Tipe Data Tabel `public.iphone_models` | 10 Kolom, 1 PK, 1 Unique Index | 3 | 3 | 0 | **100%** |
| **TS-DBA-004** | Struktur & Tipe Data Tabel `public.iphone_units` | 9 Kolom, 1 PK, 2 Unique Index, 1 FK | 3 | 3 | 0 | **100%** |
| **TS-DBA-005** | Struktur & Tipe Data Tabel `public.bookings` | 19 Kolom, 1 PK, 1 Unique Index, 1 FK | 3 | 3 | 0 | **100%** |
| **TS-DBA-006** | Relasi Antar Tabel (`Foreign Key`) & `Unique Index` | 2 Foreign Key (`CASCADE` & `RESTRICT`) & 6 B-Tree Index | 3 | 3 | 0 | **100%** |
| **TOTAL** | **Seluruh Skema `iphone_rental_db`** | **4 Tabel (45 Kolom), 2 ENUM, 4 PK, 6 UK, 2 FK** | **18** | **18** | **0** | **100%** |

---

## 2. Pengujian Konfigurasi Skema & Tipe Data Kustom (`ENUM`)

Database menggunakan skema `public` dengan pengkodean karakter `UTF8`. Untuk menjaga konsistensi nilai status pada unit dan transaksi sewa, database mendefinisikan **2 tipe data kustom (`ENUM`)** berikut:

| Nama Tipe (`Schema.Type`) | Tipe Objek | Daftar Nilai (*Enum Labels*) | Digunakan Pada `Tabel.Kolom` | Evaluasi Tipe Data | Status |
| :--- | :---: | :--- | :--- | :--- | :---: |
| `public."UnitStatus"` | `ENUM` | `'AVAILABLE'`, `'RENTED'`, `'MAINTENANCE'` | `iphone_units.status` | Sangat tepat. Mencegah masuknya teks status unit di luar 3 siklus inventaris. | **PASS** |
| `public."BookingStatus"` | `ENUM` | `'PENDING_PAYMENT'`, `'BOOKED'`, `'ONGOING'`, `'COMPLETED'`, `'CANCELLED'` | `bookings.status` | Sangat tepat. Menjaga integritas siklus hidup transaksi sewa iPhone. | **PASS** |

---

## 3. Pengujian Struktur Tabel & Kesesuaian Tipe Data per Kolom

### 3.1 Tabel: `public.admins` (Manajemen Akun Administrator — 7 Kolom)

| Nama Kolom | Tipe Data PostgreSQL | Nullability | Constraint / Default | Analisis Kesesuaian Tipe Data | Status |
| :--- | :--- | :---: | :--- | :--- | :---: |
| `id` | `text` | `NOT NULL` | `PRIMARY KEY (admins_pkey)` | Tepat untuk menyimpan UUID v4 (36 karakter) dari Prisma ORM. | **PASS** |
| `username` | `text` | `NOT NULL` | `UNIQUE (admins_username_key)` | Tepat. Di PostgreSQL, tipe `text` memiliki performa setara dengan `varchar`. | **PASS** |
| `email` | `text` | `NOT NULL` | `UNIQUE (admins_email_key)` | Tepat untuk alamat email unik administrator. | **PASS** |
| `password` | `text` | `NOT NULL` | — | Tepat untuk menyimpan string hash Bcrypt (60 karakter). | **PASS** |
| `name` | `text` | `NOT NULL` | — | Tepat untuk menyimpan nama lengkap tampilan admin. | **PASS** |
| `"createdAt"` | `timestamp(3) without time zone` | `NOT NULL` | `DEFAULT CURRENT_TIMESTAMP` | Tepat. Presisi milidetik (3 digit) sesuai standar waktu Prisma/Node.js. | **PASS** |
| `"updatedAt"` | `timestamp(3) without time zone` | `NOT NULL` | Diisi otomatis oleh ORM | Tepat untuk mencatat waktu pembaruan terakhir. | **PASS** |

---

### 3.2 Tabel: `public.iphone_models` (Master Katalog Model iPhone — 10 Kolom)

| Nama Kolom | Tipe Data PostgreSQL | Nullability | Constraint / Default | Analisis Kesesuaian Tipe Data | Status |
| :--- | :--- | :---: | :--- | :--- | :---: |
| `id` | `text` | `NOT NULL` | `PRIMARY KEY (iphone_models_pkey)` | Tepat untuk menyimpan UUID unik tiap model iPhone. | **PASS** |
| `name` | `text` | `NOT NULL` | — | Tepat untuk nama model (misal: `'iPhone 16 Pro Max'`). | **PASS** |
| `slug` | `text` | `NOT NULL` | `UNIQUE (iphone_models_slug_key)` | Tepat untuk identifier URL-friendly unik pada endpoint katalog publik. | **PASS** |
| `series` | `text` | `NOT NULL` | — | Tepat untuk kategori seri (misal: `'iPhone 16 Series'`). | **PASS** |
| `storage` | `text` | `NOT NULL` | — | Tepat menggunakan `text` karena memuat satuan kapasitas (`'128GB'`, `'256GB'`). | **PASS** |
| `"pricePerDay"` | `numeric(10,2)` | `NOT NULL` | — | Sangat tepat. Tipe `numeric(10,2)` menjaga presisi nilai mata uang tanpa galat pembulatan float. | **PASS** |
| `description` | `text` | `NULLABLE` | — | Tepat menggunakan `text` & `nullable` karena deskripsi bersifat opsional dan panjang. | **PASS** |
| `"imageUrl"` | `text` | `NULLABLE` | — | Tepat menggunakan `text` & `nullable` untuk menyimpan path/URL gambar model. | **PASS** |
| `"createdAt"` | `timestamp(3) without time zone` | `NOT NULL` | `DEFAULT CURRENT_TIMESTAMP` | Tepat (presisi milidetik). | **PASS** |
| `"updatedAt"` | `timestamp(3) without time zone` | `NOT NULL` | Diisi otomatis oleh ORM | Tepat (presisi milidetik). | **PASS** |

---

### 3.3 Tabel: `public.iphone_units` (Inventaris Unit Fisik iPhone — 9 Kolom)

| Nama Kolom | Tipe Data PostgreSQL | Nullability | Constraint / Default | Analisis Kesesuaian Tipe Data | Status |
| :--- | :--- | :---: | :--- | :--- | :---: |
| `id` | `text` | `NOT NULL` | `PRIMARY KEY (iphone_units_pkey)` | Tepat untuk menyimpan UUID unik tiap perangkat fisik. | **PASS** |
| `"modelId"` | `text` | `NOT NULL` | `FOREIGN KEY -> iphone_models(id)` | Tipe data `text` identik dengan kolom `id` pada tabel referensi `iphone_models`. | **PASS** |
| `"unitCode"` | `text` | `NOT NULL` | `UNIQUE (iphone_units_unitCode_key)` | Tepat untuk kode inventaris unik alfanumerik (misal: `'IP16P-001'`). | **PASS** |
| `imei` | `text` | `NOT NULL` | `UNIQUE (iphone_units_imei_key)` | Sangat tepat menggunakan `text` (bukan integer) karena IMEI 15 digit adalah kode identifikasi. | **PASS** |
| `color` | `text` | `NOT NULL` | — | Tepat untuk menyimpan nama varian warna unit. | **PASS** |
| `"batteryHealth"` | `integer` | `NOT NULL` | — | Tepat menggunakan `integer` untuk nilai bulat persentase kesehatan baterai (`1–100`). | **PASS** |
| `status` | `public."UnitStatus"` | `NOT NULL` | `DEFAULT 'AVAILABLE'` | Sangat tepat menggunakan tipe `ENUM UnitStatus` dengan default `AVAILABLE`. | **PASS** |
| `"createdAt"` | `timestamp(3) without time zone` | `NOT NULL` | `DEFAULT CURRENT_TIMESTAMP` | Tepat (presisi milidetik). | **PASS** |
| `"updatedAt"` | `timestamp(3) without time zone` | `NOT NULL` | Diisi otomatis oleh ORM | Tepat (presisi milidetik). | **PASS** |

---

### 3.4 Tabel: `public.bookings` (Transaksi Penyewaan & Pengembalian — 19 Kolom)

| Nama Kolom | Tipe Data PostgreSQL | Nullability | Constraint / Default | Analisis Kesesuaian Tipe Data | Status |
| :--- | :--- | :---: | :--- | :--- | :---: |
| `id` | `text` | `NOT NULL` | `PRIMARY KEY (bookings_pkey)` | Tepat untuk menyimpan UUID unik transaksi sewa. | **PASS** |
| `"bookingCode"` | `text` | `NOT NULL` | `UNIQUE (bookings_bookingCode_key)` | Tepat untuk nomor invoice unik (format `'INV-YYYYMMDD-XXX'`). | **PASS** |
| `"unitId"` | `text` | `NOT NULL` | `FOREIGN KEY -> iphone_units(id)` | Tipe data `text` identik dengan kolom `id` pada tabel referensi `iphone_units`. | **PASS** |
| `"customerName"` | `text` | `NOT NULL` | — | Tepat untuk menyimpan nama lengkap pelanggan penyewa. | **PASS** |
| `"customerPhone"` | `text` | `NOT NULL` | — | Sangat tepat menggunakan `text` (bukan integer) agar angka `'0'` di awal (`'0812...'`) tidak hilang. | **PASS** |
| `"customerIdentity"` | `text` | `NOT NULL` | — | Tepat menggunakan `text` karena memuat jenis & nomor identitas (`'KTP - 327...'`). | **PASS** |
| `"customerAddress"` | `text` | `NULLABLE` | — | Tepat menggunakan `text` & `nullable` untuk alamat domisili pelanggan. | **PASS** |
| `"startDate"` | `timestamp(3) without time zone` | `NOT NULL` | — | Tepat untuk mencatat tanggal dan waktu mulai sewa. | **PASS** |
| `"endDate"` | `timestamp(3) without time zone` | `NOT NULL` | — | Tepat untuk mencatat batas tanggal dan waktu selesai sewa. | **PASS** |
| `"actualReturnDate"` | `timestamp(3) without time zone` | `NULLABLE` | — | Sangat tepat diset `NULLABLE` karena baru terisi saat unit dikembalikan (`COMPLETED`). | **PASS** |
| `"totalDays"` | `integer` | `NOT NULL` | — | Tepat menggunakan `integer` untuk durasi jumlah hari sewa bulat. | **PASS** |
| `"totalPrice"` | `numeric(10,2)` | `NOT NULL` | — | Sangat tepat menggunakan `numeric(10,2)` untuk akurasi nilai transaksi finansial. | **PASS** |
| `"fineAmount"` | `numeric(10,2)` | `NOT NULL` | `DEFAULT 0` | Sangat tepat menggunakan `numeric(10,2)` dengan nilai default `0`. | **PASS** |
| `status` | `public."BookingStatus"` | `NOT NULL` | `DEFAULT 'BOOKED'` | Sangat tepat menggunakan tipe `ENUM BookingStatus` dengan default `BOOKED`. | **PASS** |
| `"bankName"` | `text` | `NULLABLE` | — | Tepat (opsional) untuk mencatat nama bank pembayaran. | **PASS** |
| `"paymentProofUrl"` | `text` | `NULLABLE` | — | Tepat (opsional) untuk menyimpan URL foto bukti pembayaran. | **PASS** |
| `notes` | `text` | `NULLABLE` | — | Tepat (opsional) untuk catatan kondisi unit atau keterangan tambahan. | **PASS** |
| `"createdAt"` | `timestamp(3) without time zone` | `NOT NULL` | `DEFAULT CURRENT_TIMESTAMP` | Tepat (presisi milidetik). | **PASS** |
| `"updatedAt"` | `timestamp(3) without time zone` | `NOT NULL` | Diisi otomatis oleh ORM | Tepat (presisi milidetik). | **PASS** |

---

## 4. Pengujian Relasi Antar Tabel (`Foreign Key`) & `Unique Index`

| Nama Constraint / Index | Tabel Asal (`Kolom`) | Tabel Referensi / Target | Tipe Data Relasi | Aturan Aksi (*Referential Action*) | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `iphone_units_modelId_fkey` | `iphone_units ("modelId")` | `iphone_models (id)` | `text -> text` (Cocok) | `ON UPDATE CASCADE`, `ON DELETE CASCADE` | **PASS** |
| `bookings_unitId_fkey` | `bookings ("unitId")` | `iphone_units (id)` | `text -> text` (Cocok) | `ON UPDATE CASCADE`, `ON DELETE RESTRICT` | **PASS** |
| `admins_username_key` & `admins_email_key` | `admins (username, email)` | B-Tree Unique Index | `text` | Menjamin keunikan kredensial login admin | **PASS** |
| `iphone_models_slug_key` | `iphone_models (slug)` | B-Tree Unique Index | `text` | Menjamin keunikan slug URL katalog model | **PASS** |
| `iphone_units_unitCode_key` & `iphone_units_imei_key` | `iphone_units ("unitCode", imei)` | B-Tree Unique Index | `text` | Menjamin keunikan kode unit & nomor IMEI di level DB | **PASS** |
| `bookings_bookingCode_key` | `bookings ("bookingCode")` | B-Tree Unique Index | `text` | Menjamin keunikan kode invoice transaksi sewa | **PASS** |

---

## 5. Rincian Hasil Eksekusi 18 Test Case Database (`TC-DBA-001` s.d. `TC-DBA-018`)

| ID | Suite | Test Case | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **TC-DBA-001** | `TS-DBA-001` | Verifikasi konfigurasi skema `public` & encoding `UTF8` | Skema `public` dengan `UTF8` | Skema `public` aktif, `client_encoding = 'UTF8'` pada PostgreSQL 18.6 | **PASS** |
| **TC-DBA-002** | `TS-DBA-001` | Verifikasi tipe `ENUM public."UnitStatus"` | 3 label: `'AVAILABLE'`, `'RENTED'`, `'MAINTENANCE'` | Terdaftar 3 label `ENUM` sesuai siklus inventaris unit | **PASS** |
| **TC-DBA-003** | `TS-DBA-001` | Verifikasi tipe `ENUM public."BookingStatus"` | 5 label siklus hidup booking | Terdaftar `'PENDING_PAYMENT'`, `'BOOKED'`, `'ONGOING'`, `'COMPLETED'`, `'CANCELLED'` | **PASS** |
| **TC-DBA-004** | `TS-DBA-002` | Verifikasi 7 kolom `NOT NULL` & `PRIMARY KEY` pada `admins` | 7 kolom `NOT NULL`, `id` sebagai `admins_pkey` | Seluruh 7 kolom sesuai spesifikasi dan `admins_pkey` aktif | **PASS** |
| **TC-DBA-005** | `TS-DBA-002` | Verifikasi `UNIQUE INDEX` pada `username` dan `email` admin | `admins_username_key` & `admins_email_key` | Kedua B-Tree Unique Index terdaftar dan mencegah duplikasi akun | **PASS** |
| **TC-DBA-006** | `TS-DBA-002` | Verifikasi kolom waktu `"createdAt"` & `"updatedAt"` | `timestamp(3) without time zone NOT NULL` | Presisi 3 digit milidetik dengan `DEFAULT CURRENT_TIMESTAMP` pada `"createdAt"` | **PASS** |
| **TC-DBA-007** | `TS-DBA-003` | Verifikasi 10 kolom identitas & `UNIQUE slug` pada `iphone_models` | `iphone_models_pkey` & `iphone_models_slug_key` | 10 kolom sesuai; `slug` memiliki B-Tree Unique Index | **PASS** |
| **TC-DBA-008** | `TS-DBA-003` | Verifikasi tipe finansial `"pricePerDay"` pada `iphone_models` | `numeric(10,2) NOT NULL` | Menggunakan `numeric(10,2)` sehingga bebas dari galat pembulatan float | **PASS** |
| **TC-DBA-009** | `TS-DBA-003` | Verifikasi kolom opsional `description` & `"imageUrl"` | `text NULLABLE` | Kedua kolom berstatus `NULLABLE` sesuai kebutuhan katalog | **PASS** |
| **TC-DBA-010** | `TS-DBA-004` | Verifikasi tipe `text` & `UNIQUE` pada `"unitCode"` dan `imei` | `text NOT NULL` + `UNIQUE INDEX` | Bertipe `text` dan dilindungi `iphone_units_unitCode_key` & `iphone_units_imei_key` | **PASS** |
| **TC-DBA-011** | `TS-DBA-004` | Verifikasi tipe `integer` pada `"batteryHealth"` | `integer NOT NULL` | Bertipe `integer NOT NULL` untuk nilai persentase baterai bulat (`1–100`) | **PASS** |
| **TC-DBA-012** | `TS-DBA-004` | Verifikasi tipe `ENUM` & default `status` pada `iphone_units` | `public."UnitStatus" DEFAULT 'AVAILABLE'` | Kolom `status` menggunakan `ENUM` dengan nilai bawaan `'AVAILABLE'` | **PASS** |
| **TC-DBA-013** | `TS-DBA-005` | Verifikasi tipe `text` pada `"customerPhone"` & `"customerIdentity"` | `text NOT NULL` (menjaga *leading zero*) | Bertipe `text NOT NULL`, menjaga angka `'0'` di awal nomor telepon (`'0812...'`) | **PASS** |
| **TC-DBA-014** | `TS-DBA-005` | Verifikasi kolom tanggal sewa & `"actualReturnDate"` `NULLABLE` | `"startDate"` & `"endDate"` `NOT NULL`, `"actualReturnDate"` `NULLABLE` | Sesuai spesifikasi; `"actualReturnDate"` bernilai `NULL` hingga sewa selesai | **PASS** |
| **TC-DBA-015** | `TS-DBA-005` | Verifikasi tipe `numeric(10,2)` pada `"totalPrice"` & `"fineAmount"` | `numeric(10,2) NOT NULL`, `"fineAmount" DEFAULT 0` | Kedua kolom finansial menggunakan `numeric(10,2)` dan default denda `0` | **PASS** |
| **TC-DBA-016** | `TS-DBA-006` | Verifikasi FK `iphone_units_modelId_fkey` | `ON UPDATE CASCADE ON DELETE CASCADE` | Relasi `iphone_units("modelId") -> iphone_models(id)` sesuai | **PASS** |
| **TC-DBA-017** | `TS-DBA-006` | Verifikasi FK `bookings_unitId_fkey` | `ON UPDATE CASCADE ON DELETE RESTRICT` | Relasi `bookings("unitId") -> iphone_units(id)` menolak penghapusan unit bertransaksi | **PASS** |
| **TC-DBA-018** | `TS-DBA-006` | Verifikasi 6 B-Tree `UNIQUE INDEX` di seluruh skema | 6 `UNIQUE INDEX` aktif | Seluruh 6 indeks unik terdaftar pada `pg_indexes` | **PASS** |

---

## 6. Kesimpulan Audit Skema & Catatan Korelasi DBA (*DBA Insight*)

:::tip Kesimpulan Audit Skema & Tipe Data (100% PASS)
Berdasarkan hasil pemeriksaan DDL pada berkas dump PostgreSQL 18.6 (`iphone_rental_db`), struktur skema, penamaan tabel, relasi antar tabel (*Foreign Key*), indeks unik, serta pemilihan tipe data untuk seluruh **45 kolom pada 4 tabel** (`admins`, `iphone_models`, `iphone_units`, `bookings`) telah **SESUAI** dengan spesifikasi sistem dan standar praktik terbaik PostgreSQL:
1. **Kolom Finansial** (`"pricePerDay"`, `"totalPrice"`, `"fineAmount"`) telah menggunakan `numeric(10,2)` sehingga bebas dari kesalahan pembulatan desimal.
2. **Kolom Identifier Numerik** (`imei`, `"customerPhone"`, `"customerIdentity"`) telah menggunakan `text` sehingga aman dari pemotongan angka nol di depan (*leading zero*) maupun batasan kapasitas integer.
3. **Kolom Status** (`"UnitStatus"` & `"BookingStatus"`) telah menggunakan tipe `ENUM` native PostgreSQL dengan nilai `DEFAULT` yang tepat.
4. **Kolom Waktu & Opsional** telah menerapkan `timestamp(3)` dan aturan `NOT NULL` / `NULLABLE` secara akurat sesuai alur bisnis penyewaan.
:::

### Catatan Korelasi DBA terhadap Temuan Pengujian Aplikasi (Backend & Frontend)

Hasil audit DBA ini juga memberikan penjelasan teknis mengapa beberapa bug aplikasi terjadi pada pengujian tahap awal:
- **Korelasi dengan `BUG-001` & `BUG-002` (Backend)**: Di level database, constraint `UNIQUE` pada `iphone_units_imei_key` dan `iphone_units_unitCode_key` sebenarnya **sudah terpasang dengan benar**. Duplikasi sempat lolos pada pengujian Backend tahap 1 semata-mata karena kode *controller* melakukan *auto-disambiguate* (mengubah 4 digit akhir IMEI/unitCode) sebelum query `INSERT` dikirim ke PostgreSQL.
- **Korelasi dengan `BUG-003` (Backend) & `BUG-FE-009` (Frontend)**: Di level skema Prisma/PostgreSQL, kolom `"batteryHealth"` didefinisikan sebagai `integer NOT NULL` dan `imei` sebagai `text NOT NULL`, sehingga validasi rentang `1–100` dan format regex `15–18 digit angka` ditangani pada layer aplikasi (yang telah diperbaiki pada tahap *Bug Fix*). Sebagai penguatan berlapis (*Defense-in-Depth*) di masa mendatang, DBA dapat menambahkan `CHECK` constraint opsional di level DDL seperti `CHECK ("batteryHealth" BETWEEN 1 AND 100)` dan `CHECK (imei ~ '^[0-9]{15,18}$')`.
