<!-- BEGIN:nextjs-agent-rules -->
# Haruna Coffee — Agent Rules

## Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 + CSS custom properties (design tokens di `globals.css`)
- **Animations:** Framer Motion (`motion`, `AnimatePresence`, Variants)
- **Icons:** Lucide React
- **UI Primitives:** Radix UI (via custom components di `src/components/ui/`)

## Project Structure

```
src/
  app/
    page.tsx          ← Home page (imports section components)
    layout.tsx        ← Root layout (Navbar + Footer wrapper)
    globals.css       ← Design tokens + base styles
  components/
    home/             ← Landing page sections (hero, stats, about, menu, …)
    layout/           ← Navbar + Footer
    ui/               ← Reusable primitives (Button, Card, Badge, …)
  lib/
    utils.ts          ← cn() helper
```

## Design Tokens

Semua warna, font, radius, dan shadow menggunakan CSS variables dari `globals.css` — JANGAN hardcode hex.

```
--color-primary        → #264E36 (forest green)
--color-cream          → #F8F4EE (background)
--font-display         → 'Cormorant Garamond' (heading)
--font-body            → 'DM Sans' (UI)
```

Lihat `DESIGN.md` untuk dokumentasi lengkap design system.

## Coding Conventions

1. Setiap section halaman → file terpisah di `src/components/home/`
2. Gunakan `"use client"` hanya jika komponen butuh hooks atau event handlers
3. Framer Motion: gunakan `whileInView` + `viewport={{ once: true }}` untuk scroll animations
4. Gunakan `containerVariants` + `itemVariants` pattern untuk staggered list animations
5. Card hover: `hover:-translate-y-1.5 hover:shadow-2xl` + glow overlay dengan `group-hover:opacity-100`
6. Counter animations: custom `useCounter` hook dengan `requestAnimationFrame`
7. Container wrapper: class `.container-haruna` (max-w-1200, auto margin, clamp padding)
8. Jangan gunakan dark mode — Haruna hanya light mode

## Forbidden Patterns

- Jangan gunakan `style={{ color: "#264E36" }}` → pakai `text-[var(--color-primary)]`
- Jangan import `next/image` untuk placeholder — gunakan div biasa
- Jangan tambahkan dependencies baru tanpa konfirmasi

## Adding New Sections

1. Buat file baru di `src/components/home/nama-section.tsx`
2. Export named function `export function NamaSection()`
3. Import di `src/app/page.tsx`

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code.
<!-- END:nextjs-agent-rules -->
