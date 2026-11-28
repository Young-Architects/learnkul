import { SectionHeading } from "@/components/ui/SectionHeading";
const reasons = [
    { title: "Taught by working engineers", body: "Mentors explain the trade-offs behind a decision, not only the syntax, because they make those decisions at work." },
    { title: "Every module ends in a build", body: "You commit working code to GitHub each week and finish with projects you can walk an interviewer through." },
    { title: "Line-by-line code review", body: "Open a pull request and get feedback the way a team would give it." },
    { title: "AI is part of the syllabus", body: "LLMs, RAG and agents sit next to fundamentals, so you learn to build with AI and to debug it." },
    { title: "Doubts get answered fast", body: "Dedicated doubt sessions and a batch community mean a blocker costs you hours, not days." },
    { title: "Help with what comes next", body: "Resume and portfolio reviews, mock interviews and a demo day for the capstone." },
];
/** Plain ruled list. Statements, not feature cards. */
export function WhyLearnkul() {
    return (<section className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading title="Built around how engineers learn"/>
        <dl className="border-t border-ink-600">
          {reasons.map((r) => (<div key={r.title} className="grid gap-2 border-b border-ink-600 py-6 sm:grid-cols-[0.9fr_1.2fr] sm:gap-8">
              <dt className="font-display text-xl font-semibold text-white">{r.title}</dt>
              <dd className="leading-relaxed text-ink-300">{r.body}</dd>
            </div>))}
        </dl>
      </div>
    </section>);
}
