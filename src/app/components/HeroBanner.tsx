import Link from "next/link";

interface HeroBannerProps {
    backgroundImage?: string;
    ctaLabel?: string;
    ctaHref?: string;
}

export default function HeroBanner({
    backgroundImage = "/lowbrow-banner4.png",
    ctaLabel = "Get a Custom Quote",
    ctaHref = "/quote",
}: HeroBannerProps) {
    return (
        <section
            aria-label="Lowbrow Screen Printing Hero Banner"
            className="relative flex w-full items-center justify-center overflow-hidden border-b border-zinc-800/80 bg-zinc-950 sm:min-h-100 lg:min-h-150"
        >
            {/* Background Artwork Layer */}
            {backgroundImage ? (
                <div
                    aria-hidden="true"
                    className="absolute inset-0 min-h-80 lg:min-h-120 bg-contain bg-center bg-no-repeat"
                    style={{ backgroundImage: `url(${backgroundImage})` }}
                />
            ) : null}

            {/* Subtle Bottom Fade into Page Content */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-zinc-950 to-transparent"
            />

            {/* Centered CTA Positioned Below the Artwork Centerpiece */}
            <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 pt-60 pb-12 text-center sm:px-6 sm:pt-80 lg:px-8 lg:pt-110">
                <Link
                    href={ctaHref}
                    className="rounded-md bg-amber-400 px-7 py-3.5 text-xs font-extrabold uppercase tracking-widest text-zinc-950 shadow-lg shadow-black/50 transition hover:bg-amber-300 sm:px-8 sm:py-4 sm:text-sm"
                >
                    {ctaLabel}
                </Link>
            </div>
        </section>
    );
}