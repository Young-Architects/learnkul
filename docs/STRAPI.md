# Adding Strapi later

All pages read content through one interface: `import { cms } from "@/lib/cms"`.
Today it returns typed local data (`src/data/*`). Switching to Strapi needs **no UI changes**.

## Steps

1. Create Strapi (v4 or v5) and these Collection Types, mirroring `src/lib/cms/types.js`:
   `track`, `course` (slug = UID), `mentor`, `batch`, `faq`, `roadmap`.
   Store `modules`, `outcomes`, `tools`, `projects` as JSON or repeatable components.
2. Create a **read-only API token**; give it `find`/`findOne` on those types.
3. `.env.local`:
   ```
   CMS_PROVIDER=strapi
   STRAPI_URL=https://cms.yourdomain.com
   STRAPI_API_TOKEN=...
   ```
4. In `src/lib/cms/strapi.js` adjust the `map*` functions if your field names differ.
   Relations (e.g. course → mentors) should be mapped to `mentorIds` there.
5. Add your Strapi media host to `images.remotePatterns` in `next.config.mjs`.
6. (Optional) Strapi webhook → n8n or a Next route → `revalidateTag("strapi")` for instant updates.
   Without it, content refreshes every 60 s (ISR).

Safety net: if Strapi is unreachable or empty, the site falls back to local data.

## Later: move leads into Strapi

In `src/app/api/leads/route.js` there's a marked hook (before `dispatchAutomation`) where a
`lead` collection write can go.
