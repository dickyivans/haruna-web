import "server-only"
import { timingSafeEqual } from "node:crypto"
import { prisma } from "./prisma"

const STATUS_TO_CHATBOT = { HOLD: "PENDING", CONFIRMED: "CONFIRMED", CANCELLED: "CANCELLED", EXPIRED: "CANCELLED" } as const

/** Cek header X-Api-Key dari chatbot WhatsApp (env CHATBOT_API_KEY). */
export function isChatbotRequest(req: Request): boolean {
  const expected = process.env.CHATBOT_API_KEY ?? ""
  const given = req.headers.get("x-api-key") ?? ""
  if (!expected || given.length !== expected.length) return false
  return timingSafeEqual(Buffer.from(given), Buffer.from(expected))
}

/**
 * Kirim keadaan terbaru satu reservasi ke chatbot WhatsApp (salinan untuk bot, CRM, dan notifikasi).
 * Website tetap sumber kebenaran; kegagalan hanya dicatat, tidak memblokir alur website.
 * Env: CHATBOT_WEBHOOK_URL (…/api/v1/integrations/haruna/reservations) + CHATBOT_WEBHOOK_SECRET.
 */
export async function syncReservationToChatbot(code: string): Promise<void> {
  const url = process.env.CHATBOT_WEBHOOK_URL
  const secret = process.env.CHATBOT_WEBHOOK_SECRET
  if (!url || !secret) return
  try {
    const r = await prisma.reservation.findUnique({ where: { code }, include: { room: { select: { name: true } } } })
    if (!r) return
    const status = STATUS_TO_CHATBOT[r.status]
    const tempat = r.room?.name ?? "Meja reguler"
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Api-Key": secret },
      body: JSON.stringify({
        event: status === "CANCELLED" ? "reservation.cancelled" : "reservation.updated",
        id: r.code,
        customerName: r.customerName,
        customerPhone: r.customerWhatsapp,
        date: r.date.toISOString().slice(0, 10),
        time: r.startTime,
        partySize: r.numberOfPeople,
        serviceName: `${r.kodeCabang} · ${tempat}${r.endTime ? ` (${r.startTime}-${r.endTime})` : ""}`,
        notes: r.note ?? undefined,
        status,
        cancelReason: r.status === "EXPIRED" ? "Batas waktu pembayaran habis." : r.cancelReason ?? undefined,
        metadata: {
          kodeCabang: r.kodeCabang, ruangan: tempat, roomId: r.roomId, kind: r.kind,
          endTime: r.endTime, amount: r.amount, websiteStatus: r.status,
        },
      }),
      signal: AbortSignal.timeout(5000),
    })
  } catch (e) {
    console.error("[chatbot-sync] gagal", code, (e as Error)?.message)
  }
}
