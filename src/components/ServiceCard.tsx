
import { SITE } from "@/lib/site"

export default function ServiceCard({ index }: { index: number }) {
  const service = SITE.services[index]
  if (!service) return null
  return (
    <div className="card p-6">
      <h3 className="text-xl font-semibold">{service.title}</h3>
      <p className="mt-2 text-sm text-foreground/75">{service.blurb}</p>
      <ul className="mt-4 space-y-2 text-sm text-foreground/80">
        {service.bullets.map((b, i) => <li key={i}>• {b}</li>)}
      </ul>
    </div>
  )
}
