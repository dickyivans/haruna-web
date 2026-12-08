import "server-only"
import { prisma } from "./prisma"
import { getBranches } from "./cabang"
import { normalizeWa } from "./format"

// Logika bekas dashboard /dashboard (dipindah ke dashboard chatbot). Dipanggil lewat API internal
// berkunci X-Api-Key; aturan sama persis dengan form dashboard lama.

export type AdminResult = { ok: true } | { ok: false; error: string }

const fail = (error: string): AdminResult => ({ ok: false, error })
const toInt = (v: unknown, def = 0): number => {
  const n = parseInt(String(v ?? "").replace(/\D+/g, ""), 10)
  return Number.isFinite(n) ? n : def
}
const validTime = (t: unknown): t is string => typeof t === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(t)
const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number)
  return (h || 0) * 60 + (m || 0)
}
const overlaps = (aS: number, aE: number, bS: number, bE: number) => aS < bE && bS < aE

// ── Pengaturan ───────────────────────────────────────────────────
export async function getAdminSettings(withQris: boolean) {
  const [setting, branches, configs, rooms] = await Promise.all([
    prisma.globalSetting.findUnique({ where: { id: 1 } }),
    getBranches(),
    prisma.branchConfig.findMany(),
    prisma.room.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }),
  ])
  const configByKode = new Map(configs.map((c) => [c.kodeCabang, c]))
  // Cabang dari HRIS + cabang yang hanya tersisa di konfigurasi (HRIS sedang tidak terjangkau).
  const kode = [...new Set([...branches.map((b) => b.kode_cabang), ...configs.map((c) => c.kodeCabang)])]
  return {
    global: {
      adminWhatsapp: setting?.adminWhatsapp ?? "",
      holdMinutes: setting?.holdMinutes ?? 15,
      minOrderEnabled: setting?.minOrderEnabled ?? true,
      minOrderAmount: setting?.minOrderAmount ?? 0,
      hasQris: Boolean(setting?.qrisImagePath),
      ...(withQris ? { qrisImage: setting?.qrisImagePath ?? null } : {}),
    },
    cabang: kode.map((k) => {
      const b = branches.find((x) => x.kode_cabang === k)
      const c = configByKode.get(k)
      return {
        kode: k,
        nama: b?.nama_cabang ?? k,
        alamat: b?.alamat_cabang ?? "",
        config: {
          isActive: c?.isActive ?? false,
          openTime: c?.openTime ?? "10:00",
          closeTime: c?.closeTime ?? "22:00",
          slotMinutes: c?.slotMinutes ?? 120,
          regularEnabled: c?.regularEnabled ?? false,
          regularPrice: c?.regularPrice ?? 0,
          minOrderAmount: c?.minOrderAmount ?? null,
        },
        rooms: rooms
          .filter((r) => r.kodeCabang === k)
          .map((r) => ({
            id: r.id, name: r.name, kind: r.kind, price: r.price, capacity: r.capacity,
            minMinutes: r.minMinutes, isActive: r.isActive, sortOrder: r.sortOrder,
          })),
      }
    }),
  }
}

export type GlobalInput = {
  adminWhatsapp?: string
  holdMinutes?: number
  minOrderEnabled?: boolean
  minOrderAmount?: number
  qrisDataUrl?: string
  removeQris?: boolean
}

