# Editorial Portfolio Template

Mobile-first portfolio template inspired by editorial magazines. Built with Next.js (App Router), Tailwind CSS, TypeScript, and client-side data from Google Sheets.

## Tech Stack
- Next.js 15 (App Router)
- Tailwind CSS
- TypeScript
- Client-only fetch (no backend)

## Dokumentasi Setup
1) Install dependencies (Node 18+):
```bash
npm install
```
2) Jalankan pengembangan:
```bash
npm run dev
```
   Buka http://localhost:3000.
3) Build & preview production:
```bash
npm run build && npm run start
```
4) Cek lint:
```bash
npm run lint
```

## Dokumentasi Penggunaan
- **Edit konten teks**: ubah copy di `components/Hero.tsx`, `components/About.tsx`, `components/Services.tsx`, `components/CaseStudy.tsx`, dan `components/Contact.tsx`.
- **Kontak**: ganti tautan WhatsApp & email di `components/Contact.tsx`.
- **Data Project (dinamis)**:
  - Struktur Google Sheet: kolom `title | description | image | tags` (tags dipisah koma).
  - Gunakan Sheet ID Anda dan tab name di `lib/fetchData.ts` (konstanta `SHEET_ID` dan `SHEET_TAB`).
  - Link sheet harus bisa dibaca publik. Template saat ini memakai contoh: https://docs.google.com/spreadsheets/d/1GbRugCJAkxtvRl2G9KXMBX9FbSXe51wnvoSIKAY6tQk/edit
  - Endpoint JSON otomatis: `https://opensheet.elk.sh/<SHEET_ID>/<TAB_NAME>`.
  - **Data dummy cepat**: salin tabel contoh ini ke baris 1 (pastikan header sama persis):  
    | title | description | image | tags |  
    | --- | --- | --- | --- |  
    | Editorial Landing Page | Magazine-inspired hero dengan grid asimetris. | https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80 | Next.js, Tailwind, Animation |  
    | E-commerce Lookbook | Lookbook produk + storytelling musiman. | https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80 | Shopify, UI Kit, Responsive |  
    | SaaS Insights Dashboard | Dashboard data-dense dengan hierarchy editorial. | https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=1200&q=80 | Design System, UX Writing, Metrics |
- **Data Copy (semua teks halaman)**:
  - Buat tab baru bernama `copy` dengan header `key | value`.
  - Isi baris sesuai kunci berikut (boleh ditambah sendiri):  
    - `hero.kicker`, `hero.name`, `hero.role`, `hero.pitch`, `hero.location`, `hero.cta_primary_text`, `hero.cta_primary_href`, `hero.cta_secondary_text`, `hero.cta_secondary_href`  
    - `about.section`, `about.title`, `about.body`, `about.pills` (pisahkan dengan koma), `about.image`  
    - `services.section`, `services.title`, `services.items` (format: `Title::Description|Title::Description|...`)  
    - `case.badge`, `case.section`, `case.title`, `case.body`, `case.metrics` (format: `Label::Value|Label::Value`), `case.bullets` (pisah dengan `|`), `case.image`  
    - `contact.section`, `contact.title`, `contact.body`, `contact.whatsapp_text`, `contact.email_text`, `contact.whatsapp_url`, `contact.email_url`  
  - Contoh cepat di tab `copy` (header `key | value`):  
    - `hero.name | Alex Rivera`  
    - `services.items | UI Architecture::Design systems...|Web Animation::Micro-interactions...`  
    - `case.metrics | Engagement::25.7%|Bounce Rate::-18%|Ship Time::4 weeks`
- **Gambar**: komponen menggunakan gambar Unsplash bawaan; ganti URL sesuai aset Anda. Remote image domain diizinkan di `next.config.ts`.

## Struktur Proyek
- `app/` — App Router pages & layout
- `components/` — Bagian UI modular (Hero, About, Projects, Services, CaseStudy, Contact)
- `lib/fetchData.ts` — Helper fetch Google Sheets
- `types/project.ts` — Definisi tipe project
- `public/` — Favicons & statis lain

## Catatan
- Mobile-first grid (`grid-cols-1` → `md:grid-cols-2` → `lg:grid-cols-3`).
- Hover micro-interactions + 44px min button height.
- Tanpa backend/auth; aman untuk static hosting atau Vercel.

## Panduan Fitur (apa & bagaimana mengubah)
- **Hero**: Perkenalan singkat (nama, peran, pitch, lokasi, CTA). Edit di tab `copy` dengan kunci `hero.*`.
- **About**: Cerita singkat + bullet keahlian + foto. Kunci `about.*` di tab `copy`; foto via URL `about.image`.
- **Projects**: Grid proyek dari tab `projects` (kolom `title | description | image | tags`). Setiap baris = 1 kartu.
- **Services**: Daftar layanan (2 kolom mobile, 4 desktop). Atur lewat `services.section`, `services.title`, dan `services.items` (format `Judul::Deskripsi|Judul::Deskripsi`) di tab `copy`.
- **Case Study / Featured Work**: Sorotan proyek unggulan lengkap dengan metrik. Atur `case.*` di tab `copy` (badge, title, body, metrics, bullets, image).
- **Contact**: CTA WhatsApp & Email. Ubah `contact.*` di tab `copy`.
- **Typography & warna**: Diatur via Tailwind theme (`tailwind.config.ts`) dan CSS dasar di `app/globals.css`.
- **Gambar eksternal**: Domain diizinkan di `next.config.ts` (tambah jika pakai CDN lain).

Selamat membangun dan jual template ini! 🚀
