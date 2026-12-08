"use client"

import { motion, type Variants } from "framer-motion"
import { Users } from "lucide-react"
import { PhotoSlideshow } from "@/components/ui/photo-slideshow"

/**
 * `photos` opsional: kartu tanpa foto tetap tampil memakai `gradient` sebagai
 * placeholder. Isi `photos` begitu foto ruangan dari klien tersedia — lebih dari
 * satu foto membuat kartunya berganti sendiri seperti latar hero.
 */
const spaces = [
  {
    name: "Outdoor",
    badge: "30+ Kursi",
    desc: "Area terbuka dengan nuansa alam — cocok untuk bersantai menikmati udara segar sambil ngopi.",
    gradient: "linear-gradient(160deg, #1a3826 0%, #264e36 60%, #3a6b4c 100%)",
    intervalMs: 5400,
    photos: [
      { src: "/foto/baru-28.webp", alt: "Area outdoor Haruna dengan bangku batu di bawah pohon" },
      { src: "/foto/baru-26.webp", alt: "Teras Haruna saat senja dengan rantai hujan" },
      { src: "/foto/baru-27.webp", alt: "Taman Haruna dengan jalur setapak" },
    ],
  },
  {
    name: "Indoor",
    badge: "50+ Kursi",
    desc: "Ruang utama dengan AC dan WiFi kencang — nyaman untuk kerja, ngobrol, atau meeting santai.",
    gradient: "linear-gradient(160deg, #1c2b22 0%, #2d4a38 60%, #264e36 100%)",
    intervalMs: 6300,
    photos: [
      { src: "/foto/baru-17.webp", alt: "Area indoor Haruna dengan meja kerja menghadap jendela" },
      { src: "/foto/baru-03.webp", alt: "Meja di tepi jendela area indoor Haruna" },
      { src: "/foto/baru-16.webp", alt: "Ruang dalam Haruna dengan lampu gantung bulat" },
    ],
  },
  {
    name: "VIP Room",
    badge: "6–12 Orang",
    desc: "Private room eksklusif dengan fasilitas lengkap — ideal untuk meeting atau gathering kecil.",
    gradient: "linear-gradient(160deg, #0f1e14 0%, #1a3826 60%, #264e36 100%)",
    intervalMs: 7000,
    photos: null,
  },
]

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
}
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export function SpaceSection() {
  return (
    <section className="pt-4 pb-28 bg-white">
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
            Area & Ruangan
          </p>
          <h2
            className="text-[clamp(2rem,4vw,3rem)] font-bold text-[var(--color-dark)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Pilih <span className="text-[var(--color-primary)]">Space Kamu</span>
          </h2>
          <div className="mt-4 h-1 w-16 bg-[var(--color-primary)] mx-auto rounded-full" />
          <p
            className="mt-5 text-base text-[var(--color-mid)] max-w-lg mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Ruang untuk melambatkan langkah — sesuai kebutuhan dan suasana hatimu hari ini
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {spaces.map((space) => (
            <motion.div
              key={space.name}
              variants={itemVariants}
              whileHover={{ scale: 1.025, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
              className="group relative h-[420px] rounded-3xl overflow-hidden cursor-pointer"
              style={{ background: space.gradient }}
            >
              {space.photos && (
                <>
                  <PhotoSlideshow
                    slides={space.photos}
                    intervalMs={space.intervalMs}
                    zoom
                    imageClassName="object-center"
                  />
                  <div className="absolute inset-0 bg-black/25 pointer-events-none" />
                </>
              )}

              {/* Animated gradient shine on hover */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%, rgba(255,255,255,0.03) 100%)",
                }}
              />

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="absolute top-5 left-5 flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1.5 group-hover:bg-white/25 transition-colors duration-300"
              >
                <Users size={11} className="text-white/80" />
                <span
                  className="text-white/90 text-xs font-semibold"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {space.badge}
                </span>
              </motion.div>

              {/* Content overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                {/* Title slides up further on hover */}
                <motion.h3
                  className="text-2xl font-bold text-white mb-0 leading-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                  initial={false}
                  animate={{}}
                  whileHover={{}}
                >
                  <span className="block transition-transform duration-300 group-hover:-translate-y-1">
                    {space.name}
                  </span>
                </motion.h3>

                {/* Desc — slides up from below and fades in on hover */}
                <div className="overflow-hidden">
                  <p
                    className="text-sm text-white/0 group-hover:text-white/80 leading-relaxed mt-0 group-hover:mt-2 max-h-0 group-hover:max-h-20 transition-all duration-400 ease-out"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {space.desc}
                  </p>
                </div>

                {/* Bottom line — expands on hover */}
                <div className="mt-3 h-px w-0 group-hover:w-12 bg-white/40 transition-all duration-500 ease-out" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
