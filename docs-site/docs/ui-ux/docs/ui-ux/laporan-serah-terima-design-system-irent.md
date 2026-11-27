---
title: Laporan Serah Terima Design System iRent untuk Tim QA
---

Spesifikasi, temuan awal, dan rencana pengujian untuk Tim QA.

| **Item**         | **Keterangan**                                                                          |
|------------------|-----------------------------------------------------------------------------------------|
| Dokumen          | Laporan serah terima design system (`tokens.css`)                                         |
| Versi            | 1.1 (diperluas)                                                                         |
| Tanggal          | 29 Oktober 2026                                                                         |
| Disusun oleh     | Team Leader                                                                             |
| Ditujukan kepada | Tim Tester / QA; tembusan: Desainer UI/UX dan Front-end                                 |
| Sumber           | `tokens.css`, Stitch project 9847013984491997174, screen bac057e85bda4f9292f702cb77175c10 |
| Standar acuan    | WCAG 2.1 level AA, grid spasi 8pt, arsitektur responsif                                 |
| Status           | Draft untuk ditinjau bersama                                                            |


## 1. Ringkasan Eksekutif

Berkas `tokens.css` mendefinisikan fondasi visual iRent: 8 kelompok design token dan 5 komponen dasar berbasis token. Dokumen ini merangkum seluruh nilai tersebut sebagai acuan uji, menandai ketidaksesuaian awal terhadap standar aksesibilitas dan praktik UI/UX profesional, dan menyiapkan skenario uji yang dapat langsung dijalankan tester.

**Angka kunci**

| **Aspek**                       | **Ringkasan**                                                                                                            |
|---------------------------------|--------------------------------------------------------------------------------------------------------------------------|
| Jumlah token                    | Warna 30, tipografi 21, spasi 13, radius 8, bayangan 5, aksesibilitas 3, transisi 6, layout 5 (total 91 custom property) |
| Komponen berkelas               | 5: `.touch-target`, `:focus-visible`, `.btn-primary`, `.nav-pill-active`, `.card-surface`                                          |
| Pasangan warna diukur           | 22 pasangan; 9 pasangan gagal atau hanya memenuhi syarat untuk teks besar                                                |
| Temuan awal                     | 17 temuan (5 prioritas Tinggi, 8 Sedang, 4 Rendah) pada bagian 6                                                         |
| Skenario uji                    | 40 skenario pada bagian 7, dikelompokkan per area                                                                        |
| Hal yang perlu keputusan desain | Warna hover tombol, teks tersier, badge Hemat, status sukses, border input, komponen yang belum memiliki kelas           |

:::note
Catatan metode: rasio kontras pada dokumen ini dihitung dengan rumus luminans relatif WCAG 2.1 dari nilai hex pada `tokens.css`. Tester tetap wajib memverifikasi dengan alat ukur (WebAIM Contrast Checker, axe DevTools, atau Colour Contrast Analyser) pada halaman nyata sebelum mencatat bug.
:::

## 2. Tujuan, Ruang Lingkup, dan Referensi

### 2.1 Tujuan

- Memberi tester pemahaman yang sama tentang nilai dan perilaku yang seharusnya, sebelum pengujian dimulai.

- Menandai risiko kepatuhan aksesibilitas dan konsistensi sedini mungkin, agar perbaikan token dilakukan sekali untuk seluruh halaman.

- Menyediakan skenario, kriteria lulus, dan format pelaporan yang terstandar.

### 2.2 Ruang lingkup

| **Dalam lingkup**                                                                                                                                                                                                                                                                        | **Di luar lingkup**                                                                                                                                                                          |
|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Token warna, tipografi, spasi, radius, bayangan, transisi, layout, dan aksesibilitas<br/>Komponen: touch target, fokus global, tombol utama, pil navigasi aktif, kartu<br/>Responsivitas pada 360, 768, 1024, dan 1440 px<br/>Kompatibilitas browser dan perangkat<br/>Kepatuhan WCAG 2.1 AA | Logika bisnis dan integrasi API<br/>Konten dan salinan teks halaman<br/>Performa server dan keamanan<br/>Komponen yang belum memiliki kelas CSS (dicatat sebagai celah spesifikasi, lihat T-13) |

### 2.3 Referensi

- WCAG 2.1 level AA: 1.4.3 (kontras teks), 1.4.10 (reflow), 1.4.11 (kontras non-teks), 1.4.12 (spasi teks), 2.1.1 (keyboard), 2.4.7 (fokus terlihat), 2.5.5 (ukuran target; level AAA, dipakai sebagai target desain 44 px), 2.3.3 (animasi; level AAA).

- Grid spasi 8pt dengan langkah setengah 4 px sebagai praktik umum.

- Berkas sumber: `tokens.css` (platform iRent).

## 3. Spesifikasi Design Token

Seluruh token berada pada `:root`. Tester menggunakan tabel ini sebagai nilai yang diharapkan saat memeriksa Computed Styles di DevTools.

### 3.1 Warna

**Brand dan aksi utama**

| **Contoh** | **Token**              | **Nilai** | **Peruntukan**                           |
|------------|------------------------|-----------|------------------------------------------|
| 🟦         | `--color-primary`        | `#0071E3`  | Tombol utama, tautan, penanda aktif      |
| 🟦         | `--color-primary-hover`  | `#0077ED`  | State hover tombol utama                 |
| 🟦         | `--color-primary-active` | `#005BB5`  | State ditekan tombol utama               |
| ⬜         | `--color-primary-light`  | `#EBF5FF`  | Latar pil navigasi aktif, sorotan lembut |
| ⬜         | `--color-primary-border` | `#BAE6FD`  | Border aksen lembut                      |

**Permukaan netral**

| **Contoh** | **Token**               | **Nilai** | **Peruntukan**                           |
|------------|-------------------------|-----------|------------------------------------------|
| ⬜         | `--color-bg-body`         | `#FFFFFF`  | Latar halaman                            |
| ⬜         | `--color-bg-subtle`       | `#F8FAFC`  | Latar seksi alternatif                   |
| ⬜         | `--color-bg-card`         | `#FFFFFF`  | Latar kartu                              |
| ⬛         | `--color-bg-dark`         | `#0D1117`  | Latar gelap (belum dipakai komponen)     |
| ⬛         | `--color-bg-dark-surface` | `#161B22`  | Permukaan gelap (belum dipakai komponen) |

