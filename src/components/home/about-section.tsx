"use client"

import { motion } from "framer-motion"
import { ArrowRight, Coffee, Heart, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PhotoSlideshow } from "@/components/ui/photo-slideshow"

const ABOUT_SLIDES = [
  { src: "/foto/tim-haruna.webp", alt: "Crew Haruna di balik bar" },
  { src: "/foto/baru-21.webp", alt: "Tamu Haruna menikmati sajian di bawah lampu gantung" },
  { src: "/foto/baru-09.webp", alt: "Mesin espresso Haruna dengan secangkir kopi hangat" },
  { src: "/foto/baru-11.webp", alt: "Secangkir kopi Haruna dengan latte art" },
]

const pillars = [
  { icon: Coffee, label: "Kopi Berkualitas" },
  { icon: Heart, label: "Diracik Sepenuh Hati" },
  { icon: Leaf, label: "Bahan Lokal Pilihan" },
]

export function AboutSection() {
  return (
    <section className="py-28 bg-[var(--color-cream)]">
      <div className="container-haruna">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main card with team image */}
            <div className="relative rounded-[var(--radius-xl)] overflow-hidden aspect-[4/3] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] shadow-[var(--shadow-lg)]">
              <PhotoSlideshow
                slides={ABOUT_SLIDES}
                intervalMs={5500}
                zoom
                imageClassName="object-center"
              />

              {/* Decorative corner badge */}
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1.5 z-10">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-white text-xs font-semibold">Sejak 2021</span>
              </div>
            </div>

            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-6 rounded-2xl bg-white border border-[var(--color-sand)] shadow-[var(--shadow-md)] px-5 py-4"
            >
              <p
                className="text-3xl font-black text-[var(--color-primary)] leading-none"
                style={{ fontFamily: "var(--font-display)" }}
              >
                5+
              </p>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-muted)] mt-1">
                Tahun Berpengalaman
              </p>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest text-[var(--color-muted)] mb-3"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Tentang Kami
            </p>
            <h2
              className="text-[clamp(2.5rem,5vw,3.5rem)] font-bold leading-[1.08] text-[var(--color-primary)] mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Dear Ru Mate
            </h2>
            <p
              className="text-base text-[var(--color-mid)] leading-[1.85] mb-8"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Di Haruna, kami percaya bahwa hal-hal baik membutuhkan waktu untuk
              bertumbuh. Itulah mengapa setiap rasa yang kami racik dan pelayanan yang
              kami hadirkan selalu berakar pada kualitas dan ketulusan. Kami ingin
              memastikan setiap momen yang Anda habiskan di sini menjadi cerita yang
              bermakna. Karena bagi kami, kenyamanan Anda adalah ruang bagi kami untuk
              terus berkembang, melangkah berdampingan di setiap musim kehidupan.
            </p>

            {/* Pillars */}
            <div className="flex flex-nowrap gap-2 mb-8">
              {pillars.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 rounded-full bg-[var(--color-primary-faint)] border border-[rgba(38,78,54,0.12)] px-3 py-2 shrink-0"
                >
                  <Icon size={14} className="text-[var(--color-primary)]" />
                  <span
                    className="text-sm font-semibold text-[var(--color-primary)]"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <Button size="lg" asChild>
              <Link href="/cerita">
                Baca Cerita Kami <ArrowRight size={16} className="ml-1" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
