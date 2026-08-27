# Outline.rs — Product & Brand

## What this is
The flagship marketing site for **Outline.rs**, a Belgrade web + SEO/AEO studio.
Register: **brand** — design IS the product; the site is the agency's main proof and
lead engine. Bilingual: EN at `/`, SR at `/sr/`.

## Who it's for
Two audiences, equally: local Serbian SMBs and international clients. The visual
language reads premium to both; copy localizes.

## The job
One site, three jobs: (1) rank on Google + get cited by AI engines, (2) be its own
craft proof, (3) generate leads — via a **privacy-first contact form only**, no
personal phone/email/founder data published.

## Brand voice (three words)
**Structural · human · current.** A precise instrument that is also a steady hand —
"your personal anchor in the age of AI." Name pun: Outline (gives shape) ↔ oslonac
(support / pillar).

## Color strategy — Committed
The identity is the logo's **indigo → magenta gradient** (indigo `#262A7C` →
magenta `#A52D8C`; OKLCH tokens in `src/styles/global.css`). It carries the brand:
logo, hero mesh, CTAs, numbered markers, and 1–2 brand-drenched sections. Ink is a
deep indigo-navy, never pure black. This is not a timid neutral landing page.

## Type
- Display: **Bricolage Grotesque** (characterful contemporary grotesque).
- Body/UI: **Hanken Grotesk** (clean; latin-ext + cyrillic for Serbian).
- Self-hosted via `@fontsource`. Inter rejected (training-data default → reads AI).

## Motion
Orchestrated **GSAP**: a hero entrance choreography + a hero-mesh parallax + *varied*
scroll reveals (never one uniform fade per section). Content is fully visible without
JS (`.js`-gated start states); honors `prefers-reduced-motion`.

## Anti-slop commitments (do NOT reintroduce)
- No gradient text (`background-clip:text`).
- No uppercase tracked eyebrow above every section.
- No identical icon-card grids.
- No big-number "hero metric" template.
- Asymmetric, varied compositions; one dominant idea per fold; brand-drenched moments.
