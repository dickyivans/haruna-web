"use client"

import { useCallback, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { MENU_BOOK_PAGES } from "@/lib/menu-data"

type Props = {
  isOpen: boolean
  index: number
  onClose: () => void
  onIndexChange: (index: number) => void
}

const lastIndex = MENU_BOOK_PAGES.length - 1

export function MenuBookViewer({ isOpen, index, onClose, onIndexChange }: Props) {
  const thumbsRef = useRef<HTMLDivElement>(null)

  const goPrev = useCallback(() => {
    onIndexChange(index <= 0 ? lastIndex : index - 1)
  }, [index, onIndexChange])

  const goNext = useCallback(() => {
    onIndexChange(index >= lastIndex ? 0 : index + 1)
  }, [index, onIndexChange])

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      else if (e.key === "ArrowLeft") goPrev()
      else if (e.key === "ArrowRight") goNext()
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [isOpen, onClose, goPrev, goNext])

  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow
      document.body.style.overflow = "hidden"
      return () => {
        document.body.style.overflow = prev
      }
    }
  }, [isOpen])

  // Keep the active thumbnail in view.
  useEffect(() => {
    if (!isOpen) return
    const active = thumbsRef.current?.querySelector<HTMLElement>(`[data-thumb="${index}"]`)
    active?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
  }, [index, isOpen])

  if (typeof document === "undefined") return null

  const current = MENU_BOOK_PAGES[index]

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[120] flex flex-col bg-[#10231a]/96 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Buku Menu Haruna"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 shrink-0">
            <div className="text-white/80" style={{ fontFamily: "var(--font-body)" }}>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                The Menu Book
              </p>
              <p className="text-sm font-semibold">
                {current?.label}{" "}
                <span className="text-white/40">
                  · {index + 1}/{MENU_BOOK_PAGES.length}
                </span>
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="Tutup buku menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Page stage */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 sm:px-16">
            <button
              onClick={goPrev}
              aria-label="Halaman sebelumnya"
              className="absolute left-2 sm:left-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={current?.src}
                alt={`Buku menu Haruna — ${current?.label}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
                draggable={false}
              />
            </AnimatePresence>

            <button
              onClick={goNext}
              aria-label="Halaman berikutnya"
              className="absolute right-2 sm:right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Thumbnail strip */}
          <div
            ref={thumbsRef}
            className="flex gap-2 overflow-x-auto px-4 sm:px-6 py-4 shrink-0 [scrollbar-width:thin]"
          >
            {MENU_BOOK_PAGES.map((page, i) => (
              <button
                key={page.src}
                data-thumb={i}
                onClick={() => onIndexChange(i)}
                aria-label={`Buka ${page.label}`}
                aria-current={i === index}
                className={`relative h-16 w-12 shrink-0 overflow-hidden rounded-md ring-2 transition ${
                  i === index
                    ? "ring-[var(--color-accent-light)] opacity-100"
                    : "ring-transparent opacity-50 hover:opacity-90"
                }`}
              >
                <img
                  src={page.src}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                  draggable={false}
                />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
