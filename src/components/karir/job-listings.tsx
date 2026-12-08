"use client"

import { useState } from "react"
import { motion, type Variants } from "framer-motion"
import { MapPin, ChevronDown, Users, ArrowUpRight } from "lucide-react"
import type { Lowongan } from "@/lib/rekrutmen"
import { LamaranModal } from "./lamaran-modal"

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

const INITIAL_COUNT = 6

interface Props {
  jobs: Lowongan[]
}

export function JobListings({ jobs }: Props) {
  const [showAll, setShowAll] = useState(false)
  const [selected, setSelected] = useState<Lowongan | null>(null)
  const visible = showAll ? jobs : jobs.slice(0, INITIAL_COUNT)

  if (jobs.length === 0) {
    return (
      <div className="text-center py-20 text-[var(--color-mid)]">
        <div className="text-5xl mb-4 select-none">🗂️</div>
        <p className="text-lg" style={{ fontFamily: "var(--font-body)" }}>
          Belum ada lowongan saat ini. Cek lagi nanti!
        </p>
      </div>
    )
  }

  return (
    <>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {visible.map((job) => (
          <JobCard key={job.id} job={job} onSelect={() => setSelected(job)} />
        ))}
      </motion.div>

      {!showAll && jobs.length > INITIAL_COUNT && (
        <div className="text-center mt-12">
          <button
            onClick={() => setShowAll(true)}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-emerald-200 text-[var(--color-primary)] font-semibold text-sm transition-all hover:bg-[var(--color-primary)] hover:text-white hover:border-transparent"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Lihat Semua Lowongan <ChevronDown size={16} />
          </button>
        </div>
      )}

      {selected && <LamaranModal lowongan={selected} onClose={() => setSelected(null)} />}
    </>
  )
}

function JobCard({ job, onSelect }: { job: Lowongan; onSelect: () => void }) {
  return (
    <motion.button
      type="button"
      variants={itemVariants}
      onClick={onSelect}
      className="group h-full text-left flex flex-col bg-white rounded-2xl border border-slate-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
    >
      {/* Judul + tipe */}
      <div className="flex items-start justify-between gap-3">
        <h3
          className="text-lg font-bold text-[var(--color-primary)] leading-snug"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {job.judul}
        </h3>
        <span
          className="shrink-0 text-[11px] font-semibold text-[var(--color-primary)] bg-emerald-50 rounded-full px-3 py-1"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {job.tipe_pekerjaan}
        </span>
      </div>

      {/* Lokasi */}
      <div className="flex items-center gap-1.5 mt-2 text-[var(--color-mid)]">
        <MapPin size={14} className="shrink-0" />
        <span className="text-sm" style={{ fontFamily: "var(--font-body)" }}>
          {job.lokasi}
          {job.departemen ? ` · ${job.departemen}` : ""}
        </span>
      </div>

      {/* Deskripsi singkat */}
      {job.deskripsi && (
        <p
          className="mt-3 text-sm text-slate-500 leading-relaxed line-clamp-2"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {job.deskripsi}
        </p>
      )}

      {/* Footer */}
      <div className="mt-auto pt-5 flex items-center justify-between border-t border-slate-100">
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
          <Users size={13} />
          {job.jumlah_pelamar_label ?? "Pelamar"}
        </span>
        <span
          className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-primary)] transition-all group-hover:gap-2"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Lamar
          <ArrowUpRight size={16} />
        </span>
      </div>
    </motion.button>
  )
}
