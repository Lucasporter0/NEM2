
import Link from "next/link"

export default function CTA() {
  return (
    <section className="relative">
      <div className="container">
        <div className="card p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold">Let’s build your sustainable growth engine.</h3>
            <p className="mt-2 text-foreground/70">Get a no‑fluff roadmap tailored to your brand’s goals.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/contact" className="btn btn-accent">Start a Project</Link>
            <Link href="/services" className="btn btn-ghost">Explore Services</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
