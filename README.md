# Chill - Movie Streaming Platform 🎬

Chill adalah sebuah aplikasi web tiruan (mockup) platform *streaming* film dan acara TV yang dirancang untuk memberikan pengalaman antarmuka (*user interface*) yang modern dan responsif. Proyek ini dibangun untuk melatih kemampuan dasar pengembangan antarmuka menggunakan **React JS** dan pola komponen arsitektur modular (*reusable component*).

Proyek ini telah dikembangkan sebagai respons terhadap "Mission Intermediate Front End 1B".

## 🛠️ Tech Stack yang Digunakan
- **Framework:** Next.js (App Router)
- **Library Utama:** React.js
- **Styling:** Vanilla CSS (Pendekatan berbasis variabel dan utilitas khusus)
- **Iconography:** Lucide-React
- **Bahasa:** JavaScript murni (Tanpa TypeScript)

---

## ⚙️ Persyaratan Sistem (Prerequisites)
Sebelum menjalankan proyek ini, pastikan Anda telah menginstal:
- **Node.js** (Versi 18.17 atau lebih baru direkomendasikan)
- **npm** (Node Package Manager - biasanya sudah terinstal bersama Node.js)

---

## 🚀 Cara Instalasi

Ikuti langkah-langkah di bawah ini untuk menginstal dan menyiapkan proyek di komputer lokal Anda:

1. **Buka Terminal/Command Prompt**
   Buka terminal, lalu arahkan (*navigate*) ke direktori proyek utama (tempat di mana file `package.json` berada).

2. **Instal Dependencies (Dependensi)**
   Jalankan perintah berikut untuk mengunduh dan menginstal semua paket dan *library* pendukung yang dibutuhkan:
   ```bash
   npm install
   ```
   *Tunggu hingga proses instalasi selesai. Akan muncul folder `node_modules` jika sudah berhasil.*

---

## 🖥️ Cara Menjalankan Aplikasi

Setelah proses instalasi selesai, ikuti langkah ini untuk menjalankan aplikasi pada mode pengembangan (*development*):

1. **Jalankan Development Server**
   Di dalam terminal pada direktori yang sama, ketik perintah berikut:
   ```bash
   npm run dev
   ```

2. **Buka di Browser**
   Setelah terminal memunculkan pesan bahwa *server* telah siap (biasanya memunculkan teks hijau "Ready in x ms"), buka *browser* web Anda (Chrome, Firefox, Safari, dll).
   Lalu, kunjungi URL berikut:
   ```
   http://localhost:3000
   ```

3. **Eksplorasi Halaman**
   Saat ini, aplikasi memiliki 3 rute halaman utama yang dapat Anda jelajahi:
   - **Beranda (Homepage):** `http://localhost:3000/`
   - **Masuk (Login):** `http://localhost:3000/login`
   - **Daftar (Register):** `http://localhost:3000/register`

---

## 🧱 Struktur Direktori Komponen UI
Proyek ini mengimplementasikan konsep *slicing* dengan hierarki komponen agar mudah dikelola dan digunakan berulang (*reusable*):
- `src/components/AuthForm/` - Komponen wadah formulir autentikasi.
- `src/components/Button/` - Komponen tombol interaktif.
- `src/components/Input/` - Komponen *input* bidang teks dengan fitur lihat kata sandi.
- `src/components/Navbar/` - Bar navigasi utama.
- `src/components/Hero/` - *Banner* utama beranda.
- `src/components/MovieCard/` - Kartu *thumbnail* daftar film.

Selamat mengeksplorasi kode program! 🚀
