
import type { Metadata } from "next"
import { SITE } from "@/lib/site"

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://natural-edge-media.vercel.app"

export function baseMetadata(overrides?: Metadata): Metadata {
  const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${SITE.name} — ${SITE.tagline}`,
      template: `%s — ${SITE.name}`,
    },
    description: SITE.description,
    applicationName: SITE.name,
    keywords: [
      "Natural Edge Media",
      "marketing agency",
      "sustainable brands",
      "eco-friendly marketing",
      "SEO",
      "content marketing",
      "social media",
      "email marketing",
      "lifecycle marketing",
      "growth marketing",
    ],
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      url: siteUrl,
      siteName: SITE.name,
      title: `${SITE.name} — ${SITE.tagline}`,
      description: SITE.description,
      images: [`${siteUrl}/api/og`],
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE.name} — ${SITE.tagline}`,
      description: SITE.description,
      images: [`${siteUrl}/api/og`],
    },
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
      shortcut: ["/favicon.svg"],
      apple: [{ url: "/favicon.svg" }],
    },
    category: "business",
    robots: {
      index: true,
      follow: true,
    },
  }
  return { ...metadata, ...overrides }
}

export function jsonLdOrganization() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: siteUrl,
    sameAs: [SITE.social.instagram, SITE.social.linkedin, SITE.social.youtube].filter(Boolean),
    description: SITE.description,
    logo: `${siteUrl}/favicon.svg`,
  }
}

export function jsonLdWebSite() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: siteUrl,
    name: SITE.name,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/search?q={query}`,
      "query-input": "required name=query",
    },
  }
}

export function jsonLdService(service: { title: string; slug: string; blurb: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.blurb,
    areaServed: "Global",
    provider: {
      "@type": "Organization",
      name: SITE.name,
      url: siteUrl,
    },
  }
}

export function jsonLdBreadcrumb(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteUrl}${it.item}`,
    })),
  }
}
