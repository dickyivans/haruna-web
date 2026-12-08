@AGENTS.md

# Coding Rules

@.claude/rules/ecc/common/coding-style.md
@.claude/rules/ecc/common/security.md
@.claude/rules/ecc/common/testing.md
@.claude/rules/ecc/common/patterns.md
@.claude/rules/ecc/typescript/coding-style.md
@.claude/rules/ecc/typescript/security.md
@.claude/rules/ecc/typescript/patterns.md
@.claude/rules/ecc/react/coding-style.md
@.claude/rules/ecc/react/patterns.md
@.claude/rules/ecc/web/coding-style.md
@.claude/rules/ecc/web/security.md

# Claude-Specific Notes

## Running the Dev Server

```bash
cd /Users/dp/WebProjects/haruna-web
npm run dev
# → http://localhost:3000
```

## Quick Reference

- **Home page sections:** `src/app/page.tsx` (orchestrator)
- **Design tokens:** `src/app/globals.css`
- **Full design doc:** `DESIGN.md`
- **Navbar:** `src/components/layout/navbar.tsx` — floating capsule pill
- **Footer:** `src/components/layout/footer.tsx` — forest green background

## When Making Visual Changes

1. Ikuti design tokens dari `globals.css` — jangan hardcode warna
2. Animasi masuk: `initial → whileInView` dengan `viewport={{ once: true }}`
3. Hover cards: tambahkan class `group` di wrapper, efek di child
4. Gunakan `motion.div` dari `framer-motion` untuk animasi entrance

## Component File Checklist

Setiap komponen section baru harus:
- `"use client"` di baris pertama jika ada hooks
- Export named function (bukan default)
- Menggunakan `container-haruna` class untuk max-width
- Section padding: `py-28`
