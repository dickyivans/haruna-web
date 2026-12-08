"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, Loader2, CheckCircle2, Circle, XCircle, AlertCircle } from "lucide-react"
import { cekStatusLamaran, type StatusLamaran } from "@/lib/rekrutmen"

type State = "idle" | "loading" | "found" | "notfound"

export function CekStatusForm() {
  const [kode, setKode] = useState("")
  const [email, setEmail] = useState("")
  const [state, setState] = useState<State>("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const [result, setResult] = useState<StatusLamaran | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState("loading")
    setErrorMsg("")
    setResult(null)

    const res = await cekStatusLamaran(kode.trim(), email.trim())
    if (res.ok) {
      setResult(res.data)
      setState("found")
    } else {
      setErrorMsg(res.message)
      setState("notfound")
    }
  }

  return (
    <div className="max-w-xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4"
      >
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Kode Lamaran <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={kode}
            onChange={(e) => setKode(e.target.value.toUpperCase())}
            placeholder="HRN-XXXXXX"
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@contoh.com"
            className={inputCls}
          />
        </div>
        <button
          type="submit"
          disabled={state === "loading"}
          className="w-full py-3 rounded-full bg-[var(--color-primary)] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[var(--color-primary-dark)] disabled:opacity-60 transition-colors"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {state === "loading" ? (
            <><Loader2 size={16} className="animate-spin" /> Mengecek...</>
          ) : (
            <><Search size={16} /> Cek Status</>
          )}
        </button>
      </form>

      {state === "notfound" && (
        <div className="mt-5 flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {state === "found" && result && <StatusResult result={result} />}
    </div>
  )
}

function StatusResult({ result }: { result: StatusLamaran }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-6 bg-white rounded-2xl shadow-sm border border-slate-100 p-6"
    >
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
          {result.kode_lamaran}
        </span>
        <span className="text-xs text-slate-400">{result.tanggal_lamar}</span>
      </div>
      <h3
        className="text-lg font-bold text-[var(--color-primary)]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {result.lowongan ?? "Lowongan"}
      </h3>
      <p className="text-sm text-slate-500 mb-5">a.n. {result.nama_pelamar}</p>

      {result.ditolak ? (
        <div className="flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200 p-4">
          <XCircle size={22} className="shrink-0 text-slate-400" />
          <div>
            <p className="font-semibold text-slate-700">{result.status_label}</p>
            <p className="text-sm text-slate-500 mt-0.5">{result.pesan}</p>
          </div>
        </div>
      ) : (
        <ol className="relative space-y-5">
          {result.langkah.map((step, i) => {
            const isLast = i === result.langkah.length - 1
            return (
              <li key={step.key} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  {step.done ? (
                    <CheckCircle2 size={22} className="text-[var(--color-primary)]" />
                  ) : (
                    <Circle size={22} className="text-slate-300" />
                  )}
                  {!isLast && (
                    <span
                      className={`w-0.5 h-6 mt-1 ${
                        step.done ? "bg-[var(--color-primary)]" : "bg-slate-200"
                      }`}
                    />
                  )}
                </div>
                <span
                  className={`text-sm font-medium pt-0.5 ${
                    step.done ? "text-slate-800" : "text-slate-400"
                  }`}
                >
                  {step.label}
                </span>
              </li>
            )
          })}
        </ol>
      )}

      {!result.ditolak && (
        <p className="mt-5 text-sm text-slate-500 leading-relaxed border-t border-slate-100 pt-4">
          {result.pesan}
        </p>
      )}
    </motion.div>
  )
}

const inputCls =
  "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)] transition-colors"
