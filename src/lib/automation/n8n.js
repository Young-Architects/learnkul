import { automations } from "@/config/automations";
/**
 * Fire a business event at n8n. Server-side only.
 *
 * Design rules:
 *  - NEVER throws: a down automation must not break a visitor's form submit.
 *  - Disabled (no-op + dev log) when N8N_BASE_URL is unset.
 *  - Sends a stable envelope so every n8n workflow parses the same shape.
 */
export async function dispatchAutomation(event, data) {
    const base = process.env.N8N_BASE_URL?.replace(/\/$/, "");
    const def = automations[event];
    if (!base) {
        if (process.env.NODE_ENV !== "production") {
            console.log(`[automation:disabled] ${event}`, data);
        }
        return { delivered: false, skipped: "disabled" };
    }
    const path = process.env[def.pathEnv] ?? def.defaultPath;
    const envelope = {
        event,
        source: "learnkul-web",
        sentAt: new Date().toISOString(),
        data,
    };
    try {
        const res = await fetch(`${base}${path}`, {
            method: "POST",
            headers: {
                "content-type": "application/json",
                ...(process.env.N8N_WEBHOOK_SECRET ? { "x-learnkul-secret": process.env.N8N_WEBHOOK_SECRET } : {}),
            },
            body: JSON.stringify(envelope),
            signal: AbortSignal.timeout(5000),
            cache: "no-store",
        });
        return { delivered: res.ok, status: res.status };
    }
    catch (err) {
        console.error(`[automation:error] ${event}`, err.message);
        return { delivered: false, error: err.message };
    }
}
