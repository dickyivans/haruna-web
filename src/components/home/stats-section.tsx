"use client"

import { useEffect, useRef, useState } from "react"
import { motion, type Variants } from "framer-motion"
import { Store, Users, Star, Award } from "lucide-react"

const stats = [
  {
    icon: Store,
    value: 3,
    suffix: "",
    label: "Outlet",
    description: "Tiga ruang hangat di jantung Kota Pontianak",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10 ring-emerald-500/20",
    glow: "from-emerald-500/20",
  },
  {
    icon: Users,
    value: 27000,
    suffix: "+",
    label: "Ru Mate",
    description: "Komunitas pelanggan setia & followers Instagram",
    color: "text-teal-500",
    bg: "bg-teal-500/10 ring-teal-500/20",
    glow: "from-teal-500/20",
  },
  {
    icon: Star,
    value: 3000,
    suffix: "+",
    label: "Ulasan Positif",
    description: "Rating rata-rata 4,8★ di Google & ojek online",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10 ring-cyan-500/20",
    glow: "from-cyan-500/20",
  },
  {
    icon: Award,
    value: 100,
    suffix: "%",
    label: "Halal",
    description: "Diolah dengan bahan & proses yang terjaga",
    color: "text-amber-500",
    bg: "bg-amber-500/10 ring-amber-500/20",
    glow: "from-amber-500/20",
  },
]

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
}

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

function StatCard({
  stat,
  active,
}: {
  stat: (typeof stats)[0]
  active: boolean
}) {
  const value = useCounter(stat.value, stat.suffix, active)
  const Icon = stat.icon
  return (
    <motion.div
      variants={itemVariants}
      className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300/60 hover:shadow-2xl hover:shadow-emerald-500/10"
    >
      {/* hover glow */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${stat.glow} via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
      />

      <div className="relative flex items-center gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.bg} ${stat.color} ring-1 transition-all duration-300 group-hover:scale-110`}
        >
          <Icon className="h-6 w-6" />
        </div>
        <div className="min-w-0">
          <p
            className="text-3xl font-black tracking-tighter text-slate-900 sm:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {value}
          </p>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
            {stat.label}
          </p>
        </div>
      </div>
      <p className="relative mt-4 hidden text-xs font-medium leading-relaxed text-slate-400 sm:block">
        {stat.description}
      </p>
    </motion.div>
  )
}

export function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActive(true) },
      { threshold: 0.25 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative -mt-20 z-20 container-haruna">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
      >
        {stats.map((s) => (
          <StatCard key={s.label} stat={s} active={active} />
        ))}
      </motion.div>
    </section>
  )
}
