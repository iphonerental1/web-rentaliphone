---
sidebar_position: 1
title: Design System & Standar UI/UX
---

# Design System & Standar UI/UX

Dokumen ini menjadi acuan visual, alur pengguna (*user flow*), dan komponen antarmuka untuk aplikasi **Web Rental iPhone**.

## 1. Identitas Visual & Palet Warna
* **Primary Brand Color:** Biru (`#2563EB` / `#3B82F6`) untuk aksi utama (*CTA*, tombol sewa, status aktif).
* **Neutral / Surface:** Putih/abu terang di *light mode* dan *slate dark* (`#0F172A` / `#1E293B`) di *dark mode*.
* **Semantic Colors:**
  * **Tersedia / Berhasil:** Hijau
  * **Menunggu / Peringatan:** Kuning / Amber
  * **Tidak Tersedia / Error:** Merah

## 2. Tipografi & Komponen Utama
* **Font:** *Sans-serif* modern dengan hierarki jelas antara judul halaman (`H1`), judul bagian (`H2`/`H3`), dan teks isi/harga.
* **Komponen Inti:**
  * *Product Card* unit iPhone (foto, seri/kapasitas, harga sewa per hari/minggu, badge ketersediaan).
  * *Date Picker & Rental Summary* (tanggal mulai, durasi sewa, estimasi biaya, deposit).
  * *Status Badge* pesanan (*Pending*, *Verified*, *Active*, *Returned*, *Cancelled*).
  * Tombol responsif dengan *hover state* yang jelas dan ukuran sentuh nyaman di layar *mobile*.

## 3. Alur Utama Pengguna (User Flow)
1. Jelajahi katalog unit iPhone & filter ketersediaan.
2. Pilih unit, durasi sewa, dan jadwal pengambilan/pengiriman.
3. Unggah/lengkapi data verifikasi penyewa & konfirmasi pesanan.
4. Pantau status penyewaan hingga pengembalian unit selesai.