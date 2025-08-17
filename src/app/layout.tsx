
import type { Metadata } from "next"
import { baseMetadata, jsonLdOrganization, jsonLdWebSite } from "@/lib/seo"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import "@/styles/globals.css"

export const metadata: Metadata = baseMetadata()

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <script type="application/ld+json" suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization()) }} />
        <script type="application/ld+json" suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite()) }} />
      </body>
    </html>
  )
}
