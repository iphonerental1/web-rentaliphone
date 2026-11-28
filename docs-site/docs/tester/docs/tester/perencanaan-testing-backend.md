---
sidebar_position: 1
title: Perencanaan Testing Backend
description: Dokumen perencanaan pengujian (Test Plan, Test Scenario, dan Test Case) untuk Backend iPhone Rental System.
---

# Perencanaan Testing Backend — iPhone Rental System

Dokumen ini memuat perencanaan pengujian (*Test Plan*), skenario pengujian (*Test Scenario*), serta rancangan kasus uji (*Test Case*) untuk layanan **REST API Backend Sistem Penyewaan iPhone (iPhone Rental System)**.

---

## 1. Informasi Umum & Lingkungan Pengujian (*Test Environment*)

| Parameter | Detail Spesifikasi |
| :--- | :--- |
| **Nama Proyek** | Sistem Penyewaan iPhone (*iPhone Rental System*) |
| **Objek Pengujian** | Backend REST API (`/api/v1/*`) |
| **Peran Penguji** | QA / Tester |
| **Base URL** | `http://localhost:5000` |
| **Runtime & Framework** | Node.js + Express 5 |
| **Database & ORM** | PostgreSQL 18 + Prisma ORM |
| **Autentikasi** | JSON Web Token (JWT `Bearer Token`) |
| **Tools Pengujian** | Postman (API Client) |
| **Total Test Suite** | 7 Modul (*Test Suite*) |
| **Total Test Case** | 60 Kasus Uji (*38 Positive Test, 22 Negative Test*) |

---

## 2. Ruang Lingkup & Strategi Pengujian (*Test Scope & Strategy*)

Pengujian dilakukan menggunakan metode **Black-Box API Testing** terhadap seluruh *endpoint* fungsional backend yang terbagi ke dalam **7 modul utama (*Test Suite*)**:

| ID Modul | Nama Modul (*Test Suite*) | Fokus Pengujian | Jumlah TC | Positive | Negative |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **TS-001** | Authentication (Admin Login & Profile) | Login username/email, validasi kredensial, proteksi JWT `/auth/me`, ubah password | 11 | 4 | 7 |
| **TS-002** | Catalog (Public — Tanpa Auth) | Daftar katalog publik, filter `search`, `series`, `storage`, dan detail via `slug` | 6 | 5 | 1 |
| **TS-003** | iPhone Model (Admin CRUD) | Manajemen katalog model iPhone oleh Admin & proteksi penghapusan model aktif | 10 | 6 | 4 |
| **TS-004** | iPhone Unit (Admin CRUD) | Manajemen inventaris fisik (IMEI, kode unit, *battery health*, status unit) | 12 | 7 | 5 |
| **TS-005** | Booking (Admin CRUD) | Siklus transaksi sewa (`BOOKED` → `ONGOING` → `COMPLETED` / `CANCELLED`) & kalkulasi biaya otomatis | 12 | 9 | 3 |
| **TS-006** | Dashboard & Reports (Admin) | Statistik KPI dashboard, laporan pendapatan JSON, ekspor CSV, dan filter rentang tanggal | 5 | 4 | 1 |
| **TS-007** | File Upload (Admin) | Unggah gambar bukti bayar/unit (`multipart/form-data`), validasi format & ukuran file maksimal 5MB | 4 | 1 | 3 |
| **TOTAL** | **Seluruh Modul Backend** | **Fungsionalitas, Validasi Input, Autentikasi, & Penanganan Error** | **60** | **36** | **24** |

:::info Pendekatan Pengujian
- **Positive Testing**: Memastikan setiap *endpoint* memproses data yang valid dengan status HTTP yang tepat (`200 OK`, `201 Created`) serta mengembalikan struktur JSON atau file yang sesuai spesifikasi.
- **Negative Testing**: Memastikan sistem menolak input tidak valid (`400 Bad Request`), akses tanpa izin (`401 Unauthorized`), referensi tidak ditemukan (`404 Not Found`), dan duplikasi data unik (`409 Conflict`).
:::

