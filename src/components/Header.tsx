
"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { clsx } from "clsx"
import Logo from "@/components/Logo"
import { SITE } from "@/lib/site"

export default function Header() {
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-50 border-b border-ring/10 bg-background/70 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" aria-label="Go home" className="hover:opacity-90">
          <Logo />
        </Link>
        <nav className="hidden gap-6 sm:flex">
          {SITE.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "text-sm hover:text-foreground/90",
                pathname === item.href ? "text-foreground" : "text-foreground/70"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn btn-accent text-sm">Get a Proposal</Link>
        </div>
      </div>
    </header>
  )
}
