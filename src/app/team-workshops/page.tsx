import type { Metadata } from "next";
import { Check, Layers } from "lucide-react";
import { config, workshopModules, workshopOutputs, hrReasons } from "@/lib/config";
import { Reveal } from "@/components/site/reveal";
import { FinalCta } from "@/components/site/final-cta";
import { ButtonPrimary, ButtonGhost, PageHero, SectionHead } from "@/components/site/ui";

export const metadata: Metadata = {
    title: "Team Workshops & AI Readiness",
    description:
        "A half-day Leadership Alignment & AI Readiness Workshop for CEOs and Heads of HR: AWARE principles, AI Readiness Pillars, Five AI Mindsets and stakeholder mapping.",
    alternates: { canonical: "/team-workshops" },
};

const brochureHref = `mailto:${config.contact.email}?subject=${encodeURIComponent(
    "Corporate workshop brochure request",
)}`;

export default function TeamWorkshops() {
    return (
        <>
            <PageHero
                eyebrow="For CEOs & Heads of HR"
                title="Turn executive clarity into measurable team-wide AI readiness"
                sub="A half-day workshop for leadership teams who want to adopt AI without burning people out or leaving them behind."
            >
                <ButtonPrimary href={config.links.clarityCall}>Book an HR Discovery Call</ButtonPrimary>
                <ButtonGhost href={brochureHref}>Request the Workshop Brochure</ButtonGhost>
            </PageHero>

            <section className="py-20 sm:py-28">
                <div className="mx-auto max-w-6xl px-5 sm:px-8">
                    <Reveal>
                        <SectionHead
                            eyebrow="The workshop"
                            title="Half-Day Leadership Alignment & AI Readiness Workshop"
                            sub="Four practical tools, one session. Your leadership team leaves with a shared view of where you stand on AI and who needs bringing along."
                        />
                    </Reveal>
                    <div className="mt-12 grid gap-4 sm:grid-cols-2">
                        {workshopModules.map((m, i) => (
                            <Reveal key={m.title} delay={i * 70} className="h-full">
                                <div className="h-full rounded-2xl border border-line bg-paper p-7">
                                    <span className="grid size-11 place-items-center rounded-xl bg-navy text-white">
                                        <Layers className="size-5" />
                                    </span>
                                    <h3 className="mt-5 font-display text-xl font-bold text-navy">
                                        {m.title}
                                    </h3>
                                    <p className="mt-2 leading-relaxed text-slate">{m.copy}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                    <Reveal delay={120}>
                        <div className="mt-8 rounded-2xl bg-cream p-7">
                            <p className="font-display font-bold text-navy">You leave with</p>
                            <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
                                {workshopOutputs.map((o) => (
                                    <li key={o} className="flex gap-2.5 text-[15px] text-navy">
                                        <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                                        {o}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="bg-navy py-20 text-white sm:py-28">
                <div className="mx-auto max-w-6xl px-5 sm:px-8">
                    <Reveal>
                        <SectionHead
                            onDark
                            eyebrow="For HR & L&D"
                            title="Why neuro-inclusive, cyberpsychology-backed change works"
                            sub="AI adoption is a people project. This approach protects wellbeing while your teams take on new tools."
                        />
                    </Reveal>
                    <div className="mt-12 grid gap-4 md:grid-cols-3">
                        {hrReasons.map((r, i) => (
                            <Reveal key={r.title} delay={i * 80} className="h-full">
                                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-7">
                                    <h3 className="font-display text-lg font-bold">{r.title}</h3>
                                    <p className="mt-2 leading-relaxed text-white/70">{r.copy}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                    <Reveal delay={200}>
                        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
                            <ButtonPrimary href={config.links.clarityCall}>Book HR Discovery Call</ButtonPrimary>
                            <ButtonGhost onDark href={brochureHref}>
                                Request Corporate Workshop Brochure
                            </ButtonGhost>
                        </div>
                    </Reveal>
                </div>
            </section>

            <FinalCta />
        </>
    );
}
