import { NextResponse, type NextRequest } from "next/server"
import { prisma } from "@/lib/prisma"
import { getBranches } from "@/lib/cabang"
import { getAvailability } from "@/lib/reservation"
import { isChatbotRequest } from "@/lib/chatbot-sync"

export const dynamic = "force-dynamic"

const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`

/** Ketersediaan semua cabang aktif pada satu tanggal, untuk bot WhatsApp. */
export async function GET(req: NextRequest) {
  if (!isChatbotRequest(req)) return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 })
  const tanggal = req.nextUrl.searchParams.get("tanggal") ?? ""
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) return NextResponse.json({ error: "tanggal wajib YYYY-MM-DD" }, { status: 400 })

  const [configs, branches] = await Promise.all([
    prisma.branchConfig.findMany({ where: { isActive: true } }),
    getBranches(),
  ])
  const cabang = await Promise.all(
    configs.map(async (c) => {
      const a = await getAvailability(c.kodeCabang, tanggal)
      const b = branches.find((x) => x.kode_cabang === c.kodeCabang)
      return {
        kode: c.kodeCabang,
        nama: b?.nama_cabang ?? c.kodeCabang,
        alamat: b?.alamat_cabang ?? "",
        buka: a?.openTime ?? c.openTime,
        tutup: a?.closeTime ?? c.closeTime,
        reguler: { aktif: Boolean(a?.regular), biaya: a?.regular?.price ?? 0 },
        ruangan: (a?.rooms ?? []).map((r) => ({
          id: r.id, nama: r.name, tipe: r.kind, kapasitas: r.capacity, minimalMenit: r.minMinutes, biaya: r.price,
          terisi: r.busy.map((x) => `${hhmm(x.start)}-${hhmm(x.end)}`),
        })),
      }
    }),
  )
  return NextResponse.json({ tanggal, cabang }, { headers: { "Cache-Control": "no-store" } })
}
