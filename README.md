# MotionPOS - Aplikasi Point of Sale (POS)

Selamat datang di MotionPOS! Ini adalah aplikasi Point of Sale (POS) berbasis web yang dibangun dengan Next.js.

## Struktur Proyek

Berikut adalah gambaran umum tentang struktur direktori proyek:

```
.
├── src
│   ├── app                 # Rute utama aplikasi (App Router)
│   │   ├── dashboard       # Halaman dashboard setelah login
│   │   ├── login           # Halaman login
│   │   ├── signup          # Halaman pendaftaran
│   │   ├── (actions)       # Server Actions untuk autentikasi
│   │   ├── layout.tsx      # Layout utama aplikasi
│   │   ├── page.tsx        # Halaman utama/landing page
│   │   └── globals.css     # File CSS global
│   ├── components
│   │   ├── 3d              # Komponen terkait 3D (dihapus)
│   │   ├── common          # Komponen umum (Header, Footer, Logo)
│   │   ├── sections        # Komponen untuk setiap bagian di landing page
│   │   └── ui              # Komponen UI dari ShadCN
│   ├── hooks               # Hook kustom React
│   └── lib                 # Utilitas, konstanta, dan konfigurasi
├── public                  # Aset statis
├── next.config.ts          # Konfigurasi Next.js
├── package.json            # Dependensi dan skrip proyek
└── tailwind.config.ts      # Konfigurasi Tailwind CSS
```

## Teknologi yang Digunakan

-   **Framework**: [Next.js](https://nextjs.org/) (dengan App Router)
-   **Bahasa**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Komponen UI**: [ShadCN/UI](https://ui.shadcn.com/)
-   **Manajemen Form**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/) untuk validasi

## Pengembangan Lokal

Untuk menjalankan proyek ini di mesin lokal Anda, ikuti langkah-langkah berikut:

1.  **Instal Dependensi**
    Jalankan perintah berikut di terminal Anda untuk menginstal semua paket yang diperlukan:
    ```bash
    npm install
    ```

2.  **Jalankan Server Pengembangan**
    Setelah instalasi selesai, jalankan server pengembangan Next.js:
    ```bash
    npm run dev
    ```

3.  **Buka Aplikasi**
    Buka browser Anda dan navigasikan ke [http://localhost:9002](http://localhost:9002). Anda akan melihat halaman utama aplikasi.

## Kredensial Login Dummy

Untuk tujuan pengembangan, sistem login menggunakan kredensial dummy:
-   **Email**: `test@test.com`
-   **Password**: `password`
