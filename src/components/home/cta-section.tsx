"use client"

import { motion } from "framer-motion"
import { ArrowRight, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CtaSection() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65 }}
        className="relative max-w-[1200px] mx-auto rounded-[var(--radius-2xl)] overflow-hidden py-20 px-8 text-center bg-[var(--color-primary)]"
      >
        {/* Foto tampak depan outlet sebagai latar */}
        <img
          src="/foto/baru-15.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Overlay hijau agar teks tetap terbaca di atas foto */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(26,74,48,0.82) 0%, rgba(16,42,26,0.62) 50%, rgba(8,24,14,0.86) 100%)",
          }}
        />

        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-4">
            Temukan Ruangmu
          </p>
          <h2
            className="text-[clamp(1.75rem,4vw,3rem)] font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Mari Bersemi<br />Bersama Haruna
          </h2>
          <p
            className="text-white/75 text-base mb-10 max-w-xl mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Pintu kami selalu terbuka untuk setiap langkah yang ingin singgah, melambat
            sejenak, dan merayakan cerita hari ini bersama secangkir kehangatan.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              size="lg"
              className="rounded-full bg-white text-[var(--color-primary)] font-bold hover:bg-white/90 shadow-xl shadow-black/20 px-8"
              asChild
            >
              <Link href="/outlet">
                <MapPin className="mr-1.5 h-4 w-4" />
                Kunjungi Haruna Terdekat
              </Link>
            </Button>
            <Button
              size="lg"
              className="rounded-full border-2 border-white/40 bg-white/10 text-white font-bold hover:bg-white/20 hover:border-white/60 backdrop-blur-sm px-8"
              asChild
            >
              <Link href="/kemitraan">
                Jadi Mitra Haruna <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
