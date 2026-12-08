"use client"

import { motion } from "framer-motion"
import { ArrowRight, BookOpen } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MENU_ITEMS, getDisplayPrice } from "@/lib/menu-data"

// Menu pilihan untuk sorotan di home — diambil dari data buku menu.
const HIGHLIGHT_NAMES = [
  "Kopi Susu Haruna",
  "Matcha",
  "Salted Egg Chicken",
  "Nasi Goreng Rendang",
] as const

const highlights = HIGHLIGHT_NAMES.map((name) => {
  const item = MENU_ITEMS.find((i) => i.name === name)
  if (!item) throw new Error(`Menu highlight tidak ditemukan: ${name}`)
  return item
})

// Series unggulan (chip) — mengikuti penamaan buku menu.
const featuredSeries = ["Signature Series", "Coffee Series", "Matcha Series", "Local's Favourite", "Kids Meal"]

export function MenuSection() {
  return (
    <section className="py-28 bg-white">
      <div className="container-haruna">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ── Visual: cover buku menu ── */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto w-full max-w-md lg:mx-0"
          >
            <div className="absolute -inset-3 rounded-[2.4rem] bg-gradient-to-br from-[var(--color-primary)]/12 via-transparent to-[var(--color-accent)]/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-black/5">
              <img
                src="/menu-book/cover.jpg"
                alt="Cover The Menu Book Haruna"
                className="aspect-[71/100] w-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* ── Content ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest text-[var(--color-muted)] mb-3"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Menu
            </p>
            <h2
              className="text-[clamp(2rem,4vw,3rem)] font-bold leading-tight text-[var(--color-dark)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Kehangatan Tersaji
              <br />
              <span className="text-[var(--color-primary)]">di Setiap Hidangan</span>
            </h2>
            <p
              className="mt-5 max-w-md text-base leading-relaxed text-[var(--color-mid)]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Signature coffee, matcha ceremonial grade, mocktail menyegarkan, sampai
              masakan rumahan yang hangat — semua diracik dengan sepenuh hati.
            </p>

            {/* Series chips */}
            <div className="mt-6 flex flex-wrap gap-2">
              {featuredSeries.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-[var(--color-primary-faint)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-primary)]"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {s}
                </span>
              ))}
            </div>

            {/* Highlight list */}
            <div className="mt-8 divide-y divide-[var(--color-sand)] border-y border-[var(--color-sand)]">
              {highlights.map((item) => (
                <div key={item.name} className="flex items-baseline justify-between gap-4 py-3">
                  <div>
                    <h3
                      className="text-base font-bold text-[var(--color-dark)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.name}
                    </h3>
                    <p
                      className="text-xs text-[var(--color-muted)]"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {item.series}
                    </p>
                  </div>
                  <span
                    className="shrink-0 whitespace-nowrap text-sm font-bold text-[var(--color-primary)]"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {item.variants ? "mulai " : ""}
                    {getDisplayPrice(item)}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/menu">
                  Lihat Semua Menu <ArrowRight size={16} className="ml-1" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/menu">
                  <BookOpen size={16} className="mr-1.5" /> Buku Menu
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
