import Link from "next/link"
import { MapPin, Phone } from "lucide-react"

const pages = [
  { label: "Cerita Kami", href: "/cerita" },
  { label: "Outlet",      href: "/outlet" },
  { label: "Menu",        href: "/menu" },
  { label: "Karir",       href: "/karir" },
  { label: "Kemitraan",   href: "/kemitraan" },
]

export function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--color-footer-bg)" }} className="text-white relative overflow-hidden">

      {/* Faint watermark */}
      <div
        className="absolute right-[-4%] top-1/2 -translate-y-1/2 text-white/[0.03] font-bold select-none pointer-events-none leading-none"
        style={{ fontFamily: "var(--font-display)", fontSize: "clamp(8rem, 18vw, 18rem)" }}
      >
        Haruna
      </div>

      <div className="relative container-haruna pt-16 pb-8">

        {/* ── Brand header ── */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-12 border-b border-white/10">
          <div className="flex items-center gap-4">
            <img
              src="/brand/logo-mark-yellow.png"
              alt=""
              aria-hidden="true"
              width={512}
              height={486}
              className="w-14 h-14 object-contain shrink-0"
            />
            <div>
              <img
                src="/brand/logo-wordmark-white.png"
                alt="Haruna"
                width={1024}
                height={223}
                className="h-6 w-auto object-contain"
              />
              <p className="text-xs text-white/45 mt-2 uppercase tracking-widest" style={{ fontFamily: "var(--font-body)" }}>
                Est. 2021 · Pontianak
              </p>
            </div>
          </div>

          <div className="sm:ml-auto">
            <p
              className="text-white/60 text-sm leading-relaxed max-w-sm"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Setiap cangkir dan rasa yang kami sajikan adalah wujud ketulusan untuk
              menemani perjalananmu, biarkan setiap momen di ruang ini menjadi bagian
              dari ceritamu yang terus bertumbuh.
            </p>
          </div>
        </div>

        {/* ── Main grid ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-12 border-b border-white/10">

          {/* Jam Operasional */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5"
               style={{ fontFamily: "var(--font-body)" }}>
              Jam Buka
            </p>
            <div className="flex flex-col gap-2">
              <div>
                <p className="text-xs text-white/40 mb-0.5" style={{ fontFamily: "var(--font-body)" }}>Senin – Jumat</p>
                <p className="text-sm font-semibold text-white/85" style={{ fontFamily: "var(--font-body)" }}>08.00 – 23.00</p>
              </div>
              <div>
                <p className="text-xs text-white/40 mb-0.5" style={{ fontFamily: "var(--font-body)" }}>Sabtu – Minggu</p>
                <p className="text-sm font-semibold text-white/85" style={{ fontFamily: "var(--font-body)" }}>07.00 – 24.00</p>
              </div>
            </div>
          </div>

          {/* Halaman */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5"
               style={{ fontFamily: "var(--font-body)" }}>
              Halaman
            </p>
            <div className="flex flex-col gap-2.5">
              {pages.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="text-sm text-white/70 hover:text-white transition-colors w-fit"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Kontak */}
          <div className="col-span-2">
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5"
               style={{ fontFamily: "var(--font-body)" }}>
              Kontak Kami
            </p>
            <div className="flex flex-col gap-3.5">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/8 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={13} className="text-white/60" />
                </div>
                <span className="text-sm text-white/75 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
                  Jl. Perdana, Gang. Melati, No. B2–B3,<br />
                  Pontianak, Kalimantan Barat, Indonesia
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/8 flex items-center justify-center shrink-0">
                  <Phone size={13} className="text-white/60" />
                </div>
                <a
                  href="tel:+6282154777740"
                  className="text-sm text-white/75 hover:text-white transition-colors"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  +62 821 5477 7740
                </a>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/8 flex items-center justify-center shrink-0">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" className="text-white/60">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>
                <a
                  href="https://instagram.com/haruna.pnk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/75 hover:text-white transition-colors"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  @haruna.pnk
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-white/35" style={{ fontFamily: "var(--font-body)" }}>
            © {new Date().getFullYear()} Haruna. All rights reserved.
          </p>
          <p className="text-xs text-white/35" style={{ fontFamily: "var(--font-body)" }}>
            Made by dickyivans
          </p>
        </div>
      </div>
    </footer>
  )
}
