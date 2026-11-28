---
sidebar_position: 2
title: Hasil Testing Backend
description: Laporan hasil eksekusi pengujian (Test Execution Report), Bug Report, Root Cause Analysis, dan hasil Re-testing pasca perbaikan bug pada Backend iPhone Rental System.
---

# Hasil Testing Backend — iPhone Rental System

Dokumen ini memuat laporan hasil eksekusi pengujian (*Test Execution Report*), analisis temuan bug (*Bug Report & Root Cause Analysis*), serta hasil pengujian ulang pasca perbaikan (*Post-Bug Fix Re-Testing*) pada layanan **Backend iPhone Rental System**.

---

## 1. Ringkasan Eksekusi Pengujian (*Executive Summary*)

Pengujian dilakukan dalam **dua tahap siklus pengujian**:
1. **Tahap 1 — Initial Test Execution (28–29 Oktober 2026)**: Pengujian awal terhadap 60 *Test Case*, menghasilkan **55 PASS (91.67%)** dan **5 FAIL (8.33%)**.
2. **Tahap 2 — Post-Bug Fix Re-Testing (7 November 2026)**: Pengujian ulang setelah kelima bug diperbaiki pada sisi kode backend, menghasilkan **60 PASS (100%)** dan **0 FAIL (0%)**.

| Metrik Pengujian | Tahap 1 (Initial Test) | Tahap 2 (Post-Bug Fix) |
| :--- | :--- | :--- |
| **Tanggal Eksekusi** | 28–29 Oktober 2026 | 7 November 2026 |
| **Environment** | `localhost:5000` · Node.js + Express 5 · PostgreSQL 18 · Prisma ORM | `localhost:5000` · Node.js + Express 5 · PostgreSQL 18 · Prisma ORM |
| **Tools Pengujian** | Postman (API Client) | Postman (API Client) |
| **Total Test Cases** | 60 | 60 |
| **Jumlah PASS** | **55** | **60** |
| **Jumlah FAIL** | **5** (`BUG-001` s.d. `BUG-005`) | **0** |
| **Pass Rate** | **91.67%** | **100.00%** |

---

## 2. Rekapitulasi Hasil per Modul (*Test Suite Summary*)

### 2.1 Hasil Pengujian Tahap 1 (*Before Bug Fix*)

| Test Suite | Total TC | PASS | FAIL | Pass Rate | Defect ID |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **TS-001**: Authentication (Admin Login & Profile) | 11 | 11 | 0 | 100% | - |
| **TS-002**: Catalog (Public — Tanpa Auth) | 6 | 6 | 0 | 100% | - |
| **TS-003**: iPhone Model (Admin CRUD) | 10 | 10 | 0 | 100% | - |
| **TS-004**: iPhone Unit (Admin CRUD) | 12 | 9 | 3 | 75% | `BUG-001`, `BUG-002`, `BUG-003` |
| **TS-005**: Booking (Admin CRUD) | 12 | 12 | 0 | 100% | - |
| **TS-006**: Dashboard & Reports (Admin) | 5 | 5 | 0 | 100% | - |
| **TS-007**: File Upload (Admin) | 4 | 2 | 2 | 50% | `BUG-004`, `BUG-005` |
| **TOTAL** | **60** | **55** | **5** | **91.67%** | **5 Bug Teridentifikasi** |

### 2.2 Hasil Pengujian Tahap 2 (*After Bug Fix*)

| Test Suite | Total TC | PASS | FAIL | Pass Rate | Status Akhir |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **TS-001**: Authentication (Admin Login & Profile) | 11 | 11 | 0 | 100% | Verified |
| **TS-002**: Catalog (Public — Tanpa Auth) | 6 | 6 | 0 | 100% | Verified |
| **TS-003**: iPhone Model (Admin CRUD) | 10 | 10 | 0 | 100% | Verified |
| **TS-004**: iPhone Unit (Admin CRUD) | 12 | 12 | 0 | 100% | Fixed & Verified |
| **TS-005**: Booking (Admin CRUD) | 12 | 12 | 0 | 100% | Verified |
| **TS-006**: Dashboard & Reports (Admin) | 5 | 5 | 0 | 100% | Verified |
| **TS-007**: File Upload (Admin) | 4 | 4 | 0 | 100% | Fixed & Verified |
| **TOTAL** | **60** | **60** | **0** | **100%** | **All Passed** |

