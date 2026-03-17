# 🎓 Timedoor Academy - Student Management System

Website manajemen siswa untuk Timedoor Academy Sukomanunggal — lengkap dengan frontend React + backend Node.js + PostgreSQL.

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- PostgreSQL 14+
- npm atau yarn

---

## 🗄️ Database Setup

```bash
# Masuk ke PostgreSQL
psql -U postgres

# Buat database
CREATE DATABASE timedoor;
\q
```

---

## ⚙️ Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy dan edit .env
cp .env.example .env
# Edit .env: isi DB_PASSWORD, JWT_SECRET, dll

# Jalankan server
npm run dev

# (Opsional) Seed data dummy
npm run seed
```

Backend berjalan di: `http://localhost:5000`

### API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/api/auth/login` | Login (admin/teacher) |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/students` | List siswa (paginated) |
| GET | `/api/students/stats` | Statistik dashboard |
| GET | `/api/students/export` | Export data siswa |
| GET | `/api/students/:id` | Detail siswa |
| POST | `/api/students` | Tambah siswa |
| PUT | `/api/students/:id` | Edit siswa |
| DELETE | `/api/students/:id` | Hapus siswa |
| POST | `/api/students/:id/notes` | Tambah catatan progres |
| PATCH | `/api/students/:id/ptm` | Toggle status PTM |
| GET | `/api/admin/stats` | Statistik admin |
| GET | `/api/admin/teachers` | List guru |
| POST | `/api/admin/teachers` | Tambah guru |
| DELETE | `/api/admin/teachers/:id` | Hapus guru |

---

## 🎨 Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Jalankan dev server
npm run dev

# Build untuk production
npm run build
```

Frontend berjalan di: `http://localhost:5173`

---

## 🔑 Default Login Credentials

Setelah menjalankan `npm run seed`:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@timedoor.id | admin123 |
| Teacher | eileen@timedoor.id | teacher123 |
| Teacher | windu@timedoor.id | teacher123 |
| Teacher | vio@timedoor.id | teacher123 |
| Teacher | life@timedoor.id | teacher123 |

---

## 🌟 Fitur Lengkap

### Landing Page
- Hero section dengan animasi
- Tentang Timedoor Academy
- Kurikulum Roadmap (Junior → AI Engineer)
- Testimonial siswa Sukomanunggal
- FAQ Section
- CTA Banner

### Autentikasi
- Login dengan role (Admin/Teacher)
- JWT authentication
- Auto-redirect berdasarkan role
- Demo credentials ditampilkan di login page

### Dashboard Guru
- Statistik dengan animasi counter
- Pie chart distribusi kategori
- Bar chart status PTM
- Grid siswa dengan search & filter
- Infinite scroll (Load More)
- Export Excel semua siswa
- Tambah/Edit/Hapus siswa

### Detail Siswa
- Info lengkap siswa (nama, LMS, rental laptop, dll)
- Jadwal kelas (bisa lebih dari satu)
- Toggle status PTM
- Timeline catatan progres
- Form tambah catatan per pertemuan
- Export PDF halaman detail
- Daftar project akhir

### Dashboard Admin
- Statistik keseluruhan (semua guru)
- Manajemen guru (tambah/hapus)
- Manajemen semua siswa lintas guru
- Charts dan visualisasi data

### Tambahan
- 🌙 Dark/Light mode toggle
- 🌐 Bilingual (Bahasa Indonesia / English)
- 💬 Chatbot helper (pertanyaan umum)
- 📱 Responsive design
- ✨ Animasi dengan Framer Motion

---

## 🛠️ Tech Stack

### Frontend
- React 18 + Vite
- Tailwind CSS (Dark mode)
- Framer Motion (animasi)
- React Router v6
- React i18next (bilingual)
- Recharts (grafik)
- Axios (API)
- React Hot Toast (notifikasi)
- xlsx (Export Excel)
- html2canvas + jsPDF (Export PDF)

### Backend
- Node.js + Express
- PostgreSQL + Sequelize ORM
- JWT Authentication
- bcryptjs (password hashing)
- CORS

---

## 📁 Struktur Folder

```
timedoor-academy/
├── backend/
│   ├── src/
│   │   ├── config/database.js
│   │   ├── models/           # User, Student, ClassSchedule, ProgressReport, Project
│   │   ├── controllers/      # authController, studentController, adminController
│   │   ├── routes/           # auth, students, admin
│   │   ├── middleware/auth.js
│   │   ├── seeders/seed.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── public/locales/
    │   ├── en/translation.json
    │   └── id/translation.json
    ├── src/
    │   ├── components/
    │   │   ├── common/       # StatCard, StudentCard, StudentFormModal, Chatbot, ProtectedRoute
    │   │   └── layout/       # Navbar
    │   ├── context/          # AuthContext, ThemeContext
    │   ├── pages/            # LandingPage, LoginPage, DashboardPage, StudentDetailPage, AdminDashboard
    │   ├── services/         # api.js, studentService.js
    │   ├── utils/helpers.js
    │   ├── i18n.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

---

## 🎨 Color Palette

| Nama | Hex | Penggunaan |
|------|-----|------------|
| Primary Green | `#08CB00` | Aksen utama, CTA, badge |
| Dark Green | `#1C352D` | Navbar, dark mode |
| Cream | `#FFFFF0` | Background light mode |
| Dark BG | `#0F1F18` | Background dark mode |

---

## 📝 Notes

- Backend menggunakan `sequelize.sync({ alter: true })` — aman untuk development
- Untuk production, gunakan Sequelize migrations
- File `.env` tidak di-commit — selalu copy dari `.env.example`
- JWT expires dalam 7 hari (configurable di `.env`)

---

Dibuat dengan ❤️ untuk Timedoor Academy Sukomanunggal
