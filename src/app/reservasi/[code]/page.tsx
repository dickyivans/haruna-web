import Image from "next/image"
import { notFound } from "next/navigation"
import { getReservationByCode } from "@/lib/reservation"
import { ConfirmView } from "./confirm-view"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Konfirmasi Reservasi — Haruna",
  robots: { index: false, follow: false },
}

export default async function ReservasiConfirmPage({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  const { code } = await params
  const data = await getReservationByCode(code)
  if (!data) notFound()

  return (
    <div className="min-h-screen bg-[var(--color-cream)] px-4 py-10 sm:py-16">
      <div className="w-full max-w-lg mx-auto">
        {/* Logo (pengganti navbar) */}
        <a href="/" className="flex items-center justify-center gap-2 mb-6">
          <Image src="/android-chrome-512x512.png" alt="Haruna" width={40} height={40} className="rounded-xl" />
          <span className="font-bold text-[var(--color-primary)] text-lg" style={{ fontFamily: "var(--font-display)" }}>
            Haruna
          </span>
        </a>
        <ConfirmView data={data} />
      </div>
    </div>
  )
}