:::tip Kesimpulan Akhir Pengujian
Pada pengujian tahap awal ditemukan **5 temuan bug** yang tersebar pada modul **TS-004 (iPhone Unit)** dan **TS-007 (File Upload)**. Setelah dilakukan perbaikan kode (*Bug Fix*) dan pengujian ulang (*Re-testing*), **seluruh 60 dari 60 Test Case dinyatakan PASS (100%)**.
:::

---

## 3. Rincian Hasil Eksekusi Seluruh Test Case (*Test Evidence*)

### 3.1 TS-001: Authentication (Admin Login & Profile)

| ID | Test Case | Jenis | Expected Result | Actual Result | Status | Catatan |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- |
| **TS-001-01** | Login admin credential valid | Positive | Status `200`, `success: true`, token JWT dikembalikan | Status `200`, `success: true`, token JWT valid dikembalikan | **PASS** | Hasil sesuai expected result. |
| **TS-001-02** | Login password salah | Negative | Status `401`, `success: false`, pesan error | Status `401`, `"Kredensial tidak valid. Periksa kembali username/password."` | **PASS** | Hasil sesuai expected result. |
| **TS-001-03** | Login username tidak terdaftar | Negative | Status `401`, ditolak | Status `401`, `"Kredensial tidak valid."` | **PASS** | Hasil sesuai expected result. |
| **TS-001-04** | Login tanpa username/password | Negative | Status `400`, validation error | Status `400`, `"Username atau email dan password wajib diisi."` | **PASS** | Hasil sesuai expected result. |
| **TS-001-05** | Login menggunakan email | Positive | Status `200`, token dikembalikan | Status `200`, token JWT valid | **PASS** | Hasil sesuai expected result. |
| **TS-001-06** | Get profile admin (logged in) | Positive | Status `200`, data admin | Status `200`, data admin (`id`, `username`, `email`, `name`) | **PASS** | Menggunakan token JWT hasil login admin. |
| **TS-001-07** | Get profile tanpa token | Negative | Status `401` | Status `401`, `"Akses ditolak. Token autentikasi tidak ditemukan."` | **PASS** | Hasil sesuai expected result. |
| **TS-001-08** | Get profile token invalid | Negative | Status `401` | Status `401`, `"Token tidak valid atau telah dimodifikasi."` | **PASS** | Hasil sesuai expected result. |
| **TS-001-09** | Ubah password valid | Positive | Status `200`, password berubah | Status `200`, `"Password berhasil diperbarui."` | **PASS** | Hasil sesuai expected result. |
| **TS-001-10** | Ubah password, `oldPassword` salah | Negative | Status `400`, ditolak | Status `400`, `"Password lama yang Anda masukkan salah."` | **PASS** | Hasil sesuai expected result. |
| **TS-001-11** | Ubah password, `newPassword < 6` char | Negative | Status `400`, validation error | Status `400`, `"Password baru minimal 6 karakter."` | **PASS** | Hasil sesuai expected result. |

### 3.2 TS-002: Catalog (Public — Tanpa Auth)

| ID | Test Case | Jenis | Expected Result | Actual Result | Status | Catatan |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- |
| **TS-002-01** | Get daftar catalog tanpa auth | Positive | Status `200`, array data model | Status `200`, 10 model dikembalikan | **PASS** | Hasil sesuai expected result. |
| **TS-002-02** | Get catalog filter `search` | Positive | Status `200`, hasil terfilter | Status `200`, result terfilter sesuai keyword | **PASS** | Hasil sesuai expected result. |
| **TS-002-03** | Get catalog filter `series` | Positive | Status `200`, hanya series 15 | Status `200`, semua result seri 15 | **PASS** | Hasil sesuai expected result. |
| **TS-002-04** | Get catalog filter `storage` | Positive | Status `200`, hanya 256GB | Status `200`, semua result 256GB | **PASS** | Hasil sesuai expected result. |
| **TS-002-05** | Get detail catalog `slug` valid | Positive | Status `200`, detail model | Status `200`, data detail dengan `units` | **PASS** | Hasil sesuai expected result. |
| **TS-002-06** | Get detail catalog `slug` tidak ada | Negative | Status `404` | Status `404`, `"Model iPhone dengan slug 'nonexistent-slug-xyz' tidak ditemukan."` | **PASS** | Hasil sesuai expected result. |

