import { CoursesExplorer } from "@/components/sections/CoursesExplorer";
import { PageHero } from "@/components/ui/PageHero";
import { cms } from "@/lib/cms";
export const metadata = {
    title: "Courses",
    description: "Live courses in Python, DevOps, Cloud, AI, Java Spring Boot, Microservices, Next.js, Tailwind CSS and Oracle SQL.",
};
export default async function CoursesPage({ searchParams }) {
    const { track } = await searchParams;
    const [courses, tracks] = await Promise.all([cms.getCourses(), cms.getTracks()]);
    const initialTrack = tracks.find((t) => t.id === track)?.id;
    return (<>
      <PageHero eyebrow="Courses" title="Live courses for the" highlight="modern engineering stack" description="Mentor-led, project-driven programmes. Filter by track or search for the exact technology you want to learn."/>
      <section className="section !pt-12">
        <div className="container-x">
          <CoursesExplorer courses={courses} tracks={tracks} initialTrack={initialTrack}/>
        </div>
      </section>
    </>);
}
