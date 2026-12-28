import type { Metadata, Viewport } from "next"
import { Montserrat, Public_Sans } from "next/font/google"
import "./globals.css"
import { site } from "@/content/site"

/* Montserrat ExtraBold is the caption face in every Pace Pills video, so the
   site speaks in the same voice. Public Sans carries the reading text. */
const display = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display", display: "swap" })
const sans = Public_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website", siteName: site.name },
}

export const viewport: Viewport = { themeColor: "#14161D" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
