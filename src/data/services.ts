// Bilingual content for the five service pages. Answer-first Q&As feed AEO
// (each `q` is a real user question; each `a` opens with a complete, pronoun-free
// answer). Drives src/pages/services/[service].astro (+ /sr mirror) + Service JSON-LD.

export interface QA {
  q: string
  a: string
}
export interface ServiceContent {
  title: string
  subtitle: string
  intro: string
  qas: QA[]
  deliverables: string[]
  faq: QA[]
}
export interface Service {
  slug: string
  name: { en: string; sr: string }
  outflow?: boolean
  en: ServiceContent
  sr: ServiceContent
}

export const services: Service[] = [
  {
    slug: "web",
    name: { en: "Web design & development", sr: "Izrada sajtova" },
    en: {
      title: "Websites that load fast and rank from day one.",
      subtitle:
        "Custom, conversion-built sites, engineered as static HTML so they're fast, accessible, and readable by Google and AI alike.",
      intro:
        "We design and build your website end to end: brand-fit visuals, copy that converts, and a technical foundation built for speed and search.",
      qas: [
        {
          q: "How much does a website cost in Serbia?",
          a: "A professional small-business website typically ranges from a few hundred to a few thousand euros, depending on page count, custom design, and integrations. We scope a fixed price up front after a short discovery call, so there are no surprises, and every build includes the SEO/AEO foundation as standard.",
        },
        {
          q: "How long does it take to build a website?",
          a: "A focused marketing site usually takes two to four weeks from kickoff to launch. Timelines depend on how quickly content and feedback come back; we work in clear milestones so you always know what's next.",
        },
      ],
      deliverables: [
        "Custom design in your brand, in English and Serbian",
        "Static, lightning-fast build (Lighthouse 100 target)",
        "On-page SEO + structured data baked in",
        "A CMS so you can edit text and images yourself",
      ],
      faq: [
        {
          q: "Will I be able to update it myself?",
          a: "Yes. Every site ships with a simple visual editor where you change text, images, and content without touching code.",
        },
        {
          q: "Do you handle hosting and the domain?",
          a: "We set up hosting, your domain, and HTTPS, and can manage it all under a monthly plan, or hand it over if you prefer.",
        },
      ],
    },
    sr: {
      title: "Sajtovi koji se učitavaju brzo i rangiraju od prvog dana.",
      subtitle:
        "Sajtovi po meri, pravljeni za konverziju, kao statički HTML, pa su brzi, pristupačni i čitljivi i Google-u i AI-ju.",
      intro:
        "Dizajniramo i razvijamo vaš sajt od početka do kraja: vizuelni identitet, tekst koji prodaje i tehničku osnovu napravljenu za brzinu i pretragu.",
      qas: [
        {
          q: "Koliko košta izrada sajta u Srbiji?",
          a: "Profesionalan sajt za mali biznis obično košta od nekoliko stotina do nekoliko hiljada evra, u zavisnosti od broja stranica, dizajna po meri i integracija. Fiksnu cenu definišemo unapred posle kratkog razgovora, bez iznenađenja, a SEO/AEO osnova je uvek uključena.",
        },
        {
          q: "Koliko traje izrada sajta?",
          a: "Fokusiran prezentacioni sajt obično traje dve do četiri nedelje od početka do lansiranja. Rok zavisi od brzine isporuke sadržaja i povratnih informacija; radimo u jasnim fazama, pa uvek znate šta sledi.",
        },
      ],
      deliverables: [
        "Dizajn po meri, u vašem brendu, na srpskom i engleskom",
        "Statički, munjevito brz sajt (cilj Lighthouse 100)",
        "On-page SEO + strukturirani podaci uključeni",
        "CMS da sami menjate tekst i slike",
      ],
      faq: [
        {
          q: "Da li ću moći sam da menjam sadržaj?",
          a: "Da. Svaki sajt dobija jednostavan vizuelni editor gde menjate tekst, slike i sadržaj bez diranja koda.",
        },
        {
          q: "Da li vodite hosting i domen?",
          a: "Postavljamo hosting, vaš domen i HTTPS, i možemo sve da održavamo kroz mesečni plan, ili predamo vama ako želite.",
        },
      ],
    },
  },
  {
    slug: "seo",
    name: { en: "SEO · AEO · GEO", sr: "SEO · AEO · GEO" },
    en: {
      title: "Get found on Google, and cited by AI.",
      subtitle:
        "Classic SEO plus answer-engine optimization, so you show up in search results and inside ChatGPT, Perplexity, and Google AI Overviews.",
      intro:
        "Search is splitting into two: the blue links you already know, and AI answers that quote sources directly. We optimize for both.",
      qas: [
        {
          q: "What is AEO and how is it different from SEO?",
          a: "AEO (Answer Engine Optimization) is the practice of making your content easy for AI assistants to quote in their answers, while SEO targets ranking in classic search results. AEO relies on clean structured HTML, schema markup, and clear answer-first writing; SEO adds keywords, links, and page authority. We do both together.",
        },
        {
          q: "How do you get a business cited by ChatGPT and Google AI Overviews?",
          a: "AI engines read pre-rendered HTML and structured data, not JavaScript. We publish your services and answers as static, schema-marked pages with concise, self-contained answers to the exact questions your customers ask, the format these engines extract and cite.",
        },
      ],
      deliverables: [
        "Technical SEO audit + fixes",
        "Schema/structured data for your business and services",
        "Answer-first content targeting real customer questions",
        "Local SEO + Google Business Profile setup",
      ],
      faq: [
        {
          q: "How long until I see results?",
          a: "Technical and local wins can show within weeks; competitive rankings and steady AI citations build over a few months of consistent content.",
        },
        {
          q: "Do you guarantee a #1 ranking?",
          a: "No one credibly can. We guarantee the right foundation and a transparent monthly report on what's moving and why.",
        },
      ],
    },
    sr: {
      title: "Budite pronađeni na Google-u, i citirani od strane AI-ja.",
      subtitle:
        "Klasičan SEO plus optimizacija za AI odgovore, da se pojavljujete i u rezultatima pretrage i unutar ChatGPT-a, Perplexity-ja i Google AI pregleda.",
      intro:
        "Pretraga se deli na dva dela: plavi linkovi koje znate i AI odgovori koji direktno citiraju izvore. Optimizujemo za oba.",
      qas: [
        {
          q: "Šta je AEO i po čemu se razlikuje od SEO-a?",
          a: "AEO (optimizacija za pretraživače sa odgovorima) je praksa da vaš sadržaj bude lak za citiranje u AI odgovorima, dok SEO cilja rangiranje u klasičnim rezultatima. AEO se oslanja na čist HTML, schema oznake i jasno pisanje koje odmah daje odgovor; SEO dodaje ključne reči, linkove i autoritet stranice. Mi radimo oba zajedno.",
        },
        {
          q: "Kako da vas citiraju ChatGPT i Google AI pregledi?",
          a: "AI pretraživači čitaju unapred renderovan HTML i strukturirane podatke, ne JavaScript. Vaše usluge i odgovore objavljujemo kao statične stranice sa schema oznakama i sažetim, samostalnim odgovorima na tačna pitanja vaših klijenata, u formatu koji ovi pretraživači izvlače i citiraju.",
        },
      ],
      deliverables: [
        "Tehnički SEO audit + ispravke",
        "Schema / strukturirani podaci za vaš biznis i usluge",
        "Sadržaj koji prvo daje odgovor na prava pitanja klijenata",
        "Lokalni SEO + postavka Google Business profila",
      ],
      faq: [
        {
          q: "Za koliko se vide rezultati?",
          a: "Tehničke i lokalne pobede se vide za nekoliko nedelja; konkurentno rangiranje i stabilni AI citati grade se kroz nekoliko meseci doslednog sadržaja.",
        },
        {
          q: "Garantujete li prvo mesto?",
          a: "To niko ne može pošteno da garantuje. Garantujemo pravu osnovu i transparentan mesečni izveštaj o tome šta se pomera i zašto.",
        },
      ],
    },
  },
  {
    slug: "marketing",
    name: { en: "Digital marketing", sr: "Digitalni marketing" },
    en: {
      title: "Campaigns that bring the right people to your door.",
      subtitle:
        "Paid ads, social, and content that turn attention into booked customers, measured, reported, and improved every month.",
      intro:
        "A great site needs traffic. We run the channels that fit your business and budget, and we report on what actually drives leads.",
      qas: [
        {
          q: "Which marketing channels work best for Serbian SMBs?",
          a: "For most local businesses in Serbia, Google Search ads and Instagram/Facebook are the highest-return channels, paired with Google Business Profile for 'near me' visibility. The right mix depends on whether customers actively search for you or need to discover you, we start where the return is fastest.",
        },
        {
          q: "How much should a small business spend on ads?",
          a: "A common starting point is a small, controlled monthly budget you can sustain while we learn what converts, then scaling what works. We're transparent about ad spend versus our fee, so you always know where the money goes.",
        },
      ],
      deliverables: [
        "Google + Meta ad campaigns, set up and managed",
        "Social media content and scheduling",
        "Landing pages built to convert the traffic",
        "Monthly performance report in plain language",
      ],
      faq: [
        {
          q: "Do I pay for ads on top of your fee?",
          a: "Yes, ad spend goes directly to Google/Meta and is separate from our management fee. We help you set a budget you're comfortable with.",
        },
        {
          q: "Can you manage just one channel?",
          a: "Absolutely. We can start with the single channel most likely to pay off and expand only when it makes sense.",
        },
      ],
    },
    sr: {
      title: "Kampanje koje dovode prave ljude na vaša vrata.",
      subtitle:
        "Plaćeni oglasi, društvene mreže i sadržaj koji pažnju pretvaraju u klijente, mereno, izveštavano i poboljšavano svakog meseca.",
      intro:
        "Odličnom sajtu treba poseta. Vodimo kanale koji odgovaraju vašem biznisu i budžetu i izveštavamo o onome što zaista donosi upite.",
      qas: [
        {
          q: "Koji marketinški kanali najbolje rade za male biznise u Srbiji?",
          a: "Za većinu lokalnih biznisa u Srbiji, Google Search oglasi i Instagram/Facebook donose najveći povraćaj, uz Google Business profil za vidljivost 'u blizini'. Pravi miks zavisi od toga da li vas klijenti aktivno traže ili tek treba da vas otkriju, počinjemo tamo gde je povraćaj najbrži.",
        },
        {
          q: "Koliko mali biznis treba da troši na oglase?",
          a: "Čest početak je mali, kontrolisan mesečni budžet koji možete da održite dok učimo šta konvertuje, pa onda skaliramo ono što radi. Transparentni smo oko troška oglasa naspram naše naknade, pa uvek znate gde ide novac.",
        },
      ],
      deliverables: [
        "Google + Meta kampanje, postavljene i vođene",
        "Sadržaj za društvene mreže i raspored objava",
        "Landing stranice napravljene da konvertuju posetu",
        "Mesečni izveštaj o rezultatima, jasnim jezikom",
      ],
      faq: [
        {
          q: "Da li plaćam oglase povrh vaše naknade?",
          a: "Da, trošak oglasa ide direktno Google-u/Meti i odvojen je od naknade za vođenje. Pomažemo vam da odredite budžet koji vam odgovara.",
        },
        {
          q: "Možete li voditi samo jedan kanal?",
          a: "Naravno. Možemo početi od jednog kanala koji najverovatnije donosi rezultat i širiti se samo kad ima smisla.",
        },
      ],
    },
  },
  {
    slug: "video",
    name: { en: "Video production", sr: "Video produkcija" },
    en: {
      title: "Video that stops the scroll and sells.",
      subtitle:
        "Reels, ads, and brand films, shot and edited to make your business impossible to scroll past.",
      intro:
        "Short video is the format that wins attention on every platform. We produce clips that look premium and are built to convert, not just to look nice.",
      qas: [
        {
          q: "What kind of video content actually drives leads?",
          a: "Short, vertical videos that answer a real customer question or show your product in use drive the most leads for small businesses. A clear hook in the first two seconds, captions, and a single call to action matter more than expensive production, and we build for that.",
        },
        {
          q: "Do you handle filming or just editing?",
          a: "Both. We can shoot on location in Belgrade, edit footage you already have, or turn photos and text into motion graphics, whatever your project needs.",
        },
      ],
      deliverables: [
        "Short-form reels for Instagram, TikTok, YouTube",
        "Paid video ads with hooks and captions",
        "Brand and product films",
        "Editing of your existing footage",
      ],
      faq: [
        {
          q: "Can you film outside Belgrade?",
          a: "Yes, travel can be arranged; for clients further away we also work fully remotely from footage you send.",
        },
        {
          q: "How many videos do I get?",
          a: "We usually work in monthly batches so you always have fresh content, the exact count depends on length and complexity.",
        },
      ],
    },
    sr: {
      title: "Video koji zaustavlja skrol i prodaje.",
      subtitle:
        "Rilsovi, oglasi i brend filmovi, snimljeni i montirani da vaš biznis bude nemoguć za preskočiti.",
      intro:
        "Kratak video je format koji osvaja pažnju na svakoj platformi. Pravimo snimke koji izgledaju premijum i napravljeni su da konvertuju, ne samo da lepo izgledaju.",
      qas: [
        {
          q: "Kakav video sadržaj zaista donosi upite?",
          a: "Kratki, vertikalni videi koji odgovaraju na pravo pitanje klijenta ili prikazuju proizvod u upotrebi donose najviše upita malim biznisima. Jasna 'udica' u prve dve sekunde, titlovi i jedan poziv na akciju važniji su od skupe produkcije, i mi gradimo upravo tako.",
        },
        {
          q: "Da li snimate ili samo montirate?",
          a: "Oboje. Možemo da snimamo na lokaciji u Beogradu, montiramo materijal koji već imate, ili od fotografija i teksta napravimo grafiku u pokretu, šta god projekat zahteva.",
        },
      ],
      deliverables: [
        "Kratki rilsovi za Instagram, TikTok, YouTube",
        "Plaćeni video oglasi sa udicama i titlovima",
        "Brend i proizvodni filmovi",
        "Montaža vašeg postojećeg materijala",
      ],
      faq: [
        {
          q: "Možete li snimati van Beograda?",
          a: "Da, putovanje se može dogovoriti; za udaljenije klijente radimo i potpuno na daljinu od materijala koji pošaljete.",
        },
        {
          q: "Koliko videa dobijam?",
          a: "Obično radimo u mesečnim serijama da uvek imate svež sadržaj, tačan broj zavisi od dužine i složenosti.",
        },
      ],
    },
  },
  {
    slug: "nfc",
    name: { en: "outflow, NFC review cards", sr: "outflow, NFC kartice za recenzije" },
    outflow: true,
    en: {
      title: "Turn happy customers into 5-star Google reviews.",
      subtitle:
        "outflow is our branded tap-or-scan card that sends customers straight to your Google review page, on the spot, while they're still happy.",
      intro:
        "Reviews are the single strongest local-ranking and trust signal. outflow removes every step between a happy customer and a 5-star review.",
      qas: [
        {
          q: "How do NFC review cards work?",
          a: "A customer taps the card with their phone or scans the QR code, and your Google review page opens instantly, no app, no searching. Place one at the counter, on the table, or hand it over after a job, and reviews start arriving the same day.",
        },
        {
          q: "Do they really increase reviews?",
          a: "Yes, the biggest reason businesses get few reviews is friction, not unhappy customers. Removing the steps between intent and action reliably lifts review volume, which in turn improves your visibility in Google's local results and 'near me' searches.",
        },
      ],
      deliverables: [
        "Branded NFC + QR card or stand, designed for your business",
        "Direct link to your Google review page (or Instagram, etc.)",
        "Setup and a quick how-to for your staff",
        "Optional: review monitoring as part of a plan",
      ],
      faq: [
        {
          q: "Does it need an app or battery?",
          a: "No. NFC and QR work with any modern phone's camera, no app, no battery, nothing to charge.",
        },
        {
          q: "Can it point somewhere other than Google?",
          a: "Yes, it can open Google reviews, your Instagram, a menu, a booking page, or anything else with a link.",
        },
      ],
    },
    sr: {
      title: "Pretvorite zadovoljne goste u recenzije sa 5 zvezdica.",
      subtitle:
        "outflow je naša brendirana kartica na dodir ili skeniranje koja gosta vodi pravo na vašu Google stranicu za recenzije, na licu mesta, dok su još zadovoljni.",
      intro:
        "Recenzije su najjači signal za lokalno rangiranje i poverenje. outflow uklanja svaki korak između zadovoljnog gosta i recenzije sa 5 zvezdica.",
      qas: [
        {
          q: "Kako rade NFC kartice za recenzije?",
          a: "Gost prisloni karticu telefonom ili skenira QR kod, i vaša Google stranica za recenzije se otvara odmah, bez aplikacije, bez pretrage. Postavite je na pult, na sto ili je dajte posle usluge, i recenzije počinju da stižu istog dana.",
        },
        {
          q: "Da li zaista povećavaju broj recenzija?",
          a: "Da, glavni razlog zašto biznisi imaju malo recenzija je komplikovanost, ne nezadovoljni gosti. Uklanjanje koraka između namere i akcije pouzdano povećava broj recenzija, što zatim poboljšava vašu vidljivost u Google lokalnim rezultatima i pretragama 'u blizini'.",
        },
      ],
      deliverables: [
        "Brendirana NFC + QR kartica ili stalak, dizajnirani za vaš biznis",
        "Direktan link ka vašoj Google stranici za recenzije (ili Instagram, itd.)",
        "Postavka i kratko uputstvo za vaše osoblje",
        "Opciono: praćenje recenzija kao deo plana",
      ],
      faq: [
        {
          q: "Da li je potrebna aplikacija ili baterija?",
          a: "Ne. NFC i QR rade sa kamerom svakog modernog telefona, bez aplikacije, bez baterije, ništa se ne puni.",
        },
        {
          q: "Može li da vodi negde osim na Google?",
          a: "Da, može da otvori Google recenzije, vaš Instagram, meni, stranicu za rezervacije ili bilo šta sa linkom.",
        },
      ],
    },
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)
