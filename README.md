# Mohef Ticketing

Internal IT Helpdesk & Ticketing System untuk membantu pengguna perusahaan melaporkan kendala IT kepada tim IT secara cepat, sederhana, dan terstruktur.
Aplikasi ini dirancang dengan fokus pada **kemudahan pengguna non-IT** dalam membuat laporan serta membantu **tim IT** dalam memantau, mengelola, dan menindaklanjuti tiket yang masuk.

---

## 📌 Tentang Aplikasi

**Mohef Ticketing** adalah aplikasi internal perusahaan yang digunakan sebagai media pelaporan kendala IT.

Pengguna dapat membuat laporan terkait:

- PC / Laptop
- Jaringan / Internet
- Printer / Scanner
- Sistem / Software Internal

Setiap laporan akan dibuat sebagai tiket yang kemudian dapat dipantau dan ditangani oleh tim IT.

Di sisi tim IT tersedia dashboard untuk melihat tiket yang masuk, memantau status pekerjaan, melakukan pencarian, filtering, serta melihat ringkasan kondisi tiket secara keseluruhan.

---

## 🎯 Tujuan

Aplikasi ini dibuat untuk meningkatkan efektivitas proses support IT dengan cara:

- Mempermudah pengguna dalam melaporkan kendala.
- Mengurangi proses pelaporan manual melalui chat atau komunikasi informal.
- Membuat setiap laporan tercatat sebagai tiket.
- Membantu tim IT memprioritaskan dan memantau pekerjaan.
- Memberikan informasi status tiket secara terstruktur.
- Memudahkan monitoring jumlah tiket yang masuk dan telah diselesaikan.
- Meningkatkan transparansi proses penanganan masalah IT.

---

## 👥 Role Pengguna

Aplikasi memiliki dua jenis pengguna utama.

### 1. User

Pengguna umum perusahaan yang membutuhkan bantuan dari tim IT.

User dapat:

- Login ke sistem.
- Membuat laporan kendala IT.
- Memilih kategori masalah.
- Menambahkan ID AnyDesk / UltraViewer jika diperlukan.
- Menjelaskan detail masalah.
- Keluar dari sistem.

### 2. IT

Tim IT yang bertanggung jawab menangani laporan.

IT dapat:

- Login ke dashboard IT.
- Melihat seluruh tiket.
- Melihat statistik tiket.
- Mencari tiket.
- Filter tiket berdasarkan status.
- Melihat kategori tiket.
- Mengubah status tiket.
- Menerima notifikasi ketika tiket baru masuk.
- Mengakses manajemen user.

---

# ✨ Fitur Utama

## User / Pelapor

### Login

Pengguna melakukan autentikasi menggunakan email dan password.
Setelah login, sistem melakukan pengecekan role untuk menentukan halaman tujuan pengguna.

---

### Form Pengajuan

Form dibuat dengan pendekatan sederhana agar mudah digunakan oleh pengguna umum.

Pengguna dapat memilih kategori melalui **Category Card Selector**:

- 💻 PC / Laptop
- 🌐 Jaringan
- 🖨️ Printer
- 🖥️ Sistem

Selain itu tersedia:

- ID AnyDesk / UltraViewer (opsional)
- Detail kendala
- Tombol pengiriman laporan

---

### Notifikasi

Setelah laporan berhasil dikirim, pengguna mendapatkan notifikasi bahwa tiket telah berhasil dibuat.

---

# 🖥️ Dashboard IT

Dashboard IT merupakan pusat monitoring tiket.

Dashboard menyediakan ringkasan kondisi tiket melalui beberapa kartu statistik:

| Statistik   | Keterangan                    |
| ----------- | ----------------------------- |
| Total Tiket | Seluruh tiket yang tersedia   |
| Open        | Tiket yang belum ditangani    |
| In Progress | Tiket yang sedang dikerjakan  |
| Resolved    | Tiket yang telah diselesaikan |

---

## 🔎 Search & Filter

Dashboard menyediakan pencarian tiket secara client-side.
Pengguna IT dapat melakukan pencarian berdasarkan informasi yang tersedia pada tiket.
Filter status juga tersedia untuk mempermudah monitoring tiket berdasarkan kondisi pekerjaan.

---

## 🎫 Status Tiket

Status tiket yang digunakan:

```text
Open
In Progress
Resolved

Tech Stack
Frontend
Next.js

Framework utama frontend aplikasi.

Digunakan dengan:

Next.js App Router
React
TypeScript
Turbopack
TypeScript

Digunakan untuk memberikan type safety pada kode frontend dan membantu menjaga struktur data tetap konsisten.

Tailwind CSS

Digunakan sebagai utility-first CSS framework untuk membangun tampilan aplikasi.

Digunakan untuk:

Layout
Responsive design
Spacing
Typography
Colors
State
Animation
Component styling
shadcn/ui

Digunakan sebagai basis reusable UI component.

Component yang digunakan antara lain:

Button
Input
Textarea
Card
Table
Select
dan komponen UI lainnya.
Lucide React

Digunakan untuk icon system aplikasi.

Contohnya:

Dashboard
Notification
Logout
Category
Helpdesk
Submit
dan berbagai visual indicator lainnya.
Sonner

Digunakan untuk sistem toast notification.

Contoh:

Login Berhasil
Login Gagal
Tiket berhasil dikirim
Gagal mengirim laporan
Status tiket berhasil diubah

🗄️ Backend & Database
Supabase

Supabase digunakan sebagai backend service utama aplikasi.

Fungsinya mencakup:

Authentication
Database access
Realtime subscription
PostgreSQL database
PostgreSQL

Database utama yang digunakan oleh Supabase.


Dokumentasi lengkap : https://docs.google.com/document/d/1s_z2_uPa3G-wb1J-A9Hc9ANK7CGTMhCQw_iVutSuZrI/edit?usp=sharing
```
