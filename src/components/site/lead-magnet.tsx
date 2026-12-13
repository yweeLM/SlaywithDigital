"use client";

import { useState } from "react";
import { ArrowRight, FileText, Check } from "lucide-react";
import { config } from "@/lib/config";

/**
 * Slim banner under the hero. If NEXT_PUBLIC_LEAD_FORM_ENDPOINT is set the
 * opt-in form POSTs {firstName, email} there; otherwise it shows a single
 * button to the free audit so no one types details that go nowhere.
 */
export function LeadMagnet() {
    const endpoint = config.links.leadFormEndpoint;
    const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
        "idle",
    );

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setStatus("sending");
        try {
            const res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    firstName: data.get("firstName"),
                    email: data.get("email"),
                    source: "swd-3min-audit",
                }),
            });
            setStatus(res.ok ? "done" : "error");
        } catch {
            setStatus("error");
        }
    }

    return (
        <section id="audit" className="scroll-mt-20 bg-navy text-white">
            <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[auto_1fr_auto] lg:gap-10">
                {/* PDF preview thumbnail */}
                <div className="hidden w-28 rotate-[-4deg] rounded-lg bg-paper p-3 text-navy shadow-2xl lg:block">
                    <FileText className="size-5 text-brand" />
                    <p className="mt-2 font-display text-[11px] font-extrabold leading-tight">
                        The 3-Minute Executive Digital & AI Readiness Audit
                    </p>
                    <div className="mt-2 space-y-1">
                        <div className="h-1 rounded bg-navy/15" />
                        <div className="h-1 w-4/5 rounded bg-navy/15" />
                        <div className="h-1 w-3/5 rounded bg-brand/40" />
                    </div>
                </div>

                <div>
                    <h3 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
                        Is your brain ready to lead AI in 2027, or just reacting to
                        it?
                    </h3>
                    <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-white/75">
                        Download{" "}
                        <strong className="font-semibold text-white">
                            The 3-Minute Executive Digital & AI Readiness Audit
                        </strong>{" "}
                        to score your attention leaks, automatic tech loops and
                        leadership boundaries. You get an instant action plan.
                    </p>
                </div>

                {endpoint ? (
                    status === "done" ? (
                        <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 font-semibold">
                            <Check className="size-5 text-brand" />
                            Check your inbox for the audit.
                        </p>
                    ) : (
                        <form
                            onSubmit={onSubmit}
                            className="grid gap-2.5 sm:grid-cols-[1fr_1fr_auto] lg:w-[34rem]"
                        >
                            <label className="sr-only" htmlFor="lm-name">
                                First name
                            </label>
                            <input
                                id="lm-name"
                                name="firstName"
                                required
                                placeholder="First name"
                                className="rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-white/60 focus:outline-none"
                            />
                            <label className="sr-only" htmlFor="lm-email">
                                Work email
                            </label>
                            <input
                                id="lm-email"
                                name="email"
                                type="email"
                                required
                                placeholder="Work email"
                                className="rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-white/60 focus:outline-none"
                            />
                            <button
                                type="submit"
                                disabled={status === "sending"}
                                className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
                            >
                                {status === "sending"
                                    ? "Sending…"
                                    : "Send Me the Free 3-Min Audit"}
                            </button>
                            {status === "error" && (
                                <p className="text-sm text-white/80 sm:col-span-3">
                                    Something went wrong. Please try again.
                                </p>
                            )}
                        </form>
                    )
                ) : (
                    <a
                        href={config.links.freeAudit}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                    >
                        Send Me the Free 3-Min Audit
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </a>
                )}
            </div>
        </section>
    );
}
