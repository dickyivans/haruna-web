import type { Metadata } from "next"
import "./globals.css"
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, SITE_INSTAGRAM } from "@/lib/site"

const OG_IMAGE = {
  url: "/hero-interior.png",
  width: 1776,
  height: 1184,
  alt: "Outlet Haruna",
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Haruna — Bersemi Bersama",
    template: "%s | Haruna",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "haruna coffee",
    "kopi haruna",
    "kopi pontianak",
    "cafe pontianak",
    "kopi lokal kalimantan barat",
    "reservasi cafe pontianak",
    "tempat nongkrong pontianak",
    "outlet haruna",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  manifest: "/site.webmanifest",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
    other: [
      { rel: "android-chrome", url: "/android-chrome-192x192.png", sizes: "192x192" },
      { rel: "android-chrome", url: "/android-chrome-512x512.png", sizes: "512x512" },
    ],
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "id_ID",
    url: SITE_URL,
    title: "Haruna — Kafe Kopi Lokal Pontianak",
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Haruna — Kafe Kopi Lokal Pontianak",
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
}

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  description: SITE_DESCRIPTION,
  sameAs: [SITE_INSTAGRAM],
  address: {
    "@type": "PostalAddress",
    addressRegion: "Kalimantan Barat",
    addressCountry: "ID",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full bg-[var(--color-cream)]">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  )
}