### 3.3 TS-003: iPhone Model (Admin CRUD)

| ID | Test Case | Jenis | Expected Result | Actual Result | Status | Catatan |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- |
| **TS-003-01** | Get semua model oleh admin | Positive | Status `200`, array model | Status `200`, 10+ model | **PASS** | Hasil sesuai expected result. |
| **TS-003-02** | Get model filter `search` | Positive | Status `200`, terfilter | Status `200`, hasil terfilter | **PASS** | Hasil sesuai expected result. |
| **TS-003-03** | Get detail model by ID | Positive | Status `200`, detail model | Status `200`, model dengan `units` | **PASS** | ID model diambil dari response TS-003-01. |
| **TS-003-04** | Create model data lengkap | Positive | Status `201`, model dibuat | Status `201`, model baru dibuat | **PASS** | Hasil sesuai expected result. |
| **TS-003-05** | Create model tanpa field wajib | Negative | Status `400` | Status `400`, `"Field name, series, storage, dan pricePerDay wajib diisi."` | **PASS** | Hasil sesuai expected result. |
| **TS-003-06** | Create model `slug` duplikat | Negative | Status `409` | Status `409`, `"Model dengan slug '...' sudah terdaftar."` | **PASS** | Hasil sesuai expected result. |
| **TS-003-07** | Create model tanpa token | Negative | Status `401` | Status `401`, `"Akses ditolak."` | **PASS** | Hasil sesuai expected result. |
| **TS-003-08** | Update model | Positive | Status `200` | Status `200`, data terupdate | **PASS** | Hasil sesuai expected result. |
| **TS-003-09** | Delete model (no `RENTED` units) | Positive | Status `200` | Status `200`, model terhapus | **PASS** | Hasil sesuai expected result. |
| **TS-003-10** | Delete model punya unit `RENTED` | Negative | Status `400` | Status `400`, `"Tidak dapat menghapus... unit berstatus RENTED."` | **PASS** | Hasil sesuai expected result. |

### 3.4 TS-004: iPhone Unit (Admin CRUD)

