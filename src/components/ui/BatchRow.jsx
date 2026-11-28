import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";
import { formatDate } from "@/lib/format";
export function BatchRow({ batch, course }) {
    const low = batch.seatsLeft <= 6;
    return (<div className="card card-hover grid gap-4 p-5 sm:grid-cols-[1.6fr_1.2fr_1fr_auto] sm:items-center">
      <div>
        <p className="text-sm font-medium text-gold-300">{batch.type} batch</p>
        <Link href={`/courses/${course.slug}`} className="mt-1 block font-display text-lg font-semibold text-white hover:text-gold-300">
          {course.title}
        </Link>
      </div>
      <div className="space-y-1.5 text-sm text-ink-300">
        <p className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-gold-400"/> Starts {formatDate(batch.startDate)}
        </p>
        <p className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-gold-400"/> {batch.schedule} · {batch.time}
        </p>
      </div>
      <p className={clsx("text-sm font-medium", low ? "text-ruby-300" : "text-ink-200")}>
        {low ? "⚡ " : ""}
        {batch.seatsLeft} seats left
      </p>
      <Link href={`/book-demo?course=${course.slug}`} className="btn-ghost !px-4 !py-2.5 group">
        Reserve <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5"/>
      </Link>
    </div>);
}
