
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
      <div className="container py-24 sm:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Data‑driven growth for <span className="text-primary">sustainable brands</span>.
          </h1>
          <p className="lead mt-6">
            We help eco‑conscious products and creators win search, earn attention,
            and convert with honest, high‑performing content.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">Get a Proposal</Link>
            <Link href="/portfolio" className="btn btn-ghost">See Our Work</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