**Border dan pemisah**

| **Contoh** | **Token**              | **Nilai** | **Peruntukan**              |
|------------|------------------------|-----------|-----------------------------|
| ⬜         | `--color-border-subtle`  | `#F1F5F9`  | Pemisah sangat halus        |
| ⬜         | `--color-border-default` | `#E2E8F0`  | Border kartu dan kontrol    |
| ⬜         | `--color-border-hover`   | `#CBD5E1`  | Border saat hover           |
| ⬛         | `--color-border-dark`    | `#30363D`  | Border pada permukaan gelap |

**Teks**

| **Contoh** | **Token**              | **Nilai** | **Peruntukan**                        |
|------------|------------------------|-----------|---------------------------------------|
| ⬛         | `--color-text-primary`   | `#0F172A`  | Judul dan label utama                 |
| ⬛         | `--color-text-secondary` | `#475569`  | Teks isi dan deskripsi                |
| ⬛         | `--color-text-muted`     | `#64748B`  | Keterangan, placeholder               |
| ⬜         | `--color-text-tertiary`  | `#94A3B8`  | Teks disabled, breadcrumb tidak aktif |
| ⬜         | `--color-text-inverse`   | `#FFFFFF`  | Teks di atas biru atau latar gelap    |

**Status, badge, dan umpan balik**

| **Contoh** | **Token**                     | **Nilai**            | **Peruntukan**                                   |
|------------|-------------------------------|----------------------|--------------------------------------------------|
| ⬜         | `--color-status-success-bg`     | `#ECFDF5`             | Latar status sukses                              |
| 🟩         | `--color-status-success-text`   | `#059669`             | Teks status sukses                               |
| ⬜         | `--color-status-success-border` | `#A7F3D0`             | Border status sukses                             |
| ⬜         | `--color-badge-popular-bg`      | `#EFF6FF`             | Latar badge Popular                              |
| 🟦         | `--color-badge-popular-text`    | `#2563EB`             | Teks badge Popular                               |
| ⬜         | `--color-badge-value-bg`        | `#F5F3FF`             | Latar badge Value                                |
| 🟪         | `--color-badge-value-text`      | `#7C3AED`             | Teks badge Value                                 |
| ⬜         | `--color-badge-hemat-bg`        | `#FEF3C7`             | Latar badge Hemat                                |
| 🟧         | `--color-badge-hemat-text`      | `#D97706`             | Teks badge Hemat                                 |
| 🟧         | `--color-rating-star`           | `#F59E0B`             | Ikon bintang rating                              |
| ⬜         | `--color-focus-ring`            | rgba(0,113,227,0.35) | Cincin fokus transparan (dipakai `--shadow-focus`) |

:::note
Contoh warna untuk `--color-focus-ring` ditampilkan sebagai hasil pencampuran dengan latar putih (`#A6CDF5`).
:::

### 3.2 Tipografi

#### Keluarga font

| **Token**             | **Susunan font (urutan fallback)**                                                           | **Peran**               |
|-----------------------|----------------------------------------------------------------------------------------------|-------------------------|
| `--font-family-base`    | -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", Roboto, sans-serif    | Teks isi, tombol, label |
| `--font-family-display` | -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Segoe UI", Roboto, sans-serif | Judul dan hero          |
| `--font-family-mono`    | ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace                             | Kode, angka tabular     |

:::note
Font SF Pro hanya tersedia di perangkat Apple dan Inter tidak dimuat oleh `tokens.css`. Di Windows dan Android, tampilan akan jatuh ke Segoe UI atau Roboto. Tester wajib membandingkan lebar teks, pemenggalan baris, dan tinggi komponen di ketiga keluarga sistem.
:::

#### Skala ukuran

| **Token**   | **rem** | **px** | **Saran penggunaan**         | **Catatan uji**                                                       |
|-------------|---------|--------|------------------------------|-----------------------------------------------------------------------|
| `--text-xs`   | 0,75    | 12     | Caption, badge, label kecil  | Periksa keterbacaan; kontras harus 4,5:1                              |
| `--text-sm`   | 0,875   | 14     | Label tombol, teks isi kecil | Dipakai `.btn-primary`                                                  |
| `--text-base` | 1       | 16     | Teks isi utama               | Basis rem; cegah ukuran di bawah 16 px pada input (zoom otomatis iOS) |
| `--text-lg`   | 1,125   | 18     | Teks pengantar, subjudul     | Teks besar WCAG hanya bila 18,66 px tebal atau 24 px                  |
| `--text-xl`   | 1,25    | 20     | Judul kartu                  | \-                                                                    |
| `--text-2xl`  | 1,5     | 24     | Judul seksi (H3)             | Memenuhi definisi teks besar                                          |
| `--text-3xl`  | 1,875   | 30     | Judul halaman (H2)           | \-                                                                    |
| `--text-4xl`  | 2,25    | 36     | Hero (H1)                    | Periksa pemenggalan di 360 px                                         |

Kolom Saran penggunaan adalah acuan umum, tidak ditetapkan di `tokens.css`. Tester mengonfirmasi pemetaan sebenarnya dengan desainer.

#### Tinggi baris dan bobot

| **Token**         | **Nilai** | **Tinggi baris untuk 16 px** | **Keterangan**                        |
|-------------------|-----------|------------------------------|---------------------------------------|
| `--leading-none`    | 1         | 16 px                        | Hanya untuk ikon atau teks satu baris |
| `--leading-tight`   | 1,25      | 20 px                        | Judul besar                           |
| `--leading-snug`    | 1,375     | 22 px                        | Judul kecil                           |
| `--leading-normal`  | 1,5       | 24 px                        | Isi; memenuhi anjuran WCAG 1.4.12     |
| `--leading-relaxed` | 1,625     | 26 px                        | Paragraf panjang                      |
| `--leading-loose`   | 2         | 32 px                        | Jarang dipakai                        |

