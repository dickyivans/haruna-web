import "server-only"
import { Prisma } from "@prisma/client"
import { prisma } from "./prisma"
import { normalizeWa } from "./format"
import { syncReservationToChatbot } from "./chatbot-sync"

function timeToMin(t: string): number {
  const [h, m] = t.split(":").map(Number)
  return (h || 0) * 60 + (m || 0)
}
function overlaps(aS: number, aE: number, bS: number, bE: number): boolean {
  return aS < bE && bS < aE
}
function parseDateUTC(dateStr: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null
  const d = new Date(`${dateStr}T00:00:00.000Z`)
  return Number.isNaN(d.getTime()) ? null : d
}
function validTime(t: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(t)
}

// ── Tipe (dikirim ke klien untuk cek ketersediaan real-time) ─────
export type BusyRange = { start: number; end: number } // menit dari 00:00
export type RoomInfo = {
  id: string
  name: string
  kind: string
  price: number
  capacity: number
  minMinutes: number
  busy: BusyRange[]
}
export type RegularInfo = {
  price: number // info biaya (0 = gratis); reguler tanpa kuota, dikonfirmasi admin
}
export type Availability = {
  openTime: string
  closeTime: string
  openMin: number
  closeMin: number
  defaultDuration: number
  isToday: boolean
  nowMin: number
  minOrderEnabled: boolean
  minOrderAmount: number
  rooms: RoomInfo[]
  regular: RegularInfo | null
}

const ACTIVE_WHERE = (now: Date) => ({
  OR: [{ status: "CONFIRMED" as const }, { status: "HOLD" as const, holdExpiresAt: { gt: now } }],
})

export async function expireStaleHolds(now: Date) {
  const stale = await prisma.reservation.findMany({
    where: { status: "HOLD", holdExpiresAt: { lt: now } },
    select: { code: true },
  })
  if (stale.length === 0) return
  await prisma.reservation.updateMany({
    where: { code: { in: stale.map((x) => x.code) }, status: "HOLD" },
    data: { status: "EXPIRED" },
  })
  // Kabari chatbot WhatsApp (tanpa menunggu) agar salinan reservasinya ikut batal.
  void Promise.all(stale.map((x) => syncReservationToChatbot(x.code)))
}

