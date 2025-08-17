
import Section from "@/components/Section"
import Hero from "@/components/Hero"
import ServiceCard from "@/components/ServiceCard"
import Testimonials from "@/components/Testimonials"
import CTA from "@/components/CTA"
import { SITE } from "@/lib/site"
import { jsonLdBreadcrumb } from "@/lib/seo"

export const dynamic = "force-static"

export default function HomePage() {
  const crumbs = jsonLdBreadcrumb([{ name: "Home", item: "/" }])
  return (
    <>
      <Hero />
      <Section id="services" title="What we do" subtitle="Systems that compound results — without burning trust.">
        <div className="grid gap-6 md:grid-cols-2">
          {SITE.services.map((_, i) => <ServiceCard key={i} index={i} />)}
        </div>
      </Section>
      <Section id="approach" title="How we work" subtitle="Clarity, cadence, and creative that respects your brand and audience.">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { t: "Discover", d: "Immersion in your product, audience, and data to define the real growth levers." },
            { t: "Design", d: "Roadmaps, briefs, and creative that aligns brand with performance." },
            { t: "Deliver", d: "Iterate with clear reporting, learn quickly, and scale what works." },
          ].map((x) => (
            <div key={x.t} className="card p-6">
              <h3 className="font-semibold">{x.t}</h3>
              <p className="mt-2 text-sm text-foreground/75">{x.d}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section id="proof" title="Proof" subtitle="A few words from teams we've helped.">
        <Testimonials />
      </Section>
      <CTA />
      <script type="application/ld+json" suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    </>
  )
}
