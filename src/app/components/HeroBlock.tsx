import Link from "next/link";

interface HeroBlockProps {
    backgroundImage?: string;
}

export default function HeroBlock({ backgroundImage }: HeroBlockProps) {
    return (
        <section
            aria-label="Custom Screen Printing Overview"
            className="relative overflow-hidden bg-zinc-950/90"
        >
            {backgroundImage ? (
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-0 -z-10"
                >
                    <div
                        className="h-full w-full bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url(${backgroundImage})` }}
                    />
                    <div className="absolute inset-0 bg-zinc-950/80" />
                </div>
            ) : null}

            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
                {/* Your Customized HeroBlock Content on the Left */}
                <div className="max-w-3xl space-y-5 lg:col-span-7">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-400">
                        <span
                            className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"
                            aria-hidden="true"
                        />
                        Open for Orders · Santa Cruz, CA
                    </span>

                    <h1 className="text-3xl font-black uppercase tracking-tight text-white sm:text-6xl">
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
                            className="animate-pulse rounded-md border border-zinc-700 bg-zinc-900/70 px-6 py-3 text-sm font-bold uppercase tracking-wide text-zinc-100 transition hover:border-amber-400/60 hover:text-amber-400"
                        >
                            About the Shop
                        </Link>
                    </div>
                </div>

                {/* Right Column Card to Balance Wide Desktop Screens */}
                <aside className="rounded-xl border border-zinc-800 bg-zinc-900/75 p-6 shadow-xl backdrop-blur-xs sm:p-7 lg:col-span-5">
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
                                Shop Info
                            </p>
                            <h2 className="mt-1 text-lg font-extrabold uppercase tracking-tight text-white">
                                Lowbrow Screen Printing
                            </h2>
                        </div>
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                            Open
                        </span>
                    </div>

                    <dl className="mt-5 space-y-4 text-sm">
                        <div className="flex items-start justify-between gap-4">
                            <dt className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                                Turnaround
                            </dt>
                            <dd className="text-right font-semibold text-white">
                                ~14 days after quote approval
                            </dd>
                        </div>

                        <div className="flex items-start justify-between gap-4 border-t border-zinc-800/80 pt-4">
                            <dt className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                                Artwork Files
                            </dt>
                            <dd className="text-right text-zinc-200">
                                JPG, JPEG, SVG, PNG (max 10MB)
                            </dd>
                        </div>

                        <div className="flex items-start justify-between gap-4 border-t border-zinc-800/80 pt-4">
                            <dt className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                                Address
                            </dt>
                            <dd className="text-right text-zinc-200">
                                2871-A Soquel Ave. Santa Cruz, CA 95062
                            </dd>
                        </div>

                        <div className="flex items-start justify-between gap-4 border-t border-zinc-800/80 pt-4">
                            <dt className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                                Contact
                            </dt>
                            <dd className="text-right">
                                <a
                                    href="tel:+18319005550"
                                    className="font-medium text-amber-400 transition hover:underline"
                                >
                                    (831) 900-5550
                                </a>
                            </dd>
                        </div>
                    </dl>

                    <div className="mt-6 border-t border-zinc-800 pt-4 text-xs text-zinc-400">
                        Changes after quote approval are subject to additional fees.{" "}
                        <Link
                            href="/faq"
                            className="font-semibold text-zinc-200 underline-offset-4 hover:text-amber-400 hover:underline"
                        >
                            Read FAQ →
                        </Link>
                    </div>
                </aside>
            </div>
        </section>
    );
}