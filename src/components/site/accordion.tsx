"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type AccordionItem = {
    key: string;
    marker?: string;
    title: string;
    lens?: string;
    body: string;
};

export function Accordion({
    items,
    defaultOpen = 0,
    onChange,
}: {
    items: AccordionItem[];
    defaultOpen?: number | null;
    onChange?: (i: number | null) => void;
}) {
    const [open, setOpen] = useState<number | null>(defaultOpen);

    return (
        <div className="divide-y divide-line rounded-2xl border border-line bg-paper">
            {items.map((item, i) => {
                const isOpen = open === i;
                const id = `acc-${item.key}`;
                return (
                    <div key={item.key}>
                        <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={id}
                            onClick={() => {
                                const next = isOpen ? null : i;
                                setOpen(next);
                                onChange?.(next);
                            }}
                            className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6"
                        >
                            {item.marker && (
                                <span
                                    className={cn(
                                        "grid size-9 shrink-0 place-items-center rounded-lg font-display text-base font-extrabold transition-colors",
                                        isOpen
                                            ? "bg-brand text-white"
                                            : "bg-navy/5 text-navy",
                                    )}
                                >
                                    {item.marker}
                                </span>
                            )}
                            <span className="flex-grow">
                                <span className="block font-display text-base font-bold text-navy sm:text-lg">
                                    {item.title}
                                </span>
                                {item.lens && (
                                    <span className="mt-0.5 block text-xs font-semibold uppercase tracking-wide text-slate">
                                        {item.lens}
                                    </span>
                                )}
                            </span>
                            <Plus
                                className={cn(
                                    "size-5 shrink-0 text-navy transition-transform duration-200",
                                    isOpen && "rotate-45",
                                )}
                            />
                        </button>
                        <div
                            id={id}
                            hidden={!isOpen}
                            className="px-5 pb-5 text-[15px] leading-relaxed text-slate sm:px-6 sm:pl-[4.75rem]"
                        >
                            {item.body}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
