import { NextResponse, type NextRequest } from "next/server"
import { isChatbotRequest } from "@/lib/chatbot-sync"
import { saveBranchConfig, type BranchInput } from "@/lib/reservation-admin"

export const dynamic = "force-dynamic"

/** Simpan konfigurasi reservasi satu cabang (jam buka, durasi, meja reguler, min order). */
export async function PUT(req: NextRequest, ctx: { params: Promise<{ kode: string }> }) {
  if (!isChatbotRequest(req)) return NextResponse.json({ ok: false, error: "Tidak diizinkan." }, { status: 401 })
  const { kode } = await ctx.params
  const b = (await req.json().catch(() => null)) as BranchInput | null
  if (!b) return NextResponse.json({ ok: false, error: "Isi permintaan tidak valid." }, { status: 400 })
  const res = await saveBranchConfig(decodeURIComponent(kode), b)
  return NextResponse.json(res, { status: res.ok ? 200 : 422 })
}
