"use client"

import { motion, type Variants } from "framer-motion"
import { Coffee, Shield, Zap, Star, Handshake, Smile } from "lucide-react"

const features = [
  {
    icon: Coffee,
    title: "Combination Brewing",
    desc: "Teknik manual brewing & automatic machine menghasilkan menu kopi variatif dan cita rasa autentik.",
    color: "text-amber-600",
    bg: "bg-amber-50 ring-amber-100",
    hoverGlow: "group-hover:bg-amber-600 group-hover:text-white",
  },
  {
    icon: Shield,
    title: "Affordable Price",
    desc: "Harga kompetitif, menjangkau semua kalangan — dari pelajar, mahasiswa, hingga profesional.",
    color: "text-emerald-600",
    bg: "bg-emerald-50 ring-emerald-100",
    hoverGlow: "group-hover:bg-emerald-600 group-hover:text-white",
  },
  {
    icon: Zap,
    title: "Up to Date",
    desc: "Fokus pada inovasi demi kenyamanan konsumen — pengembangan menu dan branding sesuai tren terkini.",
    color: "text-violet-600",
    bg: "bg-violet-50 ring-violet-100",
    hoverGlow: "group-hover:bg-violet-600 group-hover:text-white",
  },
  {
    icon: Star,
    title: "Easy to Run",
    desc: "Proses bisnis yang mudah dikelola — sistem operasional dan pemasaran yang mudah diterapkan.",
    color: "text-yellow-600",
    bg: "bg-yellow-50 ring-yellow-100",
    hoverGlow: "group-hover:bg-yellow-600 group-hover:text-white",
  },
  {
    icon: Handshake,
    title: "Strong Partnership",
    desc: "Dukungan penuh dari tim pusat — training, supply chain, dan marketing tersentralisasi.",
    color: "text-blue-600",
    bg: "bg-blue-50 ring-blue-100",
    hoverGlow: "group-hover:bg-blue-600 group-hover:text-white",
  },
  {
    icon: Smile,
    title: "Loyal Community",
    desc: "Komunitas Ru Mate yang terus tumbuh — 27K+ followers Instagram & ribuan ulasan bintang 4,8.",
    color: "text-rose-600",
    bg: "bg-rose-50 ring-rose-100",
    hoverGlow: "group-hover:bg-rose-600 group-hover:text-white",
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

export function FeaturesSection() {
  return (
    <section className="py-28 bg-white relative overflow-hidden">
      {/* bg decorative blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-6xl pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[35%] h-[35%] bg-emerald-400/6 blur-[100px] rounded-full" />
        <div className="absolute bottom-[5%] right-[-5%] w-[25%] h-[25%] bg-amber-400/6 blur-[80px] rounded-full" />
      </div>

      <div className="relative container-haruna">
        {/* Header */}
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
            Keunggulan
          </p>
          <h2
            className="text-[clamp(2rem,4vw,3rem)] font-bold text-[var(--color-dark)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Kenapa Memilih Haruna?
          </h2>
          <div className="mt-4 h-1 w-16 bg-[var(--color-primary)] mx-auto rounded-full" />
          <p
            className="mt-5 text-base text-[var(--color-mid)] max-w-lg mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Lebih dari secangkir kopi — alasan Ru Mate selalu kembali untuk
            melambatkan langkah dan menghangatkan cerita.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-200/80 hover:border-slate-200"
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl ${f.bg} ${f.color} ring-1 flex items-center justify-center mb-5 transition-all duration-300 ${f.hoverGlow} group-hover:scale-110 group-hover:rotate-3`}
              >
                <f.icon size={22} />
              </div>

              <h3
                className="text-xl font-bold text-[var(--color-primary)] mb-2 group-hover:text-[var(--color-primary-light)] transition-colors"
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
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
