
"use client"
import type { FormEvent } from "react"
import Section from "@/components/Section"
import { SITE } from "@/lib/site"

export default function ContactPage() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get("company")) {
      alert("Thanks!") // honeypot
      return
    }
    const name = (data.get("name") as string) || ""
    const email = (data.get("email") as string) || ""
    const website = (data.get("website") as string) || ""
    const message = (data.get("message") as string) || ""

    const recipient = SITE.CONTACT_EMAIL // may be empty on purpose
    const subject = encodeURIComponent(`Project inquiry from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nWebsite: ${website}\n\n${message}`
    )
    const mailto = `mailto:${recipient}?subject=${subject}&body=${body}`
    window.location.href = mailto // works with zero config
  }

  return (
    <Section title="Start a Project" subtitle="Tell us about your goals and we’ll get back with a short plan.">
      <form onSubmit={onSubmit} className="card p-6 grid gap-4 max-w-2xl">
        <input className="rounded-2xl bg-card px-4 py-3 ring-1 ring-ring/15 outline-none"
               name="name" placeholder="Your name" required />
        <input className="rounded-2xl bg-card px-4 py-3 ring-1 ring-ring/15 outline-none"
               name="email" type="email" placeholder="you@example.com" required />
        <input className="rounded-2xl bg-card px-4 py-3 ring-1 ring-ring/15 outline-none"
               name="website" placeholder="Your website or @handle" />
        <textarea className="rounded-2xl bg-card px-4 py-3 ring-1 ring-ring/15 outline-none min-h-[140px]"
                  name="message" placeholder="What are you trying to achieve?" required />
        {/* Honeypot */}
        <input className="hidden" name="company" tabIndex={-1} autoComplete="off" />
        <button className="btn btn-accent" type="submit">Send Inquiry</button>
      </form>
    </Section>
  )
}