| ID | Test Case | Jenis | Expected Result | Actual Result (Tahap 1) | Status Awal | Actual Result (Pasca Bug Fix) | Status Akhir |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- | :---: |
| **TS-004-01** | Get semua unit | Positive | Status `200`, array unit | Status `200`, 15+ units | **PASS** | Status `200`, 15+ units | **PASS** |
| **TS-004-02** | Get unit filter `modelId` | Positive | Status `200`, terfilter | Status `200`, units terfilter | **PASS** | Status `200`, units terfilter | **PASS** |
| **TS-004-03** | Get unit filter `status` | Positive | Status `200`, semua `AVAILABLE` | Status `200`, semua `AVAILABLE` | **PASS** | Status `200`, semua `AVAILABLE` | **PASS** |
| **TS-004-04** | Get detail unit by ID | Positive | Status `200`, include bookings | Status `200`, data + 5 booking terakhir | **PASS** | Status `200`, data + 5 booking terakhir | **PASS** |
| **TS-004-05** | Create unit data lengkap | Positive | Status `201` | Status `201`, unit dibuat | **PASS** | Status `201`, unit dibuat | **PASS** |
| **TS-004-06** | Create unit `IMEI` duplikat | Negative | Status `409`, ditolak | Status `201`, diterima (*auto-disambiguated*) | **FAIL** (`BUG-001`) | Status `409`, `"IMEI '358912345678901' sudah digunakan oleh unit lain"` | **PASS** |
| **TS-004-07** | Create unit `unitCode` duplikat | Negative | Status `409`, ditolak | Status `201`, diterima (*auto-disambiguated*) | **FAIL** (`BUG-002`) | Status `409`, `"Kode unit sudah digunakan."` | **PASS** |
| **TS-004-08** | Create unit `modelId` tidak ada | Negative | Status `404` | Status `404`, `"Model iPhone referensi tidak ditemukan."` | **PASS** | Status `404`, `"Model iPhone referensi tidak ditemukan."` | **PASS** |
| **TS-004-09** | Create unit `batteryHealth > 100` | Negative | Status `400`, ditolak | Status `201`, *auto-correct* ke `100` | **FAIL** (`BUG-003`) | Status `400`, `"Battery health harus angka 1 - 100."` | **PASS** |
| **TS-004-10** | Update status unit `PATCH` | Positive | Status `200`, status berubah | Status `200`, `MAINTENANCE` | **PASS** | Status `200`, `MAINTENANCE` | **PASS** |
| **TS-004-11** | Delete unit `RENTED` | Negative | Status `400`, ditolak | Status `400`, `"Unit sedang dalam masa sewa aktif (RENTED)."` | **PASS** | Status `400`, `"Unit sedang dalam masa sewa aktif (RENTED)."` | **PASS** |
| **TS-004-12** | Delete unit `AVAILABLE` | Positive | Status `200`, terhapus | Status `200`, unit terhapus | **PASS** | Status `200`, unit terhapus | **PASS** |

### 3.5 TS-005: Booking (Admin CRUD)

| ID | Test Case | Jenis | Expected Result | Actual Result | Status | Catatan |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- |
| **TS-005-01** | Create booking valid | Positive | Status `201`, booking dibuat, unit → `RENTED` | Status `201`, booking + unit `RENTED` | **PASS** | Status unit berubah otomatis menjadi `RENTED` setelah booking dibuat. |
| **TS-005-02** | Create booking unit `RENTED` | Negative | Status `409` | Status `409`, `"Unit sedang tidak tersedia"` | **PASS** | Hasil sesuai expected result. |
| **TS-005-03** | Create booking `endDate < startDate` | Negative | Status `400` | Status `400`, `"endDate tidak boleh lebih awal dari startDate"` | **PASS** | Hasil sesuai expected result. |
| **TS-005-04** | Create booking tanpa field wajib | Negative | Status `400` | Status `400`, field wajib diisi | **PASS** | Hasil sesuai expected result. |
| **TS-005-05** | Get semua booking | Positive | Status `200`, array booking | Status `200`, 12 bookings | **PASS** | Hasil sesuai expected result. |
| **TS-005-06** | Get booking filter `status` | Positive | Status `200`, terfilter | Status `200`, semua `BOOKED` | **PASS** | Hasil sesuai expected result. |
| **TS-005-07** | Get detail booking by ID | Positive | Status `200`, detail booking | Status `200`, lengkap + `unit` + `model` | **PASS** | Hasil sesuai expected result. |
| **TS-005-08** | Update status `BOOKED` → `ONGOING` | Positive | Status `200`, `ONGOING` | Status `200`, status `ONGOING` | **PASS** | Hasil sesuai expected result. |
| **TS-005-09** | Update `ONGOING` → `COMPLETED` | Positive | Status `200`, unit → `AVAILABLE` | Status `200`, `COMPLETED` + unit `AVAILABLE` | **PASS** | Status unit kembali `AVAILABLE` setelah booking `COMPLETED`. |
| **TS-005-10** | Cancel booking | Positive | Status `200`, unit → `AVAILABLE` | Status `200`, `CANCELLED` + unit `AVAILABLE` | **PASS** | Status unit kembali `AVAILABLE` setelah booking `CANCELLED`. |
| **TS-005-11** | Update detail booking | Positive | Status `200` | Status `200`, data terupdate | **PASS** | Hasil sesuai expected result. |
| **TS-005-12** | Verifikasi `totalPrice` & `totalDays` auto | Positive | `totalDays` & `totalPrice > 0`, calculated | `totalDays`: valid, `totalPrice`: valid | **PASS** | Hasil sesuai expected result. |

