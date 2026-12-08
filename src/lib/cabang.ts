import "server-only"
import { redis } from "./redis"

export type Branch = {
  kode_cabang: string
  nama_cabang: string
  alamat_cabang: string
  telepon_cabang: string
}

const CACHE_KEY = "cabang:list"
const CACHE_TTL = 300 // detik

function hrisBase(): string {
  // URL backend HRIS (server-side fetch). Pakai NEXT_PUBLIC_API_URL yang sudah di-set saat build.
  return process.env.HRIS_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080"
}

/** Ambil daftar cabang dari HRIS, dengan cache Redis (5 menit). */
export async function getBranches(): Promise<Branch[]> {
  try {
    const cached = await redis.get(CACHE_KEY)
    if (cached) return JSON.parse(cached) as Branch[]
  } catch {
    // Redis bermasalah → lanjut fetch langsung
  }

  try {
    const res = await fetch(`${hrisBase()}/api/cabang`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return []
    const json = await res.json()
    const data: Branch[] = json?.data ?? []
    try {
      await redis.set(CACHE_KEY, JSON.stringify(data), "EX", CACHE_TTL)
    } catch {
      // cache gagal → abaikan
    }
    return data
  } catch {
    return []
  }
}

export async function getBranch(kode: string): Promise<Branch | null> {
  const list = await getBranches()
  return list.find((b) => b.kode_cabang === kode) ?? null
}
