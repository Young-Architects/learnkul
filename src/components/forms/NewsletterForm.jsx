"use client";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useLeadSubmit } from "./useLeadSubmit";
export function NewsletterForm() {
    const { status, errors, submit } = useLeadSubmit("newsletter");
    if (status === "success") {
        return (<p role="status" className="flex items-center gap-2 text-sm text-gold-300">
        <Check className="h-4 w-4"/> Subscribed — watch your inbox.
      </p>);
    }
    return (<form onSubmit={(e) => {
            e.preventDefault();
            submit(e.currentTarget);
        }} noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden/>
      <div className="flex gap-2">
        <input name="email" type="email" required aria-label="Email address" placeholder="you@example.com" className="input !py-2.5"/>
        <button type="submit" disabled={status === "loading"} className="btn-primary !px-4 !py-2.5" aria-label="Subscribe">
          {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin"/> : <ArrowRight className="h-4 w-4"/>}
        </button>
      </div>
      {errors.email && <p className="mt-1.5 text-xs text-ruby-300">{errors.email}</p>}
    </form>);
}