export async function saveGlobalSettings(b: GlobalInput): Promise<AdminResult> {
  const current = await prisma.globalSetting.findUnique({ where: { id: 1 } })
  const waRaw = b.adminWhatsapp === undefined ? undefined : String(b.adminWhatsapp).trim()
  const adminWhatsapp = waRaw === undefined ? current?.adminWhatsapp ?? null : waRaw ? normalizeWa(waRaw) : null
  if (waRaw && !adminWhatsapp) return fail("Nomor WhatsApp admin tidak valid.")

  let qrisImagePath: string | null | undefined
  if (b.removeQris) {
    qrisImagePath = null
  } else if (b.qrisDataUrl) {
    if (!b.qrisDataUrl.startsWith("data:image/")) return fail("File QRIS harus berupa gambar.")
    if (b.qrisDataUrl.length > 2_000_000) return fail("Ukuran gambar QRIS terlalu besar (maks ~1.4MB).")
    qrisImagePath = b.qrisDataUrl
  }

  const data = {
    adminWhatsapp,
    holdMinutes: b.holdMinutes === undefined ? current?.holdMinutes ?? 15 : Math.max(1, toInt(b.holdMinutes, 15)),
    minOrderEnabled: b.minOrderEnabled === undefined ? current?.minOrderEnabled ?? true : Boolean(b.minOrderEnabled),
    minOrderAmount: b.minOrderAmount === undefined ? current?.minOrderAmount ?? 0 : Math.max(0, toInt(b.minOrderAmount, 0)),
    ...(qrisImagePath !== undefined ? { qrisImagePath } : {}),
  }
  await prisma.globalSetting.upsert({ where: { id: 1 }, update: data, create: { id: 1, ...data } })
  return { ok: true }
}

export type BranchInput = {
  isActive?: boolean
  openTime?: string
  closeTime?: string
  slotMinutes?: number
  regularEnabled?: boolean
  regularPrice?: number
  minOrderAmount?: number | null
}

export async function saveBranchConfig(kode: string, b: BranchInput): Promise<AdminResult> {
  if (!kode.trim()) return fail("Cabang tidak valid.")
  if (!validTime(b.openTime) || !validTime(b.closeTime)) return fail("Format jam buka/tutup harus HH:mm.")
  const data = {
    isActive: Boolean(b.isActive),
    openTime: b.openTime,
    closeTime: b.closeTime,
    slotMinutes: Math.max(30, toInt(b.slotMinutes, 120)),
    regularEnabled: Boolean(b.regularEnabled),
    regularPrice: Math.max(0, toInt(b.regularPrice, 0)),
    minOrderAmount: b.minOrderAmount === null || b.minOrderAmount === undefined ? null : Math.max(0, toInt(b.minOrderAmount, 0)),
  }
  await prisma.branchConfig.upsert({ where: { kodeCabang: kode }, update: data, create: { kodeCabang: kode, ...data } })
  return { ok: true }
}

// ── Ruangan VIP ──────────────────────────────────────────────────
export type RoomInput = {
  name?: string
  kind?: string
  price?: number
  capacity?: number
  minMinutes?: number
  isActive?: boolean
  sortOrder?: number
}

export async function createRoom(kode: string, b: RoomInput): Promise<AdminResult & { id?: string }> {
  const name = String(b.name ?? "").trim()
  if (!kode.trim()) return fail("Cabang tidak valid.")
  if (!name) return fail("Nama ruangan wajib diisi.")
  await prisma.branchConfig.upsert({ where: { kodeCabang: kode }, update: {}, create: { kodeCabang: kode } })
  const room = await prisma.room.create({
    data: {
      kodeCabang: kode,
      name,
      kind: String(b.kind ?? "VIP").trim() || "VIP",
      price: Math.max(0, toInt(b.price, 0)),
      capacity: Math.max(0, toInt(b.capacity, 0)),
      minMinutes: Math.max(0, toInt(b.minMinutes, 0)),
      sortOrder: toInt(b.sortOrder, 0),
    },
  })
  return { ok: true, id: room.id }
}

export async function updateRoom(id: string, b: RoomInput): Promise<AdminResult> {
  const room = await prisma.room.findUnique({ where: { id } })
  if (!room) return fail("Ruangan tidak ditemukan.")
  await prisma.room.update({
    where: { id },
    data: {
      name: String(b.name ?? room.name).trim() || room.name,
      kind: String(b.kind ?? room.kind).trim() || room.kind,
      price: b.price === undefined ? room.price : Math.max(0, toInt(b.price, room.price)),
      capacity: b.capacity === undefined ? room.capacity : Math.max(0, toInt(b.capacity, room.capacity)),
      minMinutes: b.minMinutes === undefined ? room.minMinutes : Math.max(0, toInt(b.minMinutes, room.minMinutes)),
      isActive: b.isActive === undefined ? room.isActive : Boolean(b.isActive),
      sortOrder: b.sortOrder === undefined ? room.sortOrder : toInt(b.sortOrder, room.sortOrder),
    },
  })
  return { ok: true }
}

