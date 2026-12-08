import { NextResponse, type NextRequest } from "next/server"
import { Prisma } from "@prisma/client"
import { prisma } from "@/lib/prisma"
import { isChatbotRequest } from "@/lib/chatbot-sync"

export const dynamic = "force-dynamic"

/**
 * Konfirmasi/batal oleh admin dari dashboard chatbot (aturan sama dengan dashboard website:
 * hanya reservasi "Menunggu"). Tidak memicu webhook balik: chatbot sudah memperbarui salinannya sendiri.
 */
export async function POST(req: NextRequest) {
  if (!isChatbotRequest(req)) return NextResponse.json({ ok: false, error: "Tidak diizinkan." }, { status: 401 })
  const b = (await req.json().catch(() => null)) as { code?: string; status?: string; reason?: string } | null
  const r = b?.code ? await prisma.reservation.findUnique({ where: { code: b.code } }) : null
  if (!r) return NextResponse.json({ ok: false, error: "Reservasi tidak ditemukan di website." }, { status: 404 })
  if (b?.status === "CONFIRMED" && r.status === "CONFIRMED") return NextResponse.json({ ok: true, code: r.code, url: "" })
  if (b?.status === "CANCELLED" && r.status === "CANCELLED") return NextResponse.json({ ok: true, code: r.code, url: "" })
  if (r.status !== "HOLD")
    return NextResponse.json({ ok: false, error: `status di website sudah ${r.status}.` }, { status: 422 })

  if (b?.status === "CONFIRMED") {
    try {
      await prisma.reservation.update({ where: { id: r.id }, data: { status: "CONFIRMED", confirmedAt: new Date() } })
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")
        return NextResponse.json({ ok: false, error: "slot ini sudah dikonfirmasi reservasi lain." }, { status: 422 })
      throw e
    }
  } else if (b?.status === "CANCELLED") {
    await prisma.reservation.update({
      where: { id: r.id },
      data: { status: "CANCELLED", cancelReason: b.reason?.trim() || "Dibatalkan admin." },
    })
  } else {
    return NextResponse.json({ ok: false, error: "status harus CONFIRMED atau CANCELLED." }, { status: 400 })
  }
  return NextResponse.json({ ok: true, code: r.code, url: "" })
}