| **Token bobot**        | **Nilai** | **Pemakaian yang diketahui**     |
|------------------------|-----------|----------------------------------|
| `--font-weight-regular`  | 400       | Teks isi                         |
| `--font-weight-medium`   | 500       | Label sekunder                   |
| `--font-weight-semibold` | 600       | Label tombol, pil navigasi aktif |
| `--font-weight-bold`     | 700       | Judul                            |

### 3.3 Spasi (grid 8pt)

| **Token**  | **rem** | **px** | **Kelipatan 8**       | **Catatan**                                              |
|------------|---------|--------|-----------------------|----------------------------------------------------------|
| `--space-0`  | 0       | 0      | Ya                    | \-                                                       |
| `--space-1`  | 0,25    | 4      | **Tidak (langkah 4)** | Perlu keputusan desain: dokumentasikan sebagai half-step |
| `--space-2`  | 0,5     | 8      | Ya                    | \-                                                       |
| `--space-3`  | 0,75    | 12     | **Tidak (langkah 4)** | Perlu keputusan desain: dokumentasikan sebagai half-step |
| `--space-4`  | 1       | 16     | Ya                    | \-                                                       |
| `--space-5`  | 1,25    | 20     | **Tidak (langkah 4)** | Perlu keputusan desain: dokumentasikan sebagai half-step |
| `--space-6`  | 1,5     | 24     | Ya                    | \-                                                       |
| `--space-8`  | 2       | 32     | Ya                    | \-                                                       |
| `--space-10` | 2,5     | 40     | Ya                    | \-                                                       |
| `--space-12` | 3       | 48     | Ya                    | \-                                                       |
| `--space-16` | 4       | 64     | Ya                    | \-                                                       |
| `--space-20` | 5       | 80     | Ya                    | \-                                                       |
| `--space-24` | 6       | 96     | Ya                    | \-                                                       |

### 3.4 Radius

| **Token**     | **Nilai** | **Peruntukan**                          |
|---------------|-----------|-----------------------------------------|
| `--radius-none` | 0 px      | Tanpa lengkung                          |
| `--radius-xs`   | 4 px      | Elemen sangat kecil                     |
| `--radius-sm`   | 6 px      | Chip filter, badge kecil                |
| `--radius-md`   | 8 px      | Tombol, kolom input                     |
| `--radius-lg`   | 12 px     | Kartu produk, kotak notifikasi          |
| `--radius-xl`   | 16 px     | Kartu kontainer, banner hero            |
| `--radius-2xl`  | 24 px     | Modal atau sheet besar                  |
| `--radius-full` | 9999 px   | Tombol pil, chip navigasi, badge status |

### 3.5 Elevasi dan bayangan

| **Token**      | **Nilai**                                                          |
|----------------|--------------------------------------------------------------------|
| `--shadow-none`  | none                                                               |
| `--shadow-sm`    | 0 1px 2px 0 rgba(0,0,0,0.05)                                       |
| `--shadow-md`    | 0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05)   |
| `--shadow-lg`    | 0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.03) |
| `--shadow-focus` | 0 0 0 3px var(`--color-focus-ring`)                                  |

### 3.6 Gerak (transisi)

| **Token**         | **Nilai**                 | **Pemakaian**                                 |
|-------------------|---------------------------|-----------------------------------------------|
| `--duration-fast`   | 150 ms                    | Hover dan perubahan state tombol serta kartu  |
| `--duration-normal` | 250 ms                    | Belum dipakai komponen                        |
| `--duration-slow`   | 350 ms                    | Belum dipakai komponen                        |
| `--ease-standard`   | cubic-bezier(0.4,0,0.2,1) | Kurva baku                                    |
| `--ease-in-out`     | cubic-bezier(0.4,0,0.2,1) | Nilainya sama dengan ease-standard (duplikat) |
| `--ease-out`        | cubic-bezier(0,0,0.2,1)   | Elemen masuk                                  |

### 3.7 Layout dan breakpoint

| **Token**                                   | **Nilai**                  | **Catatan**                                            |
|---------------------------------------------|----------------------------|--------------------------------------------------------|
| `--container-max-width`                       | 1280 px                    | Kontainer terpusat pada layar lebar                    |
| `--container-padding-mobile`                  | 16 px                      | Diasumsikan untuk lebar di bawah 768 px                |
| `--container-padding-tablet`                  | 24 px                      | Diasumsikan untuk 768 sampai 1023 px                   |
| `--container-padding-desktop`                 | 32 px                      | Diasumsikan untuk 1024 px ke atas                      |
| `--sidebar-catalog-width`                     | 240 px                     | Sidebar katalog                                        |
| Breakpoint mobile / tablet / desktop / wide | 360 / 768 / 1024 / 1440 px | Hanya komentar di CSS, bukan aturan aktif (lihat T-11) |

:::note
Pemetaan padding terhadap breakpoint adalah asumsi dari penamaan token. Tester mengonfirmasi ambang pastinya dengan front-end sebelum menguji.
:::

### 3.8 Token aksesibilitas

| **Token**              | **Nilai** | **Tujuan**                            |
|------------------------|-----------|---------------------------------------|
| `--touch-target-min`     | 44 px     | Area sentuh minimal tombol dan tautan |
| `--focus-outline-width`  | 2 px      | Tebal outline fokus                   |
| `--focus-outline-offset` | 2 px      | Jarak outline dari elemen             |

## 4. Spesifikasi Komponen Dasar

Setiap tabel adalah nilai yang diharapkan hasil turunan dari `tokens.css`. Perilaku di luar tabel (misalnya padding kartu) tidak didefinisikan dan perlu dikonfirmasi.

### 4.1 Touch target (`.touch-target`)

| **Properti**                  | **Nilai**   | **Token**          |
|-------------------------------|-------------|--------------------|
| min-width / min-height        | 44 px       | `--touch-target-min` |
| display                       | inline-flex | \-                 |
| align-items / justify-content | center      | \-                 |

