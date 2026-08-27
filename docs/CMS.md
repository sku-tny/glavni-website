# Outline CMS

A branded, $0, no-server CMS for client sites — built on **Sveltia CMS**
(a faster, modern, drop-in successor to Decap/Netlify CMS). Clients edit at
`/admin`; saving commits content + photos to the site's Git repo, which
triggers an automatic rebuild + deploy. No database, no SaaS bill.

## How it works

```
Client edits /admin  ──►  Sveltia commits to GitHub  ──►  Action rebuilds  ──►  FTP/rsync to cPanel
   (content + photos)        (settings.json, services/, public/uploads/)         (static dist/)
```

- **Editable content** lives in the repo:
  - `src/content/settings.json` — business info, brand, hero text (EN + SR)
  - `src/content/services/*.json` — services (EN + SR)
  - `public/uploads/` — photos uploaded by the client
- Astro reads these at build time, so edits become static HTML (great for SEO).

## Test it locally (no GitHub needed)

Sveltia's local backend writes straight to your local files:

```bash
npx decap-server      # terminal 1 — local CMS proxy on :8081
npm run dev           # terminal 2 — Astro on :4321
```

Open <http://localhost:4321/admin>, edit the hero, Save — then watch the
homepage update. (`local_backend: true` in `config.yml` enables this.)

## Production setup (per client)

1. Push the client site to a GitHub repo (public repo = free unlimited CI).
2. In `public/admin/config.yml`, set:
   - `backend.repo` → `your-org/clientname`
   - `backend.base_url` → your shared OAuth worker (see below)
3. Deploy the deploy workflow (see `CLAUDE.md` §15 — Deploy to cPanel).

### One-time, once for the whole agency: GitHub OAuth worker

Sveltia needs a tiny OAuth relay so clients can log in with GitHub. Deploy the
free **`sveltia-cms-auth`** Cloudflare Worker **once**, register one GitHub
OAuth app, and point every client's `base_url` at it.

- Worker: <https://github.com/sveltia/sveltia-cms-auth>
- Set the worker's `ALLOWED_DOMAINS` to a wildcard (e.g. `*.outline.rs`) so all
  client sites share it.

That's the only piece of infrastructure, it's free, and you set it up once.

## Branding

- `public/admin/index.html` `<title>` and `config.yml` `logo_url` control the
  login screen — already set to **Outline CMS** + your logo.
- Field labels in `config.yml` are what the client sees; keep them plain-language.