---

## 3. Skenario Pengujian (*Test Scenario*)

### TS-001: Authentication (Admin Login & Profile)

| ID Skenario | Deskripsi Skenario | Jenis Test |
| :--- | :--- | :---: |
| **TS-001-01** | Login admin dengan credential valid (username + password) harus berhasil dan mengembalikan token | Positive |
| **TS-001-02** | Login admin dengan password salah harus ditolak dan menghasilkan pesan error yang sesuai | Negative |
| **TS-001-03** | Login admin dengan username yang tidak terdaftar harus ditolak | Negative |
| **TS-001-04** | Login tanpa mengisi username atau password | Negative |
| **TS-001-05** | Login admin menggunakan email (sebagai pengganti username) harus berhasil | Positive |
| **TS-001-06** | Get profile admin yang sudah login (`GET /auth/me`) | Positive |
| **TS-001-07** | Get profile tanpa token harus ditolak (`401`) | Negative |
| **TS-001-08** | Get profile dengan token tidak valid/expired | Negative |
| **TS-001-09** | Ubah password admin dengan data valid | Positive |
| **TS-001-10** | Ubah password dengan `oldPassword` yang salah | Negative |
| **TS-001-11** | Ubah password dengan `newPassword` kurang dari 6 karakter | Negative |

### TS-002: Catalog (Public — Tanpa Auth)

| ID Skenario | Deskripsi Skenario | Jenis Test |
| :--- | :--- | :---: |
| **TS-002-01** | Get daftar catalog iPhone (semua model aktif) tanpa auth | Positive |
| **TS-002-02** | Get catalog dengan filter `search` query | Positive |
| **TS-002-03** | Get catalog dengan filter `series` | Positive |
| **TS-002-04** | Get catalog dengan filter `storage` | Positive |
| **TS-002-05** | Get detail catalog berdasarkan `slug` yang valid | Positive |
| **TS-002-06** | Get detail catalog dengan `slug` yang tidak ditemukan | Negative |

### TS-003: iPhone Model (Admin CRUD)

| ID Skenario | Deskripsi Skenario | Jenis Test |
| :--- | :--- | :---: |
| **TS-003-01** | Get daftar semua iPhone model oleh admin | Positive |
| **TS-003-02** | Get daftar model dengan filter `search` | Positive |
| **TS-003-03** | Get detail model by ID oleh admin | Positive |
| **TS-003-04** | Create model baru oleh admin dengan data lengkap | Positive |
| **TS-003-05** | Create model tanpa field wajib (`name`/`series`/`storage`/`pricePerDay`) | Negative |
| **TS-003-06** | Create model dengan `slug` yang sudah ada (duplikat) | Negative |
| **TS-003-07** | Create model tanpa token (*unauthenticated*) | Negative |
| **TS-003-08** | Update model oleh admin | Positive |
| **TS-003-09** | Delete model oleh admin (ketika tidak ada unit `RENTED`) | Positive |
| **TS-003-10** | Delete model yang masih memiliki unit berstatus `RENTED` | Negative |

### TS-004: iPhone Unit (Admin CRUD)

| ID Skenario | Deskripsi Skenario | Jenis Test |
| :--- | :--- | :---: |
| **TS-004-01** | Get daftar semua unit oleh admin | Positive |
| **TS-004-02** | Get daftar unit dengan filter berdasarkan `modelId` | Positive |
| **TS-004-03** | Get daftar unit dengan filter berdasarkan `status` | Positive |
| **TS-004-04** | Get detail unit by ID (termasuk 5 booking terakhir) | Positive |
| **TS-004-05** | Create unit baru dengan data lengkap dan valid | Positive |
| **TS-004-06** | Create unit dengan `imei` duplikat | Negative |
| **TS-004-07** | Create unit dengan `unitCode` duplikat | Negative |
| **TS-004-08** | Create unit dengan `modelId` yang tidak ada | Negative |
| **TS-004-09** | Create unit dengan `batteryHealth` di luar range `1-100` | Negative |
| **TS-004-10** | Update status unit via `PATCH` | Positive |
| **TS-004-11** | Delete unit yang sedang `RENTED` | Negative |
| **TS-004-12** | Delete unit yang `AVAILABLE` | Positive |

