import { NextResponse, type NextRequest } from "next/server"
import { isChatbotRequest } from "@/lib/chatbot-sync"
import { changeReservationTime } from "@/lib/reservation-admin"

export const dynamic = "force-dynamic"

/** Ubah jam reservasi oleh admin dari dashboard chatbot. Tanpa webhook balik: chatbot memperbarui salinannya sendiri. */
export async function POST(req: NextRequest) {
  if (!isChatbotRequest(req)) return NextResponse.json({ ok: false, error: "Tidak diizinkan." }, { status: 401 })
  const b = (await req.json().catch(() => null)) as { code?: string; startTime?: string; endTime?: string | null } | null
  if (!b?.code) return NextResponse.json({ ok: false, error: "Kode reservasi wajib diisi." }, { status: 400 })
  const res = await changeReservationTime(b.code, b.startTime, b.endTime)
  return NextResponse.json(res, { status: res.ok ? 200 : 422 })
}
