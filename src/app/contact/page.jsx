import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/config/site";
import { cms } from "@/lib/cms";
export const metadata = {
    title: "Contact",
    description: "Talk to a Learnkul counsellor about courses, batches and career paths.",
};
export default async function ContactPage() {
    const courses = await cms.getCourses();
    const courseOptions = courses.map((c) => ({ value: c.slug, label: c.title }));
    const wa = site.contact.whatsapp ? `https://wa.me/${site.contact.whatsapp}` : null;
    const items = [
        { icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
        { icon: Phone, label: "Phone", value: site.contact.phone, href: `tel:${site.contact.phone.replace(/\s/g, "")}` },
        { icon: MapPin, label: "Where", value: site.contact.location, href: undefined },
    ];
    return (<>
      <PageHero eyebrow="Contact" title="Let's find your" highlight="right track" description="Tell us your goals — a counsellor will recommend a roadmap and the right batch."/>
      <section className="section !pt-12">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {items.map(({ icon: I, label, value, href }) => {
            const body = (<div className="card flex items-center gap-4 p-5">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold-400/10 text-gold-300">
                    <I className="h-5 w-5"/>
                  </span>
                  <div>
                    <p className="text-xs text-ink-400">{label}</p>
                    <p className="text-ink-100">{value}</p>
                  </div>
                </div>);
            return href ? (<a key={label} href={href} className="block">{body}</a>) : (<div key={label}>{body}</div>);
        })}
            {wa && (<a href={wa} target="_blank" rel="noreferrer" className="btn-primary w-full">
                <MessageCircle className="h-4 w-4"/> Chat on WhatsApp
              </a>)}
          </div>

          <div className="glass rounded-2xl p-6 sm:p-8">
            <LeadForm type="contact" courseOptions={courseOptions} showMessage submitLabel="Send message" successTitle="Message sent ✅" successBody="Thanks for reaching out — we'll reply within one working day."/>
          </div>
        </div>
      </section>
    </>);
}
