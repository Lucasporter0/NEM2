
import type { Metadata } from "next"
import Section from "@/components/Section"
import { baseMetadata, jsonLdBreadcrumb } from "@/lib/seo"

export const metadata: Metadata = baseMetadata({
  title: "Privacy Policy",
  description: "How we handle data and privacy at Natural Edge Media.",
  alternates: { canonical: "/privacy" },
})

export default function PrivacyPage() {
  const crumbs = jsonLdBreadcrumb([
    { name: "Home", item: "/" },
    { name: "Privacy", item: "/privacy" },
  ])
  return (
    <>
      <Section title="Privacy Policy">
        <div className="prose prose-invert max-w-none">
          <p>We respect privacy and collect the minimum necessary analytics to improve the site experience.</p>
          <p>Information you share via email is used only to respond to your inquiry.</p>
        </div>
      </Section>
      <script type="application/ld+json" suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    </>
  )
}
