"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { X, Upload, Loader2, CheckCircle, Copy, Check } from "lucide-react"
import type { Lowongan } from "@/lib/rekrutmen"

interface Props {
  lowongan: Lowongan
  onClose: () => void
}

type FormState = "idle" | "loading" | "success" | "error"

const MAX_FILE_MB = 1
const MAX_FILE_BYTES = MAX_FILE_MB * 1024 * 1024

export function LamaranModal({ lowongan, onClose }: Props) {
  const [state, setState] = useState<FormState>("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const [cvName, setCvName] = useState("")
  const [suratName, setSuratName] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [kode, setKode] = useState("")
  const [copied, setCopied] = useState(false)
  const cvRef = useRef<HTMLInputElement>(null)
  const suratRef = useRef<HTMLInputElement>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState("loading")
    setErrorMsg("")

    const form = e.currentTarget
    const data = new FormData(form)
    data.set("lowongan_id", String(lowongan.id))

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/rekrutmen/lamaran`,
        { method: "POST", body: data }
      )
      const json = await res.json()

      if (!res.ok || !json.success) {
        const firstError = json.errors
          ? Object.values(json.errors as Record<string, string[]>)[0]?.[0]
          : json.message ?? "Terjadi kesalahan."
        setErrorMsg(firstError ?? "Terjadi kesalahan.")
        setState("error")
        return
      }

      setKode(json.data?.kode_lamaran ?? "")
      setState("success")
    } catch {
      setErrorMsg("Tidak dapat terhubung ke server. Coba lagi.")
      setState("error")
    }
  }

  function handleFile(
    e: React.ChangeEvent<HTMLInputElement>,
    setName: (v: string) => void,
  ) {
    const file = e.target.files?.[0]
    if (!file) {
      setName("")
      return
    }
    if (file.size > MAX_FILE_BYTES) {
      setErrorMsg(`Ukuran file maksimal ${MAX_FILE_MB}MB. File "${file.name}" terlalu besar.`)
      setState("error")
      e.target.value = ""
      setName("")
      return
    }
    setName(file.name)
  }

  async function handleCopyKode() {
    try {
      await navigator.clipboard.writeText(kode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ backgroundColor: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
        onClick={onClose}
      >
        <motion.div
          key="modal"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-start justify-between p-6 border-b border-slate-100">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)] mb-1">
                Lamar Posisi
              </p>
              <h2
                className="text-xl font-bold text-[var(--color-primary)] leading-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {lowongan.judul}
              </h2>
              <p className="text-sm text-[var(--color-mid)] mt-0.5">
                {lowongan.lokasi} · {lowongan.tipe_pekerjaan}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 transition-colors ml-4 mt-1"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6">
            {state === "success" ? (
              <div className="text-center py-6">
                <CheckCircle size={52} className="mx-auto mb-4 text-emerald-500" />
                <h3
                  className="text-xl font-bold text-[var(--color-primary)] mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Lamaran Terkirim!
                </h3>
                <p className="text-[var(--color-mid)] text-sm leading-relaxed">
                  Simpan <strong>Kode Lamaran</strong> di bawah ini untuk mengecek
                  status lamaran Anda kapan saja.
                </p>

                {kode && (
                  <div className="mt-5 rounded-xl border border-dashed border-[var(--color-primary)] bg-emerald-50/40 p-4">
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                      Kode Lamaran
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-2xl font-extrabold tracking-wider text-[var(--color-primary)]">
                        {kode}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyKode}
                        aria-label="Salin kode lamaran"
                        className="text-slate-400 hover:text-[var(--color-primary)] transition-colors"
                      >
                        {copied ? <Check size={18} /> : <Copy size={18} />}
                      </button>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex flex-col gap-2.5">
                  <Link
                    href="/karir/cek-status"
                    className="px-6 py-2.5 rounded-full bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-dark)] transition-colors"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Cek Status Lamaran
                  </Link>
                  <button
                    onClick={onClose}
                    className="text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Tutup
                  </button>
                </div>
              </div>
            ) : (
              <>
              <JobDetail lowongan={lowongan} />
              <form onSubmit={handleSubmit} className="space-y-4">
                {state === "error" && (
                  <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-sm">
                    {errorMsg}
                  </div>
                )}

                <Field label="Nama Lengkap" required>
                  <input
                    type="text"
                    name="nama_pelamar"
                    required
                    placeholder="Masukkan nama lengkap"
                    className={inputCls}
                  />
                </Field>

                <Field label="Email" required>
                  <input type="email" name="email" required placeholder="email@contoh.com" className={inputCls} />
                </Field>

                <Field label="Nomor WhatsApp Aktif" required>
                  <input
                    type="tel"
                    name="telepon"
                    required
                    inputMode="numeric"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(sanitizeWa(e.target.value))}
                    placeholder="081234567890"
                    className={inputCls}
                  />
                  <p className="mt-1.5 text-[11px] text-slate-400">
                    Pastikan nomor aktif — HRD akan menghubungi Anda langsung via WhatsApp.
                  </p>
                </Field>

                <Field label="Pendidikan Terakhir">
                  <select name="pendidikan_terakhir" className={inputCls}>
                    <option value="">Pilih pendidikan</option>
                    {["SMP/MTs", "SMA/SMK", "D3", "S1", "S2", "S3"].map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </Field>

                <Field label="Alamat">
                  <input type="text" name="alamat" placeholder="Alamat domisili" className={inputCls} />
                </Field>

                <Field label="Pesan / Motivasi">
                  <textarea
                    name="pesan"
                    rows={3}
                    placeholder="Ceritakan mengapa Anda ingin bergabung..."
                    className={`${inputCls} resize-none`}
                  />
                </Field>

                <Field label="Upload CV (PDF/DOC, maks 1MB)" required>
                  <UploadBox
                    label={cvName}
                    inputRef={cvRef}
                    name="file_cv"
                    onChange={(e) => handleFile(e, setCvName)}
                  />
                </Field>

                <Field label="Upload Surat Lamaran (PDF/DOC, maks 1MB)" required>
                  <UploadBox
                    label={suratName}
                    inputRef={suratRef}
                    name="file_surat_lamaran"
                    onChange={(e) => handleFile(e, setSuratName)}
                  />
                </Field>

                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="w-full py-3 rounded-full bg-[var(--color-primary)] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[var(--color-primary-dark)] disabled:opacity-60 transition-colors"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {state === "loading" ? (
                    <><Loader2 size={16} className="animate-spin" /> Mengirim...</>
                  ) : (
                    "Kirim Lamaran"
                  )}
                </button>
              </form>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

const inputCls =
  "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)] transition-colors"

// Pecah teks multi-baris (deskripsi/persyaratan) jadi item:
// buang penanda bullet "-"/"•"/"*" di awal baris, abaikan baris kosong.
function parseLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*[-•*]\s*/, "").trim())
    .filter((line) => line.length > 0)
}

// Detail posisi: deskripsi + persyaratan dari admin HRIS.
function JobDetail({ lowongan }: { lowongan: Lowongan }) {
  const deskripsi = lowongan.deskripsi?.trim()
  const persyaratan = lowongan.persyaratan ? parseLines(lowongan.persyaratan) : []

  if (!deskripsi && persyaratan.length === 0) return null

  return (
    <div className="mb-6 space-y-5">
      {deskripsi && (
        <section>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)] mb-1.5">
            Deskripsi Pekerjaan
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
            {deskripsi}
          </p>
        </section>
      )}

      {persyaratan.length > 0 && (
        <section>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)] mb-2">
            Persyaratan
          </h3>
          <ul className="space-y-1.5">
            {persyaratan.map((item, i) => (
              <li key={i} className="flex gap-2 text-sm text-slate-600 leading-relaxed">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--color-primary)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="border-t border-slate-100 pt-1" />
    </div>
  )}

// Jaga input nomor WhatsApp: hanya digit + satu '+' di awal,
// agar URL wa.me yang digenerate server selalu valid.
function sanitizeWa(value: string): string {
  let s = value.replace(/[^\d+]/g, "")
  s = s.replace(/(?!^)\+/g, "")
  return s.slice(0, 18)
}

type UploadBoxProps = {
  label: string
  name: string
  inputRef: React.RefObject<HTMLInputElement | null>
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

function UploadBox({ label, name, inputRef, onChange }: UploadBoxProps) {
  return (
    <div
      onClick={() => inputRef.current?.click()}
      className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center cursor-pointer hover:border-[var(--color-primary)] hover:bg-emerald-50/30 transition-colors"
    >
      <Upload size={20} className="mx-auto mb-1.5 text-slate-400" />
      <p className="text-sm text-slate-500">
        {label ? (
          <span className="text-[var(--color-primary)] font-medium">{label}</span>
        ) : (
          "Klik untuk pilih file"
        )}
      </p>
      <input
        ref={inputRef}
        type="file"
        name={name}
        accept=".pdf,.doc,.docx"
        required
        className="hidden"
        onChange={onChange}
      />
    </div>
  )
}

function Field({
  label,
  required,
  children,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div>
      <label
        className="block text-xs font-semibold text-slate-600 mb-1.5"
        style={{ fontFamily: "var(--font-body)" }}
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  )
}
