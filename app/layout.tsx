import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, DM_Sans } from "next/font/google"
import "./globals.css"
import FloatingWhatsApp from "@/components/floating-whatsapp"
import { LOCATION_CITY, SITE_NAME } from "@/lib/site"

const DEBUG_ENDPOINT = "http://127.0.0.1:7940/ingest/a0cb7906-5514-4727-8a7c-63649afe0ad2"
const DEBUG_SESSION_ID = "b2c434"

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
  // #region debug log - layout render
  let chunk548Exists: boolean | null = null
  let chunk548AtServerRootExists: boolean | null = null
  let chunksDir548Exists: boolean | null = null
  try {
    const fs = require("fs") as typeof import("fs")
    const path = require("path") as typeof import("path")
    chunk548AtServerRootExists = fs.existsSync(path.join(process.cwd(), ".next", "server", "548.js"))
    chunksDir548Exists = fs.existsSync(path.join(process.cwd(), ".next", "server", "chunks", "548.js"))
    chunk548Exists = chunk548AtServerRootExists || chunksDir548Exists
  } catch {
    chunk548Exists = null
    chunk548AtServerRootExists = null
    chunksDir548Exists = null
  }
  void fetch(DEBUG_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", "X-Debug-Session-Id": DEBUG_SESSION_ID }, body: JSON.stringify({ sessionId: DEBUG_SESSION_ID, runId: "debug_pre", hypothesisId: "A", location: "app/layout.tsx:36", message: "RootLayout executed; checked .next/server/{548.js,chunks/548.js} existence", data: { chunk548AtServerRootExists, chunksDir548Exists, chunk548Exists }, timestamp: Date.now() }) }).catch(() => {})
  // #endregion

  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable} antialiased`}>
      <body className="font-sans">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
