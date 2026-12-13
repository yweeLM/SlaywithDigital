"use client";

import { useState } from "react";
import { aware } from "@/lib/config";
import { cn } from "@/lib/utils";
import { Accordion } from "./accordion";

export function AwareModel() {
    const [active, setActive] = useState<number | null>(0);

    return (
        <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <div className="rounded-3xl bg-navy p-8 text-white sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                    The AWARE model
                </p>
                <ol className="mt-6 space-y-3">
                    {aware.map((a, i) => (
                        <li key={`${a.letter}-${i}`} className="flex items-center gap-4">
                            <span
                                className={cn(
                                    "grid size-12 shrink-0 place-items-center rounded-xl font-display text-2xl font-extrabold transition-colors duration-200",
                                    active === i
                                        ? "bg-brand text-white"
                                        : "bg-white/10 text-white/80",
                                )}
                            >
                                {a.letter}
                            </span>
                            <span
                                className={cn(
                                    "font-display text-base font-semibold transition-colors",
                                    active === i ? "text-white" : "text-white/60",
                                )}
                            >
                                {a.title}
                            </span>
                        </li>
                    ))}
                </ol>
            </div>

            <Accordion
                items={aware.map((a, i) => ({
                    key: `aware-${i}`,
                    marker: a.letter,
                    title: a.title,
                    lens: a.lens,
                    body: a.copy,
                }))}
                onChange={setActive}
            />
        </div>
    );
}
