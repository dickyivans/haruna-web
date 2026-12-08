import { NextResponse, type NextRequest } from "next/server"
import { isChatbotRequest } from "@/lib/chatbot-sync"
import { deleteRoom, updateRoom, type RoomInput } from "@/lib/reservation-admin"

export const dynamic = "force-dynamic"

const deny = () => NextResponse.json({ ok: false, error: "Tidak diizinkan." }, { status: 401 })

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  if (!isChatbotRequest(req)) return deny()
  const { id } = await ctx.params
  const b = (await req.json().catch(() => null)) as RoomInput | null
  if (!b) return NextResponse.json({ ok: false, error: "Isi permintaan tidak valid." }, { status: 400 })
  const res = await updateRoom(id, b)
  return NextResponse.json(res, { status: res.ok ? 200 : 422 })
}

export async function DELETE(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  if (!isChatbotRequest(req)) return deny()
  const { id } = await ctx.params
  const res = await deleteRoom(id)
  return NextResponse.json(res, { status: res.ok ? 200 : 422 })
}