### TS-005: Booking (Admin CRUD)

| ID Skenario | Deskripsi Skenario | Jenis Test |
| :--- | :--- | :---: |
| **TS-005-01** | Create booking dengan data valid (unit `AVAILABLE`) | Positive |
| **TS-005-02** | Create booking dengan unit yang sedang `RENTED` | Negative |
| **TS-005-03** | Create booking dengan `endDate < startDate` | Negative |
| **TS-005-04** | Create booking tanpa field wajib | Negative |
| **TS-005-05** | Get daftar semua booking | Positive |
| **TS-005-06** | Get daftar booking dengan filter `status` | Positive |
| **TS-005-07** | Get detail booking by ID | Positive |
| **TS-005-08** | Update status booking: `BOOKED` → `ONGOING` | Positive |
| **TS-005-09** | Update status booking: `ONGOING` → `COMPLETED` (unit kembali `AVAILABLE`) | Positive |
| **TS-005-10** | Cancel booking (`status` → `CANCELLED`, unit kembali `AVAILABLE`) | Positive |
| **TS-005-11** | Update detail booking (`customerName`, `notes`, dll.) | Positive |
| **TS-005-12** | Verifikasi `totalPrice` & `totalDays` dihitung otomatis | Positive |

### TS-006: Dashboard & Reports (Admin)

| ID Skenario | Deskripsi Skenario | Jenis Test |
| :--- | :--- | :---: |
| **TS-006-01** | Get dashboard stats oleh admin | Positive |
| **TS-006-02** | Get dashboard stats tanpa token (`401`) | Negative |
| **TS-006-03** | Get transaction report (JSON format) | Positive |
| **TS-006-04** | Get transaction report (CSV download) | Positive |
| **TS-006-05** | Get report dengan filter `date range` | Positive |

### TS-007: File Upload (Admin)

| ID Skenario | Deskripsi Skenario | Jenis Test |
| :--- | :--- | :---: |
| **TS-007-01** | Upload image valid (`JPEG`/`PNG`/`WEBP`, `< 5MB`) | Positive |
| **TS-007-02** | Upload file non-image (`PDF`, `DOC`, dll.) | Negative |
| **TS-007-03** | Upload file melebihi batas `5MB` | Negative |
| **TS-007-04** | Upload tanpa menyertakan file | Negative |

---

## 4. Rancangan Kasus Uji (*Test Case Specification*)

Berikut adalah rincian spesifikasi 60 *Test Case* beserta prasyarat (*Pre-Condition*), endpoint/langkah uji (*Test Steps*), data uji (*Test Data*), dan hasil yang diharapkan (*Expected Result*).

### 4.1 TS-001: Authentication (Admin Login & Profile)

