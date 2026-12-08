import { NextResponse, type NextRequest } from "next/server"
import { isChatbotRequest } from "@/lib/chatbot-sync"
import { getAdminSettings, saveGlobalSettings, type GlobalInput } from "@/lib/reservation-admin"

export const dynamic = "force-dynamic"

const deny = () => NextResponse.json({ ok: false, error: "Tidak diizinkan." }, { status: 401 })

/** Pengaturan reservasi (global + cabang + ruangan) untuk dashboard chatbot. `?qris=1` ikut kirim gambar QRIS. */
export async function GET(req: NextRequest) {
  if (!isChatbotRequest(req)) return deny()
  const withQris = req.nextUrl.searchParams.get("qris") === "1"
  return NextResponse.json(await getAdminSettings(withQris), { headers: { "Cache-Control": "no-store" } })
}

export async function PUT(req: NextRequest) {
  if (!isChatbotRequest(req)) return deny()
  const b = (await req.json().catch(() => null)) as GlobalInput | null
  if (!b) return NextResponse.json({ ok: false, error: "Isi permintaan tidak valid." }, { status: 400 })
  const res = await saveGlobalSettings(b)
  return NextResponse.json(res, { status: res.ok ? 200 : 422 })
}
