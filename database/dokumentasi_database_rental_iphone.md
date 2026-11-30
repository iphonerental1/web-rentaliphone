# Dokumentasi Database: `iphone_rental_db`

Dokumentasi ini merangkum struktur skema, tipe data kustom (ENUM), relasi antar tabel, serta ringkasan data awal (*seed data*) dari hasil dump PostgreSQL **v18.6** yang dibuat pada `2026-11-26 22:25:01`.

---

## 1. Tipe Data Kustom (ENUM)

Database ini menggunakan dua tipe data ENUM pada skema `public`:

### `BookingStatus`
Menentukan status transaksi penyewaan:
* `PENDING_PAYMENT` – Menunggu konfirmasi pembayaran.
* `BOOKED` – Sudah dipesan dan dibayar, menunggu waktu pengambilan/mulai sewa.
* `ONGOING` – Unit sedang dalam masa penyewaan oleh pelanggan.
* `COMPLETED` – Penyewaan selesai dan unit telah dikembalikan.
* `CANCELLED` – Pesanan dibatalkan.

### `UnitStatus`
Menentukan ketersediaan fisik masing-masing unit iPhone:
* `AVAILABLE` – Unit tersedia dan siap disewa.
* `RENTED` – Unit sedang disewa.
* `MAINTENANCE` – Unit sedang dalam perbaikan atau pengecekan.

---

## 2. Struktur Tabel

### A. Tabel `admins`
Menyimpan data akun administrator sistem.

| Kolom | Tipe Data | Constraint / Default | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `text` | `PRIMARY KEY`, `NOT NULL` | UUID unik admin |
| `username` | `text` | `UNIQUE`, `NOT NULL` | Username untuk login |
| `email` | `text` | `UNIQUE`, `NOT NULL` | Email admin |
| `password` | `text` | `NOT NULL` | Password terenkripsi (Bcrypt hash) |
| `name` | `text` | `NOT NULL` | Nama lengkap admin |
| `createdAt` | `timestamp(3)` | `DEFAULT CURRENT_TIMESTAMP`, `NOT NULL` | Waktu pembuatan akun |
| `updatedAt` | `timestamp(3)` | `NOT NULL` | Waktu pembaruan terakhir |

---

### B. Tabel `iphone_models`
Menyimpan katalog model/tipe iPhone beserta harga sewa hariannya.

| Kolom | Tipe Data | Constraint / Default | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `text` | `PRIMARY KEY`, `NOT NULL` | UUID unik model |
| `name` | `text` | `NOT NULL` | Nama model (misal: `iPhone 15 Pro`) |
| `slug` | `text` | `UNIQUE`, `NOT NULL` | Slug URL unik (misal: `iphone-15-pro-128gb`) |
| `series` | `text` | `NOT NULL` | Seri perangkat (misal: `iPhone 15 Series`) |
| `storage` | `text` | `NOT NULL` | Kapasitas penyimpanan (`128GB`, `256GB`) |
| `pricePerDay` | `numeric(10,2)` | `NOT NULL` | Harga sewa per hari (IDR) |
| `description` | `text` | *Nullable* | Deskripsi fitur dan spesifikasi singkat |
| `imageUrl` | `text` | *Nullable* | URL gambar katalog produk |
| `createdAt` | `timestamp(3)` | `DEFAULT CURRENT_TIMESTAMP`, `NOT NULL` | Waktu pembuatan data |
| `updatedAt` | `timestamp(3)` | `NOT NULL` | Waktu pembaruan terakhir |

---

### C. Tabel `iphone_units`
Menyimpan data inventaris fisik setiap unit perangkat yang dimiliki.

| Kolom | Tipe Data | Constraint / Default | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `text` | `PRIMARY KEY`, `NOT NULL` | UUID unik unit |
| `modelId` | `text` | `FOREIGN KEY` -> `iphone_models(id)`, `NOT NULL` | Referensi ke model iPhone (`ON DELETE CASCADE`) |
| `unitCode` | `text` | `UNIQUE`, `NOT NULL` | Kode inventaris unit (misal: `IP15PM-001`) |
| `imei` | `text` | `UNIQUE`, `NOT NULL` | Nomor IMEI perangkat |
| `color` | `text` | `NOT NULL` | Warna fisik unit |
| `batteryHealth` | `integer` | `NOT NULL` | Persentase kesehatan baterai (0–100) |
| `status` | `UnitStatus` | `DEFAULT 'AVAILABLE'`, `NOT NULL` | Status ketersediaan unit |
| `createdAt` | `timestamp(3)` | `DEFAULT CURRENT_TIMESTAMP`, `NOT NULL` | Waktu penambahan unit |
| `updatedAt` | `timestamp(3)` | `NOT NULL` | Waktu pembaruan terakhir |

