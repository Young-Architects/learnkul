const stack = [
    "Python", "Docker", "Kubernetes", "Terraform", "AWS", "Azure", "GCP", "Jenkins", "GitHub Actions",
    "Java", "Spring Boot", "Kafka", "Oracle SQL", "PL/SQL", "JavaScript", "TypeScript",
    "Next.js", "Tailwind CSS", "FastAPI", "RAG", "Linux", "Git",
];
/** A single quiet line of what is taught. No chips, no scrolling. */
export function TechMarquee() {
    return (<section aria-label="Technologies we teach" className="border-b border-ink-600 py-8">
      <p className="container-x text-base leading-loose text-ink-300 sm:text-lg">
        <span className="mr-3 font-semibold text-ink-100">What we teach:</span>
        {stack.join(", ")}.
      </p>
    </section>);
}
