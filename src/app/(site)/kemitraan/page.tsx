"use client"

import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence, type Variants } from "framer-motion"
import { Coffee, CheckSquare, Rocket, Play, ChevronLeft, ChevronRight, Star, Users, Store, ArrowRight } from "lucide-react"

// ── Counter hook ──
function useCounter(target: number, suffix: string, active: boolean) {
  const [display, setDisplay] = useState("0")
  useEffect(() => {
    if (!active) return
    const dur = 2000
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      const v = Math.floor(eased * target)
      setDisplay(v.toLocaleString("id") + (p >= 1 ? suffix : ""))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [active, target, suffix])
  return display
}

const statsData = [
  { icon: Store, value: 3,     suffix: "",  label: "Cabang" },
  { icon: Users, value: 27000, suffix: "+", label: "Ru Mate" },
  { icon: Star,  value: 3000,  suffix: "+", label: "Ulasan 4,8★" },
]

const features = [
  {
    icon: Coffee,
    title: "Biji Kopi Lokal",
    desc: "Haruna menggunakan biji kopi pilihan dari petani Kalimantan Barat menghasilkan cita rasa yang variatif dan autentik.",
  },
  {
    icon: CheckSquare,
    title: "Harga Terjangkau",
    desc: "Harga produk yang kompetitif, menjangkau semua kalangan mulai dari pelajar, mahasiswa, dan pekerja.",
  },
  {
    icon: Rocket,
    title: "Selalu Update",
    desc: "Haruna berfokus pada inovasi terkini demi kenyamanan konsumen, melalui penyegaran cabang, pengembangan menu, dan branding campaign sesuai tren.",
  },
  {
    icon: Play,
    title: "Mudah Dikelola",
    desc: "Proses bisnis yang mudah dikelola dengan sistem operasional dan pemasaran yang mudah diterapkan, didukung reputasi brand yang terus tumbuh sejak 2021.",
  },
]

const steps = [
  {
    num: "01",
    title: "Survey Lokasi",
    desc: "Tim kami meninjau langsung ke lapangan untuk mengevaluasi potensi dan memastikan lokasi paling strategis untuk memulai bisnis Anda.",
    gradient: "linear-gradient(160deg, #1a3826 0%, #264e36 60%, #3a6b4c 100%)",
  },
  {
    num: "02",
    title: "Penandatanganan Kontrak",
    desc: "Kesepakatan kerja sama dirancang secara transparan, adil, dan sepenuhnya berorientasi pada pertumbuhan bisnis kita bersama.",
    gradient: "linear-gradient(160deg, #7c3a0a 0%, #a05218 60%, #c4742a 100%)",
  },
  {
    num: "03",
    title: "Pembangunan & Renovasi",
    desc: "Proses konstruksi didampingi penuh oleh tim ahli kami untuk memastikan setiap detail ruang sesuai standar estetika Haruna.",
    gradient: "linear-gradient(160deg, #2d2520 0%, #3d3028 60%, #4e3c32 100%)",
  },
  {
    num: "04",
    title: "Pelatihan Barista",
    desc: "Kami membekali tim Anda dengan standar operasional matang dan nilai keramahan agar siap melayani secara profesional.",
    gradient: "linear-gradient(160deg, #0f2e2a 0%, #1a4540 60%, #255c55 100%)",
  },
  {
    num: "05",
    title: "Grand Opening",
    desc: "Tim manajemen kami turun langsung mendampingi eksekusi peluncuran, memastikan cabang berjalan lancar dan siap menyapa pelanggan.",
    gradient: "linear-gradient(160deg, #1a3826 0%, #264e36 60%, #4a7c5c 100%)",
  },
]

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

function StatItem({ stat, active }: { stat: (typeof statsData)[0]; active: boolean }) {
  const value = useCounter(stat.value, stat.suffix, active)
  const Icon = stat.icon
  return (
    <div>
      <div className="flex items-center gap-1.5 mb-2">
        <Icon size={14} className="text-white/40" />
        <span className="text-xs text-white/40 font-medium uppercase tracking-wider" style={{ fontFamily: "var(--font-body)" }}>
          {stat.label}
        </span>
      </div>
      <p
        className="text-[clamp(1.25rem,5vw,2.6rem)] font-black text-white leading-none tabular-nums whitespace-nowrap"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {value}
      </p>
    </div>
  )
}

export default function KemitraanPage() {
  const statsRef = useRef<HTMLDivElement>(null)
  const [statsActive, setStatsActive] = useState(false)
  const [slide, setSlide] = useState(0)
  const totalSlides = Math.ceil(steps.length / 3)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsActive(true) },
      { threshold: 0.3 }
    )
    if (statsRef.current) observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [])

  const visibleSteps = steps.slice(slide * 3, slide * 3 + 3)

  return (
    <div className="min-h-screen bg-[var(--color-cream)]">

      {/* ── Hero ── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "linear-gradient(150deg, #0A0D0B 0%, #111510 35%, #1C2118 70%, #1a3826 100%)" }}
      >
        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-1/3 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(38,78,54,0.30) 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(140,100,20,0.12) 0%, transparent 70%)" }} />

        {/* Content */}
        <div className="relative z-10 container-haruna w-full pt-28 pb-24">

          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-[0.25em] text-white/35 mb-5"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Kemitraan · Haruna
          </motion.p>

          {/* Headline + desc: 2 col on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 items-start mb-14">
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[clamp(3rem,6.5vw,5.5rem)] font-bold text-white leading-[1.0] tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Mari Melangkah<br />
              <span style={{
                background: "linear-gradient(90deg, #A8DFC0 0%, #D4EDC5 50%, #A8DFC0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
                Bersama.
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-col justify-end h-full pb-2"
            >
              <p
                className="text-base text-white/55 leading-[1.85] mb-7"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Nikmati kemudahan membangun bisnis kopi dengan operasional praktis,
                desain berkarakter, dan masa depan yang menjanjikan. Mulai langkahmu hari ini.
              </p>
              <a
                href="https://wa.me/6281234567890?text=Halo%20Haruna%2C%20saya%20tertarik%20dengan%20program%20kemitraan"
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[var(--color-primary)] font-bold text-sm transition-all hover:bg-white/90 shadow-xl shadow-black/20"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Mulai Sekarang <ArrowRight size={15} />
              </a>
            </motion.div>
          </div>

          {/* Stats strip */}
          <motion.div
            ref={statsRef}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-3 gap-0 border-t border-white/10 pt-10 max-w-xl"
          >
            {statsData.map((s, i) => (
              <div key={s.label} className={`min-w-0 ${i > 0 ? "pl-3 sm:pl-8 border-l border-white/10" : ""}`}>
                <StatItem stat={s} active={statsActive} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[var(--color-cream)] to-transparent" />
      </section>

      {/* ── Visual Cards Bento ── */}
      <section className="py-16">
        <div className="container-haruna">
          <div className="grid grid-cols-3 gap-4 h-[320px]">
            {/* Large left */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="col-span-2 rounded-3xl overflow-hidden relative group"
              style={{ background: "linear-gradient(145deg, #1a3826 0%, #264e36 60%, #3a6b4c 100%)" }}
            >
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1" style={{ fontFamily: "var(--font-body)" }}>Outlet Haruna</p>
                <p className="text-white text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>3 Cabang di Pontianak</p>
              </div>
            </motion.div>

            {/* Right column — 2 stacked */}
            <div className="flex flex-col gap-4">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex-1 rounded-3xl overflow-hidden relative group"
                style={{ background: "linear-gradient(145deg, #7c3a0a 0%, #a05218 60%, #c4742a 100%)" }}
              >
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
                    backgroundSize: "16px 16px",
                  }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-white text-sm font-bold" style={{ fontFamily: "var(--font-display)" }}>Signature Drink</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.18 }}
                className="flex-1 rounded-3xl overflow-hidden relative group"
                style={{ background: "linear-gradient(145deg, #0f2e2a 0%, #1a4540 60%, #255c55 100%)" }}
              >
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
                    backgroundSize: "16px 16px",
                  }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-white text-sm font-bold" style={{ fontFamily: "var(--font-display)" }}>Kalimantan Barat</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Keunggulan ── */}
      <section className="py-20 bg-white">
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
              Keunggulan
            </p>
            <h2
              className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold text-[var(--color-dark)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Mengapa Pilih <span className="text-[var(--color-primary)]">Haruna?</span>
            </h2>
            <div className="mt-4 h-1 w-16 bg-[var(--color-primary)] mx-auto rounded-full" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {features.map((f) => {
              const Icon = f.icon
              return (
                <motion.div
                  key={f.title}
                  variants={itemVariants}
                  className="group flex gap-5 p-6 rounded-2xl border border-slate-100 bg-[var(--color-cream)] transition-all duration-300 hover:bg-white hover:shadow-lg hover:border-emerald-200/60 hover:-translate-y-0.5"
                >
                  <div className="shrink-0 w-13 h-13 w-[52px] h-[52px] rounded-xl bg-[var(--color-primary-faint)] border border-[rgba(38,78,54,0.12)] flex items-center justify-center transition-all duration-300 group-hover:bg-[var(--color-primary)] text-[var(--color-primary)] group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3
                      className="text-base font-bold text-[var(--color-primary)] mb-1.5"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {f.title}
                    </h3>
                    <p
                      className="text-sm text-[var(--color-mid)] leading-relaxed"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {f.desc}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Tahapan Kemitraan ── */}
      <section className="py-20 bg-[var(--color-cream)]">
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
              Tahapan Kemitraan
            </p>
            <h2
              className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold text-[var(--color-dark)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Langkah Memulai <span className="text-[var(--color-primary)]">Menjadi Mitra</span>
            </h2>
            <div className="mt-4 h-1 w-16 bg-[var(--color-primary)] mx-auto rounded-full" />
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={slide}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {visibleSteps.map((step) => (
                <motion.div
                  key={step.num}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
                  className="relative rounded-3xl overflow-hidden aspect-[3/4] cursor-pointer"
                  style={{ background: step.gradient }}
                >
                  <div
                    className="absolute inset-0 opacity-[0.08]"
                    style={{
                      backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  />
                  {/* Shine on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/0 hover:from-white/5 transition-all duration-500" />

                  {/* Step number */}
                  <div className="absolute top-5 left-5">
                    <span
                      className="text-5xl font-black text-white/10 leading-none"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {step.num}
                    </span>
                  </div>

                  {/* Bottom content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 via-black/20 to-transparent">
                    <h3
                      className="text-xl font-bold text-white mb-2"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="text-sm text-white/70 leading-relaxed"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={() => setSlide((s) => Math.max(0, s - 1))}
              disabled={slide === 0}
              className="w-11 h-11 rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] flex items-center justify-center transition-all hover:bg-[var(--color-primary)] hover:text-white disabled:opacity-25 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={18} />
            </button>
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
            <button
              onClick={() => setSlide((s) => Math.min(totalSlides - 1, s + 1))}
              disabled={slide === totalSlides - 1}
              className="w-11 h-11 rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] flex items-center justify-center transition-all hover:bg-[var(--color-primary)] hover:text-white disabled:opacity-25 disabled:cursor-not-allowed"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-12 px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="relative max-w-[1200px] mx-auto rounded-[var(--radius-2xl)] overflow-hidden py-24 px-8 text-center"
          style={{ background: "linear-gradient(145deg, #1a3826 0%, #264e36 60%, #3a6b4c 100%)" }}
        >
          <div
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="relative">
            <p
              className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Yuk, Bergabung
            </p>
            <h2
              className="text-[clamp(2rem,4vw,3rem)] font-bold text-white mb-4 leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Siap Melangkah Bersama?
            </h2>
            <p
              className="text-white/60 text-base mb-10 max-w-md mx-auto leading-relaxed"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Tim Kemitraan kami siap menjawab setiap pertanyaan dan mendampingimu mengambil langkah pertama.
            </p>
            <a
              href="https://wa.me/6281234567890?text=Halo%20Haruna%2C%20saya%20tertarik%20dengan%20program%20kemitraan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-[var(--color-primary)] font-bold text-sm transition-all hover:bg-white/90 shadow-xl shadow-black/20"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Hubungi via WhatsApp
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
