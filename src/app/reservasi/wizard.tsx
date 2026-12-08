"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { MapPin, Loader2, CalendarDays, Check, AlertCircle, ArrowRight } from "lucide-react"
import { formatRupiah } from "@/lib/format"
import { loadAvailability, submitReservation } from "./actions"
import type { Availability, BusyRange } from "@/lib/reservation"

type Branch = { kode: string; nama: string; alamat: string }
type Tipe = "REGULAR" | "ROOM"

const todayStr = () => new Date().toISOString().slice(0, 10)
const maxDateStr = () => new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10)
const toMin = (t: string) => {
  if (!/^\d{2}:\d{2}$/.test(t)) return NaN
  const [h, m] = t.split(":").map(Number)
  return h * 60 + m
}
const minToTime = (x: number) => `${String(Math.floor(x / 60)).padStart(2, "0")}:${String(x % 60).padStart(2, "0")}`
const durLabel = (min: number) => (min % 60 === 0 ? `${min / 60} jam` : `${min} menit`)

function quickDates(): { label: string; value: string }[] {
  const mk = (o: number) => new Date(Date.now() + o * 864e5)
  const fmt = (d: Date) => d.toISOString().slice(0, 10)
  return [
    { label: "Hari ini", value: fmt(mk(0)) },
    { label: "Besok", value: fmt(mk(1)) },
    { label: mk(2).toLocaleDateString("id-ID", { weekday: "short" }), value: fmt(mk(2)) },
    { label: "Minggu depan", value: fmt(mk(7)) },
  ]
}
function formatTanggalLong(s: string): string {
  const d = new Date(`${s}T00:00:00`)
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
}
function countOverlap(busy: BusyRange[], s: number, e: number): number {
  return busy.filter((b) => s < b.end && b.start < e).length
}

