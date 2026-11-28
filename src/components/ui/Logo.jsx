import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
/** Background-removed brand logo (public/brand/logo.png). */
export function Logo({ className, priority = false }) {
    return (<Link href="/" aria-label="Learnkul home" className={clsx("inline-flex items-center", className)}>
      <Image src="/brand/logo.png" alt="Learnkul" width={660} height={370} priority={priority} className="h-11 w-auto drop-shadow-[0_0_18px_rgba(247,190,31,.25)] sm:h-12"/>
    </Link>);
}
