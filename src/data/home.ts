// Bilingual homepage marketing copy. Kept here (typed, EN+SR parity) for the
// launch build; the hero lives in the CMS (settings.json) and this can migrate
// to a CMS collection later. Answer-first phrasing in the "get found" section
// feeds AEO (CLAUDE.md §11).
import type { Lang } from "@/lib/i18n"

export interface Pillar {
  label: string
  text: string
}
export interface ServiceItem {
  name: string
  blurb: string
  /** outflow sub-brand card gets a distinct accent. */
  outflow?: boolean
}
export interface Metric {
  value: string
  label: string
}
export interface Step {
  title: string
  text: string
}

export interface HomeCopy {
  pillars: Pillar[]
  services: { eyebrow: string; heading: string; sub: string; items: ServiceItem[]; cta: string }
  getFound: { eyebrow: string; question: string; answer: string; points: string[] }
  proof: { eyebrow: string; heading: string; sub: string; metrics: Metric[] }
  process: { eyebrow: string; heading: string; steps: Step[] }
  work: { eyebrow: string; heading: string; sub: string; cta: string }
  contact: { eyebrow: string; heading: string; sub: string }
}

export const home: Record<Lang, HomeCopy> = {
  en: {
    pillars: [
      { label: "Found", text: "Rank on Google and get cited by AI answer engines." },
      { label: "Crafted", text: "Sites fast and beautiful enough to be the proof themselves." },
      { label: "Booked", text: "Every page built to turn visitors into clients." },
    ],
    services: {
      eyebrow: "What we do",
      heading: "One studio for your whole online presence.",
      sub: "From the website to the reviews, built to be found, trusted, and booked.",
      items: [
        {
          name: "Web design & development",
          blurb:
            "Fast, beautiful, conversion-built websites, engineered to load instantly and rank from day one.",
        },
        {
          name: "SEO · AEO · GEO",
          blurb:
            "Get found on Google and cited by ChatGPT, Perplexity and AI Overviews, the search that's already arriving.",
        },
        {
          name: "Digital marketing",
          blurb:
            "Paid and social campaigns that bring the right people to your door, month after month.",
        },
        {
          name: "Video production",
          blurb:
            "Scroll-stopping reels and brand films that make your business impossible to ignore.",
        },
        {
          name: "outflow, NFC review cards",
          blurb:
            "Branded tap-to-review cards that turn happy customers into 5-star Google reviews on the spot.",
          outflow: true,
        },
      ],
      cta: "Talk to us",
    },
    getFound: {
      eyebrow: "The AI-search shift",
      question: "How do you get a business found by AI like ChatGPT and Google AI Overviews?",
      answer:
        "AI answer engines read clean, structured HTML, not JavaScript. Outline.rs builds every page as real, pre-rendered content with schema markup and clear, answer-first writing, so search engines and AI assistants can quote your business directly. The result is visibility in Google's classic results and in AI-generated answers alike.",
      points: [
        "Real pre-rendered HTML, no JavaScript walls AI crawlers can't read.",
        "Structured data (schema.org) that tells engines exactly who you are.",
        "Answer-first content written to be quoted, not just ranked.",
      ],
    },
    proof: {
      eyebrow: "Proof, not promises",
      heading: "This website is our portfolio.",
      sub: "We're a new studio, so instead of borrowed logos, we built the proof you're reading right now. Fast, accessible, bilingual, and made to be cited.",
      metrics: [
        { value: "100", label: "Lighthouse SEO target" },
        { value: "0 KB", label: "blocking JavaScript on this page" },
        { value: "EN · SR", label: "first-class bilingual" },
        { value: "Static", label: "HTML every AI crawler can read" },
      ],
    },
    process: {
      eyebrow: "How it works",
      heading: "A clear path from idea to booked.",
      steps: [
        { title: "Discover", text: "We learn your business, your customers, and what 'success' looks like." },
        { title: "Build", text: "Design and development, fast, on-brand, and built to convert." },
        { title: "Get found", text: "SEO, AEO and schema so you rank on Google and get cited by AI." },
        { title: "Grow", text: "Marketing, video and reviews that compound, month after month." },
      ],
    },
    work: {
      eyebrow: "Selected work",
      heading: "Real projects, on the way.",
      sub: "We're building for our first partners right now. Want your project to be one of them?",
      cta: "Become an early partner",
    },
    contact: {
      eyebrow: "Let's talk",
      heading: "Let's make you impossible to miss.",
      sub: "Tell us about your business. We'll reply with a clear, no-pressure plan and a quote, usually within a day.",
    },
  },

  sr: {
    pillars: [
      { label: "Pronađeni", text: "Rangiranje na Google-u i citiranje u AI pretraživačima." },
      { label: "Izrađeni", text: "Sajtovi dovoljno brzi i lepi da budu sami sebi dokaz." },
      { label: "Rezervisani", text: "Svaka stranica pravljena da pretvori posetioce u klijente." },
    ],
    services: {
      eyebrow: "Šta radimo",
      heading: "Jedan studio za ceo vaš nastup na internetu.",
      sub: "Od sajta do recenzija, napravljeno da budete pronađeni, da vam veruju i da vas rezervišu.",
      items: [
        {
          name: "Izrada sajtova",
          blurb:
            "Brzi, lepi sajtovi pravljeni za konverziju, učitavaju se trenutno i rangiraju od prvog dana.",
        },
        {
          name: "SEO · AEO · GEO",
          blurb:
            "Budite pronađeni na Google-u i citirani u ChatGPT-u, Perplexity-ju i AI pregledima, pretrazi koja već stiže.",
        },
        {
          name: "Digitalni marketing",
          blurb:
            "Plaćene i društvene kampanje koje vam dovode prave ljude na vrata, iz meseca u mesec.",
        },
        {
          name: "Video produkcija",
          blurb:
            "Rilsovi i brend filmovi koji zaustavljaju skrol i čine vaš biznis nemogućim za ignorisanje.",
        },
        {
          name: "outflow, NFC kartice za recenzije",
          blurb:
            "Brendirane kartice na dodir koje zadovoljne goste pretvaraju u 5 zvezdica na Google-u, na licu mesta.",
          outflow: true,
        },
      ],
      cta: "Kontaktirajte nas",
    },
    getFound: {
      eyebrow: "Doba AI pretrage",
      question: "Kako da vaš biznis pronađe AI poput ChatGPT-a i Google AI pregleda?",
      answer:
        "AI pretraživači čitaju čist, strukturiran HTML, ne JavaScript. Outline.rs gradi svaku stranicu kao stvarni, unapred renderovan sadržaj sa schema oznakama i jasnim pisanjem koje odmah daje odgovor, tako da pretraživači i AI asistenti mogu direktno da citiraju vaš biznis. Rezultat je vidljivost i u klasičnim Google rezultatima i u AI odgovorima.",
      points: [
        "Stvarni, unapred renderovan HTML, bez JavaScript barijera koje AI ne može da pročita.",
        "Strukturirani podaci (schema.org) koji pretraživačima tačno govore ko ste.",
        "Sadržaj koji prvo daje odgovor, pisan da bude citiran, ne samo rangiran.",
      ],
    },
    proof: {
      eyebrow: "Dokaz, ne obećanja",
      heading: "Ovaj sajt je naš portfolio.",
      sub: "Mi smo nov studio, pa umesto pozajmljenih logotipa, napravili smo dokaz koji upravo čitate. Brz, pristupačan, dvojezičan i napravljen da bude citiran.",
      metrics: [
        { value: "100", label: "cilj za Lighthouse SEO" },
        { value: "0 KB", label: "blokirajućeg JavaScript-a na ovoj strani" },
        { value: "EN · SR", label: "potpuno dvojezično" },
        { value: "Statički", label: "HTML čitljiv svakom AI pretraživaču" },
      ],
    },
    process: {
      eyebrow: "Kako funkcioniše",
      heading: "Jasan put od ideje do rezervacije.",
      steps: [
        { title: "Upoznavanje", text: "Razumemo vaš biznis, vaše klijente i kako izgleda uspeh." },
        { title: "Izrada", text: "Dizajn i razvoj, brzo, u skladu sa brendom i napravljeno za konverziju." },
        { title: "Pronalaženje", text: "SEO, AEO i schema da se rangirate na Google-u i da vas AI citira." },
        { title: "Rast", text: "Marketing, video i recenzije koji se nadograđuju iz meseca u mesec." },
      ],
    },
    work: {
      eyebrow: "Izabrani radovi",
      heading: "Pravi projekti, uskoro.",
      sub: "Trenutno gradimo za naše prve partnere. Želite li da vaš projekat bude jedan od njih?",
      cta: "Postanite prvi partner",
    },
    contact: {
      eyebrow: "Hajde da popričamo",
      heading: "Učinimo vas nemogućim za ne primetiti.",
      sub: "Ispričajte nam o svom biznisu. Odgovorićemo sa jasnim planom bez pritiska i ponudom, obično u roku od jednog dana.",
    },
  },
}
