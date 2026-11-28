"use client";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import clsx from "clsx";
import { useLeadSubmit } from "./useLeadSubmit";
function Field({ label, error, children }) {
    return (<label className="block">
      <span className="mb-1.5 block text-xs font-medium text-ink-200">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-ruby-300">{error}</span>}
    </label>);
}
export function LeadForm({ type, courseOptions, defaultInterest, submitLabel = "Book my free demo", showMessage = false, successTitle = "You're in! 🎉", successBody = "We'll reach out shortly with your next steps.", }) {
    const { status, errors, message, submit } = useLeadSubmit(type);
    if (status === "success") {
        return (<div className="card flex flex-col items-center p-10 text-center" role="status">
        <CheckCircle2 className="h-12 w-12 text-gold-400"/>
        <h3 className="mt-4 font-display text-2xl font-bold">{successTitle}</h3>
        <p className="mt-2 text-sm text-ink-300">{successBody}</p>
      </div>);
    }
    return (<form onSubmit={(e) => {
            e.preventDefault();
            submit(e.currentTarget);
        }} noValidate className="space-y-4">
      {/* Honeypot: hidden from humans, bots fill it */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden/>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" error={errors.name}>
          <input name="name" required autoComplete="name" placeholder="Your name" className={clsx("input", errors.name && "!border-ruby-400")}/>
        </Field>
        <Field label="Phone / WhatsApp" error={errors.phone}>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+91 …" className={clsx("input", errors.phone && "!border-ruby-400")}/>
        </Field>
      </div>
      <Field label="Email" error={errors.email}>
        <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={clsx("input", errors.email && "!border-ruby-400")}/>
      </Field>
      <Field label="I'm interested in">
        <select name="interest" defaultValue={defaultInterest ?? ""} className="input">
          <option value="">Not sure yet — guide me</option>
          {courseOptions.map((o) => (<option key={o.value} value={o.value}>
              {o.label}
            </option>))}
        </select>
      </Field>
      {showMessage && (<Field label="Message">
          <textarea name="message" rows={4} placeholder="Tell us about your goals…" className="input resize-none"/>
        </Field>)}

      {status === "error" && message && (<p role="alert" className="rounded-lg border border-ruby-500/40 bg-ruby-500/10 px-4 py-2.5 text-sm text-ruby-300">
          {message}
        </p>)}

      <button type="submit" disabled={status === "loading"} className="btn-primary w-full">
        {status === "loading" ? (<>
            <Loader2 className="h-4 w-4 animate-spin"/> Sending…
          </>) : (<>
            <Send className="h-4 w-4"/> {submitLabel}
          </>)}
      </button>
      <p className="text-center text-xs text-ink-400">No spam. We'll only contact you about your enquiry.</p>
    </form>);
}
