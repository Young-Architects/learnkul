import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/config/site";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
export function Footer() {
    return (<footer className="relative overflow-hidden border-t border-white/[0.07] bg-ink-900">
      <div className="container-x relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-300">{site.description}</p>
            <ul className="mt-6 space-y-3 text-sm text-ink-300">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold-400"/> {site.contact.email}
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold-400"/> {site.contact.phone}
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-gold-400"/> {site.contact.location}
              </li>
            </ul>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {Object.entries(site.footerLinks).map(([group, links]) => (<div key={group}>
                <h3 className="text-sm font-semibold text-ink-100">{group}</h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {links.map((l) => (<li key={l.href}>
                      <Link href={l.href} className="text-ink-300 transition hover:text-white">
                        {l.label}
                      </Link>
                    </li>))}
                </ul>
              </div>))}
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 sm:flex sm:items-center sm:justify-between sm:gap-8">
          <div>
            <h3 className="font-display text-lg font-semibold">Get batch alerts & dev tips</h3>
            <p className="mt-1 text-sm text-ink-300">New batches, free masterclasses and learning roadmaps — no spam.</p>
          </div>
          <div className="mt-4 sm:mt-0 sm:w-[420px]">
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-ink-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Learnkul. All rights reserved.</p>
          <p>
            {site.tagline}
          </p>
        </div>
      </div>
    </footer>);
}
