import { LeadForm } from "@/components/forms/LeadForm";
const bullets = ["A 30-minute live session with a mentor", "A learning path matched to your goal", "No payment, no commitment"];
/** Closing slab. Gold surface with the form set on a black panel so inputs stay legible. */
export function CtaSection({ courseOptions }) {
    return (<section className="section">
      <div className="container-x">
        <div className="grid gap-10 rounded-3xl bg-gold-400 p-8 text-ink-950 sm:p-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-14">
          <div>
            <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
              Sit in on a live class before you enrol.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-950/80">
              Pick a topic, meet the mentor and ask anything. It's free.
            </p>
            <ul className="mt-8 space-y-2 font-medium">
              {bullets.map((b) => (<li key={b} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-950"/>
                  {b}
                </li>))}
            </ul>
          </div>
          <div className="rounded-2xl bg-ink-950 p-6 text-ink-100 sm:p-8">
            <LeadForm type="demo" courseOptions={courseOptions} successTitle="Demo requested" successBody="A counsellor will confirm your slot by email and WhatsApp shortly."/>
          </div>
        </div>
      </div>
    </section>);
}