### 3.6 TS-006: Dashboard & Reports (Admin)

| ID | Test Case | Jenis | Expected Result | Actual Result | Status | Catatan |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- |
| **TS-006-01** | Get dashboard stats | Positive | Status `200`, `revenue` + `units` + `bookings` | Status `200`, lengkap (`revenue`, `units`, `bookingsSummary`, `recentBookings`) | **PASS** | Hasil sesuai expected result. |
| **TS-006-02** | Get dashboard stats tanpa token | Negative | Status `401` | Status `401` | **PASS** | Hasil sesuai expected result. |
| **TS-006-03** | Get report JSON | Positive | Status `200`, JSON `summary` + `transactions` | Status `200`, `summary` + `modelBreakdown` + `transactions` | **PASS** | Hasil sesuai expected result. |
| **TS-006-04** | Get report CSV | Positive | Status `200`, CSV file download | Status `200`, `Content-Type: text/csv`, data valid | **PASS** | File CSV berhasil diunduh, `Content-Type: text/csv`. |
| **TS-006-05** | Get report filter `date range` | Positive | Status `200`, terfilter | Status `200`, data terfilter | **PASS** | Hasil sesuai expected result. |

### 3.7 TS-007: File Upload (Admin)

| ID | Test Case | Jenis | Expected Result | Actual Result (Tahap 1) | Status Awal | Actual Result (Pasca Bug Fix) | Status Akhir |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- | :---: |
| **TS-007-01** | Upload image valid (`JPEG`) | Positive | Status `201`, file info + URL | Status `201`, `filename` + `url` + `size` | **PASS** | Status `201`, `filename` + `url` + `size` | **PASS** |
| **TS-007-02** | Upload non-image (`PDF`/`DOCX`) | Negative | Status `400`, ditolak | Status `500`, `Internal Server Error` + stack trace | **FAIL** (`BUG-004`) | Status `400`, `"Format file tidak didukung! Hanya gambar JPEG, JPG, PNG, dan WEBP yang diperbolehkan."` | **PASS** |
| **TS-007-03** | Upload file `> 5MB` | Negative | Status `400`/`413`, ditolak | Status `400`, `"Ukuran file terlalu besar. Maksimum 5MB."` | **PASS** | Status `400`, `"Ukuran file terlalu besar. Maksimum 5MB."` | **PASS** |
| **TS-007-04** | Upload tanpa file | Negative | Status `400` | Status `500`, `Internal Server Error` (`"Unexpected end of form"`) | **FAIL** (`BUG-005`) | Status `400`, `"Tidak ada file gambar yang diunggah."` | **PASS** |

---

## 4. Laporan Bug & Analisis Akar Masalah (*Bug Report & Root Cause Analysis*)

Berikut adalah daftar 5 bug yang ditemukan pada pengujian Tahap 1 beserta analisis kode penyebab (*Root Cause Analysis*) dan perbaikan (*Fix*) yang diterapkan hingga lulus pengujian Tahap 2.

| Bug ID | Ref TC | Module | Endpoint | Severity | Priority | Deskripsi Singkat | Status Akhir |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- | :---: |
| **BUG-001** | **TS-004-06** | Unit Create | `POST /api/v1/admin/units` | High | High | IMEI duplikat diterima (Status `201`, *auto-disambiguated*), seharusnya ditolak (`409`) | **Resolved** |
| **BUG-002** | **TS-004-07** | Unit Create | `POST /api/v1/admin/units` | High | High | `unitCode` duplikat diterima (Status `201`, *auto-disambiguated*), seharusnya ditolak (`409`) | **Resolved** |
| **BUG-003** | **TS-004-09** | Unit Create | `POST /api/v1/admin/units` | Medium | Medium | `batteryHealth > 100` diterima (Status `201`, *auto-correct* ke `100`), seharusnya ditolak (`400`) | **Resolved** |
| **BUG-004** | **TS-007-02** | File Upload | `POST /api/v1/admin/upload` | Medium | Medium | Upload file non-image (`PDF`/`DOCX`) mengembalikan Status `500 ISE`, seharusnya Status `400` | **Resolved** |
| **BUG-005** | **TS-007-04** | File Upload | `POST /api/v1/admin/upload` | Medium | Medium | Upload tanpa file mengembalikan Status `500 ISE` (`Unexpected end of form`), seharusnya `400` | **Resolved** |

