
import type { Metadata } from "next"
import Section from "@/components/Section"
import { baseMetadata, jsonLdBreadcrumb } from "@/lib/seo"

export const metadata: Metadata = baseMetadata({
  title: "Portfolio",
  description: "Selected work and outcomes from Natural Edge Media.",
  alternates: { canonical: "/portfolio" },
})

const projects = [
  {
    title: "Eco DTC — Organic Growth Engine",
    result: "Organic sessions +132% in 6 months",
    summary: "Technical SEO + content clusters; established topical authority and conversion paths.",
  },
  {
    title: "SaaS Sustainability — Demand Capture",
    result: "Trial signups +58% YoY from search",
    summary: "Intent mapping + landing experiences; rapid testing and iteration.",
  },
  {
    title: "Outdoor Brand — Social Flywheel",
    result: "IG & TikTok reach 3.1M / 90 days",
    summary: "Content pillars, hooks, and production cadence aligned with brand voice.",
  },
]

export default function PortfolioPage() {
  const crumbs = jsonLdBreadcrumb([
    { name: "Home", item: "/" },
    { name: "Portfolio", item: "/portfolio" },
  ])
  return (
    <>
      <Section title="Portfolio" subtitle="Snapshots of results and process.">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.title} className="card p-6">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-foreground/70">{p.summary}</p>
              <p className="mt-4 text-sm font-medium text-primary">{p.result}</p>
            </article>
          ))}
        </div>
      </Section>
      <script type="application/ld+json" suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    </>
  )
}
