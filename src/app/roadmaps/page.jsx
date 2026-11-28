import { RoadmapCards } from "@/components/sections/RoadmapCards";
import { PageHero } from "@/components/ui/PageHero";
import { cms } from "@/lib/cms";
export const metadata = {
    title: "Learning Roadmaps",
    description: "Step-by-step course paths for DevOps & Cloud, AI, Java Backend and Full Stack engineers.",
};
export default async function RoadmapsPage() {
    const [roadmaps, courses] = await Promise.all([cms.getRoadmaps(), cms.getCourses()]);
    return (<>
      <PageHero eyebrow="Roadmaps" title="Pick a role." highlight="Follow the path." description="Curated sequences of live courses that take you from fundamentals to job-ready — in the right order."/>
      <section className="section !pt-12">
        <div className="container-x">
          <RoadmapCards roadmaps={roadmaps} courses={courses}/>
        </div>
      </section>
    </>);
}
