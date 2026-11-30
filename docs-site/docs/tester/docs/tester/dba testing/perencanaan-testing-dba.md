---
sidebar_position: 5
title: Perencanaan Testing Database (DBA)
description: Dokumen perencanaan pengujian skema, struktur tabel, tipe data, constraint, dan integritas referensial database PostgreSQL iPhone Rental System.
---

# Perencanaan Testing Database (DBA) — iPhone Rental System

Dokumen ini memuat perencanaan pengujian (*Database Test Plan*), pemodelan skema (*Entity-Relationship Diagram*), skenario pengujian (*Test Scenario*), serta rancangan kasus uji (*Test Case*) untuk basis data **PostgreSQL 18.6 Sistem Penyewaan iPhone (*iPhone Rental System*)**.

---

## 1. Informasi Umum & Lingkungan Pengujian (*Database Test Environment*)

| Parameter | Detail Spesifikasi |
| :--- | :--- |
| **Nama Proyek** | Sistem Penyewaan iPhone (*iPhone Rental System — iRent Platform*) |
| **Nama Database** | `iphone_rental_db` (Skema: `public`) |
| **DBMS & Encoding** | PostgreSQL 18.6 (`Encoding: UTF8`, `Collation: C.UTF-8`) |
| **ORM & Migration Tool** | Prisma ORM (`schema.prisma` & DDL Dump PostgreSQL) |
| **Peran Penguji** | QA / DBA Tester |
| **Tools Pengujian** | `psql` CLI, pgAdmin 4, `information_schema` & `pg_catalog` DDL Audit |
| **Objek Pengujian** | 4 Tabel Utama (`45 Kolom`), 2 Tipe `ENUM`, 4 `PRIMARY KEY`, 6 `UNIQUE INDEX`, & 2 `FOREIGN KEY` |
| **Total Test Suite** | 6 Skenario Modul (`TS-DBA-001` s.d. `TS-DBA-006`) |
| **Total Test Case** | 18 Kasus Uji Database (`TC-DBA-001` s.d. `TC-DBA-018`) |

---

## 2. Arsitektur Skema & Diagram Relasi Entitas (*ERD*)

Basis data `iphone_rental_db` terdiri atas 4 entitas utama yang saling berelasi untuk mendukung autentikasi administrator, katalog model iPhone, inventaris unit fisik, dan transaksi penyewaan:

```mermaid
erDiagram
    admins {
        text id PK
        text username UK
        text email UK
        text password
        text name
        timestamp createdAt
        timestamp updatedAt
    }

    iphone_models {
        text id PK
        text name
        text slug UK
        text series
        text storage
        numeric pricePerDay
        text description
        text imageUrl
        timestamp createdAt
        timestamp updatedAt
    }

    iphone_units {
        text id PK
        text modelId FK
        text unitCode UK
        text imei UK
        text color
        integer batteryHealth
        UnitStatus status
        timestamp createdAt
        timestamp updatedAt
    }

    bookings {
        text id PK
        text bookingCode UK
        text unitId FK
        text customerName
        text customerPhone
        text customerIdentity
        text customerAddress
        timestamp startDate
        timestamp endDate
        timestamp actualReturnDate
        integer totalDays
        numeric totalPrice
        numeric fineAmount
        BookingStatus status
        text bankName
        text paymentProofUrl
        text notes
        timestamp createdAt
        timestamp updatedAt
    }

    iphone_models ||--o{ iphone_units : "memiliki unit fisik (ON DELETE CASCADE)"
    iphone_units ||--o{ bookings : "disewa dalam transaksi (ON DELETE RESTRICT)"
```

---

## 3. Ruang Lingkup & Strategi Pengujian (*Test Scope & Strategy*)

Pengujian DBA berfokus pada **verifikasi struktural (DDL & Data Type Audit)** serta **verifikasi integritas data (Constraint & Referential Integrity)** yang dibagi ke dalam 6 *Test Suite*:

