import clsx from "clsx";
/**
 * Headline is one colour. `highlight` is simply the second half of the sentence,
 * not a styled accent.
 */
export function SectionHeading({ eyebrow, title, highlight, description, align = "left", className, }) {
    return (<div className={clsx("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="heading-lg text-white">{highlight ? `${title} ${highlight}` : title}</h2>
      {description && <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-300 sm:text-lg">{description}</p>}
    </div>);
}
