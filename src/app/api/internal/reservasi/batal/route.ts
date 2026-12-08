import { NextResponse, type NextRequest } from "next/server"
import { prisma } from "@/lib/prisma"
import { normalizeWa } from "@/lib/format"
import { isChatbotRequest, syncReservationToChatbot } from "@/lib/chatbot-sync"

export const dynamic = "force-dynamic"

/** Pembatalan oleh pelanggan lewat WhatsApp: hanya reservasi miliknya yang masih "Menunggu" (sama dengan aturan admin). */
export async function POST(req: NextRequest) {
  if (!isChatbotRequest(req)) return NextResponse.json({ ok: false, error: "Tidak diizinkan." }, { status: 401 })
  const b = (await req.json().catch(() => null)) as { code?: string; whatsapp?: string; reason?: string } | null
  const r = b?.code ? await prisma.reservation.findUnique({ where: { code: b.code.trim().toUpperCase() } }) : null
  if (!r || r.customerWhatsapp !== normalizeWa(b?.whatsapp ?? ""))
    return NextResponse.json({ ok: false, error: "Reservasi dengan kode itu tidak ditemukan untuk nomor ini." }, { status: 404 })
  if (r.status !== "HOLD")
    return NextResponse.json({ ok: false, error: "Reservasi yang sudah dikonfirmasi tidak bisa dibatalkan lewat chat." }, { status: 422 })
  await prisma.reservation.update({
    where: { id: r.id },
    data: { status: "CANCELLED", cancelReason: b?.reason?.trim() || "Dibatalkan pelanggan via WhatsApp." },
  })
  await syncReservationToChatbot(r.code)
  return NextResponse.json({ ok: true, code: r.code, url: "" })
}
