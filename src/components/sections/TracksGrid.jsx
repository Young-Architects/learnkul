import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
/** Tracks as a ruled index: the track on the left, the courses inside it on the right. */
export function TracksGrid({ tracks, courses }) {
    return (<section className="section">
      <div className="container-x">
        <SectionHeading title="Six tracks covering the stack" description="Take one, or combine them. Each course is live, mentor-led and finishes with something you built."/>

        <ul className="mt-14 border-t border-ink-600">
          {tracks.map((t) => {
            const items = courses.filter((c) => c.track === t.id);
            return (<li key={t.id} className="border-b border-ink-600">
                <Link href={`/courses?track=${t.id}`} className="group grid gap-4 py-8 transition-colors hover:bg-ink-900 md:grid-cols-[1fr_1.1fr_auto] md:items-start md:gap-10 md:px-4">
                  <div>
                    <h3 className="font-display text-3xl font-bold text-white transition-colors group-hover:text-gold-400 sm:text-4xl">
                      {t.label}
                    </h3>
                    <p className="mt-2 text-ink-300">{t.tagline}</p>
                  </div>
                  <ul className="space-y-1.5 text-ink-200">
                    {items.map((c) => (<li key={c.slug}>{c.title}</li>))}
                  </ul>
                  <ArrowUpRight className="hidden h-7 w-7 text-ink-400 transition group-hover:text-gold-400 md:block"/>
                </Link>
              </li>);
        })}
        </ul>
      </div>
    </section>);
}
