"use client"

import { motion, type Variants } from "framer-motion"
import { ArrowRight, TrendingUp, Headphones, Package, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const perks = [
  {
    icon: Package,
    title: "Paket Turnkey",
    desc: "Semua kebutuhan setup outlet tersedia — mulai peralatan, interior, hingga bahan baku awal.",
  },
  {
    icon: Headphones,
    title: "Training & Support",
    desc: "Pelatihan komprehensif untuk mitra dan barista. Tim support siap membantu 7 hari seminggu.",
  },
  {
    icon: TrendingUp,
    title: "ROI Terukur",
    desc: "Proyeksi BEP yang realistis berdasarkan data outlet aktual kami yang sudah berjalan.",
  },
  {
    icon: BarChart3,
    title: "Sistem Terpadu",
    desc: "POS dan dashboard pelaporan terintegrasi — pantau performa outlet dari mana saja.",
  },
]

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
}

export function FranchiseSection() {
  return (
    <section className="py-28 bg-white">
      <div className="container-haruna">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest text-[var(--color-muted)] mb-3"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Kemitraan
            </p>
            <h2
              className="text-[clamp(2rem,4vw,3rem)] font-bold text-[var(--color-primary)] mb-5 leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Membangun Rumah<br />bagi Setiap Cerita
            </h2>
            <p
              className="text-base text-[var(--color-mid)] leading-[1.85] mb-4"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Setiap kota memiliki masanya untuk mekar, dan kami percaya ini adalah waktu
              yang tepat untuk memulai awal yang baru. Haruna hadir bukan sekadar sebagai
              bisnis, melainkan ruang hangat yang dipercaya untuk menemani keseharian
              banyak orang. Bersama dukungan penuh di setiap langkah, mari hadirkan tempat
              bagi cerita-cerita baru untuk bertumbuh.
            </p>
            <p
              className="text-base italic text-[var(--color-primary)] leading-[1.85] mb-8"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Spring always finds its way — mari bersemi bersama kami.
            </p>
            <Button size="lg" asChild>
              <Link href="/kemitraan">
                Pelajari Program Mitra <ArrowRight size={16} className="ml-1" />
              </Link>
            </Button>
          </motion.div>

          {/* Perks grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {perks.map((p) => (
              <motion.div
                key={p.title}
                variants={itemVariants}
                className="group rounded-2xl border border-slate-100 bg-[var(--color-primary-faint)] p-6 transition-all duration-300 hover:border-emerald-200 hover:bg-white hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)] flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                  <p.icon size={20} className="text-white" />
                </div>
                <h3
                  className="text-base font-bold text-[var(--color-primary)] mb-1.5"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {p.title}
                </h3>
                <p
                  className="text-sm text-[var(--color-mid)] leading-relaxed"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
