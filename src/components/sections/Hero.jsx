import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/format";
/**
 * The hero is a class timetable: the most characteristic object in a live-classes business.
 * It is the one solid-gold surface on the page, so everything else stays quiet.
 */
export function Hero({ batches, courses }) {
    const bySlug = new Map(courses.map((c) => [c.slug, c]));
    const rows = batches
        .map((b) => ({ b, c: bySlug.get(b.courseSlug) }))
        .filter((r) => Boolean(r.c))
        .slice(0, 5);
    return (<section className="border-b border-ink-600 pb-16 pt-32 sm:pb-24 sm:pt-40">
      <div className="container-x">
        <h1 className="heading-xl max-w-5xl animate-fade-up text-white">
          Live classes with engineers who ship for a living.
        </h1>

        <div className="mt-8 grid animate-fade-up gap-8 [animation-delay:120ms] lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-2xl text-lg leading-relaxed text-ink-200 sm:text-xl">
            Python, DevOps, Cloud and AI. Java Spring Boot and Microservices. Next.js and Tailwind CSS. Oracle SQL and
            database design. Small batches, live coding, reviewed projects.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/book-demo" className="btn-primary">
              Book a free demo
            </Link>
            <Link href="/courses" className="btn-ghost">
              Browse courses
            </Link>
          </div>
        </div>

        {/* Timetable */}
        <div className="mt-14 animate-fade-up overflow-hidden rounded-2xl bg-gold-400 text-ink-950 [animation-delay:240ms] sm:mt-20">
          <div className="flex items-center justify-between gap-4 border-b border-ink-950/20 px-5 py-4 sm:px-8">
            <h2 className="flex items-center gap-3 font-display text-lg font-bold sm:text-xl">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-ruby-500"/>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ruby-500"/>
              </span>
              Next batches
            </h2>
            <Link href="/batches" className="inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline">
              All batches <ArrowRight className="h-4 w-4"/>
            </Link>
          </div>

          <ul>
            {rows.map(({ b, c }) => (<li key={b.id} className="border-b border-ink-950/15 last:border-b-0">
                <Link href={`/courses/${c.slug}`} className="grid gap-x-8 gap-y-1 px-5 py-4 transition-colors hover:bg-ink-950 hover:text-gold-300 sm:px-8 md:grid-cols-[1.6fr_1.2fr_1fr_6.5rem] md:items-center">
                  <span className="font-display text-lg font-semibold leading-snug sm:text-xl">{c.title}</span>
                  <span className="text-sm font-medium opacity-80">
                    {b.schedule} · {b.time}
                  </span>
                  <span className="text-sm font-medium">Starts {formatDate(b.startDate)}</span>
                  <span className="text-sm font-semibold md:text-right">{b.seatsLeft} seats left</span>
                </Link>
              </li>))}
          </ul>
        </div>
      </div>
    </section>);
}
