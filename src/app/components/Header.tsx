"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Quote", href: "/quote" },
    { label: "FAQ's", href: "/faq" },
];

export default function Header() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);
    const [prevPathname, setPrevPathname] = useState(pathname);

    // Reset mobile menu when route changes without needing useEffect
    if (prevPathname !== pathname) {
        setPrevPathname(pathname);
        if (menuOpen) {
            setMenuOpen(false);
        }
    }

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-6xl min-w-0 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                {/* Brand / Logo Slot — always left-aligned */}
                <Link
                    href="/"
                    className="group flex min-w-0 shrink-0 items-center justify-start focus:outline-none"
                    aria-label="Lowbrow Screen Printing Home"
                >
                    <Image
                        src="/lowbrow-new-logobw.jpg"
                        alt="Lowbrow Screen Printing Logo"
                        width={290}
                        height={80}
                        priority
                        className="h-14 lg:min-h-18 w-auto max-w-47.5 object-contain object-left sm:h-14 sm:max-w-none"
                    />
                </Link>

                {/* Desktop Navigation + Primary CTA */}
                <div className="hidden items-center gap-6 md:flex">
                    <nav aria-label="Primary Navigation" className="flex items-center gap-6">
                        {NAV_LINKS.map((item) => {
                            const active = isActive(item.href);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    aria-current={active ? "page" : undefined}
                                    className={`text-sm font-bold uppercase tracking-widest transition-colors ${active
                                            ? "text-amber-400"
                                            : "text-zinc-300 hover:text-white"
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <Link
                        href="/quote"
                        className="whitespace-nowrap rounded-md bg-amber-400 px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-zinc-950 transition hover:bg-amber-300 sm:px-5"
                    >
                        Request a Quote
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-nav-drawer"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    className="inline-flex animate-pulse h-10 w-10 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900/80 text-zinc-100 transition hover:border-amber-400/60 hover:text-amber-400 md:hidden"
                >
                    {menuOpen ? (
                        <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            aria-hidden="true"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            aria-hidden="true"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Responsive Mobile Drawer (includes route links + Request a Quote CTA) */}
            {menuOpen && (
                <div
                    id="mobile-nav-drawer"
                    className="border-t border-zinc-800 bg-zinc-950/95 backdrop-blur-md md:hidden"
                >
                    <div className="mx-auto flex max-w-6xl flex-col space-y-1 px-4 py-4 sm:px-6">
                        <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
                            {NAV_LINKS.map((item) => {
                                const active = isActive(item.href);
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setMenuOpen(false)}
                                        aria-current={active ? "page" : undefined}
                                        className={`rounded-md px-3 py-2.5 text-sm font-bold uppercase tracking-wider transition-colors ${active
                                                ? "bg-zinc-900 text-amber-400"
                                                : "text-zinc-200 hover:bg-zinc-900/70 hover:text-white"
                                            }`}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="pt-3">
                            <Link
                                href="/quote"
                                onClick={() => setMenuOpen(false)}
                                className="block w-full rounded-md bg-amber-400 px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-zinc-950 transition hover:bg-amber-300"
                            >
                                Request a Quote
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}