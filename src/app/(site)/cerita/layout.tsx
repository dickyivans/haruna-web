import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Cerita Kami",
  description: "Kisah, filosofi, dan perjalanan Haruna menghadirkan kopi lokal terbaik dari Kalimantan Barat.",
  alternates: { canonical: "/cerita" },
}

export default function CeritaLayout({ children }: { children: React.ReactNode }) {
  return children
}
