"use client"

import { useState } from "react"
import { motion, type Variants } from "framer-motion"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { PhotoSlideshow } from "@/components/ui/photo-slideshow"

// ── Animation helpers ──
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

/** Foto untuk kotak besar di bagian "Bertumbuh Bersama Keseharianmu". */
const CERITA_SLIDES = [
  { src: "/foto/tim-haruna.webp", alt: "Crew Haruna di balik bar" },
  { src: "/foto/baru-33.webp", alt: "Dinding hijau penuh bingkai foto perjalanan Haruna" },
  { src: "/foto/baru-22.webp", alt: "Suasana ruang dalam Haruna dari balik kaca" },
  { src: "/foto/baru-21.webp", alt: "Tamu Haruna menikmati sajian di bawah lampu gantung" },
]

// ── Timeline data ──
const milestones = [
  {
    year: "2021",
    title: "Lahirnya Haruna",
    desc: "Haruna 1.0 hadir di Jalan Danau Sentarum, Pontianak — lahir dari mimpi sederhana: menyajikan kopi susu lokal Kalimantan Barat yang nikmat dan terjangkau untuk semua kalangan.",
    gradient: "from-[var(--color-primary-dark)] to-[var(--color-primary)]",
    emoji: "☕",
  },
  {
    year: "2022",
    title: "Bertumbuh Jadi Teman Harian",
    desc: "Signature Kopi Susu Haruna mulai dikenal luas. Ru Mate terus bertambah, dan kedai kecil ini menjelma jadi ruang untuk melambatkan langkah.",
    gradient: "from-[#1A3826] to-[#264E36]",
    emoji: "🌱",
  },
  {
    year: "2023",
    title: "Haruna 2.0 — Teuku Umar",
    desc: "Outlet kedua hadir di Jalan Teuku Umar dengan ruang yang lebih luas — tempat baru untuk cerita-cerita bertemu dan kehangatan tersaji.",
    gradient: "from-emerald-800 to-emerald-700",
    emoji: "🏪",
  },
  {
    year: "2024",
    title: "Haruna 3.0 — Perdana",
    desc: "Outlet ketiga di Jalan Perdana melengkapi tiga rumah Haruna di Pontianak. Satu standar, satu rasa, satu keluarga besar.",
    gradient: "from-teal-800 to-teal-700",
    emoji: "📍",
  },
  {
    year: "2025",
    title: "Program Kemitraan",
    desc: "Haruna membuka program kemitraan resmi, mengundang mitra lokal untuk bertumbuh dan bersemi bersama membawa kehangatan yang sama ke kota mereka.",
    gradient: "from-amber-800 to-amber-700",
    emoji: "🤝",
  },
  {
    year: "2026",
    title: "Tiga Outlet, Ribuan Cerita",
    desc: "Tiga outlet dengan ribuan ulasan bintang 4,8 menemani puluhan ribu Ru Mate. Perjalanan ini bukan milik kami saja — ini milik kamu juga.",
    gradient: "from-[var(--color-primary-dark)] to-[#1A4A2A]",
    emoji: "🎉",
  },
]

const ITEMS_PER_SLIDE = 3

