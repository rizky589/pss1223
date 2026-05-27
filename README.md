# PSS Next.js Migration

Migrasi project PSS dari Flask/Jinja/SQLite ke Next.js App Router, React, TypeScript, Tailwind CSS, shadcn-style UI, Supabase Auth/Database/Storage, Zustand, React Hook Form, Zod, Axios, NProgress, Sonner, Framer Motion, GSAP-ready, `next/image`, dan `next/font`.

Kode Flask/Python lama sudah dihapus; repository ini sekarang berisi stack Next.js.

## Setup

1. Buat project Supabase, lalu jalankan `supabase/schema.sql` di SQL Editor.
2. Isi `.env.local` dari `.env.example`.
3. Install dependency: `npm install`.
4. Jalankan lokal: `npm run dev`.
5. Untuk admin pertama, daftar lewat `/register`, lalu ubah `profiles.role` user tersebut menjadi `admin` di Supabase.

## Deployment Vercel Free

Import repository ke Vercel, tambahkan environment variable Supabase, lalu deploy. Storage bucket publik bernama `pss` dipakai untuk foto dan dokumen.
