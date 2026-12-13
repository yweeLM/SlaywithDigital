import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import {
    config,
    intensiveSessions,
    intensiveIncludes,
    roiMatrix,
    coachingFaqs,
} from "@/lib/config";
import { Reveal } from "@/components/site/reveal";
import { Accordion } from "@/components/site/accordion";
import { FinalCta } from "@/components/site/final-cta";
import { ButtonPrimary, ButtonGhost, PageHero, SectionHead } from "@/components/site/ui";

export const metadata: Metadata = {
    title: "Executive Coaching",
    description:
        "1-to-1 executive coaching for CEOs, founders and senior leaders: the 90-minute AI Readiness & Cognitive Friction Audit and the 6-session AWARE Digital Leadership intensive.",
    alternates: { canonical: "/executive-coaching" },
};

export default function ExecutiveCoaching() {
    return (
        <>
            <PageHero
                eyebrow="1-to-1 executive coaching"
                title="Lead technology & AI with clarity"
                sub="Private coaching for CEOs, founders and senior leaders who want their focus back and a calm, commercial plan for AI. Start with a 90-minute audit or go straight into the full AWARE intensive."
            >
                <ButtonPrimary href={config.links.audit90}>Book Your 90-Min Audit</ButtonPrimary>
                <ButtonGhost href={config.links.clarityCall}>Book a Clarity Call</ButtonGhost>
            </PageHero>

            {/* Two ways to start */}
            <section className="py-20 sm:py-28">
                <div className="mx-auto max-w-6xl px-5 sm:px-8">
                    <Reveal>
                        <SectionHead eyebrow="Two ways to start" title="Choose your entry point" />
                    </Reveal>
                    <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.4fr]">
                        <Reveal className="h-full">
                            <div className="flex h-full flex-col rounded-3xl border border-brand/40 bg-paper p-8">
                                <span className="self-start rounded-full bg-brand px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                                    Option 1 · Start here
                                </span>
                                <h3 className="mt-5 font-display text-2xl font-bold text-navy">
                                    90-Minute Executive AI Readiness & Cognitive Friction Audit
                                </h3>
                                <p className="mt-3 leading-relaxed text-slate">
                                    One focused session to find where notifications,
                                    fragmented workflows and AI hesitation are costing you
                                    leadership bandwidth.
                                </p>
                                <ul className="mt-5 space-y-2.5">
                                    {[
                                        "A clear map of where your focus and time are leaking",
                                        "90 minutes, 1-to-1, online",
                                        "Your 1-page Executive Action Scorecard for the next 30 days",
                                    ].map((x) => (
                                        <li key={x} className="flex gap-2.5 text-[15px] text-navy">
                                            <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                                            {x}
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-6 flex-grow font-display text-lg font-bold text-navy">
                                    {config.pricing.audit90}
                                    <span className="mt-1 block font-sans text-sm font-normal text-slate">
                                        100% credited if you upgrade to the intensive within
                                        14 days.
                                    </span>
                                </p>
                                <ButtonPrimary href={config.links.audit90} className="mt-6 self-start">
                                    Book 90-Min Audit
                                </ButtonPrimary>
                            </div>
                        </Reveal>

                        <Reveal delay={80} className="h-full">
                            <div className="flex h-full flex-col rounded-3xl bg-navy p-8 text-white">
                                <span className="self-start rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]">
                                    Option 2 · Core transformation
                                </span>
                                <h3 className="mt-5 font-display text-2xl font-bold">
                                    The 6-Session AWARE Executive Coaching Intensive
                                </h3>
                                <ol className="mt-6 grid gap-3 sm:grid-cols-2">
                                    {intensiveSessions.map((s) => (
                                        <li key={s.n} className="rounded-2xl bg-white/5 p-4">
                                            <p className="text-xs font-bold uppercase tracking-wide text-brand">
                                                Session {s.n}
                                            </p>
                                            <p className="mt-1 font-display font-bold">{s.title}</p>
                                            <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                                                {s.copy}
                                            </p>
                                        </li>
                                    ))}
                                </ol>
                                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                                    {intensiveIncludes.map((x) => (
                                        <li key={x} className="flex gap-2.5 text-sm text-white/85">
                                            <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                                            {x}
                                        </li>
                                    ))}
                                </ul>
                                <a
                                    href={config.links.clarityCall}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group mt-8 inline-flex items-center gap-2 self-start rounded-full bg-paper px-6 py-3.5 font-semibold text-navy"
                                >
                                    Discuss the intensive
                                    <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                                </a>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ROI matrix */}
            <section className="bg-cream py-20 sm:py-28">
                <div className="mx-auto max-w-6xl px-5 sm:px-8">
                    <Reveal>
                        <SectionHead
                            eyebrow="ROI & measurement"
                            title="What we measure, from the inside out"
                            sub="We set a baseline in the first session and track the same measures across three levels: you, your team and your market."
                        />
                    </Reveal>
                    <div className="mt-12 grid gap-4 md:grid-cols-3">
                        {roiMatrix.map((r, i) => (
                            <Reveal key={r.level} delay={i * 80} className="relative h-full">
                                <div className="h-full rounded-2xl border border-line bg-paper p-7">
                                    <p className="font-display text-sm font-bold text-brand">
                                        {r.level}
                                    </p>
                                    <h3 className="font-display text-xl font-bold text-navy">{r.who}</h3>
                                    <ul className="mt-4 space-y-2.5">
                                        {r.kpis.map((k) => (
                                            <li key={k} className="flex gap-2.5 text-[15px] text-slate">
                                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-navy" />
                                                {k}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                {i < roiMatrix.length - 1 && (
                                    <span
                                        aria-hidden
                                        className="absolute -right-3.5 top-1/2 z-10 hidden size-7 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper text-navy md:grid"
                                    >
                                        <ArrowRight className="size-3.5" />
                                    </span>
                                )}
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 sm:py-28">
                <div className="mx-auto max-w-3xl px-5 sm:px-8">
                    <Reveal>
                        <SectionHead eyebrow="FAQ" title="Questions leaders ask before starting" />
                    </Reveal>
                    <Reveal delay={80} className="mt-10">
                        <Accordion
                            defaultOpen={null}
                            items={coachingFaqs.map((f, i) => ({
                                key: `faq-${i}`,
                                title: f.q,
                                body: f.a,
                            }))}
                        />
                    </Reveal>
                </div>
            </section>

            <FinalCta />
        </>
    );
}