---

### D. Tabel `bookings`
Menyimpan data transaksi pemesanan dan riwayat penyewaan pelanggan.

| Kolom | Tipe Data | Constraint / Default | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `text` | `PRIMARY KEY`, `NOT NULL` | UUID unik transaksi |
| `bookingCode` | `text` | `UNIQUE`, `NOT NULL` | Nomor invoice/kode booking (misal: `INV-20261020-001`) |
| `unitId` | `text` | `FOREIGN KEY` -> `iphone_units(id)`, `NOT NULL` | Referensi ke unit yang disewa (`ON DELETE RESTRICT`) |
| `customerName` | `text` | `NOT NULL` | Nama lengkap penyewa |
| `customerPhone` | `text` | `NOT NULL` | Nomor telepon/WhatsApp penyewa |
| `customerIdentity` | `text` | `NOT NULL` | Nomor identitas jaminan (KTP / SIM A) |
| `customerAddress` | `text` | *Nullable* | Alamat domisili penyewa |
| `startDate` | `timestamp(3)` | `NOT NULL` | Tanggal & waktu mulai sewa |
| `endDate` | `timestamp(3)` | `NOT NULL` | Tanggal & waktu rencana pengembalian |
| `actualReturnDate` | `timestamp(3)` | *Nullable* | Tanggal & waktu aktual unit dikembalikan |
| `totalDays` | `integer` | `NOT NULL` | Durasi sewa dalam hari |
| `totalPrice` | `numeric(10,2)` | `NOT NULL` | Total biaya sewa pokok |
| `fineAmount` | `numeric(10,2)` | `DEFAULT 0`, `NOT NULL` | Nominal denda (keterlambatan/kerusakan/kebersihan) |
| `status` | `BookingStatus` | `DEFAULT 'BOOKED'`, `NOT NULL` | Status transaksi penyewaan |
| `bankName` | `text` | *Nullable* | Metode/bank pembayaran pelanggan |
| `paymentProofUrl` | `text` | *Nullable* | URL bukti transfer pembayaran |
| `notes` | `text` | *Nullable* | Catatan tambahan kondisi unit/penyewaan |
| `createdAt` | `timestamp(3)` | `DEFAULT CURRENT_TIMESTAMP`, `NOT NULL` | Waktu transaksi dibuat |
| `updatedAt` | `timestamp(3)` | `NOT NULL` | Waktu transaksi diperbarui |

---

## 3. Relasi Antar Tabel (Entity Relationship)

```text
iphone_models (1) ──────< (N) iphone_units (1) ──────< (N) bookings
```

1. **`iphone_models` $\rightarrow$ `iphone_units` (`1:N`)**: Satu model iPhone dapat memiliki banyak unit fisik. Jika model dihapus, seluruh unit terkait ikut terhapus (`ON DELETE CASCADE`).
2. **`iphone_units` $\rightarrow$ `bookings` (`1:N`)**: Satu unit iPhone dapat memiliki banyak riwayat penyewaan. Unit tidak dapat dihapus jika masih memiliki catatan transaksi (`ON DELETE RESTRICT`).

---

## 4. Ringkasan Data Tersimpan (*Seed Data*)

* **Admins (`1` data):**
  * Username: `admin` (`admin@rentaliphone.com`)
* **Katalog Model iPhone (`13` data):**
  * Mencakup seri **iPhone 13**, **iPhone 13 Pro**, **iPhone 14**, **iPhone 14 Pro / Pro Max**, **iPhone 15 / Pro / Pro Max**, hingga **iPhone 16 Pro / Pro Max** (termasuk 3 entri data pengujian otomatis `iPhone 16 Pro Test`).
  * Rentang harga sewa mulai dari **Rp 150.000/hari** (iPhone 13 128GB) hingga **Rp 480.000/hari** (iPhone 16 Pro Max 256GB).
* **Inventaris Unit (`19` data):**
  * **17 unit** berstatus `AVAILABLE`.
  * **2 unit** berstatus `RENTED` (`IP16PM-001` dan `IP14P-001`).
  * Kesehatan baterai (*Battery Health*) berkisar antara **89% hingga 100%**.
* **Riwayat Transaksi Bookings (`8` data):**
  * **5 transaksi** berstatus `COMPLETED` (termasuk 3 data pengujian dengan denda pembersihan Rp 50.000).
  * **2 transaksi** berstatus `ONGOING` (`INV-20261020-001` dan `INV-202610-002`).
  * **1 transaksi** berstatus `BOOKED` (`INV-202610-003`).