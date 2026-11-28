import { BatchRow } from "@/components/ui/BatchRow";
import { PageHero } from "@/components/ui/PageHero";
import { cms } from "@/lib/cms";
export const metadata = {
    title: "Live Batches",
    description: "Upcoming live batches — weekday and weekend schedules with limited seats.",
};
export default async function BatchesPage() {
    const [batches, courses] = await Promise.all([cms.getBatches(), cms.getCourses()]);
    const bySlug = new Map(courses.map((c) => [c.slug, c]));
    return (<>
      <PageHero eyebrow="Live batches" title="Find your" highlight="cohort" description="Weekday evenings and weekend options. Seats are limited so mentors can give every learner attention."/>
      <section className="section !pt-12">
        <div className="container-x space-y-4">
          {batches.map((b) => {
            const course = bySlug.get(b.courseSlug);
            return course ? <BatchRow key={b.id} batch={b} course={course}/> : null;
        })}
        </div>
      </section>
    </>);
}
