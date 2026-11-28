/**
 * Single source of truth for brand + navigation + contact details.
 * Edit here; every page, the footer and the SEO metadata pick it up.
 */
export const site = {
    name: "Learnkul",
    tagline: "Live. Mentored. Built to ship.",
    description: "Live virtual classes where working engineers teach Python, DevOps, AI, Java Spring Boot, Microservices, Cloud, Databases and Full Stack — taught by mentors, built through projects.",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    contact: {
        email: "hello@learnkul.com", // TODO: replace
        phone: "+91 00000 00000", // TODO: replace
        whatsapp: "", // e.g. "919999999999" — enables the WhatsApp button when set
        location: "Online · Live on Google Meet / Zoom",
    },
    nav: [
        { label: "Courses", href: "/courses" },
        { label: "Roadmaps", href: "/roadmaps" },
        { label: "Live Batches", href: "/batches" },
        { label: "Mentors", href: "/mentors" },
        { label: "About", href: "/about" },
    ],
    footerLinks: {
        Learn: [
            { label: "All courses", href: "/courses" },
            { label: "Learning roadmaps", href: "/roadmaps" },
            { label: "Upcoming batches", href: "/batches" },
        ],
        Company: [
            { label: "About Learnkul", href: "/about" },
            { label: "Our mentors", href: "/mentors" },
            { label: "Contact", href: "/contact" },
        ],
        Start: [
            { label: "Book a free demo", href: "/book-demo" },
            { label: "Talk to a counsellor", href: "/contact" },
        ],
    },
};