| ID Skenario | Area Pengujian (*Test Suite*) | Fokus Verifikasi DBA | Jumlah TC |
| :--- | :--- | :--- | :---: |
| **TS-DBA-001** | Konfigurasi Skema & Tipe Data Kustom (`ENUM`) | Verifikasi encoding `UTF8`, skema `public`, serta label nilai pada `UnitStatus` dan `BookingStatus` | 3 |
| **TS-DBA-002** | Struktur & Tipe Data Tabel `public.admins` | Audit 7 kolom akun administrator, presisi waktu `timestamp(3)`, serta keunikan `username` & `email` | 3 |
| **TS-DBA-003** | Struktur & Tipe Data Tabel `public.iphone_models` | Audit 10 kolom katalog model, tipe finansial `numeric(10,2)`, kolom opsional (`NULLABLE`), dan keunikan `slug` | 3 |
| **TS-DBA-004** | Struktur & Tipe Data Tabel `public.iphone_units` | Audit 9 kolom inventaris unit fisik, pemilihan tipe `text` untuk `imei` 15 digit, `integer` untuk `batteryHealth`, dan default `AVAILABLE` | 3 |
| **TS-DBA-005** | Struktur & Tipe Data Tabel `public.bookings` | Audit 19 kolom transaksi sewa, tipe `text` untuk `customerPhone` (*leading zero*), `numeric(10,2)` untuk harga/denda, dan `actualReturnDate` | 3 |
| **TS-DBA-006** | Relasi `FOREIGN KEY` & `UNIQUE INDEX` | Verifikasi aturan aksi `ON DELETE CASCADE` (`iphone_units`), `ON DELETE RESTRICT` (`bookings`), serta 6 B-Tree Unique Index | 3 |
| **TOTAL** | **Seluruh Objek Skema `iphone_rental_db`** | **4 Tabel (45 Kolom), 2 ENUM, 4 PK, 6 Unique Index, 2 FK** | **18** |

---

## 4. Daftar Skenario Pengujian (*Test Scenario*)

| Scenario ID | Objek Database | Deskripsi Skenario Pengujian | Tujuan Pengujian (*Testing Objective*) |
| :--- | :--- | :--- | :--- |
| **TS-DBA-001** | `public` Schema & `ENUM` Types | Verifikasi konfigurasi encoding database serta definisi tipe data kustom `public."UnitStatus"` dan `public."BookingStatus"`. | Memastikan database menggunakan encoding `UTF8` dan tipe `ENUM` membatasi nilai status hanya pada label siklus hidup yang sah. |
| **TS-DBA-002** | Tabel `public.admins` | Verifikasi struktur 7 kolom, tipe data, `NOT NULL` constraint, `PRIMARY KEY`, dan `UNIQUE` index pada tabel `admins`. | Memastikan penyimpanan UUID v4, hash password Bcrypt, serta keunikan `username` dan `email` administrator terjamin di level database. |
| **TS-DBA-003** | Tabel `public.iphone_models` | Verifikasi struktur 10 kolom, ketepatan tipe `numeric(10,2)` pada `"pricePerDay"`, atribut `NULLABLE`, dan keunikan `slug`. | Memastikan tarif sewa harian bebas dari galat pembulatan *floating-point* dan setiap model memiliki `slug` URL yang unik. |
| **TS-DBA-004** | Tabel `public.iphone_units` | Verifikasi struktur 9 kolom, tipe `text` pada `"unitCode"` & `imei`, tipe `integer` pada `"batteryHealth"`, serta default `ENUM` `status`. | Memastikan nomor IMEI 15 digit tersimpan utuh sebagai kode identifikasi unik dan setiap unit baru memiliki status bawaan `'AVAILABLE'`. |
| **TS-DBA-005** | Tabel `public.bookings` | Verifikasi struktur 19 kolom transaksi, tipe `text` pada `"customerPhone"`, tipe `numeric(10,2)` pada `"totalPrice"` & `"fineAmount"`, serta kolom waktu sewa. | Memastikan nomor telepon tidak kehilangan angka `'0'` di depan, perhitungan finansial presisi, dan `"actualReturnDate"` bersifat `NULLABLE` hingga unit dikembalikan. |
| **TS-DBA-006** | `FOREIGN KEY` & `UNIQUE INDEX` | Verifikasi aturan *Referential Integrity* (`CASCADE` vs `RESTRICT`) pada 2 Foreign Key dan keberadaan 6 B-Tree Unique Index. | Memastikan penghapusan model menghapus unit terkait (`CASCADE`), sedangkan unit yang memiliki histori transaksi booking dilindungi dari penghapusan (`RESTRICT`). |

---

## 5. Rancangan Kasus Uji Database (*Test Case Specification*)

### 5.1 TS-DBA-001: Konfigurasi Skema & Tipe Data Kustom (`ENUM`)

