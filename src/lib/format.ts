/** Format angka rupiah: 150000 -> "Rp150.000". */
export function formatRupiah(n: number | null | undefined): string {
  const v = Number(n ?? 0)
  return "Rp" + v.toLocaleString("id-ID")
}

/**
 * Normalisasi nomor WhatsApp ke format internasional (digit, awalan 62).
 * "0811-570 9555" / "+62 811" / "8115709555" -> "628115709555". null bila tak valid.
 */
export function normalizeWa(raw: string | null | undefined): string | null {
  if (!raw) return null
  let digits = raw.replace(/\D+/g, "")
  if (digits === "") return null

  if (digits.startsWith("62")) {
    // sudah internasional
  } else if (digits.startsWith("0")) {
    digits = "62" + digits.replace(/^0+/, "")
  } else if (digits.startsWith("8")) {
    digits = "62" + digits
  }

  if (digits.length < 10 || digits.length > 15) return null
  return digits
}
