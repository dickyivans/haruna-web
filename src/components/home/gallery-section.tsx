"use client"

import { motion } from "framer-motion"
import { PhotoSlideshow } from "@/components/ui/photo-slideshow"

/**
 * Tiap kotak berganti foto sendiri seperti latar hero.
 * `intervalMs` sengaja dibuat beda-beda supaya kelimanya tidak berganti serentak.
 */
const tiles = [
  {
    label: "Suasana Utama",
    intervalMs: 5200,
    slides: [
      { src: "/foto/baru-19.webp", alt: "Ruang utama Haruna dengan dinding rak bercahaya" },
      { src: "/foto/baru-22.webp", alt: "Suasana ruang dalam Haruna dari balik kaca" },
      { src: "/foto/baru-21.webp", alt: "Tamu Haruna menikmati sajian di bawah lampu gantung" },
    ],
  },
  {
    label: "Bar Area",
    intervalMs: 5900,
    slides: [
      { src: "/foto/baru-09.webp", alt: "Mesin espresso Haruna dengan secangkir kopi" },
      { src: "/foto/baru-06.webp", alt: "Area bar Haruna dengan peralatan seduh" },
      { src: "/foto/baru-07.webp", alt: "Barista Haruna meracik kopi" },
      { src: "/foto/baru-32.webp", alt: "Etalase kudapan Haruna" },
    ],
  },
  {
    label: "Area Outdoor",
    intervalMs: 6600,
    slides: [
      { src: "/foto/baru-29.webp", alt: "Area outdoor Haruna yang rindang" },
      { src: "/foto/baru-18.webp", alt: "Area outdoor beratap dengan kursi tinggi" },
      { src: "/foto/baru-31.webp", alt: "Rimbun pepohonan dan lampu gantung di area luar Haruna" },
    ],
  },
  {
    label: "Corner Favorit",
    intervalMs: 7300,
    slides: [
      { src: "/foto/baru-34.webp", alt: "Sudut berbingkai foto dengan meja untuk dua orang" },
      { src: "/foto/baru-33.webp", alt: "Dinding hijau penuh bingkai foto hitam putih" },
      { src: "/foto/baru-03.webp", alt: "Meja di tepi jendela Haruna" },
    ],
  },
  {
    label: "Sudut Santai",
    intervalMs: 8000,
    slides: [
      { src: "/foto/baru-35.webp", alt: "Deretan kursi santai Haruna menghadap jendela" },
      { src: "/foto/baru-04.webp", alt: "Tempat duduk santai di bawah pepohonan" },
      { src: "/foto/baru-01.webp", alt: "Sudut semi-outdoor Haruna dengan tanaman" },
      { src: "/foto/baru-02.webp", alt: "Jalur menuju area santai Haruna" },
    ],
  },
]

export function GallerySection() {
  return (
    <section className="pt-4 pb-28 bg-[var(--color-cream)]">
      <div className="container-haruna">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <p
            className="text-xs font-bold uppercase tracking-widest text-[var(--color-muted)] mb-3"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Galeri
          </p>
          <h2
            className="text-[clamp(2rem,4vw,3rem)] font-bold text-[var(--color-dark)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Vibes <span className="text-[var(--color-primary)]">Kedai Kami</span>
          </h2>
          <p
            className="mt-4 text-base text-[var(--color-mid)] max-w-md mx-auto"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Intip ruang hangat tempat langkah diperlambat dan cerita-cerita bertemu
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-3 h-[380px] lg:h-[520px] overflow-hidden"
        >
          {/* Large left image — row-span-2 */}
          <div className="row-span-2 rounded-3xl overflow-hidden relative bg-[var(--color-primary)]">
            <PhotoSlideshow
              slides={tiles[0].slides}
              intervalMs={tiles[0].intervalMs}
              zoom
              imageClassName="object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <span className="absolute bottom-4 left-4 text-white text-xs font-semibold drop-shadow">
              {tiles[0].label}
            </span>
          </div>

          {/* 4 smaller images */}
          {tiles.slice(1).map((tile, i) => (
            <div
              key={tile.label}
              className={`rounded-3xl overflow-hidden relative bg-[var(--color-primary)]${i >= 2 ? " hidden lg:block" : ""}`}
            >
              <PhotoSlideshow
                slides={tile.slides}
                intervalMs={tile.intervalMs}
                zoom
                imageClassName="object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <span className="absolute bottom-3 left-3 text-white text-xs font-semibold drop-shadow">
                {tile.label}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex justify-center mt-8"
        >
          <a
            href="https://instagram.com/haruna.pnk/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[var(--color-primary)]/20 bg-white text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white hover:border-transparent transition-all duration-300"
            aria-label="Instagram haruna.pnk"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span className="text-sm font-semibold" style={{ fontFamily: "var(--font-body)" }}>haruna.pnk</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
