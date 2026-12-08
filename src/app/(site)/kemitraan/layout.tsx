import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Kemitraan",
  description: "Peluang kemitraan & franchise Haruna. Tumbuh bersama brand kopi lokal Kalimantan Barat.",
  alternates: { canonical: "/kemitraan" },
}

export default function KemitraanLayout({ children }: { children: React.ReactNode }) {
  return children
}
