// Lightweight i18n following Astro's recommended recipe.
// Default locale (sr) is served at "/", additional locales are path-prefixed ("/en/").
// Add a locale by extending `languages` + `ui` and adding a route folder. See CLAUDE.md §9.

export const languages = {
  sr: "Srpski",
  en: "English",
} as const

export type Lang = keyof typeof languages

// Serbian is the primary / default locale → served at "/"; English at "/en/".
export const defaultLang: Lang = "sr"

// Locale order for hreflang emission (default first).
export const localeOrder: Lang[] = ["sr", "en"]

// hreflang values per locale (script-aware for Serbian).
export const hreflang: Record<Lang, string> = {
  sr: "sr-Latn-RS",
  en: "en",
}

// og:locale values per locale.
export const ogLocale: Record<Lang, string> = {
  sr: "sr_RS",
  en: "en_US",
}

// Structural / navigation / chrome UI strings only (flat dotted keys → string).
// Page marketing copy lives in the CMS (src/content/settings.json) and content
// collections. Keep EN and SR key sets identical so `t()` stays well-typed.
export const ui = {
  en: {
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.work": "Work",
    "nav.about": "About",
    "nav.insights": "Insights",
    "nav.contact": "Contact",
    "cta.primary": "Get a free consultation",
    "cta.secondary": "See what we do",
    "cta.contact": "Contact us",
    "lang.switchTo": "Srpski",
    "breadcrumb.home": "Home",
    "footer.madeIn": "Belgrade, Serbia, working worldwide",
    "footer.rights": "All rights reserved.",
    "footer.services": "Services",
    "footer.company": "Company",
    "footer.legal": "Legal",
    "form.name": "Your name",
    "form.email": "Email",
    "form.message": "How can we help?",
    "form.send": "Send",
    "form.sending": "Sending…",
    "form.success": "Thanks, we'll be in touch shortly.",
    "form.error": "Something went wrong. Please try again or email us.",
    "work.empty": "Selected work is on the way, we're building for our first partners now.",
    "outflow.cta": "Get outflow cards",
  },
  sr: {
    "nav.home": "Početna",
    "nav.services": "Usluge",
    "nav.work": "Radovi",
    "nav.about": "O nama",
    "nav.insights": "Blog",
    "nav.contact": "Kontakt",
    "cta.primary": "Zakažite besplatne konsultacije",
    "cta.secondary": "Pogledajte šta radimo",
    "cta.contact": "Kontaktirajte nas",
    "lang.switchTo": "English",
    "breadcrumb.home": "Početna",
    "footer.madeIn": "Beograd, Srbija, radimo širom sveta",
    "footer.rights": "Sva prava zadržana.",
    "footer.services": "Usluge",
    "footer.company": "Kompanija",
    "footer.legal": "Pravno",
    "form.name": "Vaše ime",
    "form.email": "Email",
    "form.message": "Kako možemo da pomognemo?",
    "form.send": "Pošalji",
    "form.sending": "Slanje…",
    "form.success": "Hvala, javljamo se uskoro.",
    "form.error": "Došlo je do greške. Pokušajte ponovo ili nam pišite.",
    "work.empty": "Radovi su na putu, trenutno gradimo za naše prve partnere.",
    "outflow.cta": "Naručite outflow kartice",
  },
} as const

export type UiKey = keyof (typeof ui)[typeof defaultLang]

export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split("/")
  if (seg in languages) return seg as Lang
  return defaultLang
}

export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    const dict = ui[lang] as Record<string, string>
    return dict[key] ?? (ui[defaultLang] as Record<string, string>)[key]
  }
}

// ── Routing helpers ────────────────────────────────────────────────────────
// The default locale (sr) is served at "/", every other locale at "/<lang>/...".
// These helpers compute the matching sibling route across locales, used by the
// language switcher AND by per-page reciprocal hreflang in SeoHead.

/** Strip a leading non-default locale segment, returning the language-neutral path. */
export function stripLocaleFromPath(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean)
  if (segments.length && segments[0] in languages && segments[0] !== defaultLang) {
    segments.shift()
  }
  const rest = segments.join("/")
  return rest ? `/${rest}/` : "/"
}

/** Prefix a language-neutral path with the locale (no prefix for the default locale). */
export function localizePath(path: string, lang: Lang): string {
  const neutral = path.startsWith("/") ? path : `/${path}`
  if (lang === defaultLang) return neutral
  return neutral === "/" ? `/${lang}/` : `/${lang}${neutral}`
}

/** Given the current URL, return the sibling path in `targetLang`. */
export function getRouteAlternate(url: URL, targetLang: Lang): string {
  return localizePath(stripLocaleFromPath(url.pathname), targetLang)
}
