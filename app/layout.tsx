import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, DM_Sans } from "next/font/google"
import "./globals.css"
import FloatingWhatsApp from "@/components/floating-whatsapp"
import { LOCATION_CITY, SITE_NAME } from "@/lib/site"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
  weight: ["400", "600", "700"],
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  weight: ["400", "500", "600"],
})

export const metadata: Metadata = {
  title: `${SITE_NAME} | Cars & property in ${LOCATION_CITY}`,
  description: `Car dealership and property listings in ${LOCATION_CITY}. Quality vehicles at varied prices with photos and clear pricing. Visit ${SITE_NAME}.`,
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable} antialiased`}>
      <body className="font-sans">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
