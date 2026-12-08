import Link from "next/link"
import { getLowongan } from "@/lib/rekrutmen"
import { Reveal } from "@/components/ui/reveal"
import { JobListings } from "@/components/karir/job-listings"
import { ValuesSection } from "@/components/karir/values-section"

export const revalidate = 300

export const metadata = {
  title: "Karir",
  description: "Bergabung bersama tim Haruna. Lihat lowongan kerja terbaru dan lamar langsung lewat website.",
  alternates: { canonical: "/karir" },
}

export default async function KarirPage() {
  const jobs = await getLowongan()

  return (
    <div className="min-h-screen bg-[var(--color-cream)]">
      {/* ── Hero ── */}
      <section className="pt-36 pb-20 bg-white">
        <div className="container-haruna">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] flex items-center justify-center">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />
              <img
                src="/foto/tim-haruna.webp"
                alt="Crew Haruna di balik bar"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 right-4 bg-white/15 backdrop-blur-sm rounded-xl px-3 py-2">
                <p className="text-white text-sm font-bold" style={{ fontFamily: "var(--font-body)" }}>
                  #TeamHaruna
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <h1
                className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold text-[var(--color-primary)] leading-tight mb-5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Ruang untuk Belajar,<br />Tempat untuk Bersemi.
              </h1>
              <p
                className="text-lg font-semibold text-[var(--color-primary)] mb-5"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Tumbuh Bersama Tim Haruna.
              </p>
              <p className="text-base text-[var(--color-mid)] leading-[1.85] mb-4" style={{ fontFamily: "var(--font-body)" }}>
                Kami percaya bahwa pertumbuhan terbaik lahir dari proses yang dijalani
                bersama orang-orang yang tepat. Haruna mencari individu yang berdedikasi
                untuk menghadirkan kualitas terbaik dan pelayanan tulus di setiap waktu.
              </p>
              <p className="text-base italic text-[var(--color-mid)] leading-[1.85]" style={{ fontFamily: "var(--font-body)" }}>
                Beautiful things take time, mari mekar dan melangkah berdampingan bersama kami.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Team Values ── */}
      <ValuesSection />

      {/* ── Job Listings ── */}
      <section className="py-28 bg-white">
        <div className="container-haruna">
          <Reveal className="text-center mb-16" y={16}>
            <h2
              className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold text-[var(--color-primary)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Temukan Posisi Kamu Disini!
            </h2>
          </Reveal>

          <JobListings jobs={jobs} />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-12 px-4">
        <div
          className="relative max-w-[1200px] mx-auto rounded-[var(--radius-2xl)] overflow-hidden py-20 px-8 text-center"
          style={{
            background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 50%, #1a4a30 100%)",
          }}
        >
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <Reveal className="relative">
            <h2
              className="text-[clamp(1.75rem,4vw,3rem)] font-bold text-white mb-4 leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Siap Bergabung Bersama<br />Tim Haruna?
            </h2>
            <p className="text-white/75 text-base mb-8 max-w-md mx-auto leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
              Klik salah satu posisi di atas dan kirim lamaranmu langsung!
            </p>
            <Link
              href="/karir/cek-status"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white/15 text-white text-sm font-semibold backdrop-blur-sm hover:bg-white/25 transition-colors"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Sudah melamar? Cek status lamaranmu
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