---

### 4.1 BUG-001: IMEI Duplikat Diterima Tanpa Error (*Auto-Disambiguated*)

- **Test Case Ref**: `TS-004-06` (Create unit IMEI duplikat)
- **Severity / Priority**: High / High
- **Endpoint**: `POST /api/v1/admin/units`
- **Pre-Condition**: Nomor IMEI `358912345678901` sudah terdaftar sebelumnya di database.

#### Steps to Reproduce
1. Login sebagai admin untuk mendapatkan token JWT.
2. Kirim request `POST /api/v1/admin/units` dengan payload JSON berikut:

```json
{
  "modelId": "{{modelId}}",
  "unitCode": "IP20P-001",
  "imei": "358912345678901",
  "color": "MERAH MERONA",
  "batteryHealth": 100,
  "status": "AVAILABLE"
}
```

#### Expected vs Actual Result (Tahap 1)
- **Expected Result**: Status `409 Conflict`, request ditolak dengan pesan `"IMEI sudah digunakan oleh unit lain."` dan unit baru tidak dibuat.
- **Actual Result (Tahap 1)**: Status `201 Created`, server mengubah 4 digit terakhir IMEI secara otomatis menjadi `358912345677631` dan menyimpan unit baru:

```json
{
  "success": true,
  "message": "Unit fisik iPhone berhasil ditambahkan.",
  "data": {
    "id": "e5d4915a-9943-44b0-9148-3a4dd9a93492",
    "modelId": "2c1dbd1a-dfa1-49b1-a28f-686c6c502aab",
    "unitCode": "IP20P-001-6716",
    "imei": "358912345677631",
    "color": "MERAH MERONA",
    "batteryHealth": 100,
    "status": "AVAILABLE"
  }
}
```

#### Root Cause Analysis & Perbaikan
Pada file `src/controllers/iphoneUnitController.js` (baris 185–190), ketika IMEI duplikat ditemukan, server memodifikasi 4 digit terakhir IMEI secara diam-diam alih-alih mengembalikan error `409`:

```javascript
// Kode Bermasalah (Before Fix)
const existingImei = await prisma.iphoneUnit.findUnique({
  where: { imei: finalImei },
});
if (existingImei) {
  finalImei = `${finalImei.slice(0, 11)}${Math.floor(1000 + Math.random() * 9000)}`;
  // ^ BUG: Seharusnya return error 409, bukan auto-modify
}
```

```javascript
// Perbaikan (After Fix)
if (existingImei) {
  return errorResponse(res, `IMEI '${finalImei}' sudah digunakan oleh unit lain.`, 409);
}
```

---

### 4.2 BUG-002: Unit Code Duplikat Diterima Tanpa Error (*Auto-Disambiguated*)

- **Test Case Ref**: `TS-004-07` (Create unit `unitCode` duplikat)
- **Severity / Priority**: High / High
- **Endpoint**: `POST /api/v1/admin/units`
- **Pre-Condition**: `unitCode` (`IP16P-001`) sudah terdaftar di database.

#### Steps to Reproduce
1. Login sebagai admin.
2. Kirim request `POST /api/v1/admin/units` dengan `unitCode` yang sudah ada:

```json
{
  "modelId": "{{modelId}}",
  "unitCode": "IP16P-001",
  "imei": "358912345679999",
  "color": "Desert Blue",
  "batteryHealth": 96,
  "status": "AVAILABLE"
}
```

