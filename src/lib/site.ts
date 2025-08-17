
export const SITE = {
  name: "Natural Edge Media",
  tagline: "Data-driven growth for sustainable brands.",
  description:
    "Natural Edge Media helps eco-conscious brands grow with SEO, content, and performance marketing that feels authentic.",
  // Leave CONTACT_EMAIL empty to keep 'mailto:' blank so site works with zero config.
  // You can set it later to your real address and it'll be used automatically.
  CONTACT_EMAIL: "",
  social: {
    instagram: "",
    linkedin: "",
    youtube: "",
  },
  nav: [
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    {
      title: "SEO & Content Strategy",
      slug: "seo-content-strategy",
      blurb:
        "Technical SEO, keyword research, and editorial roadmaps that compound organic traffic and capture qualified demand.",
      bullets: [
        "Technical audits & on-page optimization",
        "Topic clusters & long-form content",
        "Search intent mapping & briefs"
      ]
    },
    {
      title: "Social Growth",
      slug: "social-growth",
      blurb:
        "Native social creative and publishing systems that build audience, authority, and trust across platforms.",
      bullets: [
        "Content pillars & brand voice",
        "Short-form video scripts & hooks",
        "Scheduling & analytics"
      ]
    },
    {
      title: "Email + Lifecycle",
      slug: "email-lifecycle",
      blurb:
        "Lifecycle funnels that turn attention into revenue with welcome, nurture, and win-back sequences.",
      bullets: [
        "Flow design & copywriting",
        "Deliverability & list health",
        "A/B testing & optimization"
      ]
    },
    {
      title: "Full-Funnel Performance",
      slug: "full-funnel",
      blurb:
        "From awareness to conversion: integrated SEO, social, and lifecycle systems engineered for compounding growth.",
      bullets: [
        "Measurement planning",
        "Creative testing frameworks",
        "Dashboarding & insights"
      ]
    }
  ],
} as const