### 4.2 Fokus global (`:focus-visible`)

| **Properti**   | **Nilai**           | **Token**                              |
|----------------|---------------------|----------------------------------------|
| outline        | 2 px solid `#0071E3` | `--focus-outline-width`, `--color-primary` |
| outline-offset | 2 px                | `--focus-outline-offset`                 |

Outline hanya tampil pada navigasi keyboard (focus-visible). Token `--shadow-focus` tersedia namun tidak dipakai komponen mana pun.

### 4.3 Tombol utama (`.btn-primary`)

**Properti dasar**

| **Properti**  | **Nilai**                             | **Token**                         |
|---------------|---------------------------------------|-----------------------------------|
| min-height    | 44 px                                 | `--touch-target-min`                |
| padding       | 0 20 px                               | `--space-5`                         |
| font          | 14 px / semibold / `--font-family-base` | `--text-sm`, `--font-weight-semibold` |
| border-radius | 8 px                                  | `--radius-md`                       |
| border        | 1 px solid transparent                | \-                                |
| transition    | all 150 ms ease                       | `--duration-fast`, `--ease-standard`  |

**Matriks state**

| **State**     | **Latar**           | **Teks** | **Efek**                       | **Perilaku**                            |
|---------------|---------------------|----------|--------------------------------|-----------------------------------------|
| Default       | `#0071E3`            | `#FFFFFF` | Tanpa bayangan                 | Dapat diklik                            |
| Hover         | `#0077ED`            | `#FFFFFF` | `--shadow-md`, naik 1 px         | Transisi 150 ms                         |
| Active        | `#005BB5`            | `#FFFFFF` | Tanpa bayangan, posisi kembali | Saat ditekan                            |
| Focus-visible | Sama dengan default | `#FFFFFF` | Outline 2 px biru, offset 2 px | Hanya via keyboard                      |
| Disabled      | `#E2E8F0`            | `#94A3B8` | Tanpa bayangan dan transform   | cursor not-allowed, pointer-events none |

### 4.4 Pil navigasi aktif (`.nav-pill-active`)

| **Properti**  | **Nilai**        | **Token**              |
|---------------|------------------|------------------------|
| background    | `#EBF5FF`         | `--color-primary-light`  |
| color         | `#0071E3`         | `--color-primary`        |
| font-weight   | 600              | `--font-weight-semibold` |
| border-radius | 9999 px          | `--radius-full`          |
| padding       | 8 px 16 px       | `--space-2`, `--space-4`   |
| ukuran font   | Tidak ditentukan | Diwarisi dari konteks  |

### 4.5 Kartu (`.card-surface`)

| **Properti**  | **Default**                         | **Hover**           |
|---------------|-------------------------------------|---------------------|
| background    | `#FFFFFF`                            | Sama                |
| border        | 1 px solid `#E2E8F0`                 | 1 px solid `#CBD5E1` |
| border-radius | 12 px                               | Sama                |
| box-shadow    | `--shadow-sm`                         | `--shadow-md`         |
| transition    | border-color dan box-shadow, 150 ms | \-                  |
| padding       | Tidak ditentukan                    | \-                  |

### 4.6 Elemen yang memiliki token tetapi belum memiliki kelas komponen

Token berikut sudah ada namun belum dipakai oleh komponen mana pun di `tokens.css`. Spesifikasi perilakunya harus datang dari desainer sebelum dapat diuji.

| **Elemen**                    | **Token terkait**                              | **Yang perlu diputuskan**            |
|-------------------------------|------------------------------------------------|--------------------------------------|
| Badge (Popular, Value, Hemat) | `--color-badge-*`, `--radius-full`, `--text-xs`     | Ukuran, padding, ikon pendamping     |
| Status sukses                 | `--color-status-success-*`                      | Bentuk alert, ikon, peran ARIA       |
| Rating bintang                | `--color-rating-star`                            | Teks angka pendamping, pembulatan    |
| Kolom input dan form          | `--radius-md`, `--shadow-focus`, `--color-border-*` | State error, disabled, ukuran, label |
| Sidebar katalog               | `--sidebar-catalog-width`                        | Perilaku di tablet dan mobile        |
| Modal, hero, mode gelap       | `--radius-2xl`, `--radius-xl`, `--color-bg-dark*`   | Pemicu dan cakupan                   |

## 5. Matriks Kontras Warna (WCAG)

Ambang: teks biasa 4,5:1 (1.4.3), teks besar 3:1, komponen non-teks 3:1 (1.4.11). Tombol disabled dikecualikan dari persyaratan kontras.

