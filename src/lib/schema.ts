// Pure JSON-LD (schema.org) builders fed by siteConfig.
// Nodes are cross-linked by @id and composed into a single @graph per page by
// src/components/seo/JsonLdGraph.astro. NEVER inject these client-side (CLAUDE.md §11).
//
// Required for the GEO/AEO product: Organization with areaServed, Service nodes,
// Person nodes for E-E-A-T, Article with an Organization-author fallback (never blank),
// BreadcrumbList, FAQPage. LocalBusiness is wired but DORMANT (emits only once a
// street address exists in siteConfig, we never fabricate one).

import { siteConfig as s } from "@/data/site.config"
import { hreflang, type Lang } from "@/lib/i18n"

export type SchemaNode = Record<string, unknown>

const base = s.url
const abs = (path: string) => new URL(path, base).href

export const ORG_ID = `${base}/#organization`
export const WEBSITE_ID = `${base}/#website`
export const LOCALBUSINESS_ID = `${base}/#localbusiness`

/** Organization, the site-wide root node every other node links back to. */
export function organization(): SchemaNode {
  const b = s.business
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: s.name,
    legalName: b.legalName || s.name,
    url: base,
    logo: abs("/logo.svg"),
    description: s.description,
    ...(b.areaServed.length ? { areaServed: b.areaServed } : {}),
    ...(b.sameAs.length ? { sameAs: b.sameAs } : {}),
    ...(b.email || b.telephone
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer support",
            ...(b.email ? { email: b.email } : {}),
            ...(b.telephone ? { telephone: b.telephone } : {}),
            areaServed: b.areaServed.length ? b.areaServed : "RS",
            availableLanguage: ["en", "sr"],
          },
        }
      : {}),
  }
}

/**
 * LocalBusiness, DORMANT. Returns null (emits nothing) until a street address
 * is set in siteConfig. Flip it on by filling business.address.street + geo.
 */
export function localBusiness(type = "ProfessionalService"): SchemaNode | null {
  const a = s.business.address
  if (!a.street) return null
  const geo = s.business.geo
  return {
    "@type": type,
    "@id": LOCALBUSINESS_ID,
    name: s.business.legalName || s.name,
    url: base,
    ...(s.business.telephone ? { telephone: s.business.telephone } : {}),
    ...(s.business.email ? { email: s.business.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    ...(geo.latitude && geo.longitude
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: geo.latitude,
            longitude: geo.longitude,
          },
        }
      : {}),
    parentOrganization: { "@id": ORG_ID },
  }
}

/** WebSite, one per site, locale-tagged, published by the Organization. */
export function webSite(lang: Lang): SchemaNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: base,
    name: s.name,
    inLanguage: hreflang[lang],
    publisher: { "@id": ORG_ID },
  }
}

export interface WebPageInput {
  url: string
  title: string
  description?: string
  lang: Lang
  /** @id of a BreadcrumbList on the same page, if any. */
  breadcrumbId?: string
}

/** WebPage, per page, part of the WebSite, locale-tagged. */
export function webPage({ url, title, description, lang, breadcrumbId }: WebPageInput): SchemaNode {
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    ...(description ? { description } : {}),
    inLanguage: hreflang[lang],
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    ...(breadcrumbId ? { breadcrumb: { "@id": breadcrumbId } } : {}),
  }
}

export interface BreadcrumbItem {
  name: string
  item: string
}

/** BreadcrumbList, pass absolute item URLs. @id is derived from pageUrl. */
export function breadcrumb(items: BreadcrumbItem[], pageUrl: string): SchemaNode {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.item,
    })),
  }
}

export interface ServiceInput {
  name: string
  description?: string
  slug: string
  areaServed?: string[]
}

/** Service, provided by the Organization, served to areaServed. */
export function service({ name, description, slug, areaServed }: ServiceInput): SchemaNode {
  return {
    "@type": "Service",
    "@id": `${base}/#service-${slug}`,
    name,
    serviceType: name,
    ...(description ? { description } : {}),
    provider: { "@id": ORG_ID },
    areaServed: areaServed ?? (s.business.areaServed.length ? s.business.areaServed : "RS"),
  }
}

export interface PersonInput {
  name: string
  slug: string
  role?: string
  image?: string
  sameAs?: string[]
}

/** Person, a founder, for E-E-A-T. worksFor → Organization. */
export function person({ name, slug, role, image, sameAs }: PersonInput): SchemaNode {
  return {
    "@type": "Person",
    "@id": `${base}/#person-${slug}`,
    name,
    ...(role ? { jobTitle: role } : {}),
    ...(image ? { image: abs(image) } : {}),
    ...(sameAs && sameAs.length ? { sameAs } : {}),
    worksFor: { "@id": ORG_ID },
  }
}

export interface ArticleInput {
  url: string
  headline: string
  description?: string
  datePublished: string
  dateModified?: string
  image?: string
  lang: Lang
  /** @id of a Person author; falls back to the Organization (never blank). */
  authorId?: string
}

/** Article, blog/insights post. Author defaults to the Organization. */
export function article({
  url,
  headline,
  description,
  datePublished,
  dateModified,
  image,
  lang,
  authorId,
}: ArticleInput): SchemaNode {
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    ...(description ? { description } : {}),
    ...(image ? { image: abs(image) } : {}),
    datePublished,
    dateModified: dateModified ?? datePublished,
    inLanguage: hreflang[lang],
    mainEntityOfPage: { "@id": `${url}#webpage` },
    author: { "@id": authorId ?? ORG_ID },
    publisher: { "@id": ORG_ID },
  }
}

export interface QA {
  question: string
  answer: string
}

/** FAQPage, visible answer-first Q&A is the real win; schema is cheap insurance. */
export function faqPage(qas: QA[], pageUrl: string): SchemaNode {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: qas.map((qa) => ({
      "@type": "Question",
      name: qa.question,
      acceptedAnswer: { "@type": "Answer", text: qa.answer },
    })),
  }
}
