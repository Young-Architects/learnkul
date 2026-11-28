"use client";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import clsx from "clsx";
import { CourseCard } from "@/components/ui/CourseCard";
export function CoursesExplorer({ courses, tracks, initialTrack, }) {
    const [active, setActive] = useState(initialTrack ?? "all");
    const [query, setQuery] = useState("");
    const trackById = useMemo(() => new Map(tracks.map((t) => [t.id, t])), [tracks]);
    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return courses.filter((c) => {
            if (active !== "all" && c.track !== active)
                return false;
            if (!q)
                return true;
            return [c.title, c.tagline, ...c.tools].join(" ").toLowerCase().includes(q);
        });
    }, [courses, active, query]);
    const pill = (isActive) => clsx("rounded-full border px-4 py-2 text-sm font-medium transition", isActive
        ? "border-gold-400 bg-gold-400 text-ink-950"
        : "border-white/10 bg-white/[0.03] text-ink-200 hover:border-gold-400/50");
    return (<div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by track">
          <button role="tab" aria-selected={active === "all"} onClick={() => setActive("all")} className={pill(active === "all")}>
            All
          </button>
          {tracks.map((t) => (<button key={t.id} role="tab" aria-selected={active === t.id} onClick={() => setActive(t.id)} className={pill(active === t.id)}>
              {t.label}
            </button>))}
        </div>
        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400"/>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search Python, Kubernetes, Oracle…" aria-label="Search courses" className="input !pl-11"/>
        </div>
      </div>

      {filtered.length === 0 ? (<p className="mt-16 text-center text-ink-300">No courses match — try another keyword or track.</p>) : (<div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (<CourseCard key={c.slug} course={c} track={trackById.get(c.track)}/>))}
        </div>)}
    </div>);
}
