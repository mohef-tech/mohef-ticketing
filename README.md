# mohef-ticketing — Sistem Ticketing Dukungan

Sistem ticketing untuk mengelola permintaan dan laporan dalam satu tempat — dirancang agar setiap permintaan tercatat sebagai tiket yang terpantau dan bisa ditindaklanjuti, tidak lagi tercecer di chat.

## Masalah yang Diselesaikan

Permintaan yang masuk lewat chat dan pesan pribadi mudah hilang, dobel, atau tidak jelas penanganannya. mohef-ticketing menampung permintaan sebagai tiket dengan pembagian peran dan dashboard yang memperbarui status secara real-time.

## Fitur (MVP)

- **Otentikasi pengguna:** setiap pengguna masuk dengan akun sendiri.
- **Manajemen peran (role management):** hak akses dibedakan per peran.
- **Dashboard:** pantau tiket dan aktivitas dalam satu layar, dengan notifikasi real-time.
- **Form dengan email otomatis:** alamat email terisi otomatis di form, mengurangi kesalahan input.

## Stack

Next.js 16 + React 19 + TypeScript, Tailwind CSS + shadcn, Supabase (database & autentikasi). Dukungan tema (next-themes) dan notifikasi toast (sonner) sudah terpasang.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Atur kredensial Supabase lewat environment variable sebelum menjalankan. Buka http://localhost:3000.

## Status

MVP awal — fondasi autentikasi, peran, dan dashboard sudah dibangun (Agustus 2026). Fitur tiket lanjutan masih dalam pengembangan.

## Butuh Sistem Ticketing?

Mohef Tech membangun sistem ticketing dan helpdesk untuk tim dukungan, IT support, dan layanan pelanggan. Konsultasikan kebutuhan Anda lewat WhatsApp: [Hubungi Mohef Tech](https://wa.me/6282336744354).
