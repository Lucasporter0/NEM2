
import type { Metadata } from "next"
import Section from "@/components/Section"
import { SITE } from "@/lib/site"
import { baseMetadata, jsonLdBreadcrumb, jsonLdService } from "@/lib/seo"

export const metadata: Metadata = baseMetadata({
  title: "Services",
  description:
    "SEO, content strategy, social growth, and lifecycle marketing services designed for sustainable, compounding results.",
  alternates: { canonical: "/services" },
})

export default function ServicesPage() {
  const crumbs = jsonLdBreadcrumb([
    { name: "Home", item: "/" },
    { name: "Services", item: "/services" },
  ])
  return (
    <>
      <Section title="Services" subtitle="Strategy, creative, and systems that respect your audience.">
        <div className="grid gap-6 md:grid-cols-2">
          {SITE.services.map((s) => (
            <article key={s.slug} className="card p-6">
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm text-foreground/75">{s.blurb}</p>
              <ul className="mt-4 space-y-2 text-sm">{s.bullets.map((b, i) => <li key={i}>• {b}</li>)}</ul>
            </article>
          ))}
        </div>
      </Section>
      {SITE.services.map((s) => (
        <script key={s.slug} type="application/ld+json" suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService(s)) }} />
      ))}
      <script type="application/ld+json" suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    </>
  )
}
