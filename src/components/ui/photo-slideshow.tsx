"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"

export type Slide = {
  src: string
  alt: string
}

type Props = {
  slides: Slide[]
  /** Jeda antar foto (milidetik). */
  intervalMs?: number
  /** Ken-burns: foto perlahan mengecil selama tampil. Dipakai di hero. */
  zoom?: boolean
  /** Titik indikator + tombol lompat ke foto tertentu. */
  showDots?: boolean
  /** Kelas tambahan untuk elemen <img> (mis. object-position, filter). */
  imageClassName?: string
  className?: string
}

const FADE_S = 1.2

/**
 * Slideshow silang-pudar yang berputar sendiri.
 * Berhenti otomatis bila pengguna menyalakan "reduced motion" di OS —
 * foto pertama tetap tampil sebagai gambar diam.
 */
export function PhotoSlideshow({
  slides,
  intervalMs = 5000,
  zoom = false,
  showDots = false,
  imageClassName,
  className,
}: Props) {
  const [index, setIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setIsPaused(media.matches)
    sync()
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    if (isPaused || slides.length < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), intervalMs)
    return () => clearInterval(id)
  }, [isPaused, intervalMs, slides.length])

  const current = slides[index]

  return (
    <div className={cn("absolute inset-0 w-full h-full", className)}>
      <AnimatePresence initial={false}>
        <motion.img
          key={current.src}
          src={current.src}
          alt={current.alt}
          initial={{ opacity: 0, scale: zoom ? 1.06 : 1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: FADE_S, ease: "easeInOut" },
            scale: { duration: intervalMs / 1000 + FADE_S, ease: "linear" },
          }}
          className={cn("absolute inset-0 w-full h-full object-cover", imageClassName)}
        />
      </AnimatePresence>

      {showDots && slides.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Tampilkan foto ${i + 1} dari ${slides.length}`}
              aria-current={i === index}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === index ? "w-5 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80",
              )}
            />
          ))}
        </div>
      )}
    </div>
  )
}
