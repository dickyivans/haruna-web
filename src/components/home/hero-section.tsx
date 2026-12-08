"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PhotoSlideshow } from "@/components/ui/photo-slideshow"

/** Foto latar hero. Urutan menentukan urutan tayang slideshow. */
const HERO_SLIDES = [
  { src: "/foto/baru-20.webp", alt: "Ruang dalam Haruna dengan dinding rak bercahaya" },
  { src: "/foto/baru-24.webp", alt: "Area semi-outdoor Haruna menghadap taman saat senja" },
  { src: "/foto/baru-23.webp", alt: "Deretan meja Haruna menghadap jendela dan pepohonan" },
  { src: "/foto/baru-16.webp", alt: "Ruang dalam Haruna dengan lampu gantung bulat" },
  { src: "/foto/baru-30.webp", alt: "Jalur tempat duduk outdoor Haruna di bawah pepohonan" },
]

function FloatingBean({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y - 120 }}
      animate={{ y: [0, -14, 0], rotate: [0, 12, -6, 0] }}
      transition={{ duration: 5 + delay * 0.7, repeat: Infinity, ease: [0.45, 0, 0.55, 1], delay }}
    >
      <svg width="52" height="32" viewBox="0 0 52 32">
        <ellipse cx="26" cy="16" rx="24" ry="14" fill="#6B3E1A" opacity="0.45" />
        <line x1="26" y1="3" x2="26" y2="29" stroke="#1A0F03" strokeWidth="2" opacity="0.5" />
      </svg>
    </motion.div>
  )
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* ══════════════════════════════
          BACKGROUND — Café Scene
      ══════════════════════════════ */}
      <div className="absolute inset-0 z-0">

        {/* Base gradient — deep neutral dark */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(150deg, #0A0D0B 0%, #111510 30%, #161A13 60%, #1C2118 100%)",
          }}
        />

        {/* Warm amber glow — mimics café lamp */}
        <div className="absolute top-[-8%] right-[10%] w-[520px] h-[520px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(180,110,30,0.22) 0%, transparent 70%)" }}
        />
        {/* Subtle green ambient — reduced */}
        <div className="absolute bottom-[5%] left-[5%] w-[460px] h-[460px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(38,78,54,0.18) 0%, transparent 70%)" }}
        />

        {/* Slideshow foto suasana ketiga outlet */}
        <PhotoSlideshow
          slides={HERO_SLIDES}
          intervalMs={6000}
          zoom
          imageClassName="object-center opacity-80 brightness-95 contrast-105"
        />

        {/* ── Floating Coffee Beans (Framer Motion) ── */}
        <FloatingBean x={480} y={120} delay={0} />
        <FloatingBean x={430} y={190} delay={1.2} />
        <FloatingBean x={460} y={560} delay={0.6} />

        {/* Final dark overlay for text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(170deg, rgba(8,18,12,0.55) 0%, rgba(15,28,20,0.42) 40%, rgba(8,18,12,0.40) 70%, rgba(5,12,8,0.62) 100%)",
          }}
        />
      </div>

      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-emerald-400/8 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-[30%] w-[360px] h-[360px] bg-amber-400/6 rounded-full blur-[90px] pointer-events-none" />

      {/* ══════════════════════════════
          CONTENT
      ══════════════════════════════ */}
      <div className="relative z-10 container-haruna text-center pt-40 pb-32">

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="text-xs font-bold uppercase tracking-[0.25em] text-white/50 mb-5"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Pontianak, Kalimantan Barat · Est. 2021
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="text-[clamp(3rem,8vw,6.5rem)] font-bold leading-[1.02] tracking-tight text-white mb-6"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Bersemi Bersama
          <br />
          <span
            className="font-extrabold"
            style={{
              background: "linear-gradient(90deg, #A8DFC0 0%, #D4EDC5 50%, #A8DFC0 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Haruna
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg sm:text-xl md:text-2xl italic text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ fontFamily: "var(--font-body)" }}
        >
          &ldquo;Semesta dengan kesegalaannya pun melewati sepi sebelum bertemu semi.&rdquo;
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Button
            size="lg"
            className="rounded-full bg-white text-[var(--color-primary)] font-bold hover:bg-white/90 shadow-xl shadow-black/20 px-8 h-13"
            asChild
          >
            <Link href="/menu">
              Lihat Menu <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            className="rounded-full border-2 border-white/40 bg-white/15 text-white font-bold hover:bg-white/25 hover:border-white/60 px-8 h-13"
            asChild
          >
            <Link href="/reservasi">
              Reservasi
            </Link>
          </Button>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      {/* Penyambung ke section cream di bawahnya — sengaja pendek & tipis
          supaya foto hero tidak tertutup kabut putih. */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-[linear-gradient(to_top,var(--color-cream)_0%,transparent_100%)]" />
    </section>
  )
}
