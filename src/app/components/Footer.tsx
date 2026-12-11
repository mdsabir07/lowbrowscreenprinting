import Link from "next/link";

const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Quote", href: "/quote" },
    { label: "FAQ's", href: "/faq" },
];

export default function Footer() {
    return (
        <footer className="border-t border-zinc-800 bg-zinc-950/90 text-zinc-300 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
                <div className="space-y-1 text-sm">
                    <p className="font-extrabold uppercase tracking-wider text-white">
                        Lowbrow Screen Printing
                    </p>
                    <p className="text-zinc-400">
                        2871-A Soquel Ave. Santa Cruz, CA 95062 ·{" "}
                        <a
                            href="tel:+18319005550"
                            className="transition hover:text-amber-400"
                        >
                            (831) 900-5550
                        </a>
                    </p>
                    <p className="text-zinc-400">
                        <a
                            href="mailto:contact@lowbrowscreenprinting.com"
                            className="text-amber-400 underline-offset-4 transition hover:underline"
                        >
                            contact@lowbrowscreenprinting.com
                        </a>
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-5 text-xs font-bold uppercase tracking-widest">
                    {NAV_LINKS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-zinc-300 transition hover:text-amber-400"
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            </div>

            <div className="border-t border-zinc-900">
                <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                    <p>&copy; 2026 Lowbrow Screen Printing. All rights reserved.</p>
                    <p>Custom Screen Printing &amp; Apparel</p>
                </div>
            </div>
        </footer>
    );
}