"use client"

import { motion } from "framer-motion"
import { Award, CheckCircle } from "lucide-react"

const points = [
  "Seluruh bahan baku diseleksi ketat sesuai standar halal MUI",
  "Proses produksi & kebersihan terjaga di setiap outlet",
  "Audit rutin oleh lembaga sertifikasi independen",
  "Komitmen tanpa kompromi untuk kepercayaan konsumen",
]

export function HalalSection() {
  return (
    <section className="py-28 bg-[var(--color-primary-faint)]">
      <div className="container-haruna">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Certificate visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="relative"
          >
            <div className="rounded-[var(--radius-xl)] overflow-hidden aspect-video bg-white flex items-center justify-center shadow-[var(--shadow-lg)] relative p-6 border border-[var(--color-sand)]">
              <img
                src="/halal-mui.png"
                alt="Sertifikasi Halal MUI"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {/* Decorative dots */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-[var(--color-primary)]/10 blur-2xl" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest text-[var(--color-muted)] mb-3"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Keamanan & Kepercayaan
            </p>
            <h2
              className="text-[clamp(2rem,4vw,2.75rem)] font-bold text-[var(--color-primary)] mb-4 leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Sertifikasi Halal<br />Resmi MUI
            </h2>
            <p
              className="text-base text-[var(--color-mid)] leading-[1.85] mb-8"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Setiap cangkir yang tersaji adalah wujud dedikasi kami menghadirkan kualitas
              terbaik dan ketenangan. Bagi kami, kepercayaan Anda adalah hal paling berharga
              yang akan terus kami jaga.
            </p>

            <div className="flex flex-col gap-3">
              {points.map((point) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle
                    size={18}
                    className="text-[var(--color-primary)] shrink-0 mt-0.5"
                  />
                  <p
                    className="text-sm text-[var(--color-mid)] leading-relaxed"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {point}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