| **Pasangan**                               | **Depan**   | **Latar**   | **Rasio** | **Ambang** | **Hasil**           | **Konteks**                    |
|--------------------------------------------|-------------|-------------|-----------|------------|---------------------|--------------------------------|
| Teks utama / latar halaman                 | ⬛ `#0F172A` | ⬜ `#FFFFFF` | 17,85:1   | 4,5:1      | **Lulus**           | Judul, label                   |
| Teks sekunder / latar halaman              | ⬛ `#475569` | ⬜ `#FFFFFF` | 7,58:1    | 4,5:1      | **Lulus**           | Isi, deskripsi                 |
| Teks sekunder / latar subtle               | ⬛ `#475569` | ⬜ `#F8FAFC` | 7,24:1    | 4,5:1      | **Lulus**           | Isi di seksi alternatif        |
| Teks muted / latar halaman                 | ⬛ `#64748B` | ⬜ `#FFFFFF` | 4,76:1    | 4,5:1      | **Lulus**           | Keterangan, placeholder        |
| Teks muted / latar subtle                  | ⬛ `#64748B` | ⬜ `#F8FAFC` | 4,55:1    | 4,5:1      | **Lulus**           | Keterangan di seksi alternatif |
| Teks tersier / latar halaman               | ⬜ `#94A3B8` | ⬜ `#FFFFFF` | 2,56:1    | 4,5:1      | **Gagal**           | Breadcrumb tidak aktif         |
| Teks tersier / tombol disabled             | ⬜ `#94A3B8` | ⬜ `#E2E8F0` | 2,08:1    | \-         | **Dikecualikan**    | Tombol disabled (dikecualikan) |
| Putih / tombol utama (default)             | ⬜ `#FFFFFF` | 🟦 `#0071E3` | 4,70:1    | 4,5:1      | **Lulus**           | Label tombol                   |
| Putih / tombol utama (hover)               | ⬜ `#FFFFFF` | 🟦 `#0077ED` | 4,32:1    | 4,5:1      | **Teks besar saja** | Label tombol saat hover        |
| Putih / tombol utama (active)              | ⬜ `#FFFFFF` | 🟦 `#005BB5` | 6,64:1    | 4,5:1      | **Lulus**           | Label tombol saat ditekan      |
| Biru utama / latar halaman                 | 🟦 `#0071E3` | ⬜ `#FFFFFF` | 4,70:1    | 4,5:1      | **Lulus**           | Tautan teks                    |
| Biru utama / primary-light                 | 🟦 `#0071E3` | ⬜ `#EBF5FF` | 4,26:1    | 4,5:1      | **Teks besar saja** | Pil navigasi aktif             |
| Teks sukses / latar sukses                 | 🟩 `#059669` | ⬜ `#ECFDF5` | 3,58:1    | 4,5:1      | **Teks besar saja** | Status sukses                  |
| Teks Popular / latar Popular               | 🟦 `#2563EB` | ⬜ `#EFF6FF` | 4,75:1    | 4,5:1      | **Lulus**           | Badge Popular                  |
| Teks Value / latar Value                   | 🟪 `#7C3AED` | ⬜ `#F5F3FF` | 5,20:1    | 4,5:1      | **Lulus**           | Badge Value                    |
| Teks Hemat / latar Hemat                   | 🟧 `#D97706` | ⬜ `#FEF3C7` | 2,86:1    | 4,5:1      | **Gagal**           | Badge Hemat                    |
| Putih / latar gelap                        | ⬜ `#FFFFFF` | ⬛ `#0D1117` | 18,92:1   | 4,5:1      | **Lulus**           | Teks di mode gelap             |
| Bintang rating / latar halaman             | 🟧 `#F59E0B` | ⬜ `#FFFFFF` | 2,15:1    | 3:1        | **Gagal**           | Ikon (non-teks)                |
| Outline fokus (biru utama) / latar halaman | 🟦 `#0071E3` | ⬜ `#FFFFFF` | 4,70:1    | 3:1        | **Lulus**           | Indikator fokus                |
| Cincin fokus transparan / latar halaman    | ⬜ `#A6CDF5` | ⬜ `#FFFFFF` | 1,66:1    | 3:1        | **Gagal**           | Hanya bila dipakai sendirian   |
| Border default / latar halaman             | ⬜ `#E2E8F0` | ⬜ `#FFFFFF` | 1,23:1    | 3:1        | **Gagal**           | Batas kolom input              |
| Border hover / latar halaman               | ⬜ `#CBD5E1` | ⬜ `#FFFFFF` | 1,48:1    | 3:1        | **Gagal**           | Batas kontrol saat hover       |

:::note
Ringkasan: 9 dari 22 pasangan tidak memenuhi ambang untuk pemakaian yang dimaksud atau hanya memenuhi untuk teks besar. Perbaikan token tunggal akan memperbaiki semua pemakaian, sehingga keputusan desain dibutuhkan sebelum pengujian regresi.
:::

## 6. Temuan Awal dan Rekomendasi

Temuan berikut berasal dari tinjauan berkas, belum dari uji di halaman nyata. Rekomendasi bersifat saran; keputusan akhir ada pada desainer dan front-end.

