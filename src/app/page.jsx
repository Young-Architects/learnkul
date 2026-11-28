import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CtaSection } from "@/components/sections/CtaSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { Hero } from "@/components/sections/Hero";
import { LiveClassSection } from "@/components/sections/LiveClassMock";
import { RoadmapCards } from "@/components/sections/RoadmapCards";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { TracksGrid } from "@/components/sections/TracksGrid";
import { WhyLearnkul } from "@/components/sections/WhyLearnkul";
import { CourseCard } from "@/components/ui/CourseCard";
import { MentorCard } from "@/components/ui/MentorCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cms } from "@/lib/cms";
export default async function HomePage() {
    const [tracks, courses, mentors, batches, faqs, roadmaps] = await Promise.all([
        cms.getTracks(),
        cms.getCourses(),
        cms.getMentors(),
        cms.getBatches(),
        cms.getFaqs(),
        cms.getRoadmaps(),
    ]);
    const trackById = new Map(tracks.map((t) => [t.id, t]));
    const featured = courses.filter((c) => c.featured).slice(0, 6);
    const courseOptions = courses.map((c) => ({ value: c.slug, label: c.title }));
    return (<>
      <Hero batches={batches} courses={courses}/>
      <TechMarquee />
      <TracksGrid tracks={tracks} courses={courses}/>

      {/* Featured courses */}
      <section className="section bg-ink-900/40">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Featured programmes" title="Courses engineers" highlight="actually finish"/>
            <Link href="/courses" className="btn-ghost shrink-0 self-start sm:self-auto">
              View all courses <ArrowRight className="h-4 w-4"/>
            </Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c) => (<CourseCard key={c.slug} course={c} track={trackById.get(c.track)}/>))}
          </div>
        </div>
      </section>

      <LiveClassSection />

      {/* Roadmaps */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Career roadmaps" title="Not sure where to start?" highlight="Follow a path" description="Curated course sequences for the most in-demand engineering roles."/>
          <div className="mt-12">
            <RoadmapCards roadmaps={roadmaps} courses={courses}/>
          </div>
        </div>
      </section>

      <WhyLearnkul />

      {/* Mentors */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Mentors" title="Learn from people who" highlight="build for a living"/>
            <Link href="/mentors" className="btn-ghost shrink-0 self-start sm:self-auto">
              Meet the mentors <ArrowRight className="h-4 w-4"/>
            </Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mentors.slice(0, 3).map((m) => (<MentorCard key={m.id} mentor={m}/>))}
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs}/>
      <CtaSection courseOptions={courseOptions}/>
    </>);
}
