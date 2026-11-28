import Link from "next/link";
export default function NotFound() {
    return (<section className="relative grid min-h-[80vh] place-items-center overflow-hidden px-6 pt-24">
      <div className="relative text-center">
        <p className="font-mono text-sm text-gold-400">HTTP 404</p>
        <h1 className="heading-xl mt-3 text-white">
          Segmentation fault
        </h1>
        <p className="mx-auto mt-5 max-w-md text-ink-300">
          This page doesn't exist — or it was refactored away. Let's get you back on the main branch.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn-primary">Back home</Link>
          <Link href="/courses" className="btn-ghost">Browse courses</Link>
        </div>
      </div>
    </section>);
}
