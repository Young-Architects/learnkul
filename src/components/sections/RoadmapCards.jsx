import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
export function RoadmapCards({ roadmaps, courses }) {
    const bySlug = new Map(courses.map((c) => [c.slug, c]));
    return (<div className="grid gap-6 lg:grid-cols-2">
      {roadmaps.map((r) => (<div key={r.id} className="card h-full p-7">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-gold-400/30 bg-gold-400/10 text-gold-300">
                <Icon name={r.icon} className="h-6 w-6"/>
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-white">{r.title}</h3>
                <p className="text-sm text-ink-300">{r.blurb}</p>
              </div>
            </div>

            <ol className="relative mt-7 space-y-4 border-l border-dashed border-gold-400/30 pl-7">
              {r.steps.map((slug, idx) => {
                const c = bySlug.get(slug);
                if (!c)
                    return null;
                return (<li key={slug} className="relative">
                    <span className="absolute -left-[2.15rem] top-1 grid h-5 w-5 place-items-center rounded-full border border-gold-400 bg-ink-900 text-[10px] font-semibold text-gold-300">
                      {idx + 1}
                    </span>
                    <Link href={`/courses/${c.slug}`} className="group flex items-center justify-between gap-3 rounded-lg px-3 py-2 transition hover:bg-white/[0.04]">
                      <span>
                        <span className="block text-sm font-medium text-ink-100 group-hover:text-gold-300">{c.title}</span>
                        <span className="text-xs text-ink-400">{c.weeks} weeks · {c.level}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-ink-400 transition group-hover:translate-x-0.5 group-hover:text-gold-300"/>
                    </Link>
                  </li>);
            })}
            </ol>
          </div>))}
    </div>);
}
