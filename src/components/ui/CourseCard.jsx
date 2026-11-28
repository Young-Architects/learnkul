import { ArrowUpRight, Clock, Radio } from "lucide-react";
import Link from "next/link";
import { formatINR } from "@/lib/format";
import { Icon } from "./Icon";
export function CourseCard({ course, track }) {
    return (<Link href={`/courses/${course.slug}`} className="card card-hover group flex h-full flex-col p-6">
      <div className="flex items-start justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-xl border border-gold-400/30 bg-gold-400/10 text-gold-300">
          <Icon name={course.icon} className="h-6 w-6"/>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-ruby-500/15 px-2 py-1 text-xs font-semibold text-ruby-300">
          <Radio className="h-3 w-3"/> Live
        </span>
      </div>

      {track && <p className="mt-5 text-sm font-medium text-gold-300">{track.label}</p>}
      <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-white">{course.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-300">{course.tagline}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {course.tools.slice(0, 4).map((t) => (<span key={t} className="chip !px-2.5 !py-0.5 !text-[11px]">
            {t}
          </span>))}
        {course.tools.length > 4 && <span className="chip !px-2.5 !py-0.5 !text-[11px]">+{course.tools.length - 4}</span>}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
        <div className="flex items-center gap-3 text-xs text-ink-300">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5"/> {course.weeks} weeks
          </span>
          <span className="text-ink-500">·</span>
          <span>{course.level}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-display text-sm font-semibold text-gold-300">{formatINR(course.priceINR)}</span>
          <ArrowUpRight className="h-4 w-4 text-ink-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-300"/>
        </div>
      </div>
    </Link>);
}