export default function CeritaPage() {
  const [slide, setSlide] = useState(0)
  const totalSlides = Math.ceil(milestones.length / ITEMS_PER_SLIDE)
  const visible = milestones.slice(slide * ITEMS_PER_SLIDE, slide * ITEMS_PER_SLIDE + ITEMS_PER_SLIDE)

  return (
    <div className="min-h-screen bg-[var(--color-cream)]">

      {/* ── Hero Banner ── */}
      <section className="relative pt-24 overflow-hidden min-h-[520px] flex items-end">
        {/* BG */}
        <div className="absolute inset-0">
          <img
            src="/foto/baru-13.webp"
            alt="Dinding Haruna berukir #BersemiBersama"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(160deg, rgba(26,56,38,0.72) 0%, rgba(38,78,54,0.55) 50%, rgba(26,56,38,0.80) 100%)",
            }}
          />
        </div>

        {/* dot texture */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Text */}
        <div className="relative z-10 container-haruna pb-20 pt-40 text-center w-full">
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-white leading-tight mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Halo Ru Mate!<br />
            <span className="italic font-normal">Ruang Ini Ada Untuk Ceritamu</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/75 text-base max-w-lg mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Untuk para Ru Mate yang selalu membawa cerita berharga, terima kasih telah
            melangkah bersama, melambatkan waktu sejenak, dan mengizinkan pelayanan tulus
            kami menjadi bagian dari keseharianmu.
          </motion.p>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-[linear-gradient(to_top,var(--color-cream)_0%,transparent_100%)]" />
      </section>

      {/* ── Our Brewtiful Journey ── */}
      <section className="py-28 bg-[var(--color-cream)]">
        <div className="container-haruna">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
            >
              <p
                className="text-xs font-bold uppercase tracking-widest text-[var(--color-muted)] mb-4"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Tentang Kami
              </p>
              <h2
                className="text-[clamp(2.5rem,5vw,4rem)] font-bold text-[var(--color-primary)] leading-[1.05] uppercase"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Our Blooming<br />Journey
              </h2>
              <div className="mt-6 h-1 w-16 bg-[var(--color-primary)] rounded-full" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
            >
              <p
                className="text-base text-[var(--color-mid)] leading-[1.9] mb-5"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Di tengah musim yang penuh ketidakpastian, Haruna mengambil langkah
                pertamanya di sebuah sudut kecil di Pontianak. Kami lahir dari sebuah niat
                sederhana untuk menciptakan ruang kebersamaan yang teduh demi menemani
                setiap cerita dan melambatkan langkah dari riuhnya dunia.
              </p>
              <p
                className="text-base text-[var(--color-mid)] leading-[1.9]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Seperti sebuah benih, kami percaya bahwa pertumbuhan terbaik tidak pernah
                terjadi dalam semalam. Ada masa-masa untuk berakar secara perlahan,
                belajar, dan merawat ketulusan di setiap pelayanan serta racikan rasa yang
                kami sajikan. Di ruang ini, kami belajar bahwa setiap proses sekecil
                apapun, selalu memiliki maknanya sendiri.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Menemani Harimu — text + photo grid ── */}
      <section className="py-16 bg-white">
        <div className="container-haruna">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
            >
              <h2
                className="text-[clamp(2rem,4vw,3rem)] font-bold text-[var(--color-primary)] leading-tight mb-5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Bertumbuh Bersama<br />Keseharianmu.
              </h2>
              <p
                className="text-base text-[var(--color-mid)] leading-[1.9]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Sejak 11 Desember 2021, kami membawa satu mimpi tulus, membangun ruang yang
                teduh untuk menemani setiap cerita kehidupan. Sesuatu yang indah terjadi
                ketika sebuah ruang bertemu dengan orang-orang yang tepat. Haruna tidak
                hanya tumbuh sebagai sebuah bisnis, kami bertumbuh menjadi sebuah rumah bagi
                komunitas, hubungan, dan jalinan cerita yang hidup dari waktu ke waktu.
              </p>
            </motion.div>

            {/* Photo grid: 1 large left + 2 stacked right */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="grid grid-cols-2 gap-3"
            >
              {/* Large left */}
              <motion.div variants={fadeUp} className="row-span-2">
                <div className="relative rounded-2xl overflow-hidden h-full min-h-[280px] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)]">
                  <PhotoSlideshow
                    slides={CERITA_SLIDES}
                    intervalMs={5000}
                    zoom
                    imageClassName="object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary-dark)]/40 to-transparent" />
                </div>
              </motion.div>
              {/* Top right */}
              <motion.div variants={fadeUp}>
                <div className="relative rounded-2xl overflow-hidden aspect-square bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center">
                  <img
                    src="/foto/baru-12.webp"
                    alt="Latte art khas Haruna dari atas"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
              </motion.div>
              {/* Bottom right */}
              <motion.div variants={fadeUp}>
                <div className="relative rounded-2xl overflow-hidden aspect-square bg-gradient-to-br from-[var(--color-primary-dark)] to-teal-800 flex items-center justify-center">
                  <img
                    src="/foto/baru-32.webp"
                    alt="Etalase kudapan Haruna"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Visi & Misi ── */}
      <section className="py-28 bg-[var(--color-cream)]">
        <div className="container-haruna">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20"
          >
            {/* Visi */}
            <motion.div variants={fadeUp}>
              <h2
                className="text-[clamp(2rem,4vw,3rem)] font-bold text-[var(--color-primary)] mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Visi
              </h2>
              <div className="h-1 w-12 bg-[var(--color-primary)] rounded-full mb-6" />
              <p
                className="text-base text-[var(--color-mid)] leading-[1.9]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Menjadi brand kopi lokal kebanggaan Kalimantan Barat yang selalu hadir
                menemani setiap fase keseharian, membawa kualitas premium dan kehangatan
                ke setiap sudut kota.
              </p>
            </motion.div>

            {/* Misi */}
            <motion.div variants={fadeUp}>
              <h2
                className="text-[clamp(2rem,4vw,3rem)] font-bold text-[var(--color-primary)] mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Misi
              </h2>
              <div className="h-1 w-12 bg-[var(--color-primary)] rounded-full mb-6" />
              <ol
                className="space-y-4 text-base text-[var(--color-mid)] leading-[1.85]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {[
                  { n: "1", title: "Kualitas Tanpa Kompromi", desc: "Menyajikan kopi lokal bermutu tinggi yang konsisten di setiap outlet." },
                  { n: "2", title: "Inovasi Relevan", desc: "Menghadirkan menu yang dinamis mengikuti selera dan gaya hidup pelanggan." },
                  { n: "3", title: "Pelayanan Sepenuh Hati", desc: "Membangun interaksi hangat layaknya seorang teman sejati." },
                  { n: "4", title: "Bertumbuh Bersama", desc: "Mendukung mitra dan komunitas lokal di sekitar setiap outlet Haruna." },
                ].map((m) => (
                  <li key={m.n} className="flex gap-3">
                    <span
                      className="shrink-0 w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold flex items-center justify-center mt-0.5"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {m.n}
                    </span>
                    <span>
                      <strong className="text-[var(--color-primary)] font-semibold">{m.title}:</strong>{" "}
                      {m.desc}
                    </span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Timeline Slider ── */}
      <section className="py-28 bg-white">
        <div className="container-haruna">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <p
              className="text-xs font-bold uppercase tracking-widest text-[var(--color-muted)] mb-3"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Perjalanan
            </p>
            <h2
              className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold text-[var(--color-primary)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Tumbuh Dari Waktu ke Waktu
            </h2>
          </motion.div>

          {/* Slide cards */}
          <motion.div
            key={slide}
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visible.map((m) => (
              <motion.div
                key={m.year}
                variants={fadeUp}
                className={`relative rounded-2xl overflow-hidden aspect-[3/4] bg-gradient-to-br ${m.gradient} flex flex-col justify-end p-6`}
              >
                {/* dot texture */}
                <div
                  className="absolute inset-0 opacity-10 pointer-events-none"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />
                {/* Emoji watermark */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[7rem] opacity-[0.12] select-none pointer-events-none">
                  {m.emoji}
                </div>
                {/* Content */}
                <div className="relative">
                  <p
                    className="text-[3.5rem] font-black text-white leading-none mb-2 opacity-95"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {m.year}
                  </p>
                  <h3
                    className="text-lg font-bold text-white mb-2"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {m.title}
                  </h3>
                  <p
                    className="text-sm text-white/75 leading-relaxed"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {m.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Dots + arrows */}
          <div className="flex flex-col items-center gap-4 mt-10">
            <div className="flex gap-2">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`rounded-full transition-all duration-300 ${
                    slide === i
                      ? "w-8 h-2.5 bg-[var(--color-primary)]"
                      : "w-2.5 h-2.5 bg-[var(--color-primary)]/25"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setSlide((s) => Math.max(0, s - 1))}
                disabled={slide === 0}
                className="w-11 h-11 rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] flex items-center justify-center transition-all hover:bg-[var(--color-primary)] hover:text-white disabled:opacity-25 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => setSlide((s) => Math.min(totalSlides - 1, s + 1))}
                disabled={slide === totalSlides - 1}
                className="w-11 h-11 rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] flex items-center justify-center transition-all hover:bg-[var(--color-primary)] hover:text-white disabled:opacity-25 disabled:cursor-not-allowed"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-12 px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="relative max-w-[900px] mx-auto rounded-[var(--radius-xl)] overflow-hidden py-16 px-8 text-center"
          style={{
            background:
              "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 60%, #1A4A2A 100%)",
          }}
        >
          <div className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative">
            <h2
              className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-bold text-white mb-3 leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Mari Menjadi Bagian dari Cerita Kami
            </h2>
            <p
              className="text-white/70 text-sm mb-8 max-w-sm mx-auto"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Mampirlah sejenak dan nikmati pelayanan terbaik kami.
            </p>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white text-[var(--color-primary)] font-bold text-sm transition-all hover:bg-white/90 shadow-lg"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Lihat Menu Kami <ArrowRight size={15} />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