export function ReservationWizard({ branches }: { branches: Branch[] }) {
  const router = useRouter()
  const [branch, setBranch] = useState<Branch | null>(null)
  const [dateStr, setDateStr] = useState("")
  const [avail, setAvail] = useState<Availability | null>(null)
  const [tipe, setTipe] = useState<Tipe | null>(null)
  const [roomId, setRoomId] = useState<string | null>(null)
  const [start, setStart] = useState("")
  const [end, setEnd] = useState("")
  const [people, setPeople] = useState("2")
  const [name, setName] = useState("")
  const [wa, setWa] = useState("")
  const [note, setNote] = useState("")
  const [error, setError] = useState("")
  const [loadingAvail, startLoad] = useTransition()
  const [submitting, startSubmit] = useTransition()

  const rooms = avail?.rooms ?? []
  const hasVip = rooms.length > 0
  const hasRegular = !!avail?.regular
  const isRoom = tipe === "ROOM"
  const selectedRoom = rooms.find((r) => r.id === roomId) ?? null
  const minMinutes = isRoom ? (selectedRoom?.minMinutes ?? 0) : 0
  const lockEnd = minMinutes > 0
  const autoDur = lockEnd ? minMinutes : Math.max(minMinutes, avail?.defaultDuration ?? 120)
  const amount = isRoom ? (selectedRoom?.price ?? 0) : (avail?.regular?.price ?? 0)
  const readyForTime = tipe === "REGULAR" || (isRoom && !!roomId)

  function checkRoom(s: string, e: string): { ok: boolean; reason: string } {
    if (!avail) return { ok: false, reason: "" }
    const ns = toMin(s), ne = toMin(e)
    if (Number.isNaN(ns) || Number.isNaN(ne)) return { ok: false, reason: "" }
    if (ne <= ns) return { ok: false, reason: "Jam selesai harus setelah jam mulai." }
    if (ns < avail.openMin || ne > avail.closeMin) return { ok: false, reason: `Di luar jam buka (${avail.openTime}–${avail.closeTime}).` }
    if (avail.isToday && ns <= avail.nowMin) return { ok: false, reason: "Jam mulai sudah lewat." }
    if (minMinutes > 0 && ne - ns < minMinutes) return { ok: false, reason: `Minimal durasi ${durLabel(minMinutes)}.` }
    if (selectedRoom && countOverlap(selectedRoom.busy, ns, ne) > 0) return { ok: false, reason: "Sudah ada booking di jam yang beririsan." }
    return { ok: true, reason: "" }
  }
  function checkRegular(s: string): { ok: boolean; reason: string } {
    if (!avail) return { ok: false, reason: "" }
    const ns = toMin(s)
    if (Number.isNaN(ns)) return { ok: false, reason: "" }
    if (ns < avail.openMin || ns >= avail.closeMin) return { ok: false, reason: `Di luar jam buka (${avail.openTime}–${avail.closeTime}).` }
    if (avail.isToday && ns <= avail.nowMin) return { ok: false, reason: "Jam sudah lewat." }
    return { ok: true, reason: "" }
  }

  const check = tipe === "REGULAR" ? (start ? checkRegular(start) : null) : start && end ? checkRoom(start, end) : null

  const roomSuggestions: string[] = (() => {
    if (!avail || !isRoom || !roomId) return []
    const out: string[] = []
    for (let s = avail.openMin; s + autoDur <= avail.closeMin && out.length < 8; s += 60) {
      const st = minToTime(s)
      if (checkRoom(st, minToTime(s + autoDur)).ok) out.push(st)
    }
    return out
  })()
  const arrivalSuggestions: string[] = (() => {
    if (!avail || tipe !== "REGULAR") return []
    const out: string[] = []
    for (let s = avail.openMin; s < avail.closeMin && out.length < 8; s += 60) {
      const st = minToTime(s)
      if (checkRegular(st).ok) out.push(st)
    }
    return out
  })()

  function setStartRoom(s: string) {
    setStart(s)
    const ns = toMin(s)
    if (!Number.isNaN(ns) && avail) setEnd(minToTime(Math.min(ns + autoDur, avail.closeMin)))
  }
  function resetTime() { setStart(""); setEnd(""); setError("") }

  function pickBranch(b: Branch) { setBranch(b); setDateStr(""); setAvail(null); setTipe(null); setRoomId(null); resetTime() }
  function pickDate(v: string) {
    setDateStr(v); setTipe(null); setRoomId(null); resetTime()
    if (branch && v) startLoad(async () => setAvail(await loadAvailability(branch.kode, v)))
  }
  function pickTipe(t: Tipe) { setTipe(t); setRoomId(null); resetTime() }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    if (!branch || !dateStr || !tipe || !start) return
    if (isRoom && (!roomId || !end)) return
    const c = tipe === "REGULAR" ? checkRegular(start) : checkRoom(start, end)
    if (!c.ok) { setError(c.reason); return }
    const peopleNum = parseInt(people, 10)
    if (!Number.isFinite(peopleNum) || peopleNum < 1) { setError("Jumlah orang minimal 1."); return }
    startSubmit(async () => {
      const res = await submitReservation({
        kodeCabang: branch.kode, dateStr, startTime: start,
        endTime: isRoom ? end : null,
        kind: tipe, roomId: isRoom ? roomId : null,
        numberOfPeople: peopleNum, customerName: name, customerWhatsapp: wa, note,
      })
      if (res.ok && res.code) router.push(`/reservasi/${res.code}`)
      else { setError(res.error ?? "Gagal membuat reservasi."); if (branch && dateStr) setAvail(await loadAvailability(branch.kode, dateStr)) }
    })
  }

  return (
    <div className="space-y-6">
      {/* 1. Cabang */}
      <Card step="1" title="Pilih Cabang">
        <div className="grid sm:grid-cols-2 gap-3">
          {branches.map((b) => (
            <button key={b.kode} type="button" onClick={() => pickBranch(b)}
              className={`text-left rounded-xl border p-4 transition ${branch?.kode === b.kode ? "border-[var(--color-primary)] bg-emerald-50/50" : "border-slate-200 hover:border-[var(--color-primary)]/40"}`}>
              <div className="flex items-center gap-2 font-semibold text-slate-800"><MapPin size={16} className="text-[var(--color-primary)]" /> {b.nama}</div>
              <p className="text-xs text-slate-400 mt-1 line-clamp-1">{b.alamat}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* 2. Tanggal */}
      {branch && (
        <Card step="2" title="Pilih Tanggal">
          <div className="flex flex-wrap gap-2 mb-3">
            {quickDates().map((q) => (
              <button key={q.value} type="button" onClick={() => pickDate(q.value)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition ${dateStr === q.value ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-slate-200 text-slate-600 hover:border-[var(--color-primary)]/40"}`}>
                {q.label}
              </button>
            ))}
          </div>
          <div className="relative max-w-xs">
            <CalendarDays size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-primary)] pointer-events-none" />
            <input type="date" value={dateStr} min={todayStr()} max={maxDateStr()} onChange={(e) => pickDate(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)]" />
          </div>
          {dateStr && <p className="text-xs text-slate-500 mt-2">{formatTanggalLong(dateStr)}</p>}
          {loadingAvail && <p className="text-sm text-slate-400 mt-3 flex items-center gap-2"><Loader2 size={14} className="animate-spin" /> Memuat…</p>}
        </Card>
      )}

      {/* 3. Tipe + waktu */}
      {avail && !loadingAvail && (
        <Card step="3" title="Pilih Tipe & Waktu">
          {!hasVip && !hasRegular ? (
            <p className="text-sm text-slate-500">Tidak ada ruangan/meja tersedia untuk cabang ini.</p>
          ) : (
            <>
              <div className="flex gap-2 mb-4">
                {hasRegular && <TipeBtn active={tipe === "REGULAR"} onClick={() => pickTipe("REGULAR")}>Meja Reguler</TipeBtn>}
                {hasVip && <TipeBtn active={isRoom} onClick={() => pickTipe("ROOM")}>Ruangan VIP</TipeBtn>}
              </div>

              {isRoom && (
                <div className="grid sm:grid-cols-2 gap-2 mb-4">
                  {rooms.map((r) => (
                    <button key={r.id} type="button" onClick={() => { setRoomId(r.id); resetTime() }}
                      className={`text-left rounded-xl border p-3 transition ${roomId === r.id ? "border-[var(--color-primary)] bg-emerald-50/50" : "border-slate-200 hover:border-[var(--color-primary)]/40"}`}>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-800">{r.name}</span>
                        <span className="text-sm font-semibold text-[var(--color-primary)]">{formatRupiah(r.price)}</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {r.capacity > 0 ? `Kapasitas ${r.capacity} org` : "Kapasitas —"}{r.minMinutes > 0 ? ` · min. ${durLabel(r.minMinutes)}` : ""}
                      </p>
                    </button>
                  ))}
                </div>
              )}

              {/* REGULAR: jam kedatangan saja */}
              {tipe === "REGULAR" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-500">Jam kedatangan</p>
                    <span className="text-[11px] text-slate-400">Buka {avail.openTime}–{avail.closeTime}</span>
                  </div>
                  <div className="max-w-[12rem]">
                    <input type="time" value={start} min={avail.openTime} max={avail.closeTime} onChange={(e) => setStart(e.target.value)} className={timeCls} />
                  </div>
                  {arrivalSuggestions.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {arrivalSuggestions.map((s) => (
                        <button key={s} type="button" onClick={() => setStart(s)}
                          className={`px-3 py-1.5 rounded-lg border text-sm transition ${start === s ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-slate-200 text-slate-700 hover:border-[var(--color-primary)]/50"}`}>
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                  <p className="text-[11px] text-slate-400">Meja reguler tanpa batas jam keluar (untuk nongkrong).</p>
                  {check && <StatusBadge ok={check.ok} text={check.ok ? `Kedatangan ${start} · ${formatRupiah(amount)}` : check.reason} />}
                </div>
              )}

              {/* VIP: rentang waktu */}
              {isRoom && roomId && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-500">Tentukan jam {minMinutes > 0 && <span className="text-slate-400">(min. {durLabel(minMinutes)})</span>}</p>
                    <span className="text-[11px] text-slate-400">Buka {avail.openTime}–{avail.closeTime}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 max-w-sm">
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1">Mulai</label>
                      <input type="time" value={start} min={avail.openTime} max={avail.closeTime} onChange={(e) => setStartRoom(e.target.value)} className={timeCls} />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1">Selesai {lockEnd && <span className="text-slate-400">(otomatis)</span>}</label>
                      <input type="time" value={end} min={avail.openTime} max={avail.closeTime} onChange={(e) => setEnd(e.target.value)} readOnly={lockEnd} disabled={lockEnd}
                        className={`${timeCls} ${lockEnd ? "bg-slate-100 text-slate-500 cursor-not-allowed" : ""}`} />
                    </div>
                  </div>
                  {lockEnd && <p className="text-[11px] text-slate-400 -mt-1">Durasi tetap {durLabel(minMinutes)}. Perpanjangan diatur admin.</p>}
                  {roomSuggestions.length > 0 && (
                    <div>
                      <p className="text-[11px] text-slate-400 mb-1.5">Saran jam mulai:</p>
                      <div className="flex flex-wrap gap-2">
                        {roomSuggestions.map((s) => (
                          <button key={s} type="button" onClick={() => setStartRoom(s)}
                            className={`px-3 py-1.5 rounded-lg border text-sm transition ${start === s ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-slate-200 text-slate-700 hover:border-[var(--color-primary)]/50"}`}>
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {check && <StatusBadge ok={check.ok} text={check.ok ? `${start}–${end} tersedia · ${formatRupiah(amount)}` : check.reason} />}
                </div>
              )}
            </>
          )}
        </Card>
      )}

      {/* 4. Data pemesan */}
      {check?.ok && tipe && (
        <Card step="4" title="Data Pemesan">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2.5">
                <AlertCircle size={16} className="shrink-0 mt-0.5" /> {error}
              </div>
            )}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm space-y-1">
              <Row label="Cabang" value={branch?.nama ?? ""} />
              <Row label="Pilihan" value={isRoom ? `Ruangan ${selectedRoom?.name}` : "Meja Reguler"} />
              <Row label="Tanggal" value={dateStr} />
              <Row label="Jam" value={isRoom ? `${start}–${end}` : `Datang ${start} (tanpa batas keluar)`} />
              <Row label="Total bayar (QRIS)" value={formatRupiah(amount)} strong />
              {avail?.minOrderEnabled && avail.minOrderAmount > 0 && (
                <p className="text-xs text-slate-500 pt-1">*Min. order di tempat {formatRupiah(avail.minOrderAmount)}</p>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Nama Lengkap" required><input value={name} onChange={(e) => setName(e.target.value)} required className={inputCls} placeholder="Nama Anda" /></Field>
              <Field label="Jumlah Orang" required><input type="text" inputMode="numeric" pattern="\d*" value={people} onChange={(e) => setPeople(e.target.value.replace(/\D/g, "").slice(0, 3))} required placeholder="2" className={inputCls} /></Field>
            </div>
            <Field label="Nomor WhatsApp Aktif" required>
              <input type="tel" inputMode="numeric" value={wa} onChange={(e) => setWa(e.target.value.replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "").slice(0, 18))} required placeholder="081234567890" className={inputCls} />
            </Field>
            <Field label="Catatan (opsional)"><input value={note} onChange={(e) => setNote(e.target.value)} className={inputCls} placeholder="Permintaan khusus…" /></Field>
            <button type="submit" disabled={submitting}
              className="w-full py-3 rounded-full bg-[var(--color-primary)] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-60 transition">
              {submitting ? <><Loader2 size={16} className="animate-spin" /> Memproses…</> : <>Lanjut ke Pembayaran <ArrowRight size={16} /></>}
            </button>
          </form>
        </Card>
      )}
    </div>
  )
}

const inputCls =
  "w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)] transition"
const timeCls =
  "w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)]"

function StatusBadge({ ok, text }: { ok: boolean; text: string }) {
  return (
    <div className={`flex items-center gap-2 text-sm rounded-lg px-3 py-2 ${ok ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
      {ok ? <Check size={15} /> : <AlertCircle size={15} />} {text}
    </div>
  )
}
function Card({ step, title, children }: { step: string; title: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="grid place-items-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold">{step}</span>
        <h2 className="font-bold text-slate-800">{title}</h2>
      </div>
      {children}
    </motion.div>
  )
}
function TipeBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick}
      className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-semibold transition flex items-center justify-center gap-2 ${active ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-slate-200 text-slate-700 hover:border-[var(--color-primary)]/40"}`}>
      {active && <Check size={15} />} {children}
    </button>
  )
}
function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label} {required && <span className="text-red-500">*</span>}</label>
      {children}
    </div>
  )
}
function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-slate-500">{label}</span>
      <span className={strong ? "font-bold text-[var(--color-primary)]" : "text-slate-700 font-medium"}>{value}</span>
    </div>
  )
}
