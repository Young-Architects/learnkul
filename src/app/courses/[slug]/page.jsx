import { Calendar, CheckCircle2, Clock, Gauge, Radio, Target, Video } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/forms/LeadForm";
import { Accordion } from "@/components/ui/Accordion";
import { BatchRow } from "@/components/ui/BatchRow";
import { Icon } from "@/components/ui/Icon";
import { MentorCard } from "@/components/ui/MentorCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cms } from "@/lib/cms";
import { formatINR } from "@/lib/format";
export async function generateStaticParams() {
    const courses = await cms.getCourses();
    return courses.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({ params }) {
    const { slug } = await params;
    const course = await cms.getCourse(slug);
    if (!course)
        return {};
    return { title: course.title, description: course.tagline };
}
export default async function CourseDetailPage({ params }) {
    const { slug } = await params;
    const course = await cms.getCourse(slug);
    if (!course)
        notFound();
    const [tracks, mentors, batches, courses] = await Promise.all([
        cms.getTracks(),
        cms.getMentors(),
        cms.getBatches(),
        cms.getCourses(),
    ]);
    const track = tracks.find((t) => t.id === course.track);
    const courseMentors = mentors.filter((m) => course.mentorIds.includes(m.id));
    const courseBatches = batches.filter((b) => b.courseSlug === course.slug);
    const courseOptions = courses.map((c) => ({ value: c.slug, label: c.title }));
    const facts = [
        { icon: Clock, label: "Duration", value: `${course.weeks} weeks` },
        { icon: Calendar, label: "Commitment", value: `~${course.hoursPerWeek} hrs / week` },
        { icon: Gauge, label: "Level", value: course.level },
        { icon: Video, label: "Format", value: "Live + recordings" },
    ];
    return (<>
      {/* Hero */}
      <section className="border-b border-ink-600 pb-14 pt-36 sm:pt-40">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-400">
            <Link href="/courses" className="hover:text-gold-300">Courses</Link>
            <span className="mx-2">/</span>
            {track && <span>{track.label}</span>}
          </nav>
          <div className="flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center rounded-2xl border border-gold-400/30 bg-gold-400/10 text-gold-300">
              <Icon name={course.icon} className="h-7 w-7"/>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-ruby-500/15 px-2 py-1 text-xs font-semibold text-ruby-300">
              <Radio className="h-3 w-3"/> Live classes
            </span>
          </div>
          <h1 className="heading-lg mt-6 max-w-4xl text-white sm:!text-6xl">{course.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-ink-300">{course.tagline}</p>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {facts.map(({ icon: I, label, value }) => (<div key={label} className="rounded-xl border border-ink-600 bg-ink-800 p-4">
                <dt className="flex items-center gap-2 text-xs text-ink-400">
                  <I className="h-3.5 w-3.5 text-gold-400"/> {label}
                </dt>
                <dd className="mt-1.5 font-display text-base font-semibold text-white">{value}</dd>
              </div>))}
          </dl>
        </div>
      </section>

      <section className="section !pt-14">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_380px]">
          {/* Main */}
          <div className="min-w-0 space-y-16">
            <div>
              <h2 className="font-display text-2xl font-bold">About this course</h2>
              <p className="mt-4 leading-relaxed text-ink-300">{course.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {course.tools.map((t) => (<span key={t} className="chip">{t}</span>))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold">What you'll achieve</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {course.outcomes.map((o) => (<li key={o} className="flex gap-3 rounded-xl border border-ink-600 bg-ink-800 p-4 text-sm text-ink-200">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-400"/> {o}
                  </li>))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold">Curriculum</h2>
              <p className="mt-2 text-sm text-ink-400">{course.modules.length} modules · live sessions + hands-on labs</p>
              <div className="mt-6">
                <Accordion items={course.modules.map((m) => ({
            title: m.title,
            meta: `${m.topics.length} topics`,
            content: (<ul className="grid gap-2 sm:grid-cols-2">
                        {m.topics.map((t) => (<li key={t} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-gold-400"/> {t}
                          </li>))}
                      </ul>),
        }))}/>
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold">Projects you'll build</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {course.projects.map((p) => (<div key={p} className="card flex items-center gap-4 p-5">
                    <Target className="h-6 w-6 shrink-0 text-gold-400"/>
                    <span className="font-medium text-ink-100">{p}</span>
                  </div>))}
              </div>
              <p className="mt-6 text-sm text-ink-400">
                <span className="font-semibold text-ink-200">Prerequisites:</span> {course.prerequisites.join(" · ")}
              </p>
            </div>

            {courseBatches.length > 0 && (<div>
                <h2 className="font-display text-2xl font-bold">Upcoming batches</h2>
                <div className="mt-6 space-y-4">
                  {courseBatches.map((b) => (<BatchRow key={b.id} batch={b} course={course}/>))}
                </div>
              </div>)}

            {courseMentors.length > 0 && (<div>
                <SectionHeading title="Your mentors"/>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {courseMentors.map((m) => (<MentorCard key={m.id} mentor={m}/>))}
                </div>
              </div>)}
          </div>

          {/* Sticky enrol card */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <p className="text-sm text-ink-400">Programme fee</p>
              <p className="mt-1 font-display text-4xl font-bold text-gold-400">{formatINR(course.priceINR)}</p>
              <p className="mt-1 text-xs text-ink-400">Placeholder pricing — configure in data or CMS.</p>
              <hr className="my-5 border-ink-600"/>
              <h3 className="mb-4 font-display text-lg font-semibold">Request a free demo</h3>
              <LeadForm type="enquiry" courseOptions={courseOptions} defaultInterest={course.slug} submitLabel="Get demo & syllabus" successTitle="Request received 🎉" successBody="A counsellor will contact you shortly with the syllabus and demo timing."/>
            </div>
          </aside>
        </div>
      </section>
    </>);
}
