import type { Metadata } from "next";
import Image from "next/image";
import { Award } from "lucide-react";
import { config, credentials, credentialBadges, companies } from "@/lib/config";
import { Reveal } from "@/components/site/reveal";
import { FinalCta } from "@/components/site/final-cta";
import { ButtonPrimary, Eyebrow, SectionHead } from "@/components/site/ui";

export const metadata: Metadata = {
    title: "About Yetty Williams",
    description:
        "Yetty Williams: Yale MBA, EMCC-accredited coach, cyberpsychology-trained and ADHD coaching specialist. Executive coaching and digital leadership for CEOs, founders and senior teams.",
    alternates: { canonical: "/about" },
};

export default function About() {
    return (
        <>
            <section className="bg-cream pt-32 pb-20 sm:pt-40 sm:pb-28">
                <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
                    <Reveal>
                        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl shadow-navy/10">
                            <Image
                                src={config.founder.photo}
                                alt={config.founder.name}
                                fill
                                priority
                                sizes="(min-width: 1024px) 500px, 100vw"
                                className="object-cover"
                            />
                        </div>
                    </Reveal>
                    <div>
                        <Eyebrow>About</Eyebrow>
                        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
                            Hi, I&apos;m {config.founder.name}.
                        </h1>
                        <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate">
                            <p>
                                I coach CEOs, founders and senior teams to lead
                                technology and AI with a clear head, then turn that
                                clarity into commercial growth.
                            </p>
                            <p>
                                I started in finance and strategy, with roles at
                                Bloomberg, Shell, Union Bank and Wells Fargo, and earned
                                my MBA at Yale. Then I built businesses of my own,
                                including LagosMums and Digital Savvy Parenting, and saw
                                first-hand how digital overload shapes the way leaders
                                think and decide.
                            </p>
                            <p>
                                Today I combine EMCC-accredited coaching, cyberpsychology,
                                ADHD coaching and behavioural science with hard
                                commercial strategy. I&apos;ve mentored business owners
                                on the UK Government&apos;s Help to Grow: Management
                                programme since 2022.
                            </p>
                        </div>
                        <ButtonPrimary href={config.links.clarityCall} className="mt-8">
                            Book a Clarity Call
                        </ButtonPrimary>
                    </div>
                </div>
            </section>

            <section className="py-20 sm:py-28">
                <div className="mx-auto max-w-6xl px-5 sm:px-8">
                    <Reveal>
                        <SectionHead eyebrow="Credentials" title="Training and recognition" />
                    </Reveal>
                    <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {credentialBadges.map((b) => (
                            <div key={b.title} className="rounded-2xl border border-line bg-paper p-5">
                                <Award className="size-5 text-brand" />
                                <p className="mt-3 font-display font-bold text-navy">{b.title}</p>
                                <p className="text-sm text-slate">{b.detail}</p>
                            </div>
                        ))}
                    </div>
                    <ul className="mt-8 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                        {credentials.map((c) => (
                            <li key={c} className="flex gap-2.5 text-[15px] text-navy">
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                                {c}
                            </li>
                        ))}
                    </ul>
                    <div className="mt-10 flex items-center gap-6">
                        <Image
                            src="/badge-ai-business-mentors.png"
                            alt="AI for Business Mentors, ILM Assured"
                            width={400}
                            height={400}
                            className="h-14 w-auto"
                        />
                        <Image
                            src="/badge-emcc-eia.png"
                            alt="EMCC Global Individual Accreditation, EIA Practitioner"
                            width={529}
                            height={306}
                            className="h-11 w-auto"
                        />
                    </div>
                </div>
            </section>

            <section className="border-y border-line bg-cream py-10">
                <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate">
                    Worked at & consulted with
                </p>
                <p className="mx-auto mt-4 max-w-4xl px-5 text-center font-display text-lg font-bold leading-relaxed text-navy/50">
                    {companies.join("  ·  ")}
                </p>
            </section>

            <FinalCta />
        </>
    );
}
