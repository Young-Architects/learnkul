import { localProvider } from "./local";
/**
 * STRAPI PROVIDER — scaffold for later. Not active until CMS_PROVIDER=strapi.
 *
 * When you build Strapi:
 *  1. Create collection types: `course`, `mentor`, `batch`, `faq`, `roadmap`, `track`
 *     whose fields mirror ./types.js (slug as UID for course).
 *  2. Set STRAPI_URL + STRAPI_API_TOKEN (read-only token) in .env.local.
 *  3. Fill in the `map*` functions below if your field names differ.
 *
 * Every call falls back to local data if Strapi is unreachable or returns nothing,
 * so the site never goes blank.
 */
const BASE = process.env.STRAPI_URL ?? "http://localhost:1337";
const TOKEN = process.env.STRAPI_API_TOKEN;
/** Strapi v4 nests fields under `attributes`; v5 returns them flat. Handle both. */
function flatten(item) {
    const attrs = item.attributes ?? {};
    return { ...item, ...attrs };
}
async function strapiFetch(path) {
    const res = await fetch(`${BASE}/api${path}`, {
        headers: TOKEN ? { Authorization: `Bearer ${TOKEN}` } : undefined,
        next: { revalidate: 60, tags: ["strapi"] }, // ISR + on-demand revalidateTag("strapi")
    });
    if (!res.ok)
        throw new Error(`Strapi ${path} → ${res.status}`);
    const json = (await res.json());
    return (json.data ?? []).map((d) => flatten(d));
}
// ── Mappers: adapt Strapi shapes → app shapes (adjust to your content-types) ──
const mapCourse = (r) => r;
const mapMentor = (r) => r;
const mapBatch = (r) => r;
const mapFaq = (r) => r;
const mapRoadmap = (r) => r;
const mapTrack = (r) => r;
async function withFallback(load, fallback) {
    try {
        const rows = await load();
        return rows.length ? rows : await fallback();
    }
    catch (err) {
        console.warn("[cms] Strapi unavailable, using local content:", err.message);
        return fallback();
    }
}
export const strapiProvider = {
    getTracks: () => withFallback(async () => (await strapiFetch("/tracks")).map(mapTrack), localProvider.getTracks),
    getCourses: () => withFallback(async () => (await strapiFetch("/courses?populate=*&pagination[pageSize]=100")).map(mapCourse), localProvider.getCourses),
    async getCourse(slug) {
        const rows = await withFallback(async () => (await strapiFetch(`/courses?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`)).map(mapCourse), async () => (await localProvider.getCourse(slug)) ? [(await localProvider.getCourse(slug))] : []);
        return rows[0] ?? null;
    },
    getMentors: () => withFallback(async () => (await strapiFetch("/mentors?populate=*")).map(mapMentor), localProvider.getMentors),
    getBatches: () => withFallback(async () => (await strapiFetch("/batches?sort=startDate:asc")).map(mapBatch), localProvider.getBatches),
    getFaqs: () => withFallback(async () => (await strapiFetch("/faqs")).map(mapFaq), localProvider.getFaqs),
    getRoadmaps: () => withFallback(async () => (await strapiFetch("/roadmaps")).map(mapRoadmap), localProvider.getRoadmaps),
};
