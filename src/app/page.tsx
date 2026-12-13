import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Brain, Users, TrendingUp, Star, Award } from "lucide-react";
import {
    config,
    impactCards,
    roadmap,
    credentialBadges,
    testimonials,
    testimonialOutcomes,
} from "@/lib/config";
import { Reveal } from "@/components/site/reveal";
import { LeadMagnet } from "@/components/site/lead-magnet";
import { AwareModel } from "@/components/site/aware-model";
import { FinalCta } from "@/components/site/final-cta";
import {
    ButtonPrimary,
    ButtonGhost,
    Eyebrow,
    SectionHead,
    SmartLink,
} from "@/components/site/ui";
import { cn } from "@/lib/utils";

export default function Home() {
    return (
        <div id="top">
            <Hero />
            <LeadMagnet />
            <Philosophy />
            <ThePlan />
            <Aware />
            <WhyWorkWithMe />
            <Proof />
            <FinalCta />
        </div>
    );
}

/* 1. Hero ---------------------------------------------------------------- */

function Hero() {
    const trust = [
        "EMCC-Accredited Coach",
        "Yale MBA",
        "Cyberpsychology & ADHD Coaching Specialist",
        "10+ Years Executive Experience",
    ];
    return (
        <section className="relative overflow-hidden bg-cream pt-28 pb-16 sm:pt-36 sm:pb-20">
            <div
                aria-hidden
                className="pointer-events-none absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-navy/5 blur-3xl"
            />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[3fr_2fr]">
                <div>
                    <Reveal>
                        <span className="inline-flex items-start gap-2 rounded-2xl border border-line bg-paper px-3.5 py-1.5 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.14em] text-slate sm:rounded-full">
                            <span className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-brand" />
                            <span>
                                Yale MBA • EMCC-Accredited Coach • Cyberpsychology & ADHD
                                Leadership
                            </span>
                        </span>
                    </Reveal>
                    <Reveal delay={60}>
                        <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-navy sm:text-5xl lg:text-[3.6rem]">
                            Upgrade how you lead internally.{" "}
                            <span className="text-brand">
                                Deliver measurable digital & AI results externally.
                            </span>
                        </h1>
                    </Reveal>
                    <Reveal delay={120}>
                        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">
                            Digital transformation stalls when the leader at the helm
                            is overloaded. I work privately with CEOs, founders and
                            senior teams to clear cognitive friction, build goal-led AI
                            confidence and bring stakeholders with you. The result:
                            measurable team performance and commercial growth.
                        </p>
                    </Reveal>
                    <Reveal delay={180}>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                            <ButtonPrimary href={config.links.clarityCall} className="text-center sm:whitespace-nowrap">
                                Book Your Executive Clarity Call
                            </ButtonPrimary>
                            <ButtonGhost href="#audit" className="text-center sm:whitespace-nowrap">
                                Take the Free 3-Minute AI Readiness Audit
                            </ButtonGhost>
                        </div>
                    </Reveal>
                    <Reveal delay={240}>
                        <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate">
                            {trust.map((t, i) => (
                                <li key={t} className="flex items-center gap-4">
                                    {i > 0 && (
                                        <span aria-hidden className="text-line">
                                            |
                                        </span>
                                    )}
                                    <span className="font-medium">{t}</span>
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>

                <Reveal delay={160}>
                    <HeroVisual />
                </Reveal>
            </div>
        </section>
    );
}

function HeroVisual() {
    const steps = [
        { n: "1", label: "Inner Clarity", sub: "AWARE" },
        { n: "2", label: "Team & AI Readiness", sub: "Workshops" },
        { n: "3", label: "External Growth", sub: "The 7Cs" },
    ];
    return (
        <div className="relative mx-auto w-full max-w-sm">
            <div className="overflow-hidden rounded-3xl border border-line bg-paper shadow-xl shadow-navy/10">
                <div className="relative aspect-[4/5] w-full">
                    <Image
                        src={config.founder.photo}
                        alt={`${config.founder.name}, executive coach`}
                        fill
                        priority
                        sizes="(min-width: 1024px) 384px, 90vw"
                        className="object-cover"
                    />
                </div>
            </div>
            <div className="relative -mt-14 mx-4 rounded-2xl border border-line bg-paper p-4 shadow-lg sm:mx-6">
                <ol className="flex items-center justify-between gap-1">
                    {steps.map((s, i) => (
                        <li key={s.n} className="flex items-center gap-1">
                            <div className="text-center">
                                <span
                                    className={cn(
                                        "mx-auto grid size-8 place-items-center rounded-full font-display text-sm font-bold",
                                        i === 0
                                            ? "bg-brand text-white"
                                            : "bg-navy text-white",
                                    )}
                                >
                                    {s.n}
                                </span>
                                <p className="mt-1.5 text-[11px] font-bold leading-tight text-navy">
                                    {s.label}
                                </p>
                                <p className="text-[10px] text-slate">{s.sub}</p>
                            </div>
                            {i < steps.length - 1 && (
                                <ArrowRight className="mb-6 size-4 shrink-0 text-slate/50" />
                            )}
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}

/* 3. Philosophy ---------------------------------------------------------- */

function Philosophy() {
    const icons = [Brain, Users, TrendingUp];
    return (
        <section className="py-20 sm:py-28">
            <div className="mx-auto max-w-[800px] px-5 sm:px-8">
                <Reveal>
                    <Eyebrow>The inside-out philosophy</Eyebrow>
                </Reveal>
                <Reveal delay={60}>
                    <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                        Why internal clarity is your greatest commercial multiplier
                    </h2>
                </Reveal>
                <Reveal delay={120}>
                    <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate">
                        <p>
                            Most consultants hand you technology checklists without
                            understanding how the human brain responds to digital
                            overload and change. Traditional coaches offer
                            surface-level motivation without commercial rigour or AI
                            fluency. Neither creates lasting business change.
                        </p>
                        <p>
                            Real digital transformation happens from the{" "}
                            <strong className="text-navy">inside out</strong>. I bring
                            together cyberpsychology, evidence-based behavioural
                            science, neuro-inclusive leadership principles and Yale
                            MBA commercial strategy to help you cut context-switching,
                            calm always-on reactivity and build intentional AI
                            confidence. When you upgrade how you lead inside, two
                            measurable shifts follow: your team gets on board faster,
                            and your external growth scales without burnout.
                        </p>
                    </div>
                </Reveal>
            </div>

            <div className="mx-auto mt-14 grid max-w-6xl gap-4 px-5 sm:px-8 md:grid-cols-3">
                {impactCards.map((c, i) => {
                    const Icon = icons[i];
                    return (
                        <Reveal key={c.title} delay={i * 80} className="h-full">
                            <div className="h-full rounded-2xl border border-line bg-cream p-7">
                                <span className="grid size-11 place-items-center rounded-xl bg-navy text-white">
                                    <Icon className="size-5" />
                                </span>
                                <p className="mt-5 font-display text-sm font-bold text-brand">
                                    {i + 1}. {c.who}
                                </p>
                                <h3 className="mt-1 font-display text-xl font-bold text-navy">
                                    {c.title}
                                </h3>
                                <p className="mt-2 leading-relaxed text-slate">{c.copy}</p>
                            </div>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}

/* 4. The Plan ------------------------------------------------------------ */

function ThePlan() {
    return (
        <section id="the-plan" className="scroll-mt-20 bg-cream py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <Reveal>
                    <SectionHead
                        center
                        eyebrow="The plan"
                        title="One clear plan: from cognitive overload to measurable growth"
                        sub="Whether you start with a quick diagnostic or a full leadership intensive, every engagement follows a structured, commercial progression."
                    />
                </Reveal>

                <div className="mt-14 grid gap-5 lg:grid-cols-3">
                    {roadmap.map((r, i) => {
                        const href = r.href === "AUDIT90" ? config.links.audit90 : r.href;
                        const note =
                            r.note === "audit"
                                ? `${config.pricing.audit90}. 100% credited if you upgrade to the 6-session intensive within 14 days.`
                                : r.note;
                        return (
                            <Reveal key={r.step} delay={i * 90} className="relative h-full">
                                <SmartLink
                                    href={href}
                                    className={cn(
                                        "group flex h-full flex-col rounded-3xl border bg-paper p-7 transition-all duration-200 hover:-translate-y-1 hover:border-brand hover:shadow-2xl hover:shadow-navy/10 sm:p-8",
                                        i === 0 ? "border-brand/40" : "border-line",
                                    )}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-display text-sm font-extrabold tracking-wide text-slate">
                                            STEP {r.step}
                                        </span>
                                        <span
                                            className={cn(
                                                "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]",
                                                i === 0
                                                    ? "bg-brand text-white"
                                                    : "bg-navy/5 text-navy",
                                            )}
                                        >
                                            {r.badge}
                                        </span>
                                    </div>
                                    <p className="mt-6 text-sm font-semibold text-brand">
                                        {r.stage}
                                    </p>
                                    <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-navy">
                                        {r.title}
                                    </h3>
                                    <p className="mt-3 leading-relaxed text-slate">
                                        {r.copy}
                                    </p>
                                    <p className="mt-4 flex-grow text-sm italic text-slate/90">
                                        {note}
                                    </p>
                                    <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-navy group-hover:text-brand">
                                        {r.cta}
                                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                                    </span>
                                </SmartLink>
                                {i < roadmap.length - 1 && (
                                    <span
                                        aria-hidden
                                        className="absolute -right-4 top-1/2 z-10 hidden size-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper text-navy shadow lg:grid"
                                    >
                                        <ArrowRight className="size-4" />
                                    </span>
                                )}
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* 5. AWARE --------------------------------------------------------------- */

function Aware() {
    return (
        <section className="py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal>
                    <SectionHead
                        eyebrow="The methodology"
                        title="Inside the AWARE Digital Leadership Model"
                        sub="Where cyberpsychology, behavioural science, neuro-inclusive leadership and commercial strategy come together."
                    />
                </Reveal>
                <Reveal delay={100} className="mt-12">
                    <AwareModel />
                </Reveal>
            </div>
        </section>
    );
}

/* 6. Why work with me ---------------------------------------------------- */

function WhyWorkWithMe() {
    return (
        <section className="bg-cream py-20 sm:py-28">
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
                <Reveal>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl shadow-navy/10">
                        <Image
                            src={config.founder.photo}
                            alt={config.founder.name}
                            fill
                            sizes="(min-width: 1024px) 560px, 100vw"
                            className="object-cover"
                        />
                    </div>
                </Reveal>
                <div>
                    <Reveal>
                        <Eyebrow>Why work with {config.founder.name}</Eyebrow>
                    </Reveal>
                    <Reveal delay={60}>
                        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                            Commercial MBA rigour meets deep human & neuro-inclusive
                            expertise
                        </h2>
                    </Reveal>
                    <Reveal delay={120}>
                        <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate">
                            <p>
                                I help leaders change how they work on the inside so
                                measurable commercial change can happen on the
                                outside.
                            </p>
                            <p>
                                With a <strong className="text-navy">Yale MBA</strong>,{" "}
                                <strong className="text-navy">EMCC accreditation</strong>,
                                over 10 years of coaching experience, and specialist
                                training in cyberpsychology and ADHD coaching, I bring
                                together disciplines most consultants keep in silos.
                                Modern digital and AI environments are engineered to
                                hijack attention, especially for neurodivergent and
                                fast-moving entrepreneurial brains. Together, we pair
                                evidence-based behavioural science with commercial
                                strategy to build practical cognitive scaffolding, so
                                you and your team lead technology with intent.
                            </p>
                        </div>
                    </Reveal>
                    <div className="mt-8 grid gap-3 sm:grid-cols-2">
                        {credentialBadges.map((b, i) => (
                            <Reveal key={b.title} delay={i * 60}>
                                <div className="flex h-full items-start gap-3 rounded-2xl border border-line bg-paper p-4">
                                    <Award className="mt-0.5 size-5 shrink-0 text-brand" />
                                    <div>
                                        <p className="font-display font-bold text-navy">
                                            {b.title}
                                        </p>
                                        <p className="text-sm text-slate">{b.detail}</p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                    <Reveal delay={200}>
                        <Link
                            href="/about"
                            className="group mt-8 inline-flex items-center gap-1.5 font-semibold text-navy hover:text-brand"
                        >
                            More about {config.founder.name.split(" ")[0]}
                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

/* 7. Proof --------------------------------------------------------------- */

function Proof() {
    return (
        <section className="py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal>
                    <SectionHead center title="Measurable shifts from leaders like you" />
                </Reveal>
                <div className="mt-12 grid gap-5 lg:grid-cols-3">
                    {testimonials.map((t, i) => (
                        <Reveal key={t.name} delay={i * 80} className="h-full">
                            <figure className="flex h-full flex-col rounded-2xl border border-line bg-cream p-7">
                                <p className="font-display text-lg font-bold leading-snug text-navy">
                                    {testimonialOutcomes[i]}
                                </p>
                                <div className="mt-3 flex gap-0.5 text-brand">
                                    {Array.from({ length: 5 }).map((_, s) => (
                                        <Star key={s} className="size-4 fill-current" />
                                    ))}
                                </div>
                                <blockquote className="mt-4 flex-grow text-[15px] leading-relaxed text-navy/80">
                                    &ldquo;{t.quote}&rdquo;
                                </blockquote>
                                <figcaption className="mt-5 text-sm font-semibold text-slate">
                                    {t.name}
                                </figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