| ID | Test Case | Objek Uji | Metode / Query Pemeriksaan | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| **TC-DBA-001** | Verifikasi konfigurasi skema `public` dan pengkodean karakter (`UTF8`) | Database `iphone_rental_db` | `SHOW SERVER_ENCODING;` dan pemeriksaan header DDL dump PostgreSQL 18.6 | Database menggunakan skema `public` dengan `client_encoding = 'UTF8'`. |
| **TC-DBA-002** | Verifikasi definisi dan daftar label tipe `public."UnitStatus"` | `ENUM "UnitStatus"` (`iphone_units.status`) | Query `pg_type` & `pg_enum` untuk `UnitStatus` | Tipe objek `ENUM` terdaftar dengan tepat 3 label: `'AVAILABLE'`, `'RENTED'`, `'MAINTENANCE'`. |
| **TC-DBA-003** | Verifikasi definisi dan daftar label tipe `public."BookingStatus"` | `ENUM "BookingStatus"` (`bookings.status`) | Query `pg_type` & `pg_enum` untuk `BookingStatus` | Tipe objek `ENUM` terdaftar dengan tepat 5 label: `'PENDING_PAYMENT'`, `'BOOKED'`, `'ONGOING'`, `'COMPLETED'`, `'CANCELLED'`. |

### 5.2 TS-DBA-002: Struktur & Tipe Data Tabel `public.admins`

| ID | Test Case | Objek Uji | Metode / Query Pemeriksaan | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| **TC-DBA-004** | Verifikasi jumlah kolom, tipe data `text`, dan `PRIMARY KEY` pada `public.admins` | `admins` (`id`, `username`, `email`, `password`, `name`) | Pemeriksaan DDL `CREATE TABLE public.admins` & `information_schema.columns` | Tabel memiliki 7 kolom `NOT NULL`, dengan `id text` sebagai `PRIMARY KEY (admins_pkey)`. |
| **TC-DBA-005** | Verifikasi constraint `UNIQUE` pada kredensial `username` dan `email` admin | `admins.username`, `admins.email` | Pemeriksaan `pg_indexes` pada tabel `admins` | Terdaftar indeks unik `admins_username_key` dan `admins_email_key` bertipe B-Tree. |
| **TC-DBA-006** | Verifikasi tipe data waktu audit `"createdAt"` dan `"updatedAt"` | `admins."createdAt"`, `admins."updatedAt"` | Pemeriksaan tipe timestamp dan `column_default` | Keduanya bertipe `timestamp(3) without time zone NOT NULL`, dengan `"createdAt"` memiliki `DEFAULT CURRENT_TIMESTAMP`. |

### 5.3 TS-DBA-003: Struktur & Tipe Data Tabel `public.iphone_models`

| ID | Test Case | Objek Uji | Metode / Query Pemeriksaan | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| **TC-DBA-007** | Verifikasi struktur 10 kolom identitas katalog pada `public.iphone_models` | `iphone_models` (`id`, `name`, `slug`, `series`, `storage`) | Pemeriksaan DDL `CREATE TABLE public.iphone_models` | `id` sebagai `PRIMARY KEY (iphone_models_pkey)`, `slug` memiliki `UNIQUE (iphone_models_slug_key)`, dan `storage` bertipe `text` (`'128GB'`, `'256GB'`). |
| **TC-DBA-008** | Verifikasi ketepatan tipe data finansial pada kolom `"pricePerDay"` | `iphone_models."pricePerDay"` | Pemeriksaan `data_type`, `numeric_precision`, `numeric_scale` | Kolom `"pricePerDay"` bertipe `numeric(10,2) NOT NULL` untuk menjaga presisi mata uang tanpa galat pembulatan float. |
| **TC-DBA-009** | Verifikasi aturan `NULLABLE` pada atribut opsional `description` dan `"imageUrl"` | `iphone_models.description`, `iphone_models."imageUrl"` | Pemeriksaan `is_nullable` pada `information_schema.columns` | Kolom `description` dan `"imageUrl"` bertipe `text` dan berstatus `NULLABLE` (opsional). |

### 5.4 TS-DBA-004: Struktur & Tipe Data Tabel `public.iphone_units`

