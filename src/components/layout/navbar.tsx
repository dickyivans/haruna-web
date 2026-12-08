"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Cerita Kami", href: "/cerita" },
  { label: "Menu",        href: "/menu" },
  { label: "Reservasi",   href: "/reservasi" },
  { label: "Karir",       href: "/karir" },
  { label: "Kemitraan",   href: "/kemitraan" },
]

export function Navbar() {
  const [scrolled,     setScrolled]     = useState(false)
  const [mobileOpen,   setMobileOpen]   = useState(false)
  const pathname = usePathname()

  // Item aktif ditentukan dari URL, bukan dari klik — supaya tetap benar saat
  // halaman dimuat langsung & saat berpindah antar layout (mis. /reservasi).
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false) }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  return (
    <>
      {/* ── Capsule Navbar ── */}
      <nav
        className={cn(
          "fixed top-5 left-1/2 -translate-x-1/2 z-50",
          "flex items-center justify-between gap-2",
          "rounded-full",
          "border transition-all duration-300 ease-in-out",
          scrolled
            ? "w-[min(920px,calc(100vw-2rem))] px-5 py-2 bg-[var(--color-primary)]/97 border-white/15 shadow-[0_6px_32px_rgba(12,32,20,0.35)] backdrop-blur-xl"
            : "w-[min(1200px,calc(100vw-2rem))] px-7 py-3 bg-[var(--color-primary)]/88 border-white/12 shadow-[0_4px_24px_rgba(12,32,20,0.28)] backdrop-blur-lg"
        )}
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0 group"
        >
          <img
            src="/brand/logo-mark-yellow.png"
            alt=""
            aria-hidden="true"
            width={512}
            height={486}
            className="w-8 h-8 object-contain transition-transform group-hover:scale-105 shrink-0"
          />
          <img
            src="/brand/logo-wordmark-yellow.png"
            alt="Haruna"
            width={1024}
            height={223}
            className="h-4 w-auto object-contain"
          />
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-0.5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-all duration-200",
                "font-body whitespace-nowrap",
                isActive(link.href)
                  ? "bg-white/18 text-white"
                  : "text-white/75 hover:text-white hover:bg-white/10"
              )}
              style={{ fontFamily: "var(--font-body)" }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex">
          <Button
            size="sm"
            className="bg-white text-[var(--color-primary)] hover:bg-white/90"
            asChild
          >
            <Link href="/outlet">Kunjungi Haruna</Link>
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-full hover:bg-white/10 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen
            ? <X size={20} className="text-white" />
            : <Menu size={20} className="text-white" />
          }
        </button>
      </nav>

      {/* ── Mobile Dropdown ── */}
      <div
        className={cn(
          "fixed z-40 left-1/2 -translate-x-1/2",
          "w-[min(960px,calc(100vw-1.5rem))]",
          "bg-[var(--color-primary)]/97 backdrop-blur-xl",
          "rounded-2xl border border-white/12",
          "p-3 flex flex-col gap-1",
          "shadow-[var(--shadow-lg)]",
          "transition-all duration-250 ease-out",
          "md:hidden",
          mobileOpen
            ? "opacity-100 pointer-events-auto translate-y-0 top-[calc(1.25rem+56px+0.5rem)]"
            : "opacity-0 pointer-events-none -translate-y-2 top-[calc(1.25rem+56px+0.5rem)]"
        )}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className={cn(
              "px-4 py-3 rounded-xl text-sm font-semibold transition-colors",
              isActive(link.href)
                ? "bg-white/18 text-white"
                : "text-white/75 hover:text-white hover:bg-white/10"
            )}
            style={{ fontFamily: "var(--font-body)" }}
          >
            {link.label}
          </Link>
        ))}
        <div className="pt-1 px-1">
          <Button
            size="default"
            className="w-full bg-white text-[var(--color-primary)] hover:bg-white/90"
            asChild
          >
            <Link href="/outlet" onClick={() => setMobileOpen(false)}>
              Kunjungi Haruna
            </Link>
          </Button>
        </div>
      </div>

      {/* Backdrop for mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  )
}
