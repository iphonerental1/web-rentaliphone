# iRent — Sistem Sewa iPhone

Aplikasi web penyewaan iPhone dengan backend **Express + Prisma + PostgreSQL** (`backend/`) dan frontend **React 19 + Vite + Tailwind CSS** (`frontend/`).

## Prasyarat

- **Node.js LTS (v22.x)**
- **PostgreSQL** aktif

## Setup Backend (`backend/`)

1. Masuk ke folder `backend` dan salin `.env.example` menjadi `.env`:
   ```powershell
   cd backend
   Copy-Item .env.example .env
   ```
2. Sesuaikan `DATABASE_URL`, `JWT_SECRET`, dan `CLIENT_URL` di `backend/.env`.
3. Install dependensi, generate Prisma Client, jalankan migrasi, dan seed data awal:
   ```powershell
   npm install
   npm run prisma:generate
   npm run prisma:migrate -- --name init
   npm run seed
   ```
4. Jalankan server backend:
   ```powershell
   npm run dev
   ```
   Server berjalan di `http://localhost:5000`.

## Setup Frontend (`frontend/`)

1. Masuk ke folder frontend dan salin `.env.example` menjadi `.env`:
   ```powershell
   cd frontend
   Copy-Item .env.example .env
   ```
2. Pastikan `VITE_API_URL=http://localhost:5000/api/v1` di `.env`.
3. Install dependensi dan jalankan dev server:
   ```powershell
   npm install
   npm run dev
   ```
   Frontend berjalan di `http://localhost:5173`.

## Akun Admin Default (dari `prisma/seed.js`)

- **Username:** `admin`
- **Password:** `admin123`