| **ID** | **Area dan kriteria**                             | **Temuan**                                                                                                                                               | **Rekomendasi**                                                                                                      | **Prioritas** |
|--------|---------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------|---------------|
| T-01   | Tombol utama, hover<br/>WCAG 1.4.3                 | Teks putih di atas `#0077ED`: 4,32:1, di bawah 4,5:1 (teks 14 px, bukan teks besar).                                                                      | Gelapkan latar hover, mis. gunakan `#005BB5` (6,64:1) atau warna di antara `#0071E3` dan `#005BB5`. Verifikasi ≥ 4,5:1. | **Tinggi**    |
| T-02   | Teks tersier<br/>WCAG 1.4.3                        | `#94A3B8` di atas putih: 2,56:1. Token dipakai juga untuk breadcrumb tidak aktif yang tidak dikecualikan.                                                 | Pakai `--color-text-muted` (`#64748B`, 4,76:1) untuk teks yang harus terbaca. Batasi tersier untuk disabled.             | **Tinggi**    |
| T-03   | Badge Hemat<br/>WCAG 1.4.3                         | `#D97706` di atas `#FEF3C7`: 2,86:1.                                                                                                                       | Gelapkan teks, mis. `#92400E` (6,37:1). Kandidat, desainer yang memutuskan.                                           | **Tinggi**    |
| T-04   | Status sukses<br/>WCAG 1.4.3                       | `#059669` di atas `#ECFDF5`: 3,58:1.                                                                                                                       | Gelapkan teks, mis. `#047857` (5,21:1). Tambahkan ikon agar tidak bergantung warna.                                   | **Tinggi**    |
| T-05   | Batas kolom input<br/>WCAG 1.4.11                  | Border default `#E2E8F0` di atas putih: 1,23:1, jauh di bawah 3:1 bila menjadi satu-satunya penanda batas kolom.                                          | Pakai border ≥ 3:1 untuk input, mis. `#64748B` (4,76:1); biarkan border default untuk kartu dekoratif.                | **Tinggi**    |
| T-06   | Pil navigasi aktif<br/>WCAG 1.4.3                  | `#0071E3` di atas `#EBF5FF`: 4,26:1.                                                                                                                       | Gunakan teks `#005BB5` di atas primary-light (6,02:1).                                                                | **Sedang**    |
| T-07   | Bintang rating<br/>WCAG 1.4.11                     | `#F59E0B` di atas putih: 2,15:1.                                                                                                                          | Selalu sertakan angka rating sebagai teks; ikon boleh dekoratif.                                                     | **Sedang**    |
| T-08   | Cincin fokus transparan<br/>WCAG 2.4.7, 1.4.11     | `--shadow-focus` (biru 35 persen) menjadi sekitar 1,66:1 pada putih. Outline solid sudah ada, tetapi bayangan ini tidak boleh jadi satu-satunya indikator. | Pastikan indikator fokus yang tampil memakai outline solid atau padukan dengan border biru.                          | **Sedang**    |
| T-09   | Pil navigasi: tinggi<br/>WCAG 2.5.5 (target 44 px) | Padding 8 px atas dan bawah dengan teks 14 px menghasilkan tinggi sekitar 37 px, di bawah `--touch-target-min`.                                            | Tambahkan min-height 44 px atau bungkus dengan `.touch-target`.                                                        | **Sedang**    |
| T-10   | Tombol disabled<br/>Perilaku                       | cursor:not-allowed bersamaan pointer-events:none: kursor tidak pernah tampil. Disabled hanya ditangani lewat :disabled, tidak untuk tautan.              | Hapus pointer-events:none atau pindahkan kursor ke pembungkus; dukung \[aria-disabled="true"\] untuk tautan.         | **Sedang**    |
| T-11   | Breakpoint<br/>Responsif                           | Nilai 360 / 768 / 1024 / 1440 hanya komentar. Variabel CSS tidak dapat dipakai di @media.                                                                | Tetapkan nilai literal yang sama di seluruh aturan @media atau container query, dan dokumentasikan.                  | **Sedang**    |
| T-12   | Font sistem<br/>Konsistensi                        | SF Pro hanya di perangkat Apple; Inter tidak dimuat sehingga tampilan berbeda di Windows dan Android.                                                    | Muat Inter secara resmi (font-display: swap) atau terima fallback dan uji semua keluarga.                            | **Sedang**    |
| T-13   | Komponen tanpa kelas<br/>Celah spesifikasi         | Badge, status, rating, input, sidebar, modal hanya berupa token tanpa spesifikasi komponen.                                                              | Desainer melengkapi spesifikasi state dan ukuran sebelum QA dapat menguji.                                           | **Sedang**    |
| T-14   | Animasi<br/>WCAG 2.3.3                             | Hover tombol memakai translateY tanpa @media (prefers-reduced-motion: reduce).                                                                           | Nonaktifkan transform dan kurangi transisi saat reduced-motion aktif.                                                | **Rendah**    |
| T-15   | Transition: all<br/>Performa                       | Tombol memakai transition: all sehingga properti yang tidak perlu ikut beranimasi.                                                                       | Daftarkan properti eksplisit (background-color, box-shadow, transform).                                              | **Rendah**    |
| T-16   | Grid 8pt<br/>Konsistensi                           | Token 4, 12, dan 20 px bukan kelipatan 8 padahal standar menyebut grid 8pt.                                                                              | Dokumentasikan sebagai half-step atau hapus bila tidak dipakai.                                                      | **Rendah**    |
| T-17   | Mode gelap dan duplikat token<br/>Kebersihan       | Token `--color-bg-dark*` belum dipakai, dan `--ease-standard` sama dengan `--ease-in-out`.                                                                    | Tentukan apakah mode gelap masuk rilis ini; hapus token duplikat.                                                    | **Rendah**    |

Status setiap temuan diisi tester: Terverifikasi, Ditolak (dengan alasan), atau Diperbaiki.

## 7. Rencana dan Skenario Pengujian

Terdapat 40 skenario. Kolom Status diisi tester selama pengujian (Lulus, Gagal, Diblokir, Tidak berlaku).

