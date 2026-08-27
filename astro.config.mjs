import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"

// https://astro.build/config
export default defineConfig({
  site: "https://outline.rs",
  i18n: {
    defaultLocale: "sr",
    locales: ["sr", "en"],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: "sr",
        locales: { sr: "sr-Latn-RS", en: "en" },
      },
    }),
  ],
})