| ID | Test Case | Jenis | Pre-Condition | Endpoint / Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TS-001-01** | Login admin credential valid | Positive | Admin terdaftar di DB | `POST /api/v1/auth/login` | `{"username":"admin","password":"admin123"}` | Status `200`, `success: true`, token JWT dikembalikan |
| **TS-001-02** | Login password salah | Negative | Admin terdaftar di DB | `POST /api/v1/auth/login` | `{"username":"admin","password":"wrongpass"}` | Status `401`, `success: false`, pesan error |
| **TS-001-03** | Login username tidak terdaftar | Negative | - | `POST /api/v1/auth/login` | `{"username":"nonexistent_user","password":"admin123"}` | Status `401`, ditolak |
| **TS-001-04** | Login tanpa username/password | Negative | - | `POST /api/v1/auth/login` | `{"username":"","password":""}` | Status `400`, validation error |
| **TS-001-05** | Login menggunakan email | Positive | Admin terdaftar | `POST /api/v1/auth/login` | `{"username":"admin@rentaliphone.com","password":"admin123"}` | Status `200`, token dikembalikan |
| **TS-001-06** | Get profile admin (logged in) | Positive | Sudah login, punya token | `GET /api/v1/auth/me` + `Bearer token` | - | Status `200`, data admin |
| **TS-001-07** | Get profile tanpa token | Negative | - | `GET /api/v1/auth/me` tanpa header `Authorization` | - | Status `401` |
| **TS-001-08** | Get profile token invalid | Negative | - | `GET /api/v1/auth/me` + `Bearer invalid.token.here` | - | Status `401` |
| **TS-001-09** | Ubah password valid | Positive | Sudah login | `PUT /api/v1/auth/password` | `{"oldPassword":"admin123","newPassword":"newpass123"}` | Status `200`, password berubah |
| **TS-001-10** | Ubah password, `oldPassword` salah | Negative | Sudah login | `PUT /api/v1/auth/password` | `{"oldPassword":"wrongold","newPassword":"newpass123"}` | Status `400`, ditolak |
| **TS-001-11** | Ubah password, `newPassword < 6` char | Negative | Sudah login | `PUT /api/v1/auth/password` | `{"oldPassword":"admin123","newPassword":"abc"}` | Status `400`, validation error |

### 4.2 TS-002: Catalog (Public — Tanpa Auth)

| ID | Test Case | Jenis | Pre-Condition | Endpoint / Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TS-002-01** | Get daftar catalog tanpa auth | Positive | Data model ada di DB | `GET /api/v1/catalog` (tanpa token) | - | Status `200`, array data model |
| **TS-002-02** | Get catalog filter `search` | Positive | Data ada | `GET /api/v1/catalog?search=iPhone 16` | `query: iPhone 16` | Status `200`, hasil terfilter |
| **TS-002-03** | Get catalog filter `series` | Positive | Data ada | `GET /api/v1/catalog?series=iPhone 15 Series` | `series: iPhone 15 Series` | Status `200`, hanya series 15 |
| **TS-002-04** | Get catalog filter `storage` | Positive | Data ada | `GET /api/v1/catalog?storage=256GB` | `storage: 256GB` | Status `200`, hanya 256GB |
| **TS-002-05** | Get detail catalog `slug` valid | Positive | Slug ada di DB | `GET /api/v1/catalog/iphone-16-pro-256gb` | `slug: iphone-16-pro-256gb` | Status `200`, detail model |
| **TS-002-06** | Get detail catalog `slug` tidak ada | Negative | - | `GET /api/v1/catalog/nonexistent-slug-xyz` | `slug: nonexistent-slug-xyz` | Status `404` |

### 4.3 TS-003: iPhone Model (Admin CRUD)

| ID | Test Case | Jenis | Pre-Condition | Endpoint / Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TS-003-01** | Get semua model oleh admin | Positive | Login admin | `GET /api/v1/admin/models` | - | Status `200`, array model |
| **TS-003-02** | Get model filter `search` | Positive | Login admin | `GET /api/v1/admin/models?search=Pro` | `search: Pro` | Status `200`, terfilter |
| **TS-003-03** | Get detail model by ID | Positive | Login admin, model ada | `GET /api/v1/admin/models/:id` | `id` dari TS-003-01 | Status `200`, detail model |
| **TS-003-04** | Create model data lengkap | Positive | Login admin | `POST /api/v1/admin/models` | `{"name":"iPhone Test","series":"Test","storage":"512GB","pricePerDay":500000,"slug":"..."}` | Status `201`, model dibuat |
| **TS-003-05** | Create model tanpa field wajib | Negative | Login admin | `POST /api/v1/admin/models` | `{"name":"Iphone PROMAGe"}` (tanpa `series`/`storage`/`price`) | Status `400` |
| **TS-003-06** | Create model `slug` duplikat | Negative | Login admin, slug ada | `POST /api/v1/admin/models` | `slug: iphone-16-pro-256gb` (existing) | Status `409` |
| **TS-003-07** | Create model tanpa token | Negative | Tidak login | `POST /api/v1/admin/models` (tanpa `Authorization`) | - | Status `401` |
| **TS-003-08** | Update model | Positive | Login admin, model ada | `PUT /api/v1/admin/models/:id` | `{"name":"Updated Name","pricePerDay":550000}` | Status `200` |
| **TS-003-09** | Delete model (no `RENTED` units) | Positive | Login admin, model tanpa `RENTED` | `DELETE /api/v1/admin/models/:id` | `id` model test | Status `200` |
| **TS-003-10** | Delete model punya unit `RENTED` | Negative | Model punya unit `RENTED` | `DELETE /api/v1/admin/models/:id` | `id` model dgn unit `RENTED` | Status `400` |

