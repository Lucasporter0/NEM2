
import { MetadataRoute } from "next"
import { siteUrl } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/portfolio", "/about", "/blog", "/contact", "/privacy", "/terms"]
  const now = new Date().toISOString()
  return routes.map((r) => ({
    url: `${siteUrl}${r}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: r === "" ? 1 : 0.7,
  }))
}
