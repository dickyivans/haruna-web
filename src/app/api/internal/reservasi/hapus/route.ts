import { NextResponse, type NextRequest } from "next/server"
import { isChatbotRequest } from "@/lib/chatbot-sync"
import { deleteReservation } from "@/lib/reservation-admin"

export const dynamic = "force-dynamic"

/** Hapus permanen reservasi yang sudah dibatalkan/kedaluwarsa (aturan sama dengan dashboard lama). */
export async function POST(req: NextRequest) {
  if (!isChatbotRequest(req)) return NextResponse.json({ ok: false, error: "Tidak diizinkan." }, { status: 401 })
  const b = (await req.json().catch(() => null)) as { code?: string } | null
  if (!b?.code) return NextResponse.json({ ok: false, error: "Kode reservasi wajib diisi." }, { status: 400 })
  const res = await deleteReservation(b.code)
  return NextResponse.json(res, { status: res.ok ? 200 : 422 })
}
