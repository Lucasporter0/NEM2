
import type { Metadata } from "next"
import Section from "@/components/Section"
import { baseMetadata, jsonLdBreadcrumb } from "@/lib/seo"

export const metadata: Metadata = baseMetadata({
  title: "Blog",
  description: "Notes on sustainable growth, SEO, and lifecycle marketing.",
  alternates: { canonical: "/blog" },
})

const posts = [
  { title: "Designing Topic Clusters That Actually Rank", date: "2025-08-01", slug: "topic-clusters-that-rank" },
  { title: "Lifecycle Flows for Ethical Brands", date: "2025-07-24", slug: "lifecycle-flows-ethical-brands" },
  { title: "Short‑Form Video Hooks That Respect Viewers", date: "2025-07-11", slug: "hooks-that-respect" },
]

export default function BlogPage() {
  const crumbs = jsonLdBreadcrumb([
    { name: "Home", item: "/" },
    { name: "Blog", item: "/blog" },
  ])
  return (
    <>
      <Section title="Blog" subtitle="Actionable ideas without the fluff.">
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((p) => (
            <article key={p.slug} className="card p-6">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-foreground/60">{new Date(p.date).toDateString()}</p>
            </article>
          ))}
        </div>
      </Section>
      <script type="application/ld+json" suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    </>
  )
}
