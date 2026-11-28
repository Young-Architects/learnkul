# n8n automations

The site is automation-ready but **ships with automations off**. Nothing breaks without n8n.

## How it works

```
Form (browser) → POST /api/leads → validate → dispatchAutomation(event, data) → n8n Webhook node
```

- Registry of events: `src/config/automations.js`
- Sender (server-only, never throws, 5s timeout): `src/lib/automation/n8n.js`
- Endpoint: `src/app/api/leads/route.js`

## Turn it on

1. In n8n create a workflow starting with a **Webhook** node (POST). Copy its path.
2. Set in `.env.local`:
   ```
   N8N_BASE_URL=https://n8n.yourdomain.com
   N8N_WEBHOOK_SECRET=some-long-random-string
   N8N_PATH_DEMO_BOOKED=/webhook/your-path
   ```
3. In the Webhook node, add **Header Auth** and require `x-learnkul-secret` = your secret.
4. Restart the Next.js server.

## Payload (same envelope for every event)

```json
{
  "event": "lead.demo_booked",
  "source": "learnkul-web",
  "sentAt": "2026-12-01T10:00:00.000Z",
  "data": {
    "name": "…", "email": "…", "phone": "…",
    "interest": "devops-cicd-kubernetes",
    "message": "", "preferredBatch": "", "page": "/book-demo"
  }
}
```

## Events

| Event | Fired by | Suggested workflow |
|---|---|---|
| `lead.demo_booked` | Book-demo & home CTA forms | CRM row → WhatsApp/email confirm → calendar invite |
| `lead.enquiry` | Course page "Request demo & syllabus" | Assign counsellor → send syllabus PDF |
| `lead.contact` | Contact form | Create ticket → auto-reply |
| `lead.newsletter` | Footer signup | Add to mailing list |

## Add a new event

1. Add the name to `AutomationEvent` and an entry in `automations` (`src/config/automations.js`).
2. Call `dispatchAutomation("your.event", { ... })` from any route handler or server action.
3. Add an `N8N_PATH_*` var (optional — `defaultPath` is used otherwise).

## Ideas for later

Payment confirmation → onboarding, class reminders (T-24h / T-1h), recording-ready emails,
no-show follow-up, certificate generation, Strapi webhook → `revalidateTag("strapi")`.
