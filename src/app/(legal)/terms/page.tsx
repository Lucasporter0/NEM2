
import type { Metadata } from "next"
import Section from "@/components/Section"
import { baseMetadata, jsonLdBreadcrumb } from "@/lib/seo"

export const metadata: Metadata = baseMetadata({
  title: "Terms",
  description: "Website terms and acceptable use.",
  alternates: { canonical: "/terms" },
})

export default function TermsPage() {
  const crumbs = jsonLdBreadcrumb([
    { name: "Home", item: "/" },
    { name: "Terms", item: "/terms" },
  ])
  return (
    <>
      <Section title="Terms">
        <div className="prose prose-invert max-w-none">
          <p>This website is provided as-is without warranties. Please use responsibly.</p>
        </div>
      </Section>
      <script type="application/ld+json" suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    </>
  )
}
