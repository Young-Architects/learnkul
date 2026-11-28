import { MentorCard } from "@/components/ui/MentorCard";
import { PageHero } from "@/components/ui/PageHero";
import { cms } from "@/lib/cms";
export const metadata = {
    title: "Mentors",
    description: "Learn live from working engineers in Python, DevOps, AI, Java, Frontend and Databases.",
};
export default async function MentorsPage() {
    const mentors = await cms.getMentors();
    return (<>
      <PageHero eyebrow="Mentors" title="Taught by people who" highlight="build for a living" description="Our mentors are practising engineers. They teach what they use at work — and review your code like a teammate would."/>
      <section className="section !pt-12">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mentors.map((m) => (<MentorCard key={m.id} mentor={m}/>))}
        </div>
      </section>
    </>);
}
