// Single source of truth for site-wide build constants + business data.
// Used by JSON-LD builders (src/lib/schema.ts), OG meta, and contact sections.
// Rebrand visually via the :root tokens in src/styles/global.css (not here).
//
// Belgrade-based, serving worldwide → Organization schema + areaServed.
// Leave `address.street` EMPTY until a real office is registered: schema.ts
// keeps the LocalBusiness node dormant while there is no street address
// (we never fabricate an address). Fill email/telephone/sameAs when available.

export const siteConfig = {
  name: "Outline.rs",
  url: "https://outline.rs",
  defaultLocale: "en" as const,
  locales: ["en", "sr"] as const,

  // Concise Organization description for JSON-LD (per-page descriptions are
  // passed per page). A single EN string is fine for the global Org node.
  description:
    "Outline.rs is a Belgrade-based web design, SEO/AEO and growth studio building fast, " +
    "AI-citable websites for clients across Serbia and worldwide.",

  business: {
    legalName: "", // TODO: registered legal name once incorporated
    email: "", // TODO: founder to provide (e.g. office@outline.rs)
    telephone: "", // TODO: +381... in E.164 format
    address: {
      country: "RS",
      region: "",
      locality: "Beograd", // named for local relevance; no street published yet
      postalCode: "",
      street: "", // intentionally EMPTY → LocalBusiness schema stays dormant
    },
    geo: { latitude: "", longitude: "" },
    // Organization JSON-LD areaServed: Belgrade + Serbia + worldwide reach.
    areaServed: ["Beograd", "Srbija", "Worldwide"] as string[],
    sameAs: [] as string[], // TODO: socials, Google Business Profile
  },

  og: {
    fallbackImage: "/og-fallback.jpg", // 1200x630 JPG/PNG (never AVIF/WebP)
  },
} as const

export type Locale = (typeof siteConfig.locales)[number]
