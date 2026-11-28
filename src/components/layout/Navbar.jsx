"use client";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/config/site";
export function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    useEffect(() => setOpen(false), [pathname]);
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);
    return (<header className={clsx("fixed inset-x-0 top-0 z-50 transition duration-300", scrolled || open ? "border-b border-white/[0.07] bg-ink-950/80 backdrop-blur-xl" : "border-b border-transparent")}>
      <div className="container-x flex h-[72px] items-center justify-between">
        <Logo priority/>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {site.nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (<Link key={item.href} href={item.href} className={clsx("rounded-lg px-4 py-2 text-sm font-medium transition", active ? "text-gold-300" : "text-ink-200 hover:text-white")}>
                {item.label}
              </Link>);
        })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact" className="btn-ghost !px-4 !py-2.5">
            Talk to us
          </Link>
          <Link href="/book-demo" className="btn-primary !px-4 !py-2.5">
            Book free demo
          </Link>
        </div>

        <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)} className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 lg:hidden">
          {open ? <X className="h-5 w-5"/> : <Menu className="h-5 w-5"/>}
        </button>
      </div>

      {open && (<div className="container-x pb-8 pt-2 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {site.nav.map((item) => (<Link key={item.href} href={item.href} className="rounded-xl px-4 py-3.5 font-display text-lg font-semibold text-ink-100 hover:bg-white/5">
                {item.label}
              </Link>))}
          </nav>
          <div className="mt-5 grid gap-3">
            <Link href="/book-demo" className="btn-primary">
              Book free demo
            </Link>
            <Link href="/contact" className="btn-ghost">
              Talk to us
            </Link>
          </div>
        </div>)}
    </header>);
}