#### Expected vs Actual Result (Tahap 1)
- **Expected Result**: Status `409 Conflict`, request ditolak dengan pesan `"Kode unit sudah digunakan."`.
- **Actual Result (Tahap 1)**: Status `201 Created`, server menambahkan suffix angka acak pada `unitCode` menjadi `IP16P-001-1326`:

```json
{
  "success": true,
  "message": "Unit fisik iPhone berhasil ditambahkan.",
  "data": {
    "id": "f456250d-1dad-4165-9178-18719d30d86a",
    "modelId": "2c1dbd1a-dfa1-49b1-a28f-686c6c502aab",
    "unitCode": "IP16P-001-1326",
    "imei": "358912345679999",
    "color": "Desert Blue",
    "batteryHealth": 96,
    "status": "AVAILABLE"
  }
}
```

#### Root Cause Analysis & Perbaikan
Pada file `src/controllers/iphoneUnitController.js` (baris 178–183), pengecekan `unitCode` duplikat memodifikasi kode dengan menambahkan 4 digit timestamp terakhir:

```javascript
// Kode Bermasalah (Before Fix)
const existingUnitCode = await prisma.iphoneUnit.findUnique({
  where: { unitCode: finalUnitCode },
});
if (existingUnitCode) {
  finalUnitCode = `${finalUnitCode}-${Date.now().toString().slice(-4)}`;
  // ^ BUG: Seharusnya return error 409
}
```

```javascript
// Perbaikan (After Fix)
if (existingUnitCode) {
  return errorResponse(res, `Kode unit '${finalUnitCode}' sudah digunakan.`, 409);
}
```

---

### 4.3 BUG-003: Battery Health di Luar Range 1–100 Diterima (*Auto-Corrected ke 100*)

- **Test Case Ref**: `TS-004-09` (Create unit `batteryHealth > 100`)
- **Severity / Priority**: Medium / Medium
- **Endpoint**: `POST /api/v1/admin/units`

#### Steps to Reproduce
1. Login sebagai admin.
2. Kirim request `POST /api/v1/admin/units` dengan nilai `batteryHealth: 150`:

```json
{
  "modelId": "{{modelId}}",
  "unitCode": "IP16P-001",
  "imei": "358912345678901",
  "color": "Desert Titanium",
  "batteryHealth": 150,
  "status": "AVAILABLE"
}
```

#### Expected vs Actual Result (Tahap 1)
- **Expected Result**: Status `400 Bad Request`, request ditolak dengan pesan `"Battery health harus angka 1 - 100."`.
- **Actual Result (Tahap 1)**: Status `201 Created`, server mengubah nilai `batteryHealth` dari `150` menjadi `100` secara otomatis tanpa pesan error.

#### Root Cause Analysis & Perbaikan
Pada file `src/controllers/iphoneUnitController.js` (baris 194–195), nilai di luar rentang `1–100` langsung di-*fallback* ke `100` tanpa melempar error validasi (berbeda dengan endpoint `PUT` update unit yang sudah mengembalikan `400`):

```javascript
// Kode Bermasalah (Before Fix)
const bh = batteryHealth !== undefined ? parseInt(batteryHealth, 10) : 100;
const finalBatteryHealth = isNaN(bh) || bh < 1 || bh > 100 ? 100 : bh;
// ^ BUG: Nilai invalid di-auto-correct ke 100 alih-alih return error 400
```

```javascript
// Perbaikan (After Fix)
const bh = batteryHealth !== undefined ? parseInt(batteryHealth, 10) : 100;
if (isNaN(bh) || bh < 1 || bh > 100) {
  return errorResponse(res, 'Battery health harus angka 1 - 100.', 400);
}
```

---

### 4.4 BUG-004: Upload File Non-Image (`PDF`/`DOCX`) Mengembalikan Status 500 (*Internal Server Error*)

- **Test Case Ref**: `TS-007-02` (Upload non-image `PDF`/`DOCX`)
- **Severity / Priority**: Medium / Medium
- **Endpoint**: `POST /api/v1/admin/upload`

