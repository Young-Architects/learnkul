export function PageHero({ eyebrow, title, highlight, description, children, }) {
    return (<section className="border-b border-ink-600 pb-14 pt-36 sm:pt-44">
      <div className="container-x">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1 className="heading-xl max-w-4xl text-white">{highlight ? `${title} ${highlight}` : title}</h1>
        {description && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-300">{description}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>);
}
