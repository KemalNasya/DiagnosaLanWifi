# Sistem Pakar Troubleshooting Jaringan LAN & Wi-Fi (Forward Chaining)

Aplikasi Sistem Pakar berbasis web untuk mendiagnosis kerusakan jaringan lokal (LAN) dan nirkabel (Wi-Fi) menggunakan metode **Forward Chaining**. Proyek ini dipisahkan menjadi dua folder terpisah untuk mempermudah pemeliharaan dan deployment.

---

## 🛠️ Stack Teknologi

- **Backend**: Laravel 11 (REST API, Stateless Token-based Auth via Sanctum)
- **Frontend**: React + Vite SPA (Single Page Application, Vercel compatible)
- **Database**: MySQL
- **Styling**: Tailwind CSS v3 (Custom Dark Theme & Glassmorphism)

---

## 📁 Struktur Proyek

```text
/backend   → Laravel 11 REST API
/frontend  → React + Vite SPA
```

---

## 🚀 Instalasi & Menjalankan Lokal

### 1. Prasyarat (Prerequisites)
Pastikan sistem Anda telah memiliki:
- PHP >= 8.2 (Disarankan PHP 8.4)
- Composer
- Node.js >= 18 (Disarankan Node.js 22) & npm
- MySQL Server

### 2. Setup Backend (Laravel)
1. Masuk ke folder backend:
   ```bash
   cd backend
   ```
2. Salin file `.env.example` menjadi `.env`:
   ```bash
   copy .env.example .env
   ```
3. Sesuaikan detail database di `.env` (misal `DB_DATABASE=sistem_pakar_jaringan`, `DB_USERNAME`, `DB_PASSWORD`, dll.).
4. Jalankan instalasi dependensi composer:
   ```bash
   composer install
   ```
5. Buat application key:
   ```bash
   php artisan key:generate
   ```
6. Jalankan migrasi dan seeder data awal (15 gejala, 8 penyakit, basis aturan, & user demo):
   ```bash
   php artisan migrate:fresh --seed
   ```
7. Jalankan server lokal Laravel (berjalan di `http://localhost:8000`):
   ```bash
   php artisan serve
   ```

### 3. Setup Frontend (React)
1. Masuk ke folder frontend:
   ```bash
   cd ../frontend
   ```
2. Salin file `.env.example` menjadi `.env`:
   ```bash
   copy .env.example .env
   ```
3. Pastikan isi `.env` menunjuk ke URL backend (`VITE_API_URL=http://localhost:8000`).
4. Jalankan instalasi paket npm:
   ```bash
   npm install
   ```
5. Jalankan server development frontend (berjalan di `http://localhost:5173`):
   ```bash
   npm run dev
   ```

---

## 🔑 Akun Uji Coba (Demo Accounts)

Untuk mempermudah pengujian, gunakan akun default yang telah disediakan oleh seeder database:

| Peran (Role) | Alamat Email | Password | Kegunaan |
| :--- | :--- | :--- | :--- |
| **Admin Pakar** | `admin@gmail.com` | `password` | Mengakses dashboard admin dan CRUD Gejala, Penyakit, & Rules |
| **User Biasa** | `user@gmail.com` | `password` | Melakukan konsultasi diagnosa & melihat riwayat pribadi |

---

## 🌐 Panduan Deployment Produksi

### A. Deploy Backend (Laravel 11 REST API)

Anda dapat menggunakan platform seperti **Railway** atau **Render** yang mendukung PHP/Laravel & MySQL:

#### Railway:
1. Buat project baru di Railway dan tambahkan service **MySQL Database**.
2. Hubungkan repository GitHub Anda untuk folder `/backend`.
3. Atur root directory deploy ke `/backend` (atau gunakan sub-folder configuration).
4. Tambahkan Environment Variables di Railway:
   - `APP_KEY` (hasil dari `php artisan key:generate` lokal)
   - `APP_ENV=production`
   - `APP_DEBUG=false`
   - `DB_CONNECTION=mysql`
   - `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` (ambil dari info database MySQL service Railway)
   - `FRONTEND_URL` (URL frontend React Anda setelah dideploy di Vercel)
   - `SANCTUM_STATEFUL_DOMAINS` (domain frontend Anda tanpa protokol `https://`, misal: `sistem-pakar-jaringan.vercel.app`)
5. Railway akan mendeteksi project Laravel secara otomatis menggunakan Buildpack PHP.
6. Jalankan command migrasi produksi di Railway console:
   ```bash
   php artisan migrate --force
   ```

#### Render:
1. Buat database MySQL baru (Render PostgreSQL atau database eksternal) dan catat detail kredensialnya.
2. Buat **Web Service** baru di Render, hubungkan dengan repository GitHub Anda, dan tentukan base directory ke `backend`.
3. Tambahkan environment variables seperti di Railway.
4. Gunakan build command `composer install --no-dev --optimize-autoloader` dan start command `heroku-php-apache2 public/` atau server PHP yang sesuai.

---

### B. Deploy Frontend (React SPA ke Vercel)

Vercel sangat cocok untuk mendeploy frontend statis React + Vite:

1. Buat akun di [Vercel](https://vercel.com).
2. Pilih **Add New Project** lalu hubungkan dengan repository GitHub Anda.
3. Pada halaman konfigurasi project Vercel:
   - **Framework Preset**: Pilih **Vite**.
   - **Root Directory**: Klik Edit, lalu pilih folder `frontend`.
   - **Build Command**: `npm run build` (otomatis)
   - **Output Directory**: `dist` (otomatis)
4. Tambahkan **Environment Variables**:
   - `VITE_API_URL` (masukkan URL API backend Anda yang sudah dideploy, contoh: `https://netdiagnose-api.up.railway.app`)
5. Klik **Deploy**.
6. File `vercel.json` yang berada di dalam folder `/frontend` akan mengurus konfigurasi redirect routing agar seluruh halaman React Router (SPA) dapat diakses langsung tanpa error 404 saat direfresh di Vercel.
