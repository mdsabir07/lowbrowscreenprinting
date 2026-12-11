"use client";

import { useState } from "react";

export interface FaqItem {
    question: string;
    answer: string;
}

interface FaqAccordionProps {
    items: FaqItem[];
    defaultOpenIndex?: number | null;
}

export default function FaqAccordion({
    items,
    defaultOpenIndex = 0,
}: FaqAccordionProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

    function handleToggle(index: number) {
        setOpenIndex((prev) => (prev === index ? null : index));
    }

    return (
        <div className="space-y-3.5">
            {items.map((item, index) => {
                const isOpen = openIndex === index;
                const panelId = `faq-panel-${index}`;
                const buttonId = `faq-trigger-${index}`;

                return (
                    <div
                        key={item.question}
                        className={`overflow-hidden rounded-xl border transition-colors backdrop-blur-xs ${isOpen
                                ? "border-amber-400/50 bg-zinc-900/90"
                                : "border-zinc-800 bg-zinc-900/70 hover:border-zinc-700"
                            }`}
                    >
                        <button
                            id={buttonId}
                            type="button"
                            onClick={() => handleToggle(index)}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition"
                        >
                            <span className="text-sm font-extrabold uppercase tracking-wide text-white sm:text-base">
                                {item.question}
                            </span>

                            <span
                                aria-hidden="true"
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border text-sm font-bold transition-transform duration-200 ${isOpen
                                        ? "rotate-45 border-amber-400/50 bg-amber-400/15 text-amber-400"
                                        : "border-zinc-700 bg-zinc-950/70 text-zinc-300"
                                    }`}
                            >
                                +
                            </span>
                        </button>

                        <div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            className={`grid transition-all duration-200 ease-out ${isOpen
                                    ? "grid-rows-[1fr] opacity-100"
                                    : "grid-rows-[0fr] opacity-0"
                                }`}
                        >
                            <div className="overflow-hidden">
                                <div className="border-t border-zinc-800/80 px-6 py-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                                    {item.answer}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}