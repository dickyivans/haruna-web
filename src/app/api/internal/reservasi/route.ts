import { NextResponse, type NextRequest } from "next/server"
import { createReservation, type CreateInput } from "@/lib/reservation"
import { isChatbotRequest, syncReservationToChatbot } from "@/lib/chatbot-sync"

export const dynamic = "force-dynamic"

/** Chatbot WhatsApp membuat reservasi dengan validasi yang sama seperti form /reservasi. */
export async function POST(req: NextRequest) {
  if (!isChatbotRequest(req)) return NextResponse.json({ ok: false, error: "Tidak diizinkan." }, { status: 401 })
  const b = (await req.json().catch(() => null)) as Partial<CreateInput> | null
  if (!b?.kodeCabang || !b.dateStr || !b.startTime || !b.customerName || !b.customerWhatsapp)
    return NextResponse.json({ ok: false, error: "Cabang, tanggal, jam, nama, dan nomor wajib diisi." }, { status: 400 })
  const res = await createReservation({
    kodeCabang: String(b.kodeCabang),
    dateStr: String(b.dateStr),
    startTime: String(b.startTime),
    endTime: b.endTime ? String(b.endTime) : null,
    kind: b.kind === "ROOM" ? "ROOM" : "REGULAR",
    roomId: b.roomId ? String(b.roomId) : null,
    numberOfPeople: Number(b.numberOfPeople) || 1,
    customerName: String(b.customerName),
    customerWhatsapp: String(b.customerWhatsapp),
    note: b.note ? String(b.note) : null,
  })
  if (!res.ok) return NextResponse.json(res, { status: 422 })
  await syncReservationToChatbot(res.code)
  const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://haruna.coffee").replace(/\/$/, "")
  return NextResponse.json({ ok: true, code: res.code, url: `${site}/reservasi/${res.code}` })
}
