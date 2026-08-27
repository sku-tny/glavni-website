# CLAUDE.md — Outline.rs Engineering Handbook

> Authoritative build guide for this template and every client site cloned from it.
> Claude Code auto-loads this file. **Follow these rules unless the user overrides them.**
>
> Legend: ✅ implemented · ⏳ documented here as reference/spec, **not wired yet** (build in a later pass).

---

## Table of contents

1. [Purpose and hard constraints](#1-purpose-and-hard-constraints)
2. [The stack](#2-the-stack)
3. [Architecture and rendering model](#3-architecture-and-rendering-model)
4. [Project structure](#4-project-structure)
5. [Golden rules](#5-golden-rules)
6. [Design tokens and theming](#6-design-tokens-and-theming)
7. [Component registries and reuse protocol](#7-component-registries-and-reuse-protocol)
8. [Tailwind via PostCSS](#8-tailwind-via-postcss)
9. [Internationalization](#9-internationalization)
10. [Content and Outline CMS](#10-content-and-outline-cms)
11. [SEO GEO and AEO playbook](#11-seo-geo-and-aeo-playbook)
12. [Performance and Core Web Vitals](#12-performance-and-core-web-vitals)
13. [Forms](#13-forms)
14. [Analytics and consent](#14-analytics-and-consent)
15. [Deploy to cPanel](#15-deploy-to-cpanel)
16. [Free-first cost model](#16-free-first-cost-model)
17. [Reliability and risk register](#17-reliability-and-risk-register)
18. [New-client workflow](#18-new-client-workflow)
19. [Commands](#19-commands)
20. [Status and roadmap](#20-status-and-roadmap)
21. [References](#21-references)
22. [Maintaining this handbook](#22-maintaining-this-handbook)
23. [Skills, plugins and MCPs (quality use)](#23-skills-plugins-and-mcps-quality-use)

---

## 1. Purpose and hard constraints

Outline.rs is a web agency (Serbia) that ships **many client marketing sites fast** from this one reusable template. The business runs on:

- **Volume** — one template, cloned + rebranded per client.
- **SEO / GEO / AEO as the #1 product** — rank on Google AND get cited by ChatGPT, Perplexity, Google AI Overviews, Gemini.
- **Monthly retainers** — branded CMS + hosting + ongoing SEO/GEO/AEO. Infra is ~$0/site, so retainers are high-margin. Fleet-wide value is delivered through the planned `@outline` shared registry (build once → push to all clients).

### Hard constraints (do not violate)

1. **Hosting is cPanel shared hosting** (Apache, PHP/MySQL, **no reliable Node runtime**). Every site deploys as **static files** to `public_html`.
2. **Pages must be real, pre-rendered HTML.** AI crawlers (OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended) **do not execute JavaScript** (verified by a 500M-fetch study, see §21). A client-rendered SPA is invisible to them → it fails the #1 goal. **Never ship a CSR SPA. Never inject SEO content / JSON-LD client-side.**
3. **React UI component libraries are required** (shadcn + cult-ui / skiper-ui / aliimam / watermelon). Use them as **Astro islands** (§3).
4. **Bilingual SR + EN by default, Serbian primary** (SR at `/`, EN at `/en/`), expandable per client (incl. Cyrillic `sr-Cyrl-RS`).
5. **Free-first** — target **$0/site**. Paid services are per-client opt-in upgrades, billed to that client.

---

## 2. The stack

| Layer | Technology | Version (pinned) | Notes |
|---|---|---|---|
| Framework | **Astro** (static output) | `^6.4.8` | `output: "static"` (default). Real HTML, near-zero JS. |
| React islands | `@astrojs/react` | `^5.0.7` | Hydrate only interactive components. |
| UI runtime | `react`, `react-dom` | `^18.3.1` | Stay on 18 — registry components target 18. |
| Styling | **Tailwind v4** via `@tailwindcss/postcss` | `^4.3.1` | **NOT** `@tailwindcss/vite` — see §8. |
| | `tw-animate-css` | `^1.4.0` | animation utilities |
| UI kit | **shadcn** (CLI) + `components.json` | `^4.11.0` | style `new-york`, baseColor `neutral`. |
| `cn()` util | `clsx` `^2.1.1` + `tailwind-merge` `^2.6.0` | — | `src/lib/utils.ts`. Keep even if unused; shadcn components need it. |
| SEO tooling | `@astrojs/sitemap` | `^3.7.3` | i18n-aware sitemap. |
| Typecheck | `@astrojs/check` `^0.9.2` + `typescript` `^5.7.3` | — | `npm run check`. |
| Types | `@types/node ^22.10.5`, `@types/react ^18.3.18`, `@types/react-dom ^18.3.5` | — | |
| CMS | **Sveltia CMS** (Decap-compatible, branded "Outline CMS" in `/admin`) | CDN (pin in prod) | Edit at `/admin`. §10. |
| Analytics | **Cloudflare Web Analytics** (default) / self-hosted GoatCounter | — | cookieless → no consent banner. §14. |
| Forms | **Web3Forms** | — | static, no backend, free 250/mo. §13. |
| Deploy | **GitHub Actions → rsync-over-SSH** (FTPS fallback) → cPanel | — | §15. |

**Security overrides** in `package.json` (hold `npm audit` at 0 — do not remove):

```json
"overrides": { "esbuild": "^0.28.1", "yaml": "^2.9.0" }
```

**Runtime:** Node 20+ on the build/CI machine only — **never on the cPanel host**.

---

## 3. Architecture and rendering model

**The model in one sentence:** Astro renders every component to static HTML at build time; a React component only ships JavaScript if you explicitly hydrate it as an *island*.

### Why this stack (and not the alternatives)

- **CSR Vite SPA** (the template's previous form) ships an empty `<div id="root">`; AI crawlers see nothing → fails GEO/AEO.
- **`vite-react-ssg`** — pre-1.0, single-maintainer, hydrates the whole app (no islands), no image/sitemap tooling. Too fragile for a clone-many template.
- **Next.js static export** — needs a Node-ish toolchain and ships more JS; loses most Next features when static.
- **Astro static** — the only option with official shadcn support, build-time image optimization, sitemap/RSS, and **zero JS by default**. It is the rendering gate the whole SEO product depends on.

### The acceptance test (run it on every page)

> Disable JavaScript → **View Source**. The body text, all headings, and every `<script type="application/ld+json">` block **must be present**. If content only appears with JS on, it is invisible to AI engines — fix it.

### Island hydration directives

| You write | Ships JS? | Use for |
|---|---|---|
| `<Comp />` (no directive) | **No** — static HTML | presentational components, anything non-interactive. **Default.** |
| `<Comp client:visible />` | yes, when scrolled near | below-the-fold interactivity / animations |
| `<Comp client:idle />` | yes, after load | low-priority interactivity |
| `<Comp client:load />` | yes, immediately | **only** above-the-fold must-be-instant interactivity |

### Gotcha: React context is not shared across islands

Each `client:*` component is its own React root. Two separate islands **cannot** share `useState`/context. A component with **no** directive renders static HTML and its `onClick`/`useState` **never fire** — that's how you ship a dead button.

```astro
<!-- ❌ broken: drawer + trigger are separate islands, state won't connect -->
<DrawerTrigger client:load />
<DrawerPanel client:load />

<!-- ✅ correct: one island wraps the shared-state group -->
<DrawerIsland client:load />   <!-- trigger + panel live inside one .tsx -->
```

Put interactive groups that share state in **one** wrapper `.tsx` under `src/components/islands/`.

---

## 4. Project structure

```
CLAUDE.md                 this handbook (auto-loaded)
astro.config.mjs          i18n (en/sr) + @astrojs/react + sitemap
postcss.config.mjs        Tailwind v4 via @tailwindcss/postcss
tsconfig.json             extends astro/tsconfigs/strict; paths "@/*" -> ./src/*
components.json           shadcn (new-york) + 8 registries (4 core + 4 accents, §7)
.mcp.json                 shadcn MCP server
.gitignore                dist/ .astro/ node_modules/ .env*
package.json              deps + scripts + security overrides
src/
  pages/
    index.astro           ✅ EN blank starter (/) — wire sections here
    sr/index.astro        ✅ SR blank starter (/sr/)
  layouts/
    BaseLayout.astro      ✅ <head>: title, canonical, hreflang(en/sr-Latn-RS/x-default), OG, <html lang>
  components/
    sections/             ⏳ empty (.gitkeep) — build/import sections here (§7)
    islands/              ⏳ create when a section needs shared interactive state
    seo/                  ⏳ create the SEO kit: SeoHead, JsonLdGraph, LocalBusinessSchema, FaqSchema, ArticleSchema (§11)
  content/
    settings.json         ✅ CMS schema (fields blank — fill per client): brand, business/NAP, hero (en+sr)
    services/             ✅ empty (.gitkeep) — add entries via /admin or JSON
  content.config.ts       ✅ content collections + zod schema (uses astro:schema for z)
  data/site.config.ts     ✅ build constants: name, url, locales, business (NAP, geo), og.fallbackImage
  lib/
    i18n.ts               ✅ languages, hreflang map, ui dict, getLangFromUrl(), useTranslations()
    utils.ts              ✅ cn() = twMerge(clsx(...))
    schema.ts             ⏳ JSON-LD builders (organization/localBusiness/service/...)
  styles/global.css       ✅ OKLCH tokens (:root + .dark) + @theme inline  ← rebrand point
  env.d.ts                ✅ Astro client types
public/
  admin/
    index.html            ✅ "Outline CMS" loader (Sveltia from CDN)
    config.yml            ✅ CMS backend + collections (site, services)
  robots.txt              ✅ AI-crawler-permissive (Sitemap = TODO placeholder domain)
  uploads/                ✅ client photos (committed by CMS)
  logo.svg                ✅ placeholder wordmark
  .htaccess               ⏳ Apache config (HTTPS, clean URLs, caching, headers)
  llms.txt                ⏳ B2A index (ship; do not rely on it)
docs/CMS.md               ✅ CMS how-to
.github/workflows/deploy.yml   ⏳ build + deploy to cPanel
```

---

## 5. Golden rules

- ✅ **Static-first.** Run the [acceptance test](#3-architecture-and-rendering-model) on every page.
- ✅ **Islands discipline.** No directive = static. Hydrate the minimum. Group shared state into one island (§3).
- ✅ **Rebrand only via `:root` OKLCH tokens** in `src/styles/global.css` (§6). Never edit component internals to restyle.
- ✅ **Images via `astro:assets`** — AVIF/WebP, responsive, explicit width/height, exactly one eager LCP image (§12).
- ✅ **`og:image` is JPG/PNG 1200×630** — social scrapers fail on AVIF/WebP.
- ✅ **JS budget ≈ 70 KB gz hydrated per page.** Prefer CSS / Astro view-transitions for decoration (§12).
- ✅ **Registries-first.** Before hand-writing non-trivial UI, search the registries + magic MCP and reuse/adapt a polished component — **unless** a static Astro component is the better zero-JS choice (§7).
- ✅ **Keep this handbook current** when you install/remove deps, components, registries, or MCPs (§22).
- ❌ **Never** add SEO content / JSON-LD via `useEffect` or client-side Helmet.
- ❌ **Never** switch Tailwind back to `@tailwindcss/vite` (§8).
- ❌ **Never** introduce SSR that needs a Node runtime on the host.

---

## 6. Design tokens and theming

Per-client rebrand is a **5-minute, one-file job**: edit the `:root` (and `.dark`) OKLCH variables in `src/styles/global.css`. Tailwind reads them through `@theme inline`. **Never** touch component files to restyle.

Current token block (excerpt):

```css
:root {
  --radius: 0.625rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  /* ...secondary, muted, accent, destructive, border, input, ring... */
}
@theme inline {
  --color-primary: var(--primary);
  --color-background: var(--background);
  /* maps tokens -> Tailwind color utilities (bg-primary, text-foreground, ...) */
}
```

**Workflow:** generate a client palette visually with **tweakcn** (free; Tailwind v4 + OKLCH output, AI-from-image, contrast checks) → paste the new `:root`/`.dark` block. Example swap (just change values, keep variable names):

```css
/* before (default neutral)            after (a client's brand) */
--primary: oklch(0.205 0 0);     →     --primary: oklch(0.55 0.21 264);  /* indigo */
--ring:    oklch(0.708 0 0);     →     --ring:    oklch(0.55 0.21 264);
```

**Fonts:** register as CSS vars inside `@theme` (`--font-sans: "Inter", …`) and self-host with `@fontsource` (no Google Fonts CDN — perf + GDPR). For Serbian, include **Latin-Extended + Cyrillic** glyph ranges and set `font-display: swap`.

---

## 7. Component registries and reuse protocol

Configured in `components.json` → install with `npx shadcn add @ns/name`:

| Namespace | Install URL (`{name}`) | Best for · notes |
|---|---|---|
| `@creative-tim` | `creative-tim.com/ui/r/{name}.json` | coverage backbone (~350 blocks) · MIT |
| `@tailark` | `tailark.com/r/{name}.json` | marketing sections; best free bento + how-it-works · MIT (some `next/*`) |
| `@aceternity` | `ui.aceternity.com/registry/{name}.json` | best hero/bento taste · MIT, clean, motion-heavy |
| `@magicui` | `magicui.design/r/{name}` | motion accents (marquee, beams, bento) · MIT · URL has **no `.json`** |
| `@cult-ui` | `cult-ui.com/r/{name}.json` | animated cards/buttons/effects (~157) · MIT |
| `@aliimam` | `aliimam.in/r/{name}.json` | landing sections (hero-01.., pricing) · names **zero-padded** |
| `@componentry` | `componentry.fun/r/{name}.json` | kinetic set-pieces · MIT · WebGL/GSAP pieces heavy |
| `@watermelon` | raw GitHub `…/watermellon-registry/main/public/r/{name}.json` | premium house-style widgets · live registry broken → raw GitHub |

**These components are usually written for Next.js. Patch them for Astro after install:**

```diff
- import Link from "next/link"
- <Link href={href}>{children}</Link>
+ <a href={href}>{children}</a>
```

They may also **under-declare dependencies** — if `npm run check` fails with a missing module, `npm install` it (e.g. `card-split-accordion` needed `react-icons` + `react-use-measure`). Installed components land in `src/components/ui/...` and become **your** code — vendor them, don't rely on the live registry at build time (bus-factor; see §17).

### Registries-first protocol (search before you build)

Before hand-writing any **non-trivial** UI component or section (hero, header, footer, pricing, testimonials, bento, cards, accordion, marquee, nav, animated effects…), look for an existing one first — these registries hold **thousands of polished, animated components** that beat hand-rolled ones.

1. **Search.** Use the magic MCP `21st_magic_component_inspiration` (natural language) and/or fetch a registry index (below).
2. **Evaluate fit:** visual match · does it need JS? · weight vs the ~70 KB JS budget (§12) · license (the free MIT picks are client-safe; paid sources must NOT be baked into the reusable template — see the paid-upgrade note).
3. **Decide — in this preference order:**
   1. **Reuse a registry / MCP component** when one fits → install, then **adapt** (patch `next/link`→`<a>`, vendor it, fix under-declared deps, restyle via tokens only — see the patch notes above).
   2. **Write a lightweight static Astro component** when the need is structural / text / layout and a React component would only add JS — static HTML wins for SEO (§3, §12). **Don't force a registry component where static is better.**
   3. **Hand-write a bespoke React component** only when nothing fits and it's non-trivial — and match the design system (tokens + shadcn primitives).
4. **Never** blindly hand-roll what the registries already do better (animated accordions, fancy heroes, marquees, bento grids, carousels). And **never** sacrifice static-first / the JS budget just to use a fancy component. After adopting one, **log it in the catalog below.**

### Discovering components

To list everything a registry offers, fetch its index — `<base>/r/registry.json` (creative-tim uses `/ui/r/index.json`) — then install `@ns/name`.

Plus the magic MCP: `21st_magic_component_inspiration` (search), `21st_magic_component_builder` (generate), `21st_magic_component_refiner` (improve), `logo_search`.

> **Curation (2026-06-21 — from a 218-registry analysis + a design-teacher's distinctive-taste list).** **Core (structure):** the MIT four `@creative-tim`, `@tailark`, `@aceternity`, `@magicui`. **Accents (distinctive moments — see below):** `@cult-ui`, `@aliimam`, `@componentry`, `@watermelon`. Dropped: `@skiper-ui` (attribution + JS-heavy).

### Site-anatomy → source map (auto-assembly)

Default chain: **`@creative-tim` + `@tailark` for structure → `@aceternity` / `@magicui` for hero & polish.**

| Slot | Reach for |
|---|---|
| navbar / footer | `@creative-tim` or `@tailark` |
| hero | `@aceternity` (glow/parallax) · `@magicui` hero-video overlay |
| logo cloud | `@tailark` · `@magicui` marquee |
| features / **bento** | **`@tailark` bento** (best free) · `@aceternity` · `@magicui` bento-grid |
| **how-it-works** | **`@tailark`** (only strong free source) |
| pricing / testimonials / faq | `@creative-tim` / `@tailark` |
| cta | `@creative-tim` / `@tailark` + `@magicui` accents |
| blog | `@creative-tim` Content UI |

### Distinctive accents (the wow-moment palette)

**Governing rule:** the core builds structure; accents add **exactly ONE memorable, lazy-hydrated, fallback-backed moment per page**. Never let an accent break static-first or the JS budget. WebGL/Canvas/GSAP accents ship **zero SEO value** + continuous main-thread cost → `client:visible`/`client:idle`, **below-the-fold or behind a static poster**, honor `prefers-reduced-motion`, and keep them off INP-critical pages.

**Registry accents** (in `components.json`): `@cult-ui` (tactile micro-physics — Dynamic Island, Dock), `@aliimam` (shader heroes + cheap CSS — Shine Border, Marquee), `@componentry` (kinetic set-pieces — Split-Flap, Orbit-Stack, Magnetic-Dock), `@watermelon` (premium house-style widgets).

**Per-project accents** (NOT in the shared toolkit — install per client site):
- **metal** — liquid-metal WebGL hero/CTA. `npx shadcn add https://cult-ui.com/r/metal-button.json` (Cult UI wraps `metal-fx`). One gated, pausable instance only.
- **balloons-js** — physics celebration. `npm install balloons-js`; fire on interaction (newsletter success, 404), island-wrapped so first paint pays nothing; strip its base64 font.
- **dotmatrix** — retro dot loaders (near-zero JS). `npx shadcn add @dotmatrix/<loader>` onto a *client* site. ⚠️ **Proprietary license — fine in client sites, but NEVER vendor into the shared/distributable toolkit.**
- **StyleUI** — taste reference only. Built on **Base UI (not Radix)** → don't adopt broadly or it fragments the shadcn/Radix default; extract a single hero if needed.

**License flags:** dotmatrix = **proprietary** (per-project only) · aliimam = verify in-repo LICENSE before commercial reliance · skiper-ui (dropped) required attribution.

### Paid upgrade (documented, not bought) — `@shadcnblocks` ⏳

The analysis flagged **`@shadcnblocks`** (~$299–399 one-time) as the standout paid option — the **only source of real multi-page _Astro_ templates** + ~1200 prop-driven blocks. Decision: **start free, buy later** when a client justifies the speed.

**License rule (critical to the business model):** paid registries forbid bundling their blocks into a redistributable / reusable template. So **keep the shared reusable template built on the MIT four only**. Pull `@shadcnblocks` (or any paid) blocks **per client project**, never baked into the distributable scaffold.

### Component catalog (living — update when you adopt one)

Adopted / vendored components (in `src/components/`): **none yet** (the template was cleaned). When you install one, log it here:

| Component | Source | Used in | JS? |
|---|---|---|---|
| _(none yet)_ | | | |

---

## 8. Tailwind via PostCSS

Tailwind v4 runs through **`@tailwindcss/postcss`** (`postcss.config.mjs`):

```js
export default { plugins: { "@tailwindcss/postcss": {} } }
```

**Do not** use `@tailwindcss/vite` — it crashes on Astro 6's Rolldown-Vite with `Missing field 'tsconfigPaths'`. If you see that error, the fix (PostCSS) is already applied; do not re-add the Vite plugin. `astro.config.mjs` therefore has **no** `vite.plugins` Tailwind entry.

---

## 9. Internationalization

- **Serbian is the primary / default locale** (local-first market; owner directive 2026-06-21). Astro native i18n in `astro.config.mjs`: `defaultLocale: "sr"`, `locales: ["sr", "en"]`, `routing: { prefixDefaultLocale: false }` → **SR at `/`, EN at `/en/`**. Serbian pages live at the root of `src/pages/`; English pages live under `src/pages/en/`.
- UI strings + the `hreflang` map live in `src/lib/i18n.ts`: `hreflang = { sr: "sr-Latn-RS", en: "en" }`, `defaultLang = "sr"`. **Page copy** lives in the CMS (`settings.json`) and content data files, with `sr`/`en` blocks (Serbian first).
- `BaseLayout.astro` (via `SeoHead`) emits **per-page reciprocal** hreflang (`sr-Latn-RS`, `en`, `x-default` pointing at the SR/default URL), sets per-page `<html lang>`, and maps `og:locale` (`sr → sr_RS`, else `en_US`). Pages read locale from `Astro.currentLocale`; internal links use `base = lang === "sr" ? "" : "/en"`. Use **ISO-15924 script subtags** (`sr-Latn-RS`, `sr-Cyrl-RS`); every page must self-reference and list all variants.
- **Copy conventions:** write Serbian-first, then English. **Never use the em dash (`—`)** in copy, UI, or content (owner directive 2026-06-21). Use commas, colons, parentheses, or a spaced hyphen ( - ) instead.

### Recipe — add a locale (worked example: `sr-Cyrl-RS`)

1. **`src/lib/i18n.ts`** — extend the three maps:
   ```ts
   export const languages = { en: "English", sr: "Srpski", "sr-cyrl": "Српски" } as const
   export const hreflang = { en: "en", sr: "sr-Latn-RS", "sr-cyrl": "sr-Cyrl-RS" }
   export const ui = { en: {...}, sr: {...}, "sr-cyrl": { "hero.title": "Дизајн без граница", /* ... */ } }
   ```
2. **`astro.config.mjs`** — add to `locales` and the sitemap map:
   ```js
   i18n: { defaultLocale: "sr", locales: ["sr", "en", "sr-cyrl"], routing: { prefixDefaultLocale: false } }
   sitemap({ i18n: { defaultLocale: "sr", locales: { sr: "sr-Latn-RS", en: "en", "sr-cyrl": "sr-Cyrl-RS" } } })
   ```
3. **`src/layouts/BaseLayout.astro`** — add the hreflang link:
   ```astro
   <link rel="alternate" hreflang="sr-Cyrl-RS" href={new URL("/sr-cyrl/", siteConfig.url).href} />
   ```
4. **`src/pages/sr-cyrl/index.astro`** — copy `sr/index.astro`, point at the new locale block.
5. **CMS** — add an `sr-cyrl` field group wherever `en`/`sr` exist (§10).
6. **Fonts** — ensure the self-hosted subset includes the Cyrillic range. Add a visible Latinica/Ћирилица switcher.

URL scheme: `/sr-cyrl/` (lowercase path; the `hreflang` value is the canonical `sr-Cyrl-RS`).

---

## 10. Content and Outline CMS

A $0, no-server, git-based CMS (**Sveltia**, a Decap-compatible successor). Clients edit at `/admin`; saving commits content + photos to the site's repo → CI rebuilds → deploys. Full guide: `docs/CMS.md`.

### Data flow (field → file → type → consumer)

| CMS field (`config.yml`) | File path | Zod type (`content.config.ts`) | Consumed by |
|---|---|---|---|
| `site → settings → hero.en.title` | `src/content/settings.json` | (imported JSON, not a collection) | ⏳ a hero section you build (§7) |
| `site → settings → business.email` | `src/content/settings.json` | — | ⏳ `LocalBusinessSchema` (§11) |
| `services → en.title` | `src/content/services/<slug>.json` | `services` collection (`en: { title, description }`) | ⏳ a Services section via `getCollection("services")` |

`settings.json` is imported directly (`import settings from "../content/settings.json"`); the **`services`** folder is a real Astro content collection (glob loader + zod schema in `content.config.ts`, which imports `z` from `astro:schema`).

`config.yml` highlights: backend `github` (placeholders for `repo` + OAuth `base_url`), `local_backend: true`, `media_folder: public/uploads`, collections = `site` (a non-deletable `files` collection holding `settings`) + `services` (a create-enabled folder collection).

### Test locally (no GitHub)

```bash
npx decap-server      # terminal 1 — local CMS proxy on :8081
npm run dev           # terminal 2 — Astro on :4321
# open http://localhost:4321/admin → edit a field → Save (writes settings.json; build a section to render it)
```

### Production (per client) + the one-time OAuth worker

1. Push the client site to a GitHub repo (public = free unlimited CI).
2. In `public/admin/config.yml` set `backend.repo: outline-rs/<client>` and `backend.base_url: https://<your-worker>.workers.dev`.
3. **Once for the whole agency:** deploy the free `sveltia-cms-auth` Cloudflare Worker, register one GitHub OAuth app, set the worker's `ALLOWED_DOMAINS` to `*.outline.rs`. Every client site shares it.

### Recipe — add a section (worked example: Testimonials)

1. **Component** `src/components/sections/Testimonials.astro` — prop-driven (`items`, `lang`, `heading`), static.
2. **Schema** in `src/content.config.ts`:
   ```ts
   const testimonials = defineCollection({
     loader: glob({ pattern: "**/*.json", base: "./src/content/testimonials" }),
     schema: z.object({ order: z.number().default(0), author: z.string(),
       en: z.object({ quote: z.string() }), sr: z.object({ quote: z.string() }) }),
   })
   export const collections = { services, testimonials }
   ```
3. **CMS collection** in `public/admin/config.yml` (mirror the schema, `format: json`, `create: true`, en/sr object fields).
4. **Content** `src/content/testimonials/*.json` (one file per testimonial).
5. **Wire it** on the page: `const testimonials = await getCollection("testimonials")` → `<Testimonials items={testimonials} lang="en" heading="What clients say" />`.

Rule: editable copy must exist in **all three** places — component prop, zod schema, CMS field.

---

## 11. SEO GEO and AEO playbook

This is the product. Everything below must be in the **served HTML**.

### The rendering gate

Static HTML only. **Never** inject JSON-LD or copy via client JS. Verify with the [acceptance test](#3-architecture-and-rendering-model).

### JSON-LD `@graph` (worked example)

One `<script type="application/ld+json">` per page in `<head>`, nodes cross-linked by `@id`:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://client.rs/#organization",
      "name": "Client", "url": "https://client.rs", "logo": "https://client.rs/logo.svg",
      "sameAs": ["https://www.google.com/maps/...", "https://instagram.com/client"] },
    { "@type": "Dentist", "@id": "https://client.rs/#localbusiness",
      "name": "Client Dental", "url": "https://client.rs",
      "telephone": "+381111234567", "priceRange": "$$",
      "address": { "@type": "PostalAddress", "streetAddress": "Knez Mihailova 1",
        "addressLocality": "Beograd", "postalCode": "11000", "addressCountry": "RS" },
      "geo": { "@type": "GeoCoordinates", "latitude": 44.81736, "longitude": 20.45611 },
      "openingHoursSpecification": [{ "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
        "opens": "09:00", "closes": "17:00" }],
      "parentOrganization": { "@id": "https://client.rs/#organization" } },
    { "@type": "Service", "@id": "https://client.rs/#service-implants",
      "name": "Dental implants", "areaServed": "Beograd",
      "provider": { "@id": "https://client.rs/#localbusiness" } },
    { "@type": "BreadcrumbList", "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://client.rs/" }
    ] }
  ]
}
```

Required: `LocalBusiness` (use the specific subtype — `Dentist`, `Restaurant`, …) with `addressCountry: "RS"`, `geo` to ≥5 decimals, `telephone` in E.164 (`+381…`), `openingHoursSpecification`. This drives "near me" AI citations + the local pack.

**No fixed address?** (freelancer / online-only client) — use `Organization` instead of `LocalBusiness`, with `areaServed` in place of `address`/`geo`. Never fabricate a street address.

### Reference components ⏳ (build into `src/components/seo/` + `src/lib/schema.ts`)

```ts
// src/lib/schema.ts — pure builders, fed by siteConfig
import { siteConfig as s } from "@/data/site.config"
const base = s.url
export const organization = () => ({ "@type": "Organization", "@id": `${base}/#organization`,
  name: s.name, url: base, logo: `${base}/logo.svg`, sameAs: s.business.sameAs })
export const localBusiness = (type = "LocalBusiness") => ({ "@type": type, "@id": `${base}/#localbusiness`,
  name: s.business.legalName || s.name, url: base, telephone: s.business.telephone, email: s.business.email,
  address: { "@type": "PostalAddress", streetAddress: s.business.address.street,
    addressLocality: s.business.address.locality, addressRegion: s.business.address.region,
    postalCode: s.business.address.postalCode, addressCountry: s.business.address.country },
  ...(s.business.geo.latitude && { geo: { "@type": "GeoCoordinates",
    latitude: s.business.geo.latitude, longitude: s.business.geo.longitude } }),
  parentOrganization: { "@id": `${base}/#organization` } })
```

```astro
---
// src/components/seo/JsonLdGraph.astro
interface Props { graph: Record<string, unknown>[] }
const { graph } = Astro.props
---
<script type="application/ld+json" is:inline set:html={JSON.stringify({ "@context": "https://schema.org", "@graph": graph })} />
```

`SeoHead.astro` consolidates the `<head>` meta already in `BaseLayout` (title, description, canonical, hreflang, OG, twitter). `LocalBusinessSchema` / `FaqSchema` / `ArticleSchema` are thin wrappers that build a node and hand it to `JsonLdGraph`.

### Answer-first content (AEO)

- Each **H2 = a real user question** ("Koliko košta implant u Beogradu?").
- The **first 40–60 words** under it = a complete, self-contained answer with **no pronouns** referring to earlier sections (survives passage-level extraction).
- Short paragraphs, lists/tables, exact numbers, stats < 18 months old.

### E-E-A-T (a citation gatekeeper)

Visible author byline + `Person` schema with `sameAs` (LinkedIn/Wikidata), and a visible "Last updated" date flowing into `dateModified`. If the client has no named expert, default the author to the verified **Organization** (with `sameAs`) — **never blank**.

### Meta + robots

- Unique `<title>` (~30–65 chars) + description per page; exactly one H1; self-referencing absolute canonical (strip UTM).
- OG image **JPG/PNG 1200×630**; `og:locale` per locale; `twitter:card: summary_large_image`.
- `public/robots.txt` ✅ already **allows** Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, ClaudeBot, Claude-SearchBot, Claude-User, Google-Extended, Applebot-Extended, and references the sitemap. **Blocking these = no AI citations.**

### llms.txt and FAQ — calibrate the hype

- **`llms.txt` ⏳** — ship an auto-generated one as B2A (agent) infrastructure, but **do not rely on it**: Google has said it won't support it and the major crawlers skip it and read HTML directly (§21).
- **`FAQPage`** — Google retired FAQ rich results (2026-05-07). Keep emitting the schema as cheap insurance, but the real win is the **visible** answer-first Q&A. Do not market FAQ schema as a primary citation driver.

---

## 12. Performance and Core Web Vitals

- **Images** — `astro:assets`:
  ```astro
  import { Image } from "astro:assets"
  import hero from "@/assets/hero.jpg"
  <Image src={hero} alt="..." width={1280} height={720} formats={["avif","webp"]}
         loading="eager" fetchpriority="high" />   <!-- LCP image ONLY -->
  ```
  Exactly **one** eager `fetchpriority="high"` image per page (the LCP); **never lazy-load the LCP image**. Everything else `loading="lazy"`. Always set width/height (prevents CLS).
- **Fonts** — self-host (`@fontsource`), `font-display: swap`, subset to needed ranges (Latin-Ext + Cyrillic for SR).
- **JS budget** — the motion-heavy registries reintroduce React (~45 KB gz) + motion (~30–50 KB gz) per island; **INP**, not LCP, is where they fail. Keep hydrated JS **≤ ~70 KB gz/page**. Prefer CSS + Astro **view transitions** for decoration; reserve `motion` for genuinely interactive components; consolidate into single islands so React/motion load once.
- ⏳ **CI guard** — add a `size-limit` (or Lighthouse-CI) check that fails the build when per-page hydrated JS exceeds the budget.

---

## 13. Forms ⏳

Static site, no backend → **Web3Forms** (free 250/mo, unlimited forms + domains, no account; Pro $5/mo adds storage/dashboard).

```html
<form action="https://api.web3forms.com/submit" method="POST">
  <input type="hidden" name="access_key" value="YOUR-ACCESS-KEY" />
  <input type="hidden" name="subject" value="New lead — client.rs" />
  <!-- honeypot: bots fill this, humans don't -->
  <input type="checkbox" name="botcheck" class="hidden" style="display:none" tabindex="-1" autocomplete="off" />
  <input type="text" name="name" required />
  <input type="email" name="email" required />
  <textarea name="message" required></textarea>
  <button type="submit">Send</button>
</form>
```

- **Spam:** honeypot on every form; add **Cloudflare Turnstile** (invisible, free, GDPR-friendly) on real lead-gen forms.
- **Fallback** (privacy-strict / no third party): a cPanel **PHPMailer-over-SMTP** script (not raw `mail()`) with SPF/DKIM/DMARC.
- The access key is per-client; submissions email straight to the client.

---

## 14. Analytics and consent ⏳

Default to **Cloudflare Web Analytics** — $0, no server, cookieless, one beacon snippet → **no cookie banner required**:

```html
<script defer src="https://static.cloudflareinsights.com/beacon.min.js"
        data-cf-beacon='{"token":"YOUR-TOKEN"}'></script>
```

Alternative: **self-hosted GoatCounter** (one always-free Oracle VM serves the fleet; you own the data). Both are cookieless and store no PII, so under Serbia's ZZPL/GDPR you only need a privacy-policy line.

**Consent rule:** the moment a client adds GA4 / Meta Pixel / YouTube / Google Maps embeds, those are non-essential → **block until prior opt-in**, granular categories, reject as easy as accept. Ship a Privacy Policy + Cookie Policy (Politika privatnosti / Politika kolačića). Defaulting to cookieless avoids the banner entirely for most sites.

---

## 15. Deploy to cPanel ⏳

GitHub Actions builds on the runner (Node never touches the host) and pushes `dist/` to `public_html`.

### `.github/workflows/deploy.yml`

```yaml
name: build-and-deploy
on:
  push: { branches: [main] }                      # dev + git-CMS publishes
  repository_dispatch: { types: [cms-publish] }    # API-CMS publish webhook
  workflow_dispatch: {}                            # manual button
concurrency: { group: deploy-${{ github.ref }}, cancel-in-progress: true }
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run build                          # -> ./dist
      # PREFERRED: rsync over SSH (cPanel SSH port is often 21098, not 22)
      - uses: Burnett01/rsync-deployments@7.0.1
        with:
          switches: -avzr --delete
          path: dist/
          remote_path: ~/public_html/
          remote_host: ${{ secrets.SSH_HOST }}
          remote_port: ${{ secrets.SSH_PORT }}      # e.g. 21098
          remote_user: ${{ secrets.SSH_USER }}
          remote_key:  ${{ secrets.SSH_KEY }}
      # post-deploy health check — fail loudly if the site didn't update
      - run: |
          curl -fsS https://client.rs/ | grep -q "Outline" || (echo "homepage sentinel missing" && exit 1)
          curl -fsS -o /dev/null -w "%{http_code}" https://client.rs/sr/ | grep -q 200
```

**FTPS fallback** (hosts without SSH) — `SamKirkland/FTP-Deploy-Action@v4.4.0`, `protocol: ftps`, `local-dir: ./dist/`, `server-dir: public_html/` (trailing slashes required), `state-name` for delta sync, and a `nick-fields/retry` wrapper with `timeout ≥ 120000ms` (the FTP control socket is the #1 flaky link — §17).

**CI cost:** use **public repos** for unlimited free minutes; cache `node_modules` + Astro/Sharp image output; the `concurrency` block debounces rapid CMS publishes.

### `public/.htaccess` (copied to `dist/` root)

```apache
# Force HTTPS + non-www (one 301)
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} off
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  RewriteCond %{HTTP_HOST} ^www\.(.+)$ [NC]
  RewriteRule ^ https://%1%{REQUEST_URI} [L,R=301]
</IfModule>

ErrorDocument 404 /404.html

# Compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml
</IfModule>
<IfModule mod_brotli.c>
  AddOutputFilterByType BROTLI_COMPRESS text/html text/css application/javascript
</IfModule>

# Caching: hashed assets immutable, HTML revalidate
<IfModule mod_headers.c>
  Header set Cache-Control "public, max-age=31536000, immutable" "expr=%{REQUEST_URI} =~ m#\.[a-f0-9]{8,}\.(js|css|woff2|avif|webp|png|jpg|svg)$#"
  Header set Cache-Control "public, no-cache, must-revalidate" "expr=%{REQUEST_URI} =~ m#\.html$#"
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"   # add 'preload' only once stable
  Header set Content-Security-Policy "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://api.web3forms.com https://static.cloudflareinsights.com; script-src 'self' https://static.cloudflareinsights.com"
</IfModule>
```

**Notes:** wrap every block in `<IfModule>` (some cPanel hosts run LiteSpeed / disable modules — directives silently void otherwise). cPanel AutoSSL (Let's Encrypt) gives free HTTPS; keep renewals healthy or HSTS hard-fails. Test CSP in `Content-Security-Policy-Report-Only` first. shadcn/Tailwind need `style-src 'unsafe-inline'`.

---

## 16. Free-first cost model

**$0 baseline:** Astro + shadcn + registries (free), **Sveltia** (free, git-based, default CMS), **public-repo CI** (free), **Cloudflare Web Analytics** (free), **Web3Forms** free tier. Client pays only cPanel + domain.

Honest fleet cost at **~30 sites** (the optimistic "$0" was corrected by the adversarial review — §17):

| Item | Cost/mo | Note |
|---|---|---|
| CMS (Sveltia) | $0 | git-based; one shared OAuth worker |
| Cloudflare Worker (OAuth) | $0 | within free tier |
| GitHub Actions | $0–30 | $0 on public repos; private = 2000 min/mo per **account** then $0.008/min |
| Web3Forms | $0–25 | free tier; Pro $5/mo per lead-gen client |
| Analytics | $0–5 | Cloudflare free, or one ~$5 VPS for self-hosted GoatCounter |
| **Total** | **~$0–60** | **≈ $0–2 per site**; client pays hosting + domain |

Sanity (optional upgrade for image-heavy clients) is per-project free but caps at ~2 editors + 10 GB/mo — bill the upgrade to that client.

---

## 17. Reliability and risk register

From the adversarial review of the architecture — known failure modes + required mitigations:

| # | Risk | Sev | Mitigation |
|---|---|---|---|
| 1 | **FTP deploy flakiness** (control-socket timeout, full re-uploads, silent red builds) | blocker | Default to **rsync-over-SSH**; FTPS only with retry + ≥120s timeout; **post-deploy curl 200 + sentinel** check that fails loudly. |
| 2 | **CI cost at volume** (2000 free min/mo per *account*, not repo) | blocker | **Public repos** = unlimited; cache deps + image output; debounce via `concurrency`. Budget ~$10–30/mo at 30 private sites. |
| 3 | **Sanity free-tier limits** (2 editors, 10 GB/mo; image CDN counts against it) | major | Sveltia is the default; if Sanity, pull images at **build time** to serve from cPanel; use the agency admin seat for support. |
| 4 | **FAQPage overstated** (rich results retired 2026-05-07) | major | Keep schema as insurance; lead with **visible** answer-first Q&A. |
| 5 | **INP from motion islands** (React+motion per island) | major | CI JS budget (~70 KB gz); CSS/view-transitions for decoration; consolidate islands. |
| 6 | **CMS rebuild latency** (5–8 min worst case, no feedback) | minor | Surface build status (badge/widget); cache images; under-promise; absorb compute into the retainer. |
| 7 | **Bus-factor deps** (Sveltia pre-GA, FTP action single-maintainer, live registries) | minor | Pin versions; **vendor** registry components; keep Decap as a drop-in CMS fallback; rsync removes FTP as a single point. |
| 8 | **Secrets at fleet scale** (no rotation/blast-radius story) | minor | Org-level secrets for shared values, per-repo only for FTP/SSH; tightly scope the worker PAT; script provisioning with `gh secret set`; document rotation. |

---

## 18. New-client workflow

1. **Copy** this template folder → `client-name/`; `npm install`.
2. **Rebrand** — swap the `:root` OKLCH tokens in `src/styles/global.css` (tweakcn) + drop in `public/logo.svg`.
3. **Identity** — set `site` in `astro.config.mjs` and `siteConfig.url`/business NAP in `src/data/site.config.ts` to the client domain.
4. **Content** — fill `src/content/settings.json` (brand, NAP, hero EN+SR; starts blank) + add services via `/admin` or `src/content/services/*.json`.
5. **Sections** — `src/components/sections/` starts empty; build/import sections (registries-first §7; patch `next/link`) and wire them into the pages.
6. **SEO** — fill `LocalBusiness` data (§11), write answer-first copy, set per-page titles/descriptions, emit the JSON-LD graph.
7. **CMS** — point `public/admin/config.yml` `backend.repo` + `base_url` at the client repo + shared OAuth worker.
8. **Deploy** — push to a (public) GitHub repo, add SSH/FTP secrets, ship `.github/workflows/deploy.yml` + `public/.htaccess`.
9. **Verify** — `npm run build` → view-source has content + JSON-LD; `npm run check` clean; run the [acceptance test](#3-architecture-and-rendering-model); Lighthouse SEO 100.

---

## 19. Commands

```bash
npm run dev        # Astro dev server (localhost:4321)
npm run build      # static build -> dist/
npm run preview    # preview the build
npm run check      # astro check (typecheck .astro + content schemas)
npx decap-server   # local CMS proxy (run alongside dev, then open /admin)
npx shadcn add @ns/name   # install a registry component
```

---

## 20. Status and roadmap

**✅ Blank template (ready to clone):** Astro static · EN/SR **blank starter** pages · `BaseLayout` (canonical/hreflang/OG) · content schema (zod) + **Outline CMS** (Sveltia, `/admin`) · `robots.txt` (placeholder domain) · sitemap · 0 vulnerabilities · the full toolkit (8 registries + 33 skills + impeccable hook) · this handbook. **Brand-neutral** — example sections/content stripped out; clone → build the real site per client.

**⏳ To build (specs in this doc):**
- SEO kit — `src/lib/schema.ts` + `src/components/seo/{SeoHead,JsonLdGraph,LocalBusinessSchema,FaqSchema,ArticleSchema}.astro` (§11)
- Sections — Navbar, Footer, Pricing, Testimonials, Contact form (§10 recipe, §13)
- `public/.htaccess` + `.github/workflows/deploy.yml` (§15)
- Analytics beacon + monthly-report hook (§14)
- `public/llms.txt` generator (§11)
- CI JS-budget guard (§12)
- `@outline` private shared registry — fleet updates (§1, §7)

---

## 21. References

**Astro / shadcn foundation**
- https://ui.shadcn.com/docs/installation/astro · https://ui.shadcn.com/docs/tailwind-v4

**GEO / AEO (AI crawlers don't run JS; schema; llms.txt)**
- https://www.anagram.ai/blog/ai-crawlers-explained-gptbot-claudebot-perplexitybot-and-how-to-let-them-in-2026/
- https://alicelabs.ai/en/insights/ai-crawler-management · https://nohacks.co/blog/ai-user-agents-landscape-2026/
- https://schema.org/LocalBusiness · https://www.demandlocal.com/blog/schema-markup-geo-infrastructure/
- https://limy.ai/blog/llms.txt-in-2026-the-full-guide/ · https://www.enrichlabs.ai/blog/generative-engine-optimization-geo-complete-guide-2026/

**CMS (Sveltia / Decap)**
- https://github.com/sveltia/sveltia-cms · https://sveltiacms.app/en/docs/successor-to-netlify-cms

**cPanel deploy (Actions / rsync / FTP)**
- https://github.com/SamKirkland/web-deploy · https://github.com/SamKirkland/FTP-Deploy-Action
- https://dohost.us/index.php/2026/03/24/using-github-actions-to-deploy-your-static-site-via-ssh/

**Core Web Vitals / i18n**
- https://www.sitepoint.com/image-optimization-for-core-web-vitals-in-2026-what-actually-moves-the-needle/
- https://eastondev.com/blog/en/posts/dev/20251203-astro-image-optimization-guide/
- https://edgekits.dev/en/blog/astro-i18n-complete-guide-2026/ · https://www.nenad.blog/hreflang.html

**Forms / analytics / agency DX**
- Web3Forms, Cloudflare Web Analytics, GoatCounter (self-host), tweakcn — see §13/§14/§6.

---

## 22. Maintaining this handbook

**This file is the source of truth — keep it current.** When you (Claude) install or remove a dependency, component, registry, or MCP server — or notice that `package.json`, `components.json`, or `.mcp.json` has drifted — update this handbook **in the same pass**, where relevant:

- **§2 stack table** — add/adjust the technology + exact version; keep the `overrides` block accurate.
- **§7 registries + component catalog** — a new registry → add it to the table + discovery list; an adopted component → log it in the catalog.
- **§20 status** — reflect what is now built vs ⏳.
- **§23** — a new skill / plugin / MCP → note when/how to use it for quality.

Only document what is actually true (mark not-yet-wired artifacts ⏳). _Owner directive 2026-06-21: "from now on, if I install anything new, add it to the .md if necessary."_

---

## 23. Skills, plugins and MCPs (quality use)

**Governing line:** these inform *taste and process* — they do **not** override the architecture. Every skill's output still obeys **static-first · ~70 KB JS budget (§12) · SEO/JSON-LD (§11) · registries-first (§7)**. Taste skills are framework-agnostic, so their output still becomes Astro islands.

### Build-flow — which tool at each step of a client site

1. **Brief → design context.** Run `/impeccable init` (per client) to set the design profile. Pick the brand's aesthetic skill: `minimalist-ui` (safest for perf — flat, no heavy shadows), `high-end-visual-design` (premium default), or `industrial-brutalist-ui` (bold/editorial). Or `design-taste-frontend` to infer a non-templated direction from the brief. `brandkit` → identity boards / logo.
2. **Reference imagery (optional).** `imagegen-frontend-web` generates per-section comps → `image-to-code` to match them in the build.
3. **Assemble (registries-first, §7).** `magic` MCP / registry indexes to find blocks → `shadcn` MCP + CLI to install → patch for Astro (`next/link` → `<a>`). The **`astro`** skill covers islands / content-layer / routing patterns. Fill sections with **answer-first AEO copy** (§11) via **`copywriting`** + **`ai-seo`**; **`programmatic-seo`** for scaled location/service pages (the volume model).
4. **Polish.** Hold to `high-end-visual-design` standards. The **impeccable hook runs automatically on every Edit/Write** (anti-slop linter) — act on its reminders.
5. **Motion.** GSAP skills (`gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-react`) — **but only ONE lazy-hydrated accent per page** (§7 accents + §12 budget). Always pair with **`gsap-performance`**.
6. **Verify (quality gate).** `npm run build` + `npm run check`, then run the quality skills: **`seo`** (§11 meta/schema), **`core-web-vitals`** + **`performance`** (§12 LCP/INP/CLS), **`accessibility`** (WCAG 2.2) — or **`web-quality-audit`** as the umbrella. Then the `verify` skill (run the app, observe). `redesign-existing-projects` for upgrading an existing site.
7. **Stuck / "is there a skill for X?"** → `find-skills`. Exhaustive/long generations → `full-output-enforcement`. Multi-source research → `firecrawl` or the `deep-research` skill. Non-trivial design/build decisions → `superpowers` (brainstorming).

### What each is + when

| Tool | What | When / caveat |
|---|---|---|
| `design-taste-frontend` | anti-slop frontend direction | new page/site direction |
| `high-end-visual-design` | "expensive" agency standards | the default polish bar |
| `minimalist-ui` | flat editorial, no gradients/heavy shadow | **perf-safest** aesthetic |
| `industrial-brutalist-ui` | raw Swiss/terminal, type contrast | bold brands; watch "degradation" effects |
| `gpt-taste` | GSAP-heavy, "perpetual micro-motion" | ⚠️ **fights the JS budget/SEO** — only for a deliberate heavy-motion page |
| `brandkit` | brand boards / logo systems | per-client identity |
| `impeccable` (+ hook) | design linter, auto-runs on edits | always-on; act on its nudges |
| `redesign-existing-projects` | audit + upgrade an existing site | client redesigns |
| `image-to-code` · `imagegen-frontend-web/mobile` | comps → code / design refs | visual-heavy sections |
| GSAP family (×8) | advanced motion | one lazy accent only; `gsap-performance` always |
| `find-skills` | discover the right skill | when unsure which to use |
| `full-output-enforcement` | bans truncation / placeholders | big code generations |
| `magic` MCP | natural-language component search | finding UI to reuse (§7) |
| `shadcn` MCP + CLI | install registry components | assembling from the toolkit |
| `firecrawl` | JS-rendered web scrape/crawl | research / extracting site data |
| `superpowers` | brainstorming → spec → plan | non-trivial design/build decisions |
| `seo` (Addy/web-quality) | meta, structured data, sitemap | the §11 SEO gate |
| `core-web-vitals` · `performance` | LCP/INP/CLS + speed audits | §12 gate; pairs with the JS budget |
| `accessibility` | WCAG 2.2 audit | a11y pass before ship |
| `web-quality-audit` · `best-practices` | umbrella Lighthouse-style audit + security/code-quality | final pre-ship review |
| `astro` | Astro framework best practices | islands, content layer, routing |
| `copywriting` | conversion / marketing copy | filling sections; AEO answer-first text (§11) |
| `ai-seo` | GEO/AEO content tactics | being cited by AI answer engines (§11) |
| `programmatic-seo` | scaled page generation | many location/service pages (volume model) |
