
import type { Metadata } from "next"
import Section from "@/components/Section"
import { baseMetadata, jsonLdBreadcrumb } from "@/lib/seo"

export const metadata: Metadata = baseMetadata({
  title: "About",
  description: "Why Natural Edge Media exists and how we work.",
  alternates: { canonical: "/about" },
})

export default function AboutPage() {
  const crumbs = jsonLdBreadcrumb([
    { name: "Home", item: "/" },
    { name: "About", item: "/about" },
  ])
  const values = [
    { t: "Honesty compounds", d: "We optimize for long‑term trust over short‑term tricks." },
    { t: "Systems over hacks", d: "Repeatable processes beat one‑off wins." },
    { t: "Clarity over noise", d: "Less jargon, more signal and measurable outcomes." },
  ]
  return (
    <>
      <Section title="We grow what matters">
        <div className="prose prose-invert max-w-none">
          <p>
            Natural Edge Media partners with eco‑conscious brands, creatives, and founders. We bring
            senior strategy with hands‑on craft to help you scale responsibly.
          </p>
        </div>
      </Section>
      <Section title="Principles">
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.t} className="card p-6">
              <h3 className="font-semibold">{v.t}</h3>
              <p className="mt-2 text-sm text-foreground/70">{v.d}</p>
            </div>
          ))}
        </div>
      </Section>
      <script type="application/ld+json" suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    </>
  )
}
