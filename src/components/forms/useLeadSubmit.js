"use client";
import { useState } from "react";
/**
 * Shared submit logic for every form. Posts to /api/leads, which validates
 * and forwards the event to n8n (see src/lib/automation/n8n.js).
 */
export function useLeadSubmit(type) {
    const [status, setStatus] = useState("idle");
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState("");
    async function submit(form) {
        setStatus("loading");
        setErrors({});
        setMessage("");
        const data = Object.fromEntries(new FormData(form).entries());
        try {
            const res = await fetch("/api/leads", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ ...data, type, page: window.location.pathname }),
            });
            const json = await res.json();
            if (res.ok && json.ok) {
                setStatus("success");
                form.reset();
                return;
            }
            setErrors(json.errors ?? {});
            setMessage(json.error ?? "Please check the highlighted fields.");
            setStatus("error");
        }
        catch {
            setMessage("Network error — please try again.");
            setStatus("error");
        }
    }
    return { status, errors, message, submit };
}
