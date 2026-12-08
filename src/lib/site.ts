// Domain situs publik (untuk SEO / canonical / OG). Bisa di-override via env saat build.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://haruna.coffee").replace(/\/$/, "")

export const SITE_NAME = "Haruna"
export const SITE_DESCRIPTION =
  "Haruna — kafe kopi lokal favorit di Pontianak sejak 2021. Suasana cozy full-AC, ruang VIP, area outdoor rindang, manual brew, dan ratusan ulasan bintang 4,8. Reservasi tempat untuk nongkrong & healing bareng kopi."
export const SITE_INSTAGRAM = "https://instagram.com/haruna.pnk"
