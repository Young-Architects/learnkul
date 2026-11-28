import { CheckCircle2 } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";
import { PageHero } from "@/components/ui/PageHero";
import { cms } from "@/lib/cms";
export const metadata = {
    title: "Book a Free Demo",
    description: "Attend a free live demo class with a Learnkul mentor.",
};
export default async function BookDemoPage({ searchParams }) {
    const { course } = await searchParams;
    const courses = await cms.getCourses();
    const courseOptions = courses.map((c) => ({ value: c.slug, label: c.title }));
    const defaultInterest = courses.find((c) => c.slug === course)?.slug;
    return (<>
      <PageHero eyebrow="Free demo" title="Experience a live class," highlight="on us" description="Pick a topic, meet a mentor and see how Learnkul works before you enrol."/>
      <section className="section !pt-12">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <ul className="space-y-5">
            {[
            ["Live with a real mentor", "Not a recording — ask questions in real time."],
            ["Personalised roadmap", "Leave with a clear plan for your goal and background."],
            ["Zero commitment", "No payment needed to attend the demo."],
        ].map(([t, d]) => (<li key={t} className="flex gap-4">
                <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-gold-400"/>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">{t}</h3>
                  <p className="text-sm text-ink-300">{d}</p>
                </div>
              </li>))}
          </ul>
          <div className="glass rounded-2xl p-6 sm:p-8">
            <LeadForm type="demo" courseOptions={courseOptions} defaultInterest={defaultInterest} successTitle="Demo requested 🎉" successBody="We'll confirm your slot on email and WhatsApp shortly."/>
          </div>
        </div>
      </section>
    </>);
}
