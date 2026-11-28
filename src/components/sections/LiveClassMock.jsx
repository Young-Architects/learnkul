import { Hand, Mic, MonitorUp, PhoneOff, Video } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
const steps = [
    { n: "01", title: "Join live", body: "Attend scheduled sessions on video with your mentor and batch — camera on, questions welcome." },
    { n: "02", title: "Code along", body: "Mentors live-code, debug and architect in real time. You follow in your own environment." },
    { n: "03", title: "Build & submit", body: "Weekly assignments and a capstone, pushed to GitHub and reviewed by mentors." },
    { n: "04", title: "Replay & revise", body: "Every class is recorded with notes, so you can revisit hard topics anytime." },
];
const code = [
    { c: "text-ink-400", t: "# deploy.yaml" },
    { c: "text-gold-300", t: "apiVersion: apps/v1" },
    { c: "text-gold-300", t: "kind: Deployment" },
    { c: "text-ink-100", t: "spec:" },
    { c: "text-ink-100", t: "  replicas: 3" },
    { c: "text-emerald-400", t: "  strategy: RollingUpdate" },
];
export function LiveClassSection() {
    return (<section className="section bg-ink-900/40">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="How it works" title="A real classroom," highlight="built for engineers" description="Not pre-recorded videos you never finish. Live sessions, real accountability, and mentors who've done the job."/>
          <ol className="mt-10 space-y-6">
            {steps.map((s) => (<li key={s.n} className="flex gap-5">
                  <span className="font-display text-2xl font-bold text-gold-400">{s.n}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-300">{s.body}</p>
                  </div>
                </li>))}
          </ol>
        </div>

        {/* Faux live-class UI */}
        <div>
          <div className="relative">
            <div className="glass relative overflow-hidden rounded-2xl" aria-hidden>
              <div className="flex items-center justify-between border-b border-ink-600 px-4 py-3">
                <span className="flex items-center gap-2 font-mono text-xs text-ink-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-ruby-500"/> LIVE · Mentor session
                </span>
                <span className="font-mono text-xs text-ink-400">01:12:48</span>
              </div>

              <div className="grid gap-px bg-white/[0.06] sm:grid-cols-[1.5fr_1fr]">
                <div className="bg-ink-900 p-4">
                  <div className="space-y-1 rounded-lg border border-ink-600 bg-ink-950 p-4 font-mono text-xs leading-6">
                    {code.map((l, i) => (<p key={i} className={l.c}>
                        <span className="mr-3 select-none text-ink-500">{i + 1}</span>
                        {l.t}
                      </p>))}
                  </div>
                </div>
                <div className="space-y-px bg-white/[0.06]">
                  <div className="grid aspect-video place-items-center bg-gradient-to-br from-gold-700/40 to-ink-900">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-400 font-display font-bold text-ink-950">M</span>
                  </div>
                  <div className="space-y-2 bg-ink-900 p-4 text-xs">
                    <p className="text-ink-300"><span className="text-gold-300">Asha:</span> Why 3 replicas?</p>
                    <p className="text-ink-300"><span className="text-gold-300">Mentor:</span> Availability during rollouts 👇</p>
                    <p className="text-ink-300"><span className="text-gold-300">Ravi:</span> Got it, thanks!</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 border-t border-ink-600 px-4 py-3">
                {[Mic, Video, MonitorUp, Hand].map((I, i) => (<span key={i} className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.06] text-ink-200">
                    <I className="h-4 w-4"/>
                  </span>))}
                <span className="grid h-9 w-12 place-items-center rounded-full bg-ruby-500 text-white">
                  <PhoneOff className="h-4 w-4"/>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);
}
