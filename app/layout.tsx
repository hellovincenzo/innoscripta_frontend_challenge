import type { Metadata } from "next"
import { Anton, Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { AppProviders } from "@/app/providers"
import { AppShell } from "@/layouts/app-shell"
import { cn } from "@/lib/utils"

const fontSans = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontHeading = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Arena — News Aggregator",
  description:
    "A unified news feed aggregating articles from multiple providers.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "font-sans antialiased",
        fontSans.variable,
        fontHeading.variable,
        fontMono.variable
      )}
    >
      <body>
        <AppProviders>
          <AppShell>{children}</AppShell>
        </AppProviders>
      </body>
    </html>
  )
}
