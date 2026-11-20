# Portofolio — Faisal Maulud Fazry

Single-page portfolio. React + TypeScript + Vite + Tailwind CSS.

## Menjalankan

```bash
npm install
npm run dev       # development
npm run build     # production build (tsc + vite)
npm run preview   # cek hasil build
```

## Mengedit konten

Semua teks, project, skill, dan link ada di **`src/content.ts`**. Komponen tidak menyimpan copy sendiri, jadi cukup edit file itu.

- Tambah project → isi array `projects` (taruh gambar di `public/images/`, format `.webp` disarankan, lebar ±800px).
- Ubah skill/tool → array `skills` dan `tools`.
- Ganti form → `formspreeId`.
- Angka "8+" dan "3+" di `profile.stats` masih dari versi lama, cek lagi.

## Catatan performa

- Gambar sudah di-resize dan di-convert ke WebP (total `public/images` ±170 KB).
- Animasi berbasis CSS atau `IntersectionObserver`, tanpa library animasi.
- `prefers-reduced-motion` dihormati: animasi diganti tampilan statis.

## Struktur

```
src/
  content.ts        data & copy (edit di sini)
  hooks.ts          useReveal, useActiveSection, useCountUp, usePrefersReducedMotion
  components/
    Terminal.tsx    terminal interaktif di hero (help, whoami, projects, cd, ...)
    Hero.tsx        hero + spotlight mouse
    About.tsx       bio + stat count-up
    Work.tsx        kartu project
    Stack.tsx       skill & tools
    Contact.tsx     social links + form Formspree
    Nav.tsx         navigasi, indikator section aktif, progress bar scroll
```
