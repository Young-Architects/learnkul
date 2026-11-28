import { initials } from "@/lib/format";
export function MentorCard({ mentor }) {
    return (<article className="card card-hover flex h-full flex-col p-6">
      <div className="flex items-center gap-4">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gold-400 font-display text-xl font-bold text-ink-950">
          {initials(mentor.name)}
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-white">{mentor.name}</h3>
          <p className="text-xs text-ink-300">{mentor.title}</p>
        </div>
      </div>
      <p className="mt-5 flex-1 text-sm leading-relaxed text-ink-300">{mentor.bio}</p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {mentor.stack.map((s) => (<span key={s} className="chip !px-2.5 !py-0.5 !text-[11px]">
            {s}
          </span>))}
      </div>
      <p className="mt-4 text-sm font-medium text-gold-300">{mentor.yearsExperience}+ yrs in industry</p>
    </article>);
}
