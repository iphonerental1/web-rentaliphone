---
sidebar_position: 3
title: Panduan Lengkap Frontend
---

# Panduan Lengkap Frontend — iRent Platform

Dokumentasi teknis lengkap untuk pengembangan dan pemeliharaan **Frontend iRent** (`frontend/`).

---

## 1. Ringkasan Tech Stack

| Kategori | Teknologi / Library | Keterangan |
|---|---|---|
| **UI Library** | React 19 | Komponen fungsional & Hooks |
| **Build Tool** | Vite 8 | Dev server cepat & production bundler |
| **Styling** | Tailwind CSS 3 | Utility-first CSS (`tailwind.config.cjs`) |
| **Routing** | React Router DOM 7 | Rute publik customer & rute terproteksi admin |
| **HTTP Client** | Axios | Komunikasi ke REST API backend |
| **Ikon** | Lucide React | Ikon antarmuka konsisten |
| **Linter** | Oxlint | Pengecekan kualitas & syntax kode (`npm run lint`) |

---

## 2. Konfigurasi & Menjalankan Proyek

### Environment Variable (`frontend/.env`)

Salin dari `frontend/.env.example` dan pastikan mengarah ke backend:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

### Perintah Terminal

Jalankan dari folder `frontend/`:

```powershell
npm install       # Install seluruh dependencies
npm run dev       # Jalankan dev server di http://localhost:5173
npm run lint      # Jalankan linter (oxlint)
npm run build     # Build produksi ke folder dist/
npm run preview   # Preview hasil build produksi
```

---

## 3. Struktur Folder Aktual (`frontend/src/`)

```text
frontend/
├── index.html
├── package.json
├── vite.config.js
├── postcss.config.cjs
└── src/
    ├── main.jsx                       # Entry point ReactDOM
    ├── App.jsx                        # Root: BrowserRouter + NotificationProvider + AppRoutes
    ├── index.css                      # Entry Tailwind CSS
    ├── tailwind.config.cjs            # Konfigurasi token warna & font Tailwind
    ├── api/                           # Lapisan komunikasi REST API (Axios)
    │   ├── axiosClient.js             # Instance Axios, baseURL, interceptor JWT & 401
    │   ├── authApi.js                 # POST /auth/login, GET /auth/me, PUT /auth/password
    │   ├── catalogApi.js              # GET /catalog, GET /catalog/:slug + adapter & fallback gambar
    │   └── adminApi.js                # Dashboard, bookings, units, models, upload, reports
    ├── components/
    │   ├── common/                    # Button.jsx, LocationSection.jsx
    │   ├── layout/                    # index.jsx (CustomerNavbar, CustomerFooter, CustomerLayout)
    │   ├── shared/                    # index.jsx (OrderStatusBadge, UnitStatusBadge, OrderTimeline, ImageUpload, UnitInfoCard)
    │   └── ui/                        # Card, Modal, Table, Input, Select, Pill, StatCard, Skeleton, EmptyState
    ├── constants/
    │   └── index.js                   # Enum status order, status unit, storage keys, sort options
    ├── contexts/
    │   ├── AdminAuthContext.jsx       # State sesi admin, login, logout, isAuthenticated
    │   └── NotificationContext.jsx    # Global toast notification (useNotification)
    ├── hooks/
    │   └── index.js                   # useDebounce, useAsync, useLocalStorage, useMediaQuery, usePagination, useCountdown, useDisclosure, useDocumentTitle
    ├── pages/
    │   ├── customer/
    │   │   ├── LandingPage.jsx        # Beranda publik
    │   │   ├── CatalogPage.jsx        # Katalog iPhone dengan filter & sorting dinamis
    │   │   ├── IphoneDetailPage.jsx   # Detail model, galeri, kalkulator sewa, & checkout WhatsApp
    │   │   ├── CustomerPages.jsx      # HowToRentPage & FaqPage
    │   │   └── LocationPage.jsx       # Halaman lokasi toko & Google Maps
    │   └── admin/
    │       ├── index.js               # Barrel export halaman admin
    │       ├── AdminLayout.jsx        # Sidebar + topbar panel admin
    │       ├── AdminLoginPage.jsx     # Form login admin
    │       ├── AdminDashboardPage.jsx # Ringkasan KPI, jadwal pengembalian, & booking terbaru
    │       ├── AdminBookingsPage.jsx  # Manajemen booking WhatsApp & verifikasi status
    │       ├── AdminUnitsPage.jsx     # CRUD unit fisik (IMEI, Battery Health, status)
    │       ├── AdminCatalogPage.jsx   # CRUD model katalog, harga harian, & upload foto
    │       └── AdminReportsPage.jsx   # Rekap laporan transaksi & ekspor CSV
    ├── routes/
    │   └── AppRoutes.jsx              # Definisi seluruh rute & guard RequireAdmin
    └── utils/
        ├── formatter.js               # formatRupiah, formatDateShort, formatDateTime, toInputDate, diffInDays, getInitials
        ├── pricingEngine.js           # Kalkulasi tarif harian/mingguan/bulanan & DP 30%
        └── imageHelpers.js            # placeholderFor SVG lokal & onImageError handler
```

---

## 4. Lapisan API & Integrasi Backend

Seluruh request HTTP terpusat di `src/api/axiosClient.js`:

- **Base URL:** diambil dari `import.meta.env.VITE_API_URL` (fallback `http://localhost:5000/api/v1`).
- **Request Interceptor:** membaca `STORAGE_KEYS.accessToken` (`irent_access_token`) dari `localStorage` dan otomatis menyisipkan header `Authorization: Bearer <token>`.
- **Response Interceptor:** langsung mengembalikan `response.data`, menghapus token & user dari `localStorage` saat menerima status `401` (selain request login), serta menormalkan pesan error jaringan.

### Ringkasan Modul API

| File | Method Utama | Endpoint Backend |
|---|---|---|
| `authApi.js` | `login`, `me`, `updatePassword`, `logout` | `POST /auth/login`, `GET /auth/me`, `PUT /auth/password` |
| `catalogApi.js` | `list`, `detail` | `GET /catalog`, `GET /catalog/:slug` |
| `adminApi.js` | `dashboard`, `listBookings`, `createBooking`, `verifyPayment`, `updateBookingStatus`, `completeBooking`, `listUnits`, `createUnit`, `updateUnit`, `deleteUnit`, `listCatalog`, `createModel`, `updateModel`, `deleteModel`, `uploadFile`, `reports` | `/admin/dashboard/stats`, `/admin/bookings/*`, `/admin/units/*`, `/admin/models/*`, `/admin/upload`, `/admin/reports` |

---

## 5. Routing & Autentikasi Admin

Dikelola di `src/routes/AppRoutes.jsx` dan `src/contexts/AdminAuthContext.jsx`:

- **Rute Publik:** `/`, `/katalog`, `/iphone/:slug`, `/cara-sewa`, `/faq`, `/lokasi` (dibungkus `CustomerLayout`).
- **Rute Admin:** `/admin/login` (publik), sedangkan `/admin/dashboard`, `/admin/bookings`, `/admin/units`, `/admin/katalog`, `/admin/laporan` dibungkus `RequireAdmin` + `AdminLayout`.
- **Validasi Sesi:** `isAuthenticated` bernilai `true` apabila data user di `localStorage` (`irent_user`) memiliki role `ADMIN` atau `SUPERADMIN` dan token (`irent_access_token`) tersedia.

---

## 6. Design System (Wajib Konsisten)

### Palet Warna

| Token | Hex | Penggunaan |
|---|---|---|
| **Brand Primary** | `#0071E3` | Tombol CTA, link aktif, highlight |
| **Dark / Neutral-900** | `#1D1D1F` | Teks utama, background hero |
| **Neutral-800** | `#2D2D2F` | Surface gelap / kontras |
| **Neutral-100** | `#F5F5F7` | Background halaman, container fill |
| **White** | `#FFFFFF` | Card surface, modal |
| **Success Green** | `#34C759` | Status: Available, Verified, Completed |
| **Warning Amber** | `#FF9F0A` | Status: Pending, Under Inspection |
| **Destructive Red** | `#FF3B30` | Status: Cancelled, Overdue, Error |

### Typography & Spacing

- **Font:** `Inter`, `-apple-system`, `BlinkMacSystemFont`, `'Segoe UI'`, `Roboto`, `sans-serif`
- **Grid System:** kelipatan 8px (`8px`, `16px`, `24px`, `32px`, `48px`, `64px`)
- **Container Max-Width:** `1200px` (`max-w-container`)
- **Breakpoints:** Mobile `<640px` | Tablet `640–1024px` | Desktop `>1024px`

---

## 7. Utilitas & Custom Hooks

### Utilitas (`src/utils/`)
- **`formatter.js`:** `formatRupiah` untuk seluruh nominal harga, `formatDateShort` / `formatDateTime` / `toInputDate` / `diffInDays` untuk tanggal, dan `getInitials` untuk avatar admin.
- **`pricingEngine.js`:** `calculateRentalPrice` untuk menghitung tarif harian (`1–6` hari), mingguan (`7–29` hari), bulanan (`>= 30` hari), dan pembagian **DP 30%** + pelunasan.
- **`imageHelpers.js`:** `placeholderFor` menghasilkan fallback SVG lokal (*offline-proof*) dan `onImageError` mencegah loop error gambar.

### Custom Hooks (`src/hooks/index.js`)
`useDebounce`, `useAsync`, `useLocalStorage`, `useMediaQuery`, `usePagination`, `useCountdown`, `useDisclosure`, dan `useDocumentTitle`.

---

## 8. Best Practices Pengembangan

### Yang Perlu Dilakukan
1. Gunakan komponen UI yang sudah ada di `src/components/ui` dan `src/components/shared` agar tampilan seragam.
2. Selalu tangani state **loading** (Skeleton), **error**, dan **empty state** pada setiap pemanggilan API.
3. Gunakan `formatRupiah` dari `utils/formatter.js` untuk semua format mata uang.
4. Bangun tampilan secara *mobile-first* (`sm:`, `md:`, `lg:`).
5. Jalankan `npm run lint` dan `npm run build` sebelum melakukan commit.

### Yang Perlu Dihindari
1. Jangan memanggil `axios` langsung di komponen halaman—selalu lewat modul di `src/api/`.
2. Jangan menggunakan `alert()` bawaan browser untuk feedback—gunakan `useNotification()` atau toast di halaman.
3. Jangan menyimpan data rahasia/kredensial di dalam kode frontend.
