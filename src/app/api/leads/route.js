import { NextResponse } from "next/server";
import { dispatchAutomation } from "@/lib/automation/n8n";
export const runtime = "nodejs";
const EVENT_BY_TYPE = {
    demo: "lead.demo_booked",
    enquiry: "lead.enquiry",
    contact: "lead.contact",
    newsletter: "lead.newsletter",
};
const clean = (v, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
export async function POST(req) {
    let body;
    try {
        body = await req.json();
    }
    catch {
        return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
    }
    // Honeypot — real users never fill this hidden field.
    if (clean(body.website))
        return NextResponse.json({ ok: true });
    const type = clean(body.type, 20);
    const event = EVENT_BY_TYPE[type];
    if (!event)
        return NextResponse.json({ ok: false, error: "Unknown form type" }, { status: 400 });
    const name = clean(body.name, 120);
    const email = clean(body.email, 200);
    const phone = clean(body.phone, 30);
    const errors = {};
    if (type !== "newsletter" && name.length < 2)
        errors.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        errors.email = "Enter a valid email";
    if (type !== "newsletter" && phone && !/^[+\d][\d\s-]{6,}$/.test(phone))
        errors.phone = "Enter a valid phone number";
    if (Object.keys(errors).length)
        return NextResponse.json({ ok: false, errors }, { status: 422 });
    const lead = {
        name,
        email,
        phone,
        interest: clean(body.interest, 120),
        message: clean(body.message, 2000),
        preferredBatch: clean(body.preferredBatch, 120),
        page: clean(body.page, 200),
    };
    // Hook for later: persist to DB / Strapi `lead` collection here, before the automation.
    const result = await dispatchAutomation(event, lead);
    return NextResponse.json({ ok: true, automation: result.delivered ? "sent" : result.skipped ?? "queued-failed" });
}