### 4.4 TS-004: iPhone Unit (Admin CRUD)

| ID | Test Case | Jenis | Pre-Condition | Endpoint / Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TS-004-01** | Get semua unit | Positive | Login admin | `GET /api/v1/admin/units` | - | Status `200`, array unit |
| **TS-004-02** | Get unit filter `modelId` | Positive | Login admin | `GET /api/v1/admin/units?modelId=:id` | `modelId` valid | Status `200`, terfilter |
| **TS-004-03** | Get unit filter `status` | Positive | Login admin | `GET /api/v1/admin/units?status=AVAILABLE` | `status: AVAILABLE` | Status `200`, semua `AVAILABLE` |
| **TS-004-04** | Get detail unit by ID | Positive | Login admin | `GET /api/v1/admin/units/:id` | `id` unit valid | Status `200`, include bookings |
| **TS-004-05** | Create unit data lengkap | Positive | Login admin, model ada | `POST /api/v1/admin/units` | `{"modelId":"...","unitCode":"TEST-xxx","imei":"99...","color":"Space Black","batteryHealth":95}` | Status `201` |
| **TS-004-06** | Create unit `IMEI` duplikat | Negative | IMEI sudah ada | `POST /api/v1/admin/units` | `imei: 359012345678901` (existing) | Status `409`, ditolak |
| **TS-004-07** | Create unit `unitCode` duplikat | Negative | `unitCode` sudah ada | `POST /api/v1/admin/units` | `unitCode: IP16-001` (existing) | Status `409`, ditolak |
| **TS-004-08** | Create unit `modelId` tidak ada | Negative | Login admin | `POST /api/v1/admin/units` | `modelId: 00000000-...` (invalid) | Status `404` |
| **TS-004-09** | Create unit `batteryHealth > 100` | Negative | Login admin | `POST /api/v1/admin/units` | `batteryHealth: 150` | Status `400`, ditolak |
| **TS-004-10** | Update status unit `PATCH` | Positive | Login admin, unit ada | `PATCH /api/v1/admin/units/:id/status` | `{"status":"MAINTENANCE"}` | Status `200`, status berubah |
| **TS-004-11** | Delete unit `RENTED` | Negative | Unit status `RENTED` | `DELETE /api/v1/admin/units/:id` | `id` unit `RENTED` | Status `400`, ditolak |
| **TS-004-12** | Delete unit `AVAILABLE` | Positive | Unit `AVAILABLE` | `DELETE /api/v1/admin/units/:id` | `id` unit test | Status `200`, terhapus |

### 4.5 TS-005: Booking (Admin CRUD)

