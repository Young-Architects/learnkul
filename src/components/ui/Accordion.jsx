"use client";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
export function Accordion({ items, defaultOpen = 0 }) {
    const [open, setOpen] = useState(defaultOpen);
    return (<div className="divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-800/50">
      {items.map((item, i) => {
            const isOpen = open === i;
            return (<div key={item.title}>
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-white/[0.03] sm:px-6 sm:py-5">
              <span className="flex items-center gap-4">
                <span className="font-display text-base font-semibold text-ink-100 sm:text-lg">{item.title}</span>
              </span>
              <span className="flex items-center gap-3">
                {item.meta && <span className="hidden text-xs text-ink-400 sm:inline">{item.meta}</span>}
                <ChevronDown className={clsx("h-5 w-5 text-ink-300 transition-transform", isOpen && "rotate-180 text-gold-400")}/>
              </span>
            </button>
            <div className={clsx("grid transition-all duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <div className="px-5 pb-5 text-sm leading-relaxed text-ink-300 sm:px-6 sm:pl-6">{item.content}</div>
              </div>
            </div>
          </div>);
        })}
    </div>);
}