| **ID**     | **Area**        | **Skenario dan langkah**                                                                             | **Hasil yang diharapkan**                                                         | **Prioritas** | **Status**  |
|------------|-----------------|------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------|---------------|-------------|
| TC-TOK-01  | Token           | Buka DevTools \> Computed pada `:root`, bandingkan seluruh custom property dengan bagian 3.            | Semua nilai identik; tidak ada token hilang atau ganda.                           | **Tinggi**    | Belum diuji |
| TC-TOK-02  | Token           | Pindai stylesheet halaman untuk nilai hex atau px di luar var(--...).                                | Nilai berasal dari token; pengecualian terdokumentasi.                            | **Sedang**    | Belum diuji |
| TC-TOK-03  | Token           | Periksa apakah token mode gelap dipakai atau mode gelap aktif otomatis.                              | Sesuai keputusan T-17.                                                            | **Rendah**    | Belum diuji |
| TC-TYP-01  | Tipografi       | Buka halaman di iOS/macOS, Windows, dan Android; periksa font-family yang dipakai.                   | Fallback sesuai urutan; tidak ada karakter kotak; tata letak tidak pecah.         | **Tinggi**    | Belum diuji |
| TC-TYP-02  | Tipografi       | Bandingkan ukuran judul, isi, dan keterangan dengan skala `--text-xs` sampai `--text-4xl`.               | Hanya ukuran dari skala yang muncul.                                              | **Sedang**    | Belum diuji |
| TC-TYP-03  | Tipografi       | Periksa line-height dan bobot pada paragraf dan judul.                                               | Isi memakai leading ≥ 1,5; bobot hanya 400, 500, 600, 700.                        | **Sedang**    | Belum diuji |
| TC-TYP-04  | Tipografi       | Terapkan override spasi teks WCAG 1.4.12 (line-height 1,5; huruf 0,12em; kata 0,16em; paragraf 2em). | Tidak ada konten terpotong atau tumpang tindih.                                   | **Sedang**    | Belum diuji |
| TC-TYP-05  | Tipografi       | Perbesar teks 200 persen dan zoom 400 persen.                                                        | Konten tetap terbaca, tanpa scroll dua arah.                                      | **Tinggi**    | Belum diuji |
| TC-CLR-01  | Warna           | Ukur kontras semua pasangan teks pada bagian 5 pada halaman nyata.                                   | ≥ 4,5:1 (teks besar ≥ 3:1).                                                       | **Tinggi**    | Belum diuji |
| TC-CLR-02  | Warna           | Ukur kontras non-teks: batas input, ikon, indikator fokus.                                           | ≥ 3:1.                                                                            | **Tinggi**    | Belum diuji |
| TC-CLR-03  | Warna           | Simulasikan protanopia, deuteranopia, tritanopia, dan grayscale.                                     | Status, badge, rating, dan navigasi aktif tetap dapat dibedakan.                  | **Sedang**    | Belum diuji |
| TC-CLR-04  | Warna           | Periksa pasangan teks dan latar badge Popular, Value, Hemat, dan status sukses.                      | Memakai pasangan token yang benar.                                                | **Sedang**    | Belum diuji |
| TC-BTN-01  | Tombol          | Periksa default: latar, teks, tinggi, padding, font, radius, border.                                 | Sesuai tabel 4.3; tinggi ≥ 44 px.                                                 | **Tinggi**    | Belum diuji |
| TC-BTN-02  | Tombol          | Arahkan mouse ke tombol.                                                                             | Latar `#0077ED`, shadow-md, naik 1 px dalam 150 ms.                                | **Tinggi**    | Belum diuji |
| TC-BTN-03  | Tombol          | Tekan dan tahan tombol.                                                                              | Latar `#005BB5`, tanpa bayangan, posisi kembali.                                   | **Sedang**    | Belum diuji |
| TC-BTN-04  | Tombol          | Pada tombol disabled: klik, Enter, Spasi, Tab.                                                       | Tidak ada aksi; tombol tidak masuk urutan Tab; tampilan sesuai tabel.             | **Tinggi**    | Belum diuji |
| TC-BTN-05  | Tombol          | Navigasi dengan Tab ke tombol.                                                                       | Outline 2 px biru, offset 2 px, terlihat; tidak muncul saat klik mouse.           | **Tinggi**    | Belum diuji |
| TC-BTN-06  | Tombol          | Gunakan label panjang pada lebar 360 px.                                                             | Teks membungkus atau dipotong rapi; tinggi dan padding terjaga.                   | **Sedang**    | Belum diuji |
| TC-BTN-07  | Tombol          | Bandingkan elemen button dan a dengan kelas yang sama; uji tautan disabled.                          | Tampilan identik; tautan disabled memakai aria-disabled.                          | **Sedang**    | Belum diuji |
| TC-BTN-08  | Tombol          | Aktifkan prefers-reduced-motion.                                                                     | Tidak ada pergeseran; perubahan state tetap jelas.                                | **Rendah**    | Belum diuji |
| TC-NAV-01  | Navigasi        | Periksa pil aktif: latar, warna teks, bobot, radius, padding.                                        | Sesuai tabel 4.4.                                                                 | **Sedang**    | Belum diuji |
| TC-NAV-02  | Navigasi        | Ukur bounding box pil navigasi.                                                                      | Tinggi dan lebar ≥ 44 px (lihat T-09).                                            | **Tinggi**    | Belum diuji |
| TC-NAV-03  | Navigasi        | Navigasi dengan keyboard dan pembaca layar.                                                          | Status aktif diumumkan (aria-current="page"), bukan hanya warna.                  | **Tinggi**    | Belum diuji |
| TC-CRD-01  | Kartu           | Periksa default dan hover kartu.                                                                     | Border `#E2E8F0` menjadi `#CBD5E1`; bayangan sm menjadi md.                         | **Sedang**    | Belum diuji |
| TC-CRD-02  | Kartu           | Hover berulang pada daftar kartu.                                                                    | Tanpa layout shift; transisi halus 150 ms.                                        | **Sedang**    | Belum diuji |
| TC-CRD-03  | Kartu           | Untuk kartu yang bisa diklik: navigasi dengan keyboard.                                              | Seluruh kartu fokusable dengan fokus terlihat; hover bukan satu-satunya petunjuk. | **Sedang**    | Belum diuji |
| TC-CRD-04  | Kartu           | Isi kartu dengan teks panjang dan gambar berbagai rasio.                                             | Radius dan clipping tetap rapi.                                                   | **Rendah**    | Belum diuji |
| TC-A11Y-01 | Aksesibilitas   | Telusuri alur beranda, katalog, detail, hingga sewa hanya dengan keyboard.                           | Urutan fokus logis; tidak ada jebakan fokus; semua aksi tercapai.                 | **Tinggi**    | Belum diuji |
| TC-A11Y-02 | Aksesibilitas   | Uji VoiceOver (iOS), TalkBack (Android), NVDA (Windows).                                             | Nama, peran, dan state setiap kontrol diumumkan benar.                            | **Tinggi**    | Belum diuji |
| TC-A11Y-03 | Aksesibilitas   | Ukur target sentuh semua kontrol pada perangkat.                                                     | Setiap target ≥ 44 x 44 px.                                                       | **Tinggi**    | Belum diuji |
| TC-A11Y-04 | Aksesibilitas   | Reflow pada 320 CSS px (WCAG 1.4.10).                                                                | Tidak ada scroll horizontal untuk konten biasa.                                   | **Tinggi**    | Belum diuji |
| TC-A11Y-05 | Aksesibilitas   | Aktifkan forced-colors (Windows High Contrast).                                                      | Outline, border, dan teks tetap terlihat.                                         | **Sedang**    | Belum diuji |
| TC-RES-01  | Responsif       | Uji lebar 360 px (potret).                                                                           | Padding 16 px; tidak ada scroll horizontal; sidebar sesuai desain.                | **Tinggi**    | Belum diuji |
| TC-RES-02  | Responsif       | Uji lebar 768 px.                                                                                    | Padding 24 px; tata letak tablet.                                                 | **Tinggi**    | Belum diuji |
| TC-RES-03  | Responsif       | Uji lebar 1024 px.                                                                                   | Padding 32 px; sidebar 240 px tampil tanpa merusak konten.                        | **Tinggi**    | Belum diuji |
| TC-RES-04  | Responsif       | Uji lebar 1440 px dan di atasnya.                                                                    | Kontainer maksimum 1280 px dan terpusat.                                          | **Sedang**    | Belum diuji |
| TC-RES-05  | Responsif       | Ubah ukuran jendela di sekitar 767/768 dan 1023/1024 px; putar orientasi.                            | Transisi layout mulus tanpa celah atau tumpang tindih.                            | **Sedang**    | Belum diuji |
| TC-XB-01   | Lintas platform | Bandingkan tampilan di Chrome, Safari, Firefox, dan Edge.                                            | Selisih visual tidak lebih dari toleransi yang disepakati.                        | **Tinggi**    | Belum diuji |
| TC-XB-02   | Lintas platform | Ketuk tombol dan kartu di layar sentuh (iOS Safari, Android Chrome).                                 | State hover tidak tertinggal setelah ketukan.                                     | **Sedang**    | Belum diuji |
| TC-XB-03   | Lintas platform | Gulir daftar banyak kartu sambil hover pada perangkat menengah.                                      | Tidak ada jank; transisi tetap halus (lihat T-15).                                | **Rendah**    | Belum diuji |

