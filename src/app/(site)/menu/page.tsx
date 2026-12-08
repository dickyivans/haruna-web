"use client"

import { useState, useMemo, useCallback } from "react"
import { motion, type Variants } from "framer-motion"
import { Search, BookOpen, ImageIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { MenuBookViewer } from "@/components/menu/menu-book-viewer"
import {
  MENU_ITEMS,
  MENU_SERIES,
  MENU_CATEGORIES,
  bookPageIndex,
  type MenuCategory,
  type MenuItem,
} from "@/lib/menu-data"

type Filter = MenuCategory | "Semua"

// Aksen warna per kategori untuk garis kiri kartu & chip.
const categoryAccent: Record<MenuCategory, string> = {
  Signature: "var(--color-accent)",
  Coffee: "#7B5E3B",
  "Non-Coffee": "var(--color-primary-light)",
  Makanan: "#A14B2A",
  Camilan: "#B08515",
  Kids: "#3A6B8C",
}

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
}
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<Filter>("Semua")
  const [query, setQuery] = useState("")
  const [viewerOpen, setViewerOpen] = useState(false)
  const [viewerIndex, setViewerIndex] = useState(0)

  const openBook = useCallback((page: number) => {
    setViewerIndex(bookPageIndex(page))
    setViewerOpen(true)
  }, [])

  const openCover = useCallback(() => {
    setViewerIndex(0)
    setViewerOpen(true)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MENU_ITEMS.filter((item) => {
      const matchCat = activeCategory === "Semua" || item.category === activeCategory
      const matchQ =
        q === "" ||
        item.name.toLowerCase().includes(q) ||
        item.series.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q)
      return matchCat && matchQ
    })
  }, [activeCategory, query])

  // Kelompokkan hasil per series, mengikuti urutan MENU_SERIES.
  const grouped = useMemo(() => {
    return MENU_SERIES.map((series) => ({
      series,
      items: filtered.filter((i) => i.series === series.name),
    })).filter((g) => g.items.length > 0)
  }, [filtered])

  return (
    <div className="min-h-screen bg-[var(--color-cream)]">
      {/* ── Hero Banner ── */}
      <section
        className="relative pt-36 pb-28 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 60%, #1a4a30 100%)",
        }}
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="container-haruna relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p
              className="text-xs font-bold uppercase tracking-widest text-white/50 mb-3"
              style={{ fontFamily: "var(--font-body)" }}
            >
              The Menu Book
            </p>
            <h1
              className="text-[clamp(2.5rem,5vw,4.25rem)] font-bold text-white leading-[1.05] mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Menemani Momen,<br />Merayakan Rasa.
            </h1>
            <p
              className="text-white/70 text-base leading-relaxed max-w-xl"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Kami percaya bahwa hal-hal baik bermula dari ketulusan meracik bahan terbaik.
              Temukan perpaduan rasa yang konsisten dan siap menjadi teman setia di setiap
              ruang ceritamu hari ini.
            </p>

            <button
              onClick={openCover}
              className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-white/95 px-6 py-3 text-sm font-semibold text-[var(--color-primary)] shadow-lg transition hover:bg-white"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <BookOpen className="h-4 w-4" />
              Buka Buku Menu
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── Sticky toolbar: search + category tabs ── */}
      <div className="sticky top-0 z-40 border-b border-[var(--color-sand)] bg-[var(--color-cream)]/92 backdrop-blur-md">
        <div className="container-haruna py-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative lg:w-72 shrink-0">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-muted)]"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari menu, mis. matcha…"
                className="w-full rounded-full border border-[rgba(38,78,54,0.14)] bg-white py-2.5 pl-9 pr-4 text-sm text-[var(--color-dark)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
                style={{ fontFamily: "var(--font-body)" }}
              />
            </div>
            <div className="flex flex-1 gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                    activeCategory === cat.value
                      ? "bg-[var(--color-primary)] text-white shadow-sm"
                      : "bg-white text-[var(--color-mid)] hover:bg-[var(--color-primary-faint)] hover:text-[var(--color-primary)]"
                  }`}
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Menu list grouped by series ── */}
      <div className="container-haruna py-14">
        {grouped.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <span className="text-5xl mb-4">🍵</span>
            <p
              className="text-lg font-semibold text-[var(--color-mid)]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Menu tidak ditemukan
            </p>
            <p
              className="mt-1 text-sm text-[var(--color-muted)]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Coba kata kunci lain atau pilih kategori berbeda.
            </p>
          </div>
        ) : (
          <div className="space-y-16">
            {grouped.map(({ series, items }) => (
              <section key={series.name}>
                {/* Series header */}
                <div className="mb-7 flex items-end justify-between gap-4 border-b border-[var(--color-sand)] pb-4">
                  <div>
                    <h2
                      className="text-[clamp(1.6rem,3vw,2.25rem)] font-bold text-[var(--color-dark)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {series.name}
                    </h2>
                    <p
                      className="mt-0.5 text-sm text-[var(--color-muted)]"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {series.tagline}
                    </p>
                  </div>
                  <span
                    className="shrink-0 text-xs font-semibold text-[var(--color-muted)]"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {items.length} menu
                  </span>
                </div>

                {/* Cards */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
                >
                  {items.map((item) => (
                    <MenuCard key={item.name} item={item} onOpen={openBook} />
                  ))}
                </motion.div>
              </section>
            ))}
          </div>
        )}
      </div>

      {/* ── Full menu book banner ── */}
      <section className="container-haruna pb-24">
        <button
          onClick={openCover}
          className="group relative flex w-full flex-col items-start gap-4 overflow-hidden rounded-[2rem] p-8 text-left sm:flex-row sm:items-center sm:justify-between sm:p-10"
          style={{
            background:
              "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 55%, #1a4a30 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-widest text-white/50">
              Versi Lengkap
            </p>
            <h3
              className="mt-1 text-2xl font-bold text-white sm:text-3xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Rasa Terbaik untukmu Ru Mate
            </h3>
            <p
              className="mt-2 max-w-xl text-sm text-white/70"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Biarkan lembaran ini membantumu menemukan teman terbaik hari ini Ru Mate.
              Setiap menu tersaji dengan detail yang jujur dan keindahan yang terjaga,
              khusus dirancang untuk menemani setiap cerita dan produktivitasmu.
            </p>
          </div>
          <span className="relative inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--color-primary)] transition group-hover:gap-3">
            <BookOpen className="h-4 w-4" />
            Buka Buku Menu
          </span>
        </button>
      </section>

      <MenuBookViewer
        isOpen={viewerOpen}
        index={viewerIndex}
        onClose={() => setViewerOpen(false)}
        onIndexChange={setViewerIndex}
      />
    </div>
  )
}

function MenuCard({ item, onOpen }: { item: MenuItem; onOpen: (page: number) => void }) {
  const accent = categoryAccent[item.category]
  return (
    <motion.button
      variants={itemVariants}
      onClick={() => onOpen(item.page)}
      aria-label={`Lihat ${item.name} di buku menu`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200/70 hover:shadow-xl hover:shadow-[var(--color-primary)]/10"
    >
      {/* Accent bar */}
      <span
        className="absolute left-0 top-0 h-full w-1 origin-top scale-y-0 transition-transform duration-300 group-hover:scale-y-100"
        style={{ background: accent }}
      />

      <div className="flex items-start justify-between gap-3">
        <h3
          className="text-lg font-bold leading-snug text-[var(--color-dark)] transition-colors group-hover:text-[var(--color-primary)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {item.name}
        </h3>
        {item.badge && (
          <Badge
            variant="secondary"
            className="shrink-0 text-[10px] font-bold uppercase tracking-wider"
            style={{ backgroundColor: `${accent}1A`, color: accent }}
          >
            {item.badge}
          </Badge>
        )}
      </div>

      <p
        className="mt-1.5 flex-1 text-sm leading-relaxed text-[var(--color-mid)]"
        style={{ fontFamily: "var(--font-body)" }}
      >
        {item.desc}
      </p>

      <div className="mt-4 flex items-end justify-between gap-3">
        <div style={{ fontFamily: "var(--font-body)" }}>
          {item.variants ? (
            <div className="flex flex-col gap-0.5">
              {item.variants.map((v) => (
                <span key={v.label} className="text-sm">
                  <span className="text-[var(--color-muted)]">{v.label}: </span>
                  <span className="font-bold text-[var(--color-primary)]">{v.price}</span>
                </span>
              ))}
            </div>
          ) : (
            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold text-[var(--color-primary)]">
                {item.price}
              </span>
              {item.priceBefore && (
                <span className="text-xs text-[var(--color-muted)] line-through">
                  {item.priceBefore}
                </span>
              )}
            </div>
          )}
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--color-muted)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ImageIcon className="h-3.5 w-3.5" />
          Lihat foto
        </span>
      </div>
    </motion.button>
  )
}
