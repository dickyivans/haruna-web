# Haruna Coffee — Design System

## Brand Identity

**Haruna Coffee** adalah brand kopi lokal premium dari Kalimantan Barat. Desain mencerminkan kehangatan, keaslian, dan modernitas yang accessible.

---

## Color Palette

| Token | Hex | Penggunaan |
|---|---|---|
| `--color-primary` | `#264E36` | Forest Green — warna utama brand |
| `--color-primary-light` | `#3A6B4C` | Hover state, gradient |
| `--color-primary-dark` | `#1A3826` | Pressed state, deep shadow |
| `--color-primary-faint` | `#EAF2EC` | Background card, badge |
| `--color-accent` | `#8B6914` | Warm Gold — aksen premium |
| `--color-accent-light` | `#C8A84B` | Gold highlight |
| `--color-cream` | `#F8F4EE` | Background utama halaman |
| `--color-sand` | `#EDE5D8` | Divider, subtle border |
| `--color-dark` | `#1C2B22` | Teks heading utama |
| `--color-mid` | `#4A6355` | Teks body, deskripsi |
| `--color-muted` | `#8A9E93` | Label, caption, eyebrow |
| `--color-footer-bg` | `#264E36` | Footer background |

---

## Typography

### Font Families

| Role | Font | Use Case |
|---|---|---|
| Display | `Cormorant Garamond` (serif) | Heading H1–H3, tagline, quote |
| Body | `DM Sans` (sans-serif) | Body text, navigation, label, button |

### Scale

```
H1 (Hero):    clamp(3rem, 8vw, 6.5rem) / font-bold / leading-[1.02]
H2 (Section): clamp(2rem, 4vw, 3rem)   / font-bold / leading-tight
H3 (Card):    1.125rem–1.25rem         / font-bold
Body:         1rem                      / leading-[1.8]
Small:        0.875rem                  / leading-relaxed
Caption:      0.75rem                   / uppercase / tracking-widest
```

---

## Spacing & Layout

- **Container max-width:** `1200px` dengan padding `clamp(1rem, 4vw, 2rem)`
- **Section padding:** `py-28` (112px atas & bawah)
- **Card gap:** `gap-5` (20px)
- **Section gap dalam grid:** `gap-16` (64px)

### Border Radius

| Token | Value |
|---|---|
| `--radius-sm` | 6px |
| `--radius-md` | 12px |
| `--radius-lg` | 20px |
| `--radius-xl` | 32px |
| `--radius-2xl` | 40px |
| `--radius-full` | 9999px |

---

## Component Patterns

### Cards (Standard)

```
rounded-2xl
border border-slate-100
bg-white
p-6–p-7
transition hover:-translate-y-1.5 hover:shadow-2xl hover:border-emerald-200
```

### Glow Effect on Hover

```tsx
<div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-emerald-500/15
     via-transparent to-transparent opacity-0 blur-xl
     transition-opacity duration-500 group-hover:opacity-100" />
```

### Stat Cards (Floating)

Overlap hero via `-mt-20 z-20`. Glassmorphism: `bg-white/80 backdrop-blur-md`.

### Icon Containers

```
w-12–w-14 h-12–h-14 rounded-xl
ring-1 ring-{color}/20
group-hover:scale-110 group-hover:rotate-3 transition duration-300
```

---

## Animation System

Menggunakan **Framer Motion** + `IntersectionObserver`.

### Motion Variants (reusable)

```ts
containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
}
itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}
```

### Scroll Reveal (CSS fallback)

```css
.reveal { opacity: 0; transform: translateY(28px); transition: 0.65s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }
```

### Hero Entrance Sequence

| Element | Delay |
|---|---|
| Badge | 0.15s |
| H1 Headline | 0.30s |
| Subtitle | 0.50s |
| CTA Buttons | 0.65s |
| Quick stats | 0.85s |
| Scroll indicator | 1.20s |

---

## Section Structure

```
HeroSection       — Full-viewport green gradient hero, framer-motion entrance
StatsSection      — Floating stat cards, counter animation, overlap hero (-mt-20)
AboutSection      — Split layout: image + text, floating accent card
MenuSection       — 3-col card grid with glow hover, stagger animation
HalalSection      — Split: certification visual + checklist
FeaturesSection   — 3-col card grid with icon animation
TestimonialSection — Quote cards with star rating
FranchiseSection  — Split: text + 2x2 perks grid
CtaSection        — Full-width gradient banner with rounded corners
```

---

## Navbar Design

**Style:** Floating capsule pill, `fixed top-5`, max-width `960px`, `w-[min(960px,calc(100vw-2rem))]`

- Transparent dengan subtle shadow saat di atas hero
- Lebih solid (`bg-white/96 shadow-md`) setelah scroll > 60px
- Mobile: dropdown card terpisah dengan backdrop blur
- Logo: circle icon + `haruna` wordmark (font-body bold)

---

## Background Treatments

### Hero
```css
background: linear-gradient(145deg, #1A3826 0%, #264E36 40%, #3A6B4C 70%, #1C4A30 100%)
```
+ Dot grid texture (`radial-gradient`, opacity 0.20)
+ Ambient glow orbs (blur-[120px])
+ Bottom fade to `--color-cream`

### CTA Banner
```css
background: linear-gradient(135deg, #264E36 0%, #3A6B4C 50%, #1a4a30 100%)
```

---

## Responsive Breakpoints

| Breakpoint | Behavior |
|---|---|
| `< sm (640px)` | Single column layout, reduced font sizes |
| `sm–md (640–768px)` | 2-col grids, mobile navbar dropdown |
| `md+ (768px+)` | Desktop navbar, 2-col section layouts |
| `lg+ (1024px+)` | 3-col grids, full layout |

---

## Accessibility

- Semua CTA buttons menggunakan `<Link>` dengan href yang jelas
- Scroll indicator menggunakan `aria-*` jika diimplementasi interaktif
- Gambar/placeholder menggunakan `alt` text deskriptif
- Warna teks memenuhi WCAG AA contrast ratio
