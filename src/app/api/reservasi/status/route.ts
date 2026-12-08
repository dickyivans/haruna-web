import { NextResponse, type NextRequest } from "next/server"
import { prisma } from "@/lib/prisma"
import { syncReservationToChatbot } from "@/lib/chatbot-sync"

export const dynamic = "force-dynamic"

// Polling status reservasi by code (untuk update realtime di halaman pelanggan).
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code")
  if (!code) return NextResponse.json({ error: "code wajib" }, { status: 400 })

  const r = await prisma.reservation.findUnique({
    where: { code },
    select: { id: true, status: true, holdExpiresAt: true },
  })
  if (!r) return NextResponse.json({ error: "tidak ditemukan" }, { status: 404 })

  let status = r.status
  if (status === "HOLD" && r.holdExpiresAt < new Date()) {
    status = "EXPIRED"
    await prisma.reservation.update({ where: { id: r.id }, data: { status: "EXPIRED" } }).catch(() => {})
    void syncReservationToChatbot(code)
  }

  return NextResponse.json(
    { status },
    { headers: { "Cache-Control": "no-store" } },
  )
}
