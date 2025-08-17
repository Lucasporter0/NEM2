
export default function Section({ id, title, subtitle, children }: {
  id?: string
  title?: string
  subtitle?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="section">
      <div className="container">
        {title && <h2 className="text-3xl sm:text-4xl font-bold">{title}</h2>}
        {subtitle && <p className="lead mt-3 max-w-3xl">{subtitle}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}
