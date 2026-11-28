import { Compass, Heart, Sparkles, Target } from "lucide-react";
import { CtaSection } from "@/components/sections/CtaSection";
import { PageHero } from "@/components/ui/PageHero";
import { cms } from "@/lib/cms";
export const metadata = {
    title: "About",
    description: "Learnkul is an online coaching platform for live, mentor-led engineering education.",
};
const values = [
    { icon: Target, title: "Outcome over certificates", body: "We measure success by what you can build and ship, not by hours watched." },
    { icon: Heart, title: "Mentorship first", body: "Real people, live. Questions are encouraged, code is reviewed, progress is personal." },
    { icon: Compass, title: "Industry-aligned", body: "Our curriculum tracks what teams use today — cloud, DevOps, microservices and AI." },
    { icon: Sparkles, title: "Craft & clarity", body: "Clean code, clear thinking, and fundamentals that outlast any framework." },
];
export default async function AboutPage() {
    const courses = await cms.getCourses();
    const courseOptions = courses.map((c) => ({ value: c.slug, label: c.title }));
    return (<>
      <PageHero eyebrow="About Learnkul" title="Engineering education," highlight="taught live" description="Learnkul is an online coaching platform where practising engineers teach the stack behind modern products — live, in small batches, through real projects."/>

      <section className="section">
        <div className="container-x grid gap-6 sm:grid-cols-2">
          {values.map(({ icon: I, title, body }) => (<div key={title} className="card h-full p-7">
                <I className="h-7 w-7 text-gold-400"/>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{body}</p>
              </div>))}
        </div>
      </section>

      <CtaSection courseOptions={courseOptions}/>
    </>);
}
