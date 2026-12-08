import { NextResponse, type NextRequest } from "next/server"
import { isChatbotRequest } from "@/lib/chatbot-sync"
import { expireStaleHolds } from "@/lib/reservation"

export const dynamic = "force-dynamic"

/**
 * Bebaskan hold yang lewat batas bayar. Dulu terpicu saat admin membuka /dashboard/reservasi;
 * kini dipanggil berkala oleh chatbot agar salinan di chatbot ikut berubah jadi batal.
 */
export async function POST(req: NextRequest) {
  if (!isChatbotRequest(req)) return NextResponse.json({ ok: false, error: "Tidak diizinkan." }, { status: 401 })
  await expireStaleHolds(new Date())
  return NextResponse.json({ ok: true })
}