| ID | Test Case | Objek Uji | Metode / Query Pemeriksaan | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| **TC-DBA-010** | Verifikasi pemilihan tipe data `text` dan keunikan pada `"unitCode"` serta `imei` | `iphone_units."unitCode"`, `iphone_units.imei` | Pemeriksaan tipe data kolom & `pg_indexes` pada `iphone_units` | `"unitCode"` dan `imei` bertipe `text NOT NULL` (bukan integer) serta dilindungi `UNIQUE INDEX` (`iphone_units_unitCode_key` & `iphone_units_imei_key`). |
| **TC-DBA-011** | Verifikasi tipe data `integer` pada kolom `"batteryHealth"` | `iphone_units."batteryHealth"` | Pemeriksaan `data_type` pada `iphone_units."batteryHealth"` | Bertipe `integer NOT NULL` untuk menyimpan persentase kesehatan baterai bulat (`1–100`). |
| **TC-DBA-012** | Verifikasi penggunaan tipe `ENUM` dan nilai `DEFAULT` pada kolom `status` unit | `iphone_units.status` | Pemeriksaan `udt_name` dan `column_default` | Bertipe `public."UnitStatus" NOT NULL` dengan nilai `DEFAULT 'AVAILABLE'::public."UnitStatus"`. |

### 5.5 TS-DBA-005: Struktur & Tipe Data Tabel `public.bookings`

| ID | Test Case | Objek Uji | Metode / Query Pemeriksaan | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| **TC-DBA-013** | Verifikasi tipe data `text` pada identitas pelanggan (`"customerPhone"`, `"customerIdentity"`) | `bookings."customerPhone"`, `bookings."customerIdentity"`, `bookings."customerAddress"` | Pemeriksaan DDL `CREATE TABLE public.bookings` | `"customerPhone"` bertipe `text NOT NULL` agar angka `'0'` di awal (`'0812...'`) tidak hilang; `"customerAddress"` bertipe `text NULLABLE`. |
| **TC-DBA-014** | Verifikasi kolom tanggal sewa (`"startDate"`, `"endDate"`, `"actualReturnDate"`) dan `"totalDays"` | `bookings."startDate"`, `"endDate"`, `"actualReturnDate"`, `"totalDays"` | Pemeriksaan `is_nullable` dan `data_type` | `"startDate"` & `"endDate"` bertipe `timestamp(3) NOT NULL`, `"actualReturnDate"` bertipe `timestamp(3) NULLABLE`, dan `"totalDays"` bertipe `integer NOT NULL`. |
| **TC-DBA-015** | Verifikasi tipe data finansial (`"totalPrice"`, `"fineAmount"`) dan status booking | `bookings."totalPrice"`, `"fineAmount"`, `status` | Pemeriksaan `numeric(10,2)` dan default value | `"totalPrice"` bertipe `numeric(10,2) NOT NULL`, `"fineAmount"` bertipe `numeric(10,2) NOT NULL DEFAULT 0`, dan `status` bertipe `public."BookingStatus" DEFAULT 'BOOKED'`. |

### 5.6 TS-DBA-006: Relasi `FOREIGN KEY` & `UNIQUE INDEX`

| ID | Test Case | Objek Uji | Metode / Query Pemeriksaan | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| **TC-DBA-016** | Verifikasi relasi Foreign Key `iphone_units_modelId_fkey` (`iphone_units` → `iphone_models`) | `iphone_units ("modelId")` → `iphone_models (id)` | Pemeriksaan `ALTER TABLE ... ADD CONSTRAINT iphone_units_modelId_fkey` | Tipe data cocok (`text -> text`) dengan aturan aksi `ON UPDATE CASCADE ON DELETE CASCADE`. |
| **TC-DBA-017** | Verifikasi relasi Foreign Key `bookings_unitId_fkey` (`bookings` → `iphone_units`) | `bookings ("unitId")` → `iphone_units (id)` | Pemeriksaan `ALTER TABLE ... ADD CONSTRAINT bookings_unitId_fkey` | Tipe data cocok (`text -> text`) dengan aturan aksi `ON UPDATE CASCADE ON DELETE RESTRICT`. |
| **TC-DBA-018** | Verifikasi kelengkapan 6 B-Tree `UNIQUE INDEX` di seluruh tabel | Seluruh `UNIQUE INDEX` pada skema `public` | Pemeriksaan `CREATE UNIQUE INDEX` pada DDL dump | Terdaftar 6 indeks unik: `admins_username_key`, `admins_email_key`, `iphone_models_slug_key`, `iphone_units_unitCode_key`, `iphone_units_imei_key`, dan `bookings_bookingCode_key`. |