export async function getAvailability(kode: string, dateStr: string): Promise<Availability | null> {
  const date = parseDateUTC(dateStr)
  if (!date) return null

  const [config, global, rooms] = await Promise.all([
    prisma.branchConfig.findUnique({ where: { kodeCabang: kode } }),
    prisma.globalSetting.findUnique({ where: { id: 1 } }),
    prisma.room.findMany({
      where: { kodeCabang: kode, isActive: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }),
  ])
  if (!config || !config.isActive) return null

  const now = new Date()
  await expireStaleHolds(now)

  const active = await prisma.reservation.findMany({
    where: { kodeCabang: kode, date, ...ACTIVE_WHERE(now) },
    select: { kind: true, roomId: true, startTime: true, endTime: true },
  })

  const roomsInfo: RoomInfo[] = rooms.map((r) => ({
    id: r.id,
    name: r.name,
    kind: r.kind,
    price: r.price,
    capacity: r.capacity,
    minMinutes: r.minMinutes,
    busy: active
      .filter((a) => a.kind === "ROOM" && a.roomId === r.id)
      .map((a) => ({ start: timeToMin(a.startTime), end: timeToMin(a.endTime ?? config.closeTime) })),
  }))

  const regular: RegularInfo | null = config.regularEnabled ? { price: config.regularPrice } : null

  const todayStr = new Date().toISOString().slice(0, 10)
  return {
    openTime: config.openTime,
    closeTime: config.closeTime,
    openMin: timeToMin(config.openTime),
    closeMin: timeToMin(config.closeTime),
    defaultDuration: config.slotMinutes,
    isToday: dateStr === todayStr,
    nowMin: new Date().getUTCHours() * 60 + new Date().getUTCMinutes(),
    minOrderEnabled: global?.minOrderEnabled ?? false,
    minOrderAmount: config.minOrderAmount ?? global?.minOrderAmount ?? 0,
    rooms: roomsInfo,
    regular,
  }
}

// ── Pembuatan reservasi (jam bebas + minimal durasi + anti-race) ──
export type CreateInput = {
  kodeCabang: string
  dateStr: string
  startTime: string
  endTime?: string | null // wajib untuk ROOM (VIP); diabaikan untuk REGULAR (open-ended)
  kind: "ROOM" | "REGULAR"
  roomId?: string | null
  numberOfPeople: number
  customerName: string
  customerWhatsapp: string
  note?: string | null
}
export type CreateResult = { ok: true; code: string } | { ok: false; error: string }

function genCode(): string {
  return `RSV-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
}
function isUniqueViolation(e: unknown): boolean {
  if (e instanceof Prisma.PrismaClientKnownRequestError) return e.code === "P2002"
  const msg = (e as { message?: string })?.message ?? ""
  return msg.includes("uq_room_slot_active") || msg.includes("23505")
}

export async function createReservation(input: CreateInput): Promise<CreateResult> {
  const date = parseDateUTC(input.dateStr)
  if (!date) return { ok: false, error: "Tanggal tidak valid." }
  if (!validTime(input.startTime)) return { ok: false, error: "Format jam tidak valid." }

  const name = input.customerName.trim()
  const wa = normalizeWa(input.customerWhatsapp)
  if (!name) return { ok: false, error: "Nama wajib diisi." }
  if (!wa) return { ok: false, error: "Nomor WhatsApp tidak valid." }
  if (!Number.isFinite(input.numberOfPeople) || input.numberOfPeople < 1)
    return { ok: false, error: "Jumlah orang minimal 1." }

  const [config, global] = await Promise.all([
    prisma.branchConfig.findUnique({ where: { kodeCabang: input.kodeCabang } }),
    prisma.globalSetting.findUnique({ where: { id: 1 } }),
  ])
  if (!config || !config.isActive) return { ok: false, error: "Cabang tidak menerima reservasi." }

  const openMin = timeToMin(config.openTime)
  const closeMin = timeToMin(config.closeTime)
  const ns = timeToMin(input.startTime)
  if (ns < openMin || ns >= closeMin)
    return { ok: false, error: `Jam mulai di luar jam operasional (${config.openTime}–${config.closeTime}).` }

  // jam yang sudah lewat (hari ini)
  const todayStr = new Date().toISOString().slice(0, 10)
  if (input.dateStr === todayStr) {
    const nowMin = new Date().getUTCHours() * 60 + new Date().getUTCMinutes()
    if (ns <= nowMin) return { ok: false, error: "Jam mulai sudah lewat." }
  }

  const now = new Date()
  await expireStaleHolds(now)
  const holdExpiresAt = new Date(now.getTime() + (global?.holdMinutes ?? 15) * 60_000)

  const baseData = {
    kodeCabang: input.kodeCabang,
    date,
    startTime: input.startTime,
    numberOfPeople: input.numberOfPeople,
    customerName: name,
    customerWhatsapp: wa,
    note: input.note?.trim() || null,
    status: "HOLD" as const,
    holdExpiresAt,
  }

  // ── VIP (rentang waktu, anti-overlap) ──
  if (input.kind === "ROOM") {
    if (!input.endTime || !validTime(input.endTime))
      return { ok: false, error: "Jam selesai wajib untuk ruangan VIP." }
    const ne = timeToMin(input.endTime)
    if (ne <= ns) return { ok: false, error: "Jam selesai harus setelah jam mulai." }
    if (ne > closeMin) return { ok: false, error: `Jam selesai melebihi jam tutup (${config.closeTime}).` }

    const room = await prisma.room.findFirst({
      where: { id: input.roomId ?? "", kodeCabang: input.kodeCabang, isActive: true },
    })
    if (!room) return { ok: false, error: "Ruangan tidak ditemukan." }
    if (room.minMinutes > 0 && ne - ns < room.minMinutes)
      return { ok: false, error: `Minimal durasi ruangan ini ${room.minMinutes / 60} jam.` }

    const lockKey = `${input.kodeCabang}|${input.dateStr}|room|${room.id}`
    try {
      const code = await prisma.$transaction(async (tx) => {
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${lockKey}))`
        const existing = await tx.reservation.findMany({
          where: { roomId: room.id, date, ...ACTIVE_WHERE(now) },
          select: { startTime: true, endTime: true },
        })
        if (existing.some((x) => overlaps(ns, ne, timeToMin(x.startTime), timeToMin(x.endTime ?? config.closeTime))))
          throw new Error("OVERLAP")
        const r = await tx.reservation.create({
          data: { ...baseData, endTime: input.endTime, code: genCode(), kind: "ROOM", roomId: room.id, amount: room.price },
        })
        return r.code
      })
      return { ok: true, code }
    } catch (e) {
      if ((e as Error)?.message === "OVERLAP" || isUniqueViolation(e))
        return { ok: false, error: "Maaf, ruangan ini sudah dibooking di jam yang beririsan." }
      throw e
    }
  }

  // ── REGULAR (tanpa kuota, open-ended; pembayaran QRIS sama seperti VIP) ──
  if (!config.regularEnabled) return { ok: false, error: "Reservasi meja reguler tidak tersedia." }
  const r = await prisma.reservation.create({
    data: { ...baseData, endTime: null, code: genCode(), kind: "REGULAR", roomId: null, amount: config.regularPrice },
  })
  return { ok: true, code: r.code }
}

export async function getReservationByCode(code: string) {
  const r = await prisma.reservation.findUnique({
    where: { code },
    include: { room: { select: { name: true } } },
  })
  if (!r) return null
  const global = await prisma.globalSetting.findUnique({ where: { id: 1 } })
  let status = r.status
  if (status === "HOLD" && r.holdExpiresAt < new Date()) {
    status = "EXPIRED"
    await prisma.reservation.update({ where: { id: r.id }, data: { status: "EXPIRED" } }).catch(() => {})
    void syncReservationToChatbot(r.code)
  }
  return {
    code: r.code,
    kodeCabang: r.kodeCabang,
    kind: r.kind,
    roomName: r.room?.name ?? null,
    date: r.date.toISOString().slice(0, 10),
    startTime: r.startTime,
    endTime: r.endTime,
    numberOfPeople: r.numberOfPeople,
    customerName: r.customerName,
    amount: r.amount,
    status,
    holdExpiresAt: r.holdExpiresAt.toISOString(),
    qrisImagePath: global?.qrisImagePath ?? null,
    adminWhatsapp: global?.adminWhatsapp ?? null,
  }
}
