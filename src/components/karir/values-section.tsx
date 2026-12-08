"use client"

import { motion, type Variants } from "framer-motion"
import { Target, Lightbulb, Zap, Users } from "lucide-react"

const values = [
  { icon: Target, title: "Problem Solver", desc: "Selalu siap mengasih ide keren buat mecahin masalah bareng tim." },
  { icon: Lightbulb, title: "Penuh Ide", desc: "Kepala penuh ide segar, jago ngulik biar ide jadi kenyataan, dan kepo banget sama hal baru buat bawa kemajuan bareng." },
  { icon: Zap, title: "Produktif", desc: "Punya inisiatif tinggi, peka sama situasi sekitar, dan selalu siap antisipasi masalah atau peluang yang bakal muncul." },
  { icon: Users, title: "Pro Aktif", desc: "Nggak buang waktu, team player sejati, pokoknya gaspol bareng tim buat bikin Haruna selalu dapat menemani hari teman Haruna!" },
]

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
}
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function ValuesSection() {
  return (
    <section className="py-28 bg-[var(--color-cream)]">
      <div className="container-haruna">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <h2
            className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold text-[var(--color-primary)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Haruna Crew — Ruang Kolaborasi<br />dan Ketulusan.
          </h2>
          <p
            className="mt-4 text-base text-[var(--color-mid)] max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Di Haruna, bekerja adalah sebuah perjalanan untuk saling mendukung, belajar, dan
            menyalurkan ketulusan di setiap prosesnya. Kami percaya bahwa kehangatan ruang
            dan konsistensi rasa lahir dari kolaborasi bermakna yang dibangun bersama oleh
            setiap Crew kami.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {values.map((v) => {
            const Icon = v.icon
            return (
              <motion.div
                key={v.title}
                variants={itemVariants}
                className="group flex gap-5 p-6 bg-white rounded-2xl border border-slate-100 transition-all duration-300 hover:shadow-lg hover:border-emerald-200/60 hover:-translate-y-0.5"
              >
                <div className="shrink-0 w-14 h-14 rounded-xl border-2 border-[var(--color-primary)] flex items-center justify-center transition-all duration-300 group-hover:bg-[var(--color-primary)] group-hover:text-white text-[var(--color-primary)]">
                  <Icon size={22} />
                </div>
                <div>
                  <h3
                    className="text-base font-bold text-[var(--color-primary)] mb-1.5"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {v.title}
                  </h3>
                  <p
                    className="text-sm text-[var(--color-mid)] leading-relaxed"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {v.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
