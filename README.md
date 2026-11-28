# UndangKita.id — Undangan Digital Web

Website layanan pembuatan undangan online digital (**UndangKita.id**) yang diambil dari deployment Firebase Hosting (`https://friendlychat-9ce0a.web.app/`), dilengkapi panel login dan dashboard admin.

## Struktur File

- `index.html` — Halaman utama (landing page jasa pembuatan undangan digital, kategori acara, fitur, paket harga, cara pesan, dan FAQ).
- `undangan.html` — Halaman demo template undangan digital interaktif (cover pembuka, countdown timer, Google Maps, Google Calendar, RSVP WhatsApp, dan mode kustomisasi via URL query parameter / modal edit).
- `admin.html` — Halaman login admin & dashboard pengelolaan acara, daftar tamu, import tamu massal, generator link undangan personal, kirim WhatsApp, dan backup/restore JSON.
- `firebase-config.js` — Konfigurasi opsional untuk mengaktifkan **Firebase Authentication (Gratis / Spark Plan)**.
- `.github/workflows/deploy.yml` — GitHub Actions CI/CD otomatis: setiap `push` ke branch `main`, workflow akan otomatis memperbarui `firebase-config.js` dari GitHub Secrets/Variables lalu deploy ke GitHub Pages.
- `.env.example` — Daftar environment variables / GitHub Secrets yang digunakan saat deploy.

## Auto-Deploy (GitHub Actions + Config Update)

Setiap kali ada `push` ke branch `main`, workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) akan berjalan otomatis:

1. Membaca konfigurasi dari **GitHub Repository Settings → Secrets and variables → Actions** (lihat daftar nama variabel di `.env.example`).
2. Men-generate ulang `firebase-config.js` secara otomatis saat build (jika secret belum diisi, otomatis memakai Mode Lokal gratis).
3. Mendeploy hasil build ke **GitHub Pages** (`https://adihandoko.github.io/undangkita-web/`).

## Sistem Login Admin (100% Gratis)

`admin.html` mendukung 2 mode autentikasi gratis:

1. **Mode Lokal (Aktif otomatis tanpa setup):**
   - Username bawaan: `admin`
   - Password bawaan: `undangkita2026`
   - Password di-hash dengan SHA-256, dilengkapi proteksi lockout 5x gagal login, dan bisa diganti kapan saja di menu **Pengaturan**.
2. **Mode Firebase Authentication (Gratis hingga 50.000 MAU/bulan, direkomendasikan untuk production):**
   - Buka Firebase Console → **Authentication** → aktifkan **Email/Password** → buat user admin di tab **Users**.
   - Isi `firebaseConfig` di `firebase-config.js` lalu ubah `enabled: false` menjadi `enabled: true`.

## Teknologi

- HTML5 & Vanilla JavaScript
- [Tailwind CSS (CDN)](https://tailwindcss.com/)
- [Font Awesome 6 (CDN)](https://fontawesome.com/)
- [Google Fonts](https://fonts.google.com/) (`Plus Jakarta Sans`, `Cormorant Garamond`, `Playfair Display`)

## Cara Menjalankan Lokal

Cukup buka `index.html` atau `admin.html` di browser, atau jalankan server statis lokal (misalnya dengan VS Code Live Server, `npx serve`, atau `python -m http.server`).