| ID | Test Case | Jenis | Pre-Condition | Endpoint / Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TS-005-01** | Create booking valid | Positive | Unit `AVAILABLE` ada | `POST /api/v1/admin/bookings` | Data customer + `unitId` `AVAILABLE` + `startDate`/`endDate` | Status `201`, booking dibuat, unit → `RENTED` |
| **TS-005-02** | Create booking unit `RENTED` | Negative | Unit sudah `RENTED` | `POST /api/v1/admin/bookings` | `unitId` yang sudah `RENTED` | Status `409` |
| **TS-005-03** | Create booking `endDate < startDate` | Negative | - | `POST /api/v1/admin/bookings` | `endDate` sebelum `startDate` | Status `400` |
| **TS-005-04** | Create booking tanpa field wajib | Negative | - | `POST /api/v1/admin/bookings` | `{"customerName":"..."}` (incomplete) | Status `400` |
| **TS-005-05** | Get semua booking | Positive | Booking ada | `GET /api/v1/admin/bookings` | - | Status `200`, array booking |
| **TS-005-06** | Get booking filter `status` | Positive | Booking ada | `GET /api/v1/admin/bookings?status=BOOKED` | `status: BOOKED` | Status `200`, terfilter |
| **TS-005-07** | Get detail booking by ID | Positive | Booking ada | `GET /api/v1/admin/bookings/:id` | `id` booking valid | Status `200`, detail booking |
| **TS-005-08** | Update status `BOOKED` → `ONGOING` | Positive | Booking `BOOKED` | `PATCH /api/v1/admin/bookings/:id/status` | `{"status":"ONGOING"}` | Status `200`, `ONGOING` |
| **TS-005-09** | Update `ONGOING` → `COMPLETED` | Positive | Booking `ONGOING` | `PATCH /api/v1/admin/bookings/:id/status` | `{"status":"COMPLETED"}` | Status `200`, unit → `AVAILABLE` |
| **TS-005-10** | Cancel booking | Positive | Booking aktif | `PATCH /api/v1/admin/bookings/:id/status` | `{"status":"CANCELLED"}` | Status `200`, unit → `AVAILABLE` |
| **TS-005-11** | Update detail booking | Positive | Booking ada | `PUT /api/v1/admin/bookings/:id` | `{"customerName":"Updated","notes":"..."}` | Status `200` |
| **TS-005-12** | Verifikasi `totalPrice` & `totalDays` auto | Positive | Booking ada | Check booking response | - | `totalDays` & `totalPrice > 0`, calculated |

### 4.6 TS-006: Dashboard & Reports (Admin)

| ID | Test Case | Jenis | Pre-Condition | Endpoint / Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TS-006-01** | Get dashboard stats | Positive | Login admin | `GET /api/v1/admin/dashboard/stats` | - | Status `200`, `revenue` + `units` + `bookings` |
| **TS-006-02** | Get dashboard stats tanpa token | Negative | - | `GET /api/v1/admin/dashboard/stats` (tanpa Auth) | - | Status `401` |
| **TS-006-03** | Get report JSON | Positive | Login admin | `GET /api/v1/admin/reports` | - | Status `200`, JSON `summary` + `transactions` |
| **TS-006-04** | Get report CSV | Positive | Login admin | `GET /api/v1/admin/reports?format=csv` | `format: csv` | Status `200`, CSV file download |
| **TS-006-05** | Get report filter `date range` | Positive | Login admin | `GET /api/v1/admin/reports?startDate=2026-10-01&endDate=2026-10-31` | `date range` | Status `200`, terfilter |

### 4.7 TS-007: File Upload (Admin)

| ID | Test Case | Jenis | Pre-Condition | Endpoint / Test Steps | Test Data | Expected Result |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **TS-007-01** | Upload image valid (`JPEG`) | Positive | Login admin | `POST /api/v1/admin/upload?type=unit` multipart file | `SAMPLE SAJA.jpg` | Status `201`, file info + URL |
| **TS-007-02** | Upload non-image (`PDF`) | Negative | Login admin | `POST /api/v1/admin/upload` multipart file | `test.pdf` / `makalah.docx` | Status `400`, ditolak |
| **TS-007-03** | Upload file `> 5MB` | Negative | Login admin | `POST /api/v1/admin/upload` multipart file | `7MB JPEG` | Status `400`/`413`, ditolak |
| **TS-007-04** | Upload tanpa file | Negative | Login admin | `POST /api/v1/admin/upload` multipart (empty) | `no file` | Status `400` |
