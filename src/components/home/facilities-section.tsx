"use client"

import { motion, type Variants } from "framer-motion"
import { Wifi, Zap, Lock, Moon, MoonStar, Music, Wind, Car, ShieldCheck } from "lucide-react"

const facilities = [
  {
    icon: Wifi,
    title: "WiFi Gratis",
    desc: "Internet kencang tersedia di seluruh area. Streaming dan meeting lancar tanpa batas.",
    accent: "text-blue-600",
    bg: "bg-blue-50 ring-blue-100",
    hoverGlow: "group-hover:bg-blue-600 group-hover:text-white",
  },
  {
    icon: Zap,
    title: "Colokan Listrik",
    desc: "Stop kontak tersedia di setiap meja. Laptop dan gadget kamu tetap charged seharian.",
    accent: "text-yellow-600",
    bg: "bg-yellow-50 ring-yellow-100",
    hoverGlow: "group-hover:bg-yellow-600 group-hover:text-white",
    highlight: true,
  },
  {
    icon: Lock,
    title: "VIP Room",
    desc: "Ruangan private bisa booking via WhatsApp. Cocok untuk meeting, arisan, atau gathering.",
    accent: "text-[var(--color-primary)]",
    bg: "bg-[var(--color-primary-faint)] ring-[rgba(38,78,54,0.12)]",
    hoverGlow: "group-hover:bg-[var(--color-primary)] group-hover:text-white",
  },
  {
    icon: Moon,
    title: "Buka Hingga Malam",
    desc: "Beroperasi hingga pukul 23.00 WIB. Cocok untuk yang suka kerja atau nongkrong malam.",
    accent: "text-indigo-600",
    bg: "bg-indigo-50 ring-indigo-100",
    hoverGlow: "group-hover:bg-indigo-600 group-hover:text-white",
  },
  {
    icon: MoonStar,
    title: "Musholla",
    desc: "Ruang salat bersih dan nyaman lengkap dengan tempat wudu. Ibadah tetap terjaga.",
    accent: "text-teal-600",
    bg: "bg-teal-50 ring-teal-100",
    hoverGlow: "group-hover:bg-teal-600 group-hover:text-white",
  },
  {
    icon: Music,
    title: "Live Music",
    desc: "Alunan musik live setiap akhir pekan. Suasana makin hangat dan berkesan.",
    accent: "text-rose-600",
    bg: "bg-rose-50 ring-rose-100",
    hoverGlow: "group-hover:bg-rose-600 group-hover:text-white",
  },
  {
    icon: Wind,
    title: "AC & Kipas",
    desc: "Pendingin ruangan tersedia di area indoor. Kenyamanan suhu terjaga seharian.",
    accent: "text-cyan-600",
    bg: "bg-cyan-50 ring-cyan-100",
    hoverGlow: "group-hover:bg-cyan-600 group-hover:text-white",
  },
  {
    icon: Car,
    title: "Area Parkir",
    desc: "Parkir kendaraan roda dua dan empat tersedia luas. Dijaga selama jam operasional.",
    accent: "text-slate-600",
    bg: "bg-slate-50 ring-slate-200",
    hoverGlow: "group-hover:bg-slate-700 group-hover:text-white",
  },
  {
    icon: ShieldCheck,
    title: "Halal Certified",
    desc: "Seluruh produk dan bahan baku bersertifikasi halal MUI. Aman dan terpercaya.",
    accent: "text-emerald-600",
    bg: "bg-emerald-50 ring-emerald-100",
    hoverGlow: "group-hover:bg-emerald-600 group-hover:text-white",
  },
]

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
}

export function FacilitiesSection() {
  return (
    <section className="py-28 bg-[var(--color-cream)] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-emerald-400/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30%] h-[30%] bg-amber-400/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative container-haruna">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <p
            className="text-xs font-bold uppercase tracking-widest text-[var(--color-muted)] mb-3"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Fasilitas
          </p>
          <h2
            className="text-[clamp(2rem,4vw,3rem)] font-bold text-[var(--color-dark)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ruang untuk <span className="text-[var(--color-primary)]">Setiap Momenmu</span>
          </h2>
          <div className="mt-4 h-1 w-16 bg-[var(--color-primary)] mx-auto rounded-full" />
          <p
            className="mt-5 text-base text-[var(--color-mid)] max-w-lg mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Semua yang kamu butuhkan untuk melambatkan langkah — bekerja, berbincang, atau sekadar menikmati waktu bersama
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {facilities.map((f) => (
            <motion.div
              key={f.title}
              variants={itemVariants}
              className={`group relative overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                f.highlight
                  ? "border-[var(--color-primary)]/20 ring-1 ring-[var(--color-primary)]/10"
                  : "border-slate-100 hover:border-slate-200"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl ${f.bg} ${f.accent} ring-1 flex items-center justify-center mb-4 transition-all duration-300 ${f.hoverGlow} group-hover:scale-110 group-hover:rotate-3`}
              >
                <f.icon size={20} />
              </div>
              <h3
                className="text-base font-bold text-[var(--color-primary)] mb-1.5 group-hover:text-[var(--color-primary-light)] transition-colors"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {f.title}
              </h3>
              <p
                className="text-xs text-[var(--color-mid)] leading-relaxed"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {f.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
