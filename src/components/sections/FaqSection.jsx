import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
export function FaqSection({ faqs }) {
    return (<section className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <SectionHeading eyebrow="FAQ" title="Questions," highlight="answered" description="Can't find what you need? Talk to a counsellor — we'll help you pick the right track."/>
        <Accordion items={faqs.map((f) => ({ title: f.q, content: f.a }))} defaultOpen={0}/>
      </div>
    </section>);
}
