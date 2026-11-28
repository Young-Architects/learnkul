import { site } from "@/config/site";
import { cms } from "@/lib/cms";
export default async function sitemap() {
    const courses = await cms.getCourses();
    const staticRoutes = ["", "/courses", "/roadmaps", "/batches", "/mentors", "/about", "/contact", "/book-demo"];
    return [
        ...staticRoutes.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() })),
        ...courses.map((c) => ({ url: `${site.url}/courses/${c.slug}`, lastModified: new Date() })),
    ];
}