#### Steps to Reproduce
1. Login sebagai admin.
2. Kirim request `POST /api/v1/admin/upload?type=payments` dengan `multipart/form-data`.
3. Lampirkan file dokumen non-gambar pada key `file` (misal: `test.pdf` atau `makalah.docx`).

#### Expected vs Actual Result (Tahap 1)
- **Expected Result**: Status `400 Bad Request` dengan pesan `"Format file tidak didukung! Hanya gambar JPEG, JPG, PNG, dan WEBP yang diperbolehkan."` tanpa membocorkan stack trace server.
- **Actual Result (Tahap 1)**: Status `500 Internal Server Error` disertai stack trace internal direktori server:

```json
{
  "success": false,
  "message": "Format file tidak didukung! Hanya gambar JPEG, JPG, PNG, dan WEBP yang diperbolehkan.",
  "errors": "Error: Format file tidak didukung! Hanya gambar JPEG, JPG, PNG, dan WEBP yang diperbolehkan.\n    at fileFilter (C:\\Users\\Hype\\Downloads\\backend\\src\\middlewares\\uploadMiddleware.js:39:8)..."
}
```

#### Root Cause Analysis & Perbaikan
Pada file `src/middlewares/uploadMiddleware.js` (baris 39), fungsi `fileFilter` melempar `new Error(...)` standar tanpa `statusCode = 400`, sehingga error middleware pusat menangkapnya sebagai `500 Internal Server Error`:

```javascript
// Kode Bermasalah (Before Fix)
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.mimetype)) {
    return cb(new Error('Format file tidak didukung! Hanya gambar JPEG, JPG, PNG, dan WEBP yang diperbolehkan.'), false);
  }
  cb(null, true);
};
```

```javascript
// Perbaikan (After Fix)
if (err) {
  return errorResponse(res, err.message || 'Format file tidak didukung!', 400);
}
```

---

### 4.5 BUG-005: Upload Tanpa File Mengembalikan Status 500 (`Unexpected end of form`)

- **Test Case Ref**: `TS-007-04` (Upload tanpa file)
- **Severity / Priority**: Medium / Medium
- **Endpoint**: `POST /api/v1/admin/upload`

#### Steps to Reproduce
1. Login sebagai admin.
2. Kirim request `POST /api/v1/admin/upload?type=units` menggunakan `multipart/form-data` dengan key `file` aktif tetapi tanpa file yang dipilih (*empty file*).

#### Expected vs Actual Result (Tahap 1)
- **Expected Result**: Status `400 Bad Request` dengan pesan `"Tidak ada file gambar yang diunggah."`.
- **Actual Result (Tahap 1)**: Status `500 Internal Server Error` dengan pesan `"Unexpected end of form"` beserta stack trace `busboy/multipart`:

```json
{
  "success": false,
  "message": "Unexpected end of form",
  "errors": "Error: Unexpected end of form\n    at Multipart._final (C:\\Users\\Hype\\Downloads\\backend\\node_modules\\busboy\\lib\\types\\multipart.js:588:17)..."
}
```

#### Root Cause Analysis & Perbaikan
Pada file `src/routes/adminRoutes.js` (baris 43–51), middleware `flexibleUpload` menjalankan `upload.single('file')`, dan ketika `req.file` kosong, middleware kembali memanggil `upload.single('image')` pada stream request multipart yang sudah habis dibaca:

```javascript
// Kode Bermasalah (Before Fix)
const flexibleUpload = (req, res, next) => {
  upload.single('file')(req, res, (err) => {
    if (err) return next(err);
    if (!req.file) {
      return upload.single('image')(req, res, next);
      // ^ BUG: Memproses ulang stream multipart yang sudah habis memicu 'Unexpected end of form'
    }
    next();
  });
};
```

```javascript
// Perbaikan (After Fix)
const flexibleUpload = (req, res, next) => {
  upload.any()(req, res, (err) => {
    if (err) return errorResponse(res, err.message, 400);
    if (req.files && req.files.length > 0) {
      req.file = req.files[0];
    }
    next(); // Controller memeriksa if (!req.file) -> return 400 "Tidak ada file gambar yang diunggah."
  });
};
```
