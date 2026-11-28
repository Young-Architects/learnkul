import { batches } from "@/data/batches";
import { faqs, roadmaps } from "@/data/content";
import { courses } from "@/data/courses";
import { mentors } from "@/data/mentors";
import { tracks } from "@/data/tracks";
/** Default provider: typed, in-repo data. No network, no setup. */
export const localProvider = {
    async getTracks() {
        return tracks;
    },
    async getCourses() {
        return courses;
    },
    async getCourse(slug) {
        return courses.find((c) => c.slug === slug) ?? null;
    },
    async getMentors() {
        return mentors;
    },
    async getBatches() {
        return [...batches].sort((a, b) => a.startDate.localeCompare(b.startDate));
    },
    async getFaqs() {
        return faqs;
    },
    async getRoadmaps() {
        return roadmaps;
    },
};
