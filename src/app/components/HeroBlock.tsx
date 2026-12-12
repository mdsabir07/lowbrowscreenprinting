import Link from "next/link";

export default function HeroBlock() {
    return (
        <section className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
                Open for Orders · Santa Cruz, CA
            </span>

            <h1 className="text-4xl font-black uppercase tracking-tight text-white sm:text-6xl">
                Custom Screen Printing &amp; Apparel
            </h1>

            <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                We are accepting new projects. Standard turnaround times vary, but
                typically complete around{" "}
                <strong className="font-semibold text-white">
                    14 days after quote approval
                </strong>
                .
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                    href="/quote"
                    className="rounded-md bg-amber-400 px-6 py-3 text-sm font-bold uppercase tracking-wide text-zinc-950 transition hover:bg-amber-300"
                >
                    Get a Custom Quote
                </Link>
                <Link
                    href="/about"
                    className="rounded-md border border-zinc-700 bg-zinc-900/70 px-6 py-3 text-sm font-bold uppercase tracking-wide animate-pulse text-zinc-100 transition hover:border-amber-400/60 hover:text-amber-400"
                >
                    About the Shop
                </Link>
            </div>
        </section>
    )
}