## 8. Lingkungan Pengujian

| **Kategori**    | **Cakupan minimum**                                       | **Catatan**                                          |
|-----------------|-----------------------------------------------------------|------------------------------------------------------|
| Browser desktop | Chrome, Safari, Firefox, Edge (dua versi stabil terakhir) | Safari pada macOS wajib                              |
| Mobile          | iPhone (Safari), Android (Chrome)                         | Satu perangkat layar kecil (≈ 360 px) dan satu besar |
| Sistem operasi  | macOS, Windows, iOS, Android                              | Bandingkan rendering font (T-12)                     |
| Viewport        | 360, 768, 1024, 1440 px; potret dan lanskap               | Tambah 320 px untuk uji reflow                       |
| Alat bantu      | VoiceOver, TalkBack, NVDA; keyboard saja                  | Zoom 200 dan 400 persen                              |
| Alat ukur       | axe DevTools, Lighthouse, WebAIM Contrast Checker         | Catat versi alat pada laporan                        |

## 9. Definisi Tingkat Keparahan dan Kriteria Lulus

### 9.1 Tingkat keparahan

| **Tingkat** | **Definisi**                                      | **Contoh**                                     |
|-------------|---------------------------------------------------|------------------------------------------------|
| **Blocker** | Alur utama tidak dapat diselesaikan               | Tombol sewa tidak bisa difokus dengan keyboard |
| **Tinggi**  | Melanggar WCAG AA atau merusak tampilan inti      | Kontras tombol hover 4,3:1                     |
| **Sedang**  | Penyimpangan dari spesifikasi dengan jalan keluar | Pil navigasi 37 px                             |
| **Rendah**  | Kosmetik atau perbaikan kebersihan                | Token duplikat                                 |

### 9.2 Kriteria lulus

- Seluruh skenario prioritas Tinggi lulus atau memiliki keputusan tertulis dari tim desain.

- Tidak ada bug Blocker terbuka, dan tidak ada bug aksesibilitas Tinggi terbuka pada alur penyewaan utama.

- Seluruh state komponen tampil sesuai spesifikasi pada empat breakpoint dan empat browser.

- Setiap temuan T-01 sampai T-17 berstatus Terverifikasi, Ditolak (beralasan), atau Diperbaiki.

- Uji ulang (regresi) pada area terdampak lulus setelah token diperbarui.

## 10. Prosedur dan Templat Pelaporan Bug

1.  Reproduksi bug minimal dua kali dan pastikan bukan masalah cache atau ekstensi browser.

2.  Cari duplikat di pelacak isu sebelum membuat laporan baru.

3.  Isi templat di bawah, lampirkan bukti, dan tetapkan tingkat keparahan.

4.  Hubungkan laporan dengan ID skenario (TC-...) dan ID temuan (T-...) bila ada.

| **Bidang**                  | **Isi**                                                      |
|-----------------------------|--------------------------------------------------------------|
| ID dan judul                | BUG-xxx: ringkas, memuat komponen dan gejala                 |
| Skenario / temuan terkait   | TC-... / T-...                                               |
| Lingkungan                  | Perangkat, OS, browser dan versi, lebar viewport, alat bantu |
| Langkah mereproduksi        | 1\. ... 2. ... 3. ...                                        |
| Hasil diharapkan            | Nilai token atau kriteria WCAG yang dirujuk                  |
| Hasil aktual                | Deskripsi dan nilai terukur (mis. rasio kontras)             |
| Bukti                       | Tangkapan layar atau rekaman, hasil axe, Computed Styles     |
| Tingkat keparahan           | Blocker / Tinggi / Sedang / Rendah                           |
| Frekuensi                   | Selalu / sering / jarang                                     |
| Penanggung jawab dan status | Diisi saat triase                                            |

## 11. Peran dan Tanggung Jawab

| **Peran**      | **Tanggung jawab**                                                                        |
|----------------|-------------------------------------------------------------------------------------------|
| Team Leader    | Menjadi pemilik dokumen, memprioritaskan temuan, dan mengambil keputusan lintas tim.      |
| Tester / QA    | Menjalankan skenario, memverifikasi temuan awal, melaporkan bug, dan melakukan uji ulang. |
| Desainer UI/UX | Memutuskan warna dan spesifikasi komponen yang belum lengkap; menyetujui perbaikan token. |
| Front-end      | Memperbaiki token dan komponen; memastikan breakpoint, fokus, dan reduced-motion.         |

## 12. Persetujuan

| **Peran**      | **Nama** | **Tanda tangan** | **Tanggal** |
|----------------|----------|------------------|-------------|
| Team Leader    |          |                  |             |
| QA Lead        |          |                  |             |
| Desainer UI/UX |          |                  |             |
| Front-end Lead |          |                  |             |

Dokumen ini dapat diperbarui setelah verifikasi tester. Setiap perubahan dicatat pada nomor versi.
