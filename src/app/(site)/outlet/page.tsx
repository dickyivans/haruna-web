import Link from "next/link"
import { MapPin, Phone, Navigation, CalendarCheck } from "lucide-react"
import { getBranches } from "@/lib/cabang"
import { SITE_URL, SITE_NAME } from "@/lib/site"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Outlet",
  description: "Temukan outlet Haruna terdekat di Kalimantan Barat — alamat, kontak, dan reservasi tempat.",
  alternates: { canonical: "/outlet" },
}

export default async function OutletPage() {
  const branches = await getBranches()

  const outletsJsonLd = branches.map((b) => ({
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: b.nama_cabang,
    image: `${SITE_URL}/hero-interior.png`,
    address: { "@type": "PostalAddress", streetAddress: b.alamat_cabang, addressRegion: "Kalimantan Barat", addressCountry: "ID" },
    telephone: b.telepon_cabang,
    url: `${SITE_URL}/outlet`,
    servesCuisine: "Coffee & Tea",
    parentOrganization: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  }))

  return (
    <>
      {outletsJsonLd.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(outletsJsonLd) }}
        />
      )}
    <div className="min-h-screen bg-[var(--color-cream)]">
      <section className="pt-36 pb-24">
        <div className="container-haruna max-w-5xl">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]/60 mb-3">
              Kalimantan Barat
            </p>
            <h1
              className="text-[clamp(1.75rem,4vw,3rem)] font-bold text-[var(--color-primary)] leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Kunjungi Outlet Haruna
            </h1>
            <p className="text-[var(--color-mid)] mt-3 max-w-md mx-auto" style={{ fontFamily: "var(--font-body)" }}>
              Mampir untuk melambatkan langkah — ngopi, berbincang, atau reservasi tempat di outlet terdekat.
            </p>
          </div>

          {branches.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
              Data outlet belum tersedia. Silakan cek lagi nanti.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {branches.map((b) => {
                const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${b.nama_cabang} ${b.alamat_cabang}`,
                )}`
                const telDigits = (b.telepon_cabang ?? "").replace(/\D+/g, "")
                return (
                  <div
                    key={b.kode_cabang}
                    className="group flex flex-col bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg hover:border-[var(--color-primary)]/25 transition"
                  >
                    <span className="grid place-items-center w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] mb-4">
                      <MapPin size={22} />
                    </span>
                    <h2
                      className="text-lg font-bold text-[var(--color-primary)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {b.nama_cabang}
                    </h2>
                    <p className="text-sm text-slate-500 mt-1.5 leading-relaxed flex-1">{b.alamat_cabang}</p>

                    {telDigits && (
                      <a
                        href={`tel:${b.telepon_cabang}`}
                        className="inline-flex items-center gap-1.5 text-sm text-slate-600 mt-3 hover:text-[var(--color-primary)]"
                      >
                        <Phone size={14} /> {b.telepon_cabang}
                      </a>
                    )}

                    <div className="flex gap-2 mt-5">
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
                      >
                        <Navigation size={14} /> Maps
                      </a>
                      <Link
                        href="/reservasi"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[var(--color-primary)] text-white text-sm font-semibold hover:opacity-90"
                      >
                        <CalendarCheck size={14} /> Reservasi
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
    </>
  )
}
