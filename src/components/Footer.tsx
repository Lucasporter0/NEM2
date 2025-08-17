
import Link from "next/link"
import { SITE } from "@/lib/site"

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ring/10">
      <div className="container py-12 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <h4 className="mb-3 font-semibold">About</h4>
          <p className="text-sm text-foreground/70">
            {SITE.description}
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-semibold">Navigation</h4>
          <ul className="space-y-2 text-sm">
            {SITE.nav.map((n) => (
              <li key={n.href}><Link className="hover:underline" href={n.href}>{n.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold">Social</h4>
          <ul className="space-y-2 text-sm">
            {SITE.social.instagram && <li><a className="hover:underline" href={SITE.social.instagram}>Instagram</a></li>}
            {SITE.social.linkedin && <li><a className="hover:underline" href={SITE.social.linkedin}>LinkedIn</a></li>}
            {SITE.social.youtube && <li><a className="hover:underline" href={SITE.social.youtube}>YouTube</a></li>}
            {!SITE.social.instagram && !SITE.social.linkedin && !SITE.social.youtube && (
              <li className="text-foreground/60">Add your social links in <code>src/lib/site.ts</code></li>
            )}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold">Contact</h4>
          <p className="text-sm text-foreground/70 mb-3">
            Ready to grow sustainably? Let’s talk.
          </p>
          <Link href="/contact" className="btn btn-primary">Start a Project</Link>
        </div>
      </div>
      <div className="border-t border-ring/10 py-6 text-center text-xs text-foreground/60">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  )
}