export async function deleteRoom(id: string): Promise<AdminResult> {
  const room = await prisma.room.findUnique({ where: { id } })
  if (!room) return fail("Ruangan tidak ditemukan.")
  // Reservasi lama ikut kehilangan ruangannya bila dihapus; yang masih berjalan wajib diselesaikan dulu.
  const today = new Date(`${new Date().toISOString().slice(0, 10)}T00:00:00.000Z`)
  const aktif = await prisma.reservation.count({
    where: { roomId: id, date: { gte: today }, status: { in: ["HOLD", "CONFIRMED"] } },
  })
  if (aktif > 0) return fail(`Ruangan masih punya ${aktif} reservasi aktif. Nonaktifkan saja, atau selesaikan reservasinya dulu.`)
  await prisma.room.delete({ where: { id } })
  return { ok: true }
}

// ── Reservasi ────────────────────────────────────────────────────
/** Admin ubah jam (mis. perpanjang durasi VIP). Cek bentrok dengan reservasi lain di ruangan yang sama. */
export async function changeReservationTime(code: string, startTime: unknown, endTime: unknown): Promise<AdminResult> {
  if (!validTime(startTime)) return fail("Format jam mulai tidak valid.")
  const res = await prisma.reservation.findUnique({ where: { code } })
  if (!res) return fail("Reservasi tidak ditemukan.")
  if (res.status !== "HOLD" && res.status !== "CONFIRMED") return fail("Hanya reservasi aktif yang jamnya bisa diubah.")

  // Meja reguler open-ended: cukup ubah jam kedatangan.
  if (res.kind === "REGULAR") {
    await prisma.reservation.update({ where: { id: res.id }, data: { startTime } })
    return { ok: true }
  }

  if (!validTime(endTime)) return fail("Format jam selesai tidak valid.")
  const ns = toMin(startTime)
  const ne = toMin(endTime)
  if (ne <= ns) return fail("Jam selesai harus setelah jam mulai.")

  const now = new Date()
  try {
    await prisma.$transaction(async (tx) => {
      const lockKey = `${res.kodeCabang}|${res.date.toISOString().slice(0, 10)}|room|${res.roomId}`
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${lockKey}))`
      const others = await tx.reservation.findMany({
        where: {
          roomId: res.roomId,
          date: res.date,
          id: { not: res.id },
          OR: [{ status: "CONFIRMED" }, { status: "HOLD", holdExpiresAt: { gt: now } }],
        },
        select: { startTime: true, endTime: true },
      })
      if (others.some((x) => overlaps(ns, ne, toMin(x.startTime), toMin(x.endTime ?? "23:59")))) throw new Error("OVERLAP")
      await tx.reservation.update({ where: { id: res.id }, data: { startTime, endTime } })
    })
  } catch (e) {
    if ((e as Error)?.message === "OVERLAP") return fail("Jam baru bentrok dengan reservasi lain.")
    throw e
  }
  return { ok: true }
}

/** Hapus reservasi — hanya yang sudah Dibatalkan / Kedaluwarsa (terkonfirmasi tidak bisa dihapus). */
export async function deleteReservation(code: string): Promise<AdminResult> {
  const current = await prisma.reservation.findUnique({ where: { code }, select: { id: true, status: true } })
  if (!current) return { ok: true } // sudah terhapus: idempoten
  if (current.status !== "CANCELLED" && current.status !== "EXPIRED")
    return fail("Hanya reservasi dibatalkan/kedaluwarsa yang bisa dihapus.")
  await prisma.reservation.delete({ where: { id: current.id } })
  return { ok: true }
}
