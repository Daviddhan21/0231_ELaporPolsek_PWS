# 0231_ELaporPolsek_PWS

Backend REST API untuk sistem **E-Lapor Polsek Prambanan** (Project Akhir Mata Kuliah Pengembangan Web Service - UMY).

## Tech Stack
- **Runtime & Framework:** Node.js (ES Modules), Express.js
- **Database & ORM:** PostgreSQL (Supabase), Sequelize ORM
- **Authentication:** JWT (Access Token & Refresh Token), bcryptjs
- **Dokumentasi:** Swagger / OpenAPI (Coming Soon)
- **Deployment:** Vercel (Coming Soon)

## Progress Pengerjaan

### Minggu 1 — Setup, Database & Model
- [x] Inisialisasi repository `0231_ELaporPolsek_PWS` dan konfigurasi `package.json`
- [x] Konfigurasi environment (`.env.example`) dan koneksi PostgreSQL Supabase via Sequelize (`src/config/database.js`)
- [x] Pembuatan 5 model Sequelize beserta relasinya (`User`, `Category`, `Report`, `ReportResponse`, `ReportComment`)
- [x] Sinkronisasi 5 tabel otomatis ke database Supabase

### Minggu 2 — Middleware & Autentikasi
- [x] Implementasi middleware JWT (`authMiddleware.js`), role guard (`roleMiddleware.js`), dan error handler terpusat (`errorHandler.js`)
- [x] Implementasi fitur Autentikasi (`authController.js` & `authRoutes.js`): Register, Login, Refresh Token, Logout, dan Get Profile (`/me`)
