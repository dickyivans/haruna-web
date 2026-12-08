export interface Lowongan {
  id: number
  judul: string
  lokasi: string
  tipe_pekerjaan: string
  departemen: string | null
  deskripsi: string | null
  persyaratan: string | null
  emoji: string
  gradient: string
  batas_lamar: string | null
  jumlah_pelamar_label?: string
}

export interface LangkahStatus {
  key: string
  label: string
  done: boolean
}

export interface StatusLamaran {
  kode_lamaran: string
  nama_pelamar: string
  lowongan: string | null
  tanggal_lamar: string
  status: string
  status_label: string
  pesan: string
  ditolak: boolean
  langkah: LangkahStatus[]
}

export type CekStatusResult =
  | { ok: true; data: StatusLamaran }
  | { ok: false; message: string }

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080"

export async function getLowongan(): Promise<Lowongan[]> {
  try {
    const res = await fetch(`${API_BASE}/api/rekrutmen/lowongan`, {
      next: { revalidate: 300 },
    })
    if (!res.ok) return []
    const json = await res.json()
    return json.data ?? []
  } catch {
    return []
  }
}

export async function cekStatusLamaran(
  kode: string,
  email: string,
): Promise<CekStatusResult> {
  try {
    const res = await fetch(`${API_BASE}/api/rekrutmen/lamaran/cek-status`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kode_lamaran: kode, email }),
    })
    const json = await res.json()
    if (!res.ok || !json.success) {
      return {
        ok: false,
        message:
          json.message ??
          "Lamaran tidak ditemukan. Periksa kembali Kode Lamaran & Email.",
      }
    }
    return { ok: true, data: json.data as StatusLamaran }
  } catch {
    return { ok: false, message: "Tidak dapat terhubung ke server. Coba lagi." }
  }
}
