/**
 * n8n AUTOMATION REGISTRY
 * ------------------------------------------------------------------
 * Every business event the site can emit, and which n8n webhook path
 * receives it. Add/rename/remove events here — nothing else changes.
 *
 * Paths come from env (see .env.example) so you can repoint workflows
 * without touching code. If N8N_BASE_URL is empty, automations are off.
 */
export const automations = {
    "lead.demo_booked": {
        pathEnv: "N8N_PATH_DEMO_BOOKED",
        defaultPath: "/webhook/learnkul-demo-booked",
        description: "A visitor booked a free demo class. Typical flow: CRM + WhatsApp/email confirmation + calendar invite.",
    },
    "lead.enquiry": {
        pathEnv: "N8N_PATH_ENQUIRY",
        defaultPath: "/webhook/learnkul-enquiry",
        description: "Course enquiry / counsellor request. Typical flow: assign counsellor, add to CRM, notify Slack.",
    },
    "lead.contact": {
        pathEnv: "N8N_PATH_CONTACT",
        defaultPath: "/webhook/learnkul-contact",
        description: "General contact-form message. Typical flow: ticket + auto-reply.",
    },
    "lead.newsletter": {
        pathEnv: "N8N_PATH_NEWSLETTER",
        defaultPath: "/webhook/learnkul-newsletter",
        description: "Newsletter / updates signup. Typical flow: add to mailing list.",
    },
};
