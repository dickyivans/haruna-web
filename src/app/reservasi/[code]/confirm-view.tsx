"use client"

import { useEffect, useState } from "react"
import { CheckCircle2, Clock, XCircle, MessageCircle, Copy, Check } from "lucide-react"
import { formatRupiah } from "@/lib/format"

type Data = {
  code: string
  kind: "ROOM" | "REGULAR"
  roomName: string | null
  date: string
  startTime: string
  endTime: string | null
  numberOfPeople: number
  customerName: string
  amount: number
  status: "HOLD" | "CONFIRMED" | "CANCELLED" | "EXPIRED"
  holdExpiresAt: string
  qrisImagePath: string | null
  adminWhatsapp: string | null
}

function useCountdown(target: string, active: boolean) {
  const [left, setLeft] = useState(() => Math.max(0, Math.floor((new Date(target).getTime() - Date.now()) / 1000)))
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => {
      setLeft(Math.max(0, Math.floor((new Date(target).getTime() - Date.now()) / 1000)))
    }, 1000)
    return () => clearInterval(id)
  }, [target, active])
  return left
}

type Status = Data["status"]

export function ConfirmView({ data }: { data: Data }) {
  const [liveStatus, setLiveStatus] = useState<Status>(data.status)
  const isHold = liveStatus === "HOLD"
  const left = useCountdown(data.holdExpiresAt, isHold)
  const expired = isHold && left <= 0
  const [copied, setCopied] = useState(false)

  // Polling realtime: pantau perubahan status (dikonfirmasi/dibatalkan admin).
  useEffect(() => {
    if (liveStatus !== "HOLD") return // status final → stop polling
    let alive = true
    const tick = async () => {
      try {
        const res = await fetch(`/api/reservasi/status?code=${encodeURIComponent(data.code)}`, { cache: "no-store" })
        if (!res.ok) return
        const json = (await res.json()) as { status?: Status }
        if (alive && json.status && json.status !== liveStatus) setLiveStatus(json.status)
      } catch {
        // abaikan error jaringan sementara
      }
    }
    const interval = setInterval(tick, 8000)
    return () => {
      alive = false
      clearInterval(interval)
    }
  }, [data.code, liveStatus])

  const status = expired ? "EXPIRED" : liveStatus
  const pilihan = data.kind === "ROOM" ? `Ruangan ${data.roomName}` : "Meja Reguler"
  const jamLabel = data.endTime ? `${data.startTime}–${data.endTime}` : `Datang ${data.startTime} (tanpa batas)`

  const waText = encodeURIComponent(
    `Halo admin Haruna, saya ingin konfirmasi pembayaran reservasi ${data.code} (${pilihan}) ` +
      `tanggal ${data.date} jam ${jamLabel}, nominal ${formatRupiah(data.amount)}. Terima kasih.`,
  )
  const waUrl = data.adminWhatsapp ? `https://wa.me/${data.adminWhatsapp}?text=${waText}` : null

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(data.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  const mm = String(Math.floor(left / 60)).padStart(2, "0")
  const ss = String(left % 60).padStart(2, "0")

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header status */}
      <div className="p-6 text-center border-b border-slate-100">
        {status === "CONFIRMED" ? (
          <>
            <CheckCircle2 size={48} className="mx-auto text-emerald-500 mb-3" />
            <h1 className="text-xl font-bold text-[var(--color-primary)]" style={{ fontFamily: "var(--font-display)" }}>
              Reservasi Terkonfirmasi
            </h1>
            <p className="text-sm text-slate-500 mt-1">Sampai jumpa di Haruna! 🎉</p>
          </>
        ) : status === "EXPIRED" ? (
          <>
            <XCircle size={48} className="mx-auto text-slate-400 mb-3" />
            <h1 className="text-xl font-bold text-slate-700" style={{ fontFamily: "var(--font-display)" }}>
              Reservasi Kedaluwarsa
            </h1>
            <p className="text-sm text-slate-500 mt-1">Batas waktu pembayaran habis. Silakan reservasi ulang.</p>
          </>
        ) : status === "CANCELLED" ? (
          <>
            <XCircle size={48} className="mx-auto text-red-400 mb-3" />
            <h1 className="text-xl font-bold text-slate-700" style={{ fontFamily: "var(--font-display)" }}>
              Reservasi Dibatalkan
            </h1>
          </>
        ) : (
          <>
            <Clock size={48} className="mx-auto text-amber-500 mb-3" />
            <h1 className="text-xl font-bold text-[var(--color-primary)]" style={{ fontFamily: "var(--font-display)" }}>
              Selesaikan Pembayaran
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Bayar & konfirmasi sebelum <b className="text-amber-600">{mm}:{ss}</b> agar slot tidak dilepas.
            </p>
          </>
        )}
      </div>

      {/* Detail */}
      <div className="p-6 space-y-1.5 text-sm border-b border-slate-100">
        <div className="flex justify-between items-center">
          <span className="text-slate-500">Kode Reservasi</span>
          <button onClick={copyCode} className="inline-flex items-center gap-1.5 font-bold text-[var(--color-primary)]">
            {data.code} {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>
        </div>
        <Row label="Nama" value={data.customerName} />
        <Row label="Pilihan" value={pilihan} />
        <Row label="Tanggal" value={data.date} />
        <Row label="Jam" value={jamLabel} />
        <Row label="Jumlah orang" value={`${data.numberOfPeople} orang`} />
        <Row label="Nominal bayar" value={formatRupiah(data.amount)} strong />
      </div>

      {/* Pembayaran QRIS (saat HOLD aktif) */}
      {status === "HOLD" && (
        <div className="p-6 space-y-4">
          {data.qrisImagePath ? (
            <div className="text-center">
              <p className="text-sm font-semibold text-slate-700 mb-2">Scan QRIS untuk membayar</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={data.qrisImagePath}
                alt="QRIS Pembayaran"
                className="mx-auto w-56 h-56 object-contain rounded-xl border border-slate-200"
              />
              <p className="text-xs text-slate-500 mt-2">
                Bayar tepat <b>{formatRupiah(data.amount)}</b>, lalu konfirmasi via WhatsApp.
              </p>
            </div>
          ) : (
            <p className="text-sm text-center text-slate-500">
              QRIS belum diset admin. Silakan konfirmasi pembayaran via WhatsApp.
            </p>
          )}

          {waUrl ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-full bg-[#25D366] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition"
            >
              <MessageCircle size={18} /> Konfirmasi via WhatsApp
            </a>
          ) : (
            <p className="text-xs text-center text-red-500">Nomor WhatsApp admin belum diset.</p>
          )}
          <p className="text-[11px] text-center text-slate-400">
            Admin akan memverifikasi pembayaran & mengonfirmasi reservasi Anda. Simpan kode di atas.
          </p>
        </div>
      )}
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
