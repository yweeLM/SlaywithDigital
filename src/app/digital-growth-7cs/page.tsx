import type { Metadata } from "next";
import { Compass, Users, MessageCircle, Route } from "lucide-react";
import { config, services } from "@/lib/config";
import { Reveal } from "@/components/site/reveal";
import { SevenCs } from "@/components/site/seven-cs";
import { FinalCta } from "@/components/site/final-cta";
import { ButtonPrimary, ButtonGhost, PageHero, SectionHead } from "@/components/site/ui";

export const metadata: Metadata = {
    title: "Digital Growth: The 7Cs",
    description:
        "The 7Cs to Slay With Digital: a practical framework for digital positioning, brand visibility and customer experience, delivered via 90-day strategic advisory or team implementation.",
    alternates: { canonical: "/digital-growth-7cs" },
};

const icons = [Compass, Users, MessageCircle, Route];

export default function DigitalGrowth() {
    return (
        <>
            <PageHero
                eyebrow="External execution"
                title="Once your focus is clear, scale your external presence with the 7Cs to Slay With Digital"
                sub="A practical growth framework for your digital positioning, brand visibility and customer experience."
            >
                <ButtonPrimary href={config.links.clarityCall}>Book a Strategy Call</ButtonPrimary>
                <ButtonGhost href={config.links.freeAudit}>Take the Free Digital Audit</ButtonGhost>
            </PageHero>

            <section className="py-20 sm:py-28">
                <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-2">
                    <Reveal>
                        <SectionHead
                            eyebrow="The bridge"
                            title="Why the 7Cs come after (or alongside) AWARE"
                        />
                    </Reveal>
                    <Reveal delay={80}>
                        <div className="space-y-5 text-lg leading-relaxed text-slate">
                            <p>
                                Consistent content, sharp positioning and a strong
                                customer experience all need the same thing from you:
                                protected time and clear decisions.
                            </p>
                            <p>
                                AWARE gives you that bandwidth back. The 7Cs show you
                                where to spend it. Some clients run both at once; others
                                finish the intensive first and then bring their team into
                                a 90-day 7Cs plan.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="bg-cream py-20 sm:py-28">
                <div className="mx-auto max-w-6xl px-5 sm:px-8">
                    <Reveal>
                        <SectionHead
                            eyebrow="The framework"
                            title="The 7Cs to Slay With Digital"
                            sub="A simple, repeatable system to plan your content, build your audience and turn followers into customers. Tailored to your brand."
                        />
                    </Reveal>
                    <Reveal delay={100} className="mt-12">
                        <SevenCs />
                    </Reveal>
                </div>
            </section>

            <section className="py-20 sm:py-28">
                <div className="mx-auto max-w-6xl px-5 sm:px-8">
                    <Reveal>
                        <SectionHead
                            eyebrow="How it's delivered"
                            title="90-day strategic advisory or team implementation"
                        />
                    </Reveal>
                    <div className="mt-12 grid gap-4 sm:grid-cols-2">
                        {services.map((s, i) => {
                            const Icon = icons[i] ?? Compass;
                            return (
                                <Reveal key={s.title} delay={i * 70} className="h-full">
                                    <div className="h-full rounded-2xl border border-line bg-paper p-7">
                                        <span className="grid size-11 place-items-center rounded-xl bg-brand-soft text-brand">
                                            <Icon className="size-5" />
                                        </span>
                                        <h3 className="mt-5 font-display text-xl font-bold text-navy">
                                            {s.title}
                                        </h3>
                                        <p className="mt-3 text-[15px] leading-relaxed text-slate">
                                            <span className="font-semibold text-navy">What you get:</span>{" "}
                                            {s.whatYouGet}
                                        </p>
                                        <p className="mt-2 text-[15px] leading-relaxed text-slate">
                                            <span className="font-semibold text-navy">Best for:</span>{" "}
                                            {s.bestFor}
                                        </p>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            <FinalCta title="Ready to turn clear focus into visible, measurable growth?" />
        </>
    );
}
