import type { Metadata } from "next";
import Link from "next/link";
import FaqAccordion, { type FaqItem } from "@/app/components/FaqAccordion";

export const metadata: Metadata = {
    title: "FAQ | Lowbrow Screen Printing",
    description:
        "Frequently asked questions about turnaround times, artwork files, order changes, and quotes at Lowbrow Screen Printing.",
};

interface FaqPageProps {
    backgroundImage?: string;
}

const FAQ_ITEMS: FaqItem[] = [
    {
        question: "How long does a typical screen printing order take?",
        answer:
            "Standard turnaround times vary, but typically complete around 14 days after quote approval.",
    },
    {
        question: "Can I make changes after my quote is approved?",
        answer:
            "Changes made to an order after a quote is approved are subject to additional fees.",
    },
    {
        question: "What artwork file formats and sizes are accepted?",
        answer:
            "You can attach artwork in JPG, JPEG, SVG, or PNG format up to 10MB when submitting a quote request.",
    },
    {
        question: "How do I start a custom apparel project?",
        answer:
            "Use the Request a Quote form with your name, email, item quantities (such as tees and hoodies), and project notes, or reach out directly by phone or email.",
    },
    {
        question: "Where is Lowbrow Screen Printing located?",
        answer:
            "We are located at 2871-A Soquel Ave. Santa Cruz, CA 95062. You can also call (831) 900-5550 or email contact@lowbrowscreenprinting.com.",
    },
];

export default function FaqPage({ backgroundImage }: FaqPageProps) {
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

            <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                <div className="space-y-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-400">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
                        Open for Orders · Shop FAQ
                    </span>
                    <h1 className="text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
                        Frequently Asked Questions
                    </h1>
                    <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                        Quick answers on turnaround times, artwork files, order changes,
                        and getting a quote with Lowbrow Screen Printing.
                    </p>
                </div>

                <div className="mt-10">
                    <FaqAccordion items={FAQ_ITEMS} defaultOpenIndex={0} />
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                    <Link
                        href="/quote"
                        className="rounded-md bg-amber-400 px-6 py-3 text-sm font-bold uppercase tracking-wide text-zinc-950 transition hover:bg-amber-300"
                    >
                        Request a Quote
                    </Link>
                    <Link
                        href="/about"
                        className="rounded-md animate-pulse border border-zinc-700 bg-zinc-900/70 px-6 py-3 text-sm font-bold uppercase tracking-wide text-zinc-100 transition hover:border-amber-400/60 hover:text-amber-400"
                    >
                        About the Shop
                    </Link>
                </div>
            </div>
        </main>
    );
}