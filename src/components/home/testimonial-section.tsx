"use client"

import { motion, type Variants } from "framer-motion"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Rizky Pratama",
    role: "Mahasiswa, Pontianak",
    text: "Kopi Susu Haruna adalah teman belajar terbaik saya. Harganya terjangkau banget dan rasanya nggak pernah bikin kecewa!",
    stars: 5,
    avatar: "R",
    avatarColor: "bg-emerald-500",
  },
  {
    name: "Siti Aminah",
    role: "Karyawan Swasta, Singkawang",
    text: "Udah jadi pelanggan sejak 2021. Matcha Latte Haruna favorit saya — balance antara matcha dan susunya pas banget, nggak terlalu pahit.",
    stars: 5,
    avatar: "S",
    avatarColor: "bg-teal-500",
  },
]

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
}

export function TestimonialSection() {
  return (
    <section className="py-28 bg-[var(--color-cream)]">
      <div className="container-haruna">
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
            Testimonial
          </p>
          <h2
            className="text-[clamp(2rem,4vw,3rem)] font-bold text-[var(--color-dark)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Cerita dari Ru-Mate
          </h2>
          <div className="mt-4 h-1 w-16 bg-[var(--color-primary)] mx-auto rounded-full" />
          <p
            className="mt-5 text-base text-[var(--color-mid)] max-w-lg mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Cerita-cerita kecil yang tumbuh bersama, satu cangkir di setiap waktu.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-2xl border border-[var(--color-sand)] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[var(--color-primary)]/8 hover:border-emerald-200"
            >
              {/* Quote icon */}
              <Quote
                size={36}
                className="text-[var(--color-primary-faint)] mb-4 transition-colors group-hover:text-emerald-100"
              />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              <p
                className="text-sm text-[var(--color-mid)] leading-[1.85] mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${t.avatarColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p
                    className="text-sm font-bold text-[var(--color-dark)]"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {t.name}
                  </p>
                  <p className="text-xs text-[var(--color-muted)]" style={{ fontFamily: "var(--font-body)" }}>
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
