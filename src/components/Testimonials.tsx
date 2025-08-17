
export default function Testimonials() {
  const items = [
    {
      quote: "They rebuilt our content engine and search traffic more than doubled in under six months.",
      author: "Alex R., DTC Founder",
    },
    {
      quote: "Finally a partner that understands brand *and* performance. Calm, clear, consistent.",
      author: "Maya P., Marketing Director",
    },
    {
      quote: "Our launch hit #1 organically for the target term. Strong process, clean execution.",
      author: "Jordan L., SaaS CEO",
    },
  ]
  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
      {items.map((t, i) => (
        <figure key={i} className="card p-6">
          <blockquote className="text-foreground/90">“{t.quote}”</blockquote>
          <figcaption className="mt-4 text-sm text-foreground/60">— {t.author}</figcaption>
        </figure>
      ))}
    </div>
  )
}
