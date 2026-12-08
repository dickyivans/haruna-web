import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Menu",
  description: "Jelajahi menu kopi, non-kopi, dan makanan khas Haruna — kopi lokal premium Kalimantan Barat.",
  alternates: { canonical: "/menu" },
}

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return children
}
