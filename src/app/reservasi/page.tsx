import { getBranches } from "@/lib/cabang"
import { prisma } from "@/lib/prisma"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Reveal } from "@/components/ui/reveal"
import { ReservationWizard } from "./wizard"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Reservasi",
  description: "Reservasi ruangan VIP atau meja di outlet Haruna terdekat. Pilih cabang, jam, dan amankan tempat Anda.",
  alternates: { canonical: "/reservasi" },
}

export default async function ReservasiPage() {
  const [branches, configs] = await Promise.all([
    getBranches(),
    prisma.branchConfig.findMany({ where: { isActive: true } }),
  ])
  const activeKodes = new Set(configs.map((c) => c.kodeCabang))
  const activeBranches = branches
    .filter((b) => activeKodes.has(b.kode_cabang))
    .map((b) => ({ kode: b.kode_cabang, nama: b.nama_cabang, alamat: b.alamat_cabang }))

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-cream)]">
      <Navbar />
      <main className="flex-1">
      <section className="pt-36 pb-24">
        <div className="container-haruna max-w-3xl">
          <Reveal className="text-center mb-10" y={16}>
            <h1
              className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold text-[var(--color-primary)] leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Reservasi Tempat
            </h1>
            <p className="text-[var(--color-mid)] mt-3" style={{ fontFamily: "var(--font-body)" }}>
              Pilih cabang, ruangan/meja, dan waktu kunjungan Anda.
            </p>
          </Reveal>

          {activeBranches.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
              Reservasi belum dibuka. Silakan cek lagi nanti.
            </div>
          ) : (
            <ReservationWizard branches={activeBranches} />
          )}
        </div>
      </section>
      </main>
      <Footer />
    </div>
  )
}
