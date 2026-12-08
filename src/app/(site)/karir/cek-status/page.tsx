import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { CekStatusForm } from "@/components/karir/cek-status-form"

export const metadata: Metadata = {
  title: "Cek Status Lamaran — Haruna",
  description:
    "Cek status lamaran pekerjaan Anda di Haruna menggunakan Kode Lamaran dan email.",
}

export default function CekStatusPage() {
  return (
    <div className="min-h-screen bg-[var(--color-cream)]">
      <section className="pt-36 pb-24">
        <div className="container-haruna">
          <Link
            href="/karir"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-mid)] hover:text-[var(--color-primary)] transition-colors mb-8"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <ArrowLeft size={16} /> Kembali ke Karir
          </Link>

          <div className="text-center mb-10">
            <h1
              className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold text-[var(--color-primary)] leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Cek Status Lamaran
            </h1>
            <p
              className="text-base text-[var(--color-mid)] mt-3 max-w-md mx-auto leading-relaxed"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Masukkan <strong>Kode Lamaran</strong> dan <strong>email</strong> yang
              Anda gunakan saat melamar untuk melihat perkembangan lamaran Anda.
            </p>
          </div>

          <CekStatusForm />
        </div>
      </section>
    </div>
  )
}
