import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro:schema"

// Per-locale text block reused across collections.
const localized = z.object({
  title: z.string(),
  description: z.string(),
})

// Services, folder of JSON files, editable in the CMS as a collection.
// Card title/description live here; long-form service copy lives in the .astro page.
const services = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/services" }),
  schema: z.object({
    order: z.number().default(0),
    slug: z.string(),
    icon: z.string().optional(),
    en: localized,
    sr: localized,
  }),
})

// Work / case studies, ready-to-fill. Empty at launch → pages render an honest
// "pipeline in progress" empty state. NEVER fabricate entries.
const workLocalized = z.object({
  title: z.string(),
  summary: z.string(),
  body: z.string().optional(),
})
const work = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/work" }),
  schema: z.object({
    order: z.number().default(0),
    slug: z.string(),
    client: z.string(),
    year: z.string().optional(),
    url: z.string().optional(),
    tags: z.array(z.string()).default([]),
    // CMS-uploaded image path under /uploads (not an astro:assets src/ import).
    cover: z.string().optional(),
    en: workLocalized,
    sr: workLocalized,
  }),
})

// Insights / blog, Markdown bodies (real h2 headings → AEO). One file per
// language sharing a `slug`; pages filter by `lang`. Author defaults to the
// Organization in JSON-LD when `author` is omitted (never blank).
const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/insights" }),
  schema: z.object({
    lang: z.enum(["en", "sr"]),
    slug: z.string(),
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().optional(),
    cover: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
})

// Testimonials, DORMANT. Empty at launch; the section renders nothing when empty.
// NEVER fabricate quotes.
const testimonials = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/testimonials" }),
  schema: z.object({
    order: z.number().default(0),
    author: z.string(),
    role: z.string().optional(),
    en: z.object({ quote: z.string() }),
    sr: z.object({ quote: z.string() }),
  }),
})

export const collections = { services, work, posts, testimonials }
