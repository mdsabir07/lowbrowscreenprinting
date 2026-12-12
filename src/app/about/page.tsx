import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "About | Lowbrow Screen Printing",
    description:
        "Custom screen printing and apparel in Santa Cruz, CA. Learn about our shop, turnaround times, and order process.",
};

interface AboutPageProps {
    backgroundImage?: string;
}

export default function AboutPage({ backgroundImage }: AboutPageProps) {
    return (
        <main className="relative min-h-screen scroll-smooth text-zinc-100">
            {backgroundImage ? (
                <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
                    <div
                        className="h-full w-full bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url(${backgroundImage})` }}
                    />
                    <div className="absolute inset-0 bg-zinc-950/75" />
                </div>
            ) : null}

            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                {/* Top Eyebrow & Heading */}
                <div className="max-w-3xl space-y-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-400">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                        About the Shop
                    </span>
                    <h1 className="text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
                        Lowbrow Screen Printing
                    </h1>
                    <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                        Custom screen printing and apparel based in Santa Cruz, California.
                        We help bands, brands, events, and businesses turn artwork into
                        reliable runs of tees, hoodies, and merch.
                    </p>
                </div>

                {/* Two-Column Content Grid */}
                <div className="mt-12 grid gap-8 lg:grid-cols-12">
                    {/* Left Column: Shop Story & What to Expect */}
                    <section className="space-y-6 rounded-xl border border-zinc-800 bg-zinc-900/75 p-6 backdrop-blur-xs sm:p-8 lg:col-span-7">
                        <div className="space-y-3">
                            {/* <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                                Open for Orders
                            </span> */}
                            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-400">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
                                Open for Orders
                            </span>
                            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-white">
                                We Are Accepting New Projects
                            </h2>
                            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                                Whether you are printing a small batch or planning a larger run
                                of tees and hoodies, you can reach out directly by email or
                                submit your specs through our quote form to get started.
                            </p>
                        </div>

                        <div className="space-y-3 border-t border-zinc-800 pt-6">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                                Turnaround &amp; Order Terms
                            </h3>
                            <ul className="space-y-2.5 text-sm text-zinc-300">
                                <li>
                                    Standard turnaround times vary, but typically complete around{" "}
                                    <strong className="font-semibold text-white">
                                        14 days after quote approval
                                    </strong>
                                    .
                                </li>
                                <li>
                                    Changes made to an order after a quote is approved are subject
                                    to additional fees.
                                </li>
                                <li>
                                    Artwork files can be shared in{" "}
                                    <strong className="font-semibold text-white">
                                        JPG, JPEG, SVG, or PNG
                                    </strong>{" "}
                                    format (up to 10MB).
                                </li>
                            </ul>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            <Link
                                href="/quote"
                                className="rounded-md bg-amber-400 px-5 py-3 text-sm font-bold uppercase tracking-wide text-zinc-950 transition hover:bg-amber-300"
                            >
                                Request a Quote
                            </Link>
                            <Link
                                href="/faq"
                                className="rounded-md animate-pulse border border-zinc-700 bg-zinc-950/60 px-5 py-3 text-sm font-bold uppercase tracking-wide text-zinc-100 transition hover:border-amber-400/60 hover:text-amber-400"
                            >
                                Read FAQ
                            </Link>
                        </div>
                    </section>

                    {/* Right Column: Shop Location & Direct Contact */}
                    <aside className="space-y-6 rounded-xl border border-zinc-800 bg-zinc-900/75 p-6 backdrop-blur-xs sm:p-8 lg:col-span-5">
                        <div className="space-y-1">
                            {/* <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                                Shop Details
                            </span> */}
                            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-400">
                                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                                Shop Details
                            </span>
                            <h2 className="text-xl font-extrabold uppercase tracking-tight text-white mt-2">
                                Lowbrow Screen Printing
                            </h2>
                        </div>

                        <ul className="mt-5 space-y-4 text-sm text-zinc-300">
                            {/* Address */}
                            <li className="flex items-start gap-3">
                                <svg
                                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-400"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={1.8}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                                    />
                                </svg>
                                <span className="italic text-zinc-300">
                                    2871-A Soquel Ave. <br /> Santa Cruz, CA 95062
                                </span>
                            </li>

                            {/* Phone */}
                            <li className="flex items-center gap-3">
                                <svg
                                    className="h-5 w-5 shrink-0 text-amber-400"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={1.8}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                                    />
                                </svg>
                                <a
                                    href="tel:+18319005550"
                                    className="italic transition hover:text-amber-400"
                                >
                                    (831) 900-5550
                                </a>
                            </li>

                            {/* Email */}
                            <li className="flex items-center gap-3">
                                <svg
                                    className="h-5 w-5 shrink-0 text-amber-400"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={1.8}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                                    />
                                </svg>
                                <a
                                    href="mailto:contact@lowbrowscreenprinting.com"
                                    className="underline decoration-zinc-600 underline-offset-4 transition hover:text-amber-400 hover:decoration-amber-400"
                                >
                                    contact@lowbrowscreenprinting.com
                                </a>
                            </li>
                        </ul>   
                    </aside>
                </div>
            </div>
        </main>
    );
}