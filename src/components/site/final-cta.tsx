import { ArrowRight } from "lucide-react";
import { config } from "@/lib/config";
import { Reveal } from "./reveal";

export function FinalCta({
    title = "Ready to enter 2027 with clear focus and an intentional AI plan?",
}: {
    title?: string;
}) {
    return (
        <section className="bg-navy-deep py-20 text-white sm:py-28">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal>
                    <h2 className="mx-auto max-w-3xl text-center font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                        {title}
                    </h2>
                </Reveal>
                <div className="mt-12 grid gap-5 md:grid-cols-2">
                    <Reveal className="h-full">
                        <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                                Low-friction start
                            </p>
                            <h3 className="mt-3 font-display text-2xl font-bold">
                                Start with the 90-minute diagnostic
                            </h3>
                            <p className="mt-3 flex-grow leading-relaxed text-white/70">
                                Get an immediate cognitive friction and AI readiness
                                scorecard ({config.pricing.audit90}, 100% credited
                                toward the 6-session programme within 14 days).
                            </p>
                            <a
                                href={config.links.audit90}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group mt-7 inline-flex items-center justify-center gap-2 self-start rounded-full bg-brand px-6 py-3.5 font-semibold text-white transition-colors hover:bg-brand-dark"
                            >
                                Book 90-Min Audit
                                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                            </a>
                        </div>
                    </Reveal>
                    <Reveal delay={80} className="h-full">
                        <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                                Direct executive conversation
                            </p>
                            <h3 className="mt-3 font-display text-2xl font-bold">
                                Book a complimentary clarity call
                            </h3>
                            <p className="mt-3 flex-grow leading-relaxed text-white/70">
                                Talk through your 1-to-1 goals, leadership team
                                alignment or HR sponsorship options directly with{" "}
                                {config.founder.name}.
                            </p>
                            <a
                                href={config.links.clarityCall}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-7 inline-flex items-center justify-center gap-2 self-start rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors hover:border-white/70"
                            >
                                Schedule Clarity Call
                            </a>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
