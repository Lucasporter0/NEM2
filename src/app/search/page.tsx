
import type { Metadata } from "next"
import Section from "@/components/Section"
import { baseMetadata } from "@/lib/seo"

export const metadata: Metadata = baseMetadata({
  title: "Search",
  description: "Search Natural Edge Media.",
  alternates: { canonical: "/search" },
})

export default function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams?.q || "").toLowerCase()
  const results = [
    { title: "Services", href: "/services" },
    { title: "Portfolio", href: "/portfolio" },
    { title: "About", href: "/about" },
    { title: "Blog", href: "/blog" },
    { title: "Contact", href: "/contact" },
  ].filter(x => x.title.toLowerCase().includes(q))
  return (
    <Section title="Search">
      <div className="card p-6">
        <p className="text-sm text-foreground/70">Results for: <strong>{q}</strong></p>
        <ul className="mt-4 space-y-2">
          {results.map(r => (
            <li key={r.href}><a className="hover:underline" href={r.href}>{r.title}</a></li>
          ))}
          {results.length === 0 && <li className="text-foreground/60">No results.</li>}
        </ul>
      </div>
    </Section>
  )
}
