# Learnkul — live engineering coaching platform

Next.js 15 (App Router) · React 19 · JavaScript (JSX) · Tailwind CSS 3.

## Run

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

Requires Node.js 18.18+ (20 LTS or newer recommended).

## What's here

| Path | Purpose |
|---|---|
| `src/app` | Routes: `/`, `/courses`, `/courses/[slug]`, `/roadmaps`, `/batches`, `/mentors`, `/about`, `/contact`, `/book-demo`, `/api/leads` |
| `src/data` | **Sample content** — courses, mentors, batches, FAQs, roadmaps. Edit these first. |
| `src/config/site.js` | Brand name, contact details, navigation |
| `src/config/automations.js` | n8n event registry |
| `src/lib/cms` | Content provider switch (`local` ↔ `strapi`) |
| `src/lib/automation/n8n.js` | Webhook dispatcher |
| `tailwind.config.mjs` | Brand tokens (gold / ruby / ink) taken from the logo |
| `public/brand/logo.png` | Background-removed logo |

## Roadmap hooks

- **Strapi** → [docs/STRAPI.md](docs/STRAPI.md) (set `CMS_PROVIDER=strapi`)
- **n8n** → [docs/N8N.md](docs/N8N.md) (set `N8N_BASE_URL`)

## Before launch checklist

- [ ] Replace placeholder contact email/phone in `src/config/site.js`
- [ ] Replace placeholder mentors, prices and batches in `src/data`
- [ ] Set `NEXT_PUBLIC_SITE_URL`
- [ ] Add social links
