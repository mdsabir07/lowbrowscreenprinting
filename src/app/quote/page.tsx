import type { Metadata } from "next";
import ContactForm from "@/app/components/ContactForm";

export const metadata: Metadata = {
    title: "Request a Quote | Lowbrow Screen Printing",
    description:
        "Request a custom screen printing quote from Lowbrow Screen Printing in Santa Cruz, CA.",
};

interface QuotePageProps {
    backgroundImage?: string;
}

export default function QuotePage({ backgroundImage }: QuotePageProps) {
    return (
        <main className="relative min-h-screen scroll-smooth py-14 sm:py-20 text-zinc-100">
            {backgroundImage ? (
                <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
                    <div
                        className="h-full w-full bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url(${backgroundImage})` }}
                    />
                    <div className="absolute inset-0 bg-zinc-950/75" />
                </div>
            ) : null}

            <ContactForm />
        </main>
    );
}