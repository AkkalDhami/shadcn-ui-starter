import { Metadata } from "next"
import { Fira_Code, Geist_Mono, Inter } from "next/font/google"
import "./styles/globals.css"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { JsonLd } from "@/components/seo/json-ld"
import {
  createPersonJsonLd,
  createWebSiteJsonLd,
  rootMetadata,
  createSoftwareApplicationJsonLd,
} from "@/lib/seo"
import { cn } from "@/lib/utils"
import { Analytics } from "@vercel/analytics/next"
import { RootProvider } from "fumadocs-ui/provider/next"
import { Toaster } from "@/components/ui/toast"
import { TooltipProvider } from "@/components/ui/tooltip"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans"
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const fontCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-code",
})

export const metadata: Metadata = { ...rootMetadata }

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        fontCode.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body>
        <JsonLd
          data={[
            createWebSiteJsonLd(),
            createPersonJsonLd(),
            createSoftwareApplicationJsonLd(),
          ]}
        />
        <Analytics />
        <ThemeProvider>
          <Toaster />
          <RootProvider>
            <TooltipProvider>{children}</TooltipProvider>
          </RootProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
