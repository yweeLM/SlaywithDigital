import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Eyebrow({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <span
            className={cn(
                "font-display text-xs font-bold uppercase tracking-[0.2em] text-brand",
                className,
            )}
        >
            {children}
        </span>
    );
}

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

export function SmartLink({
    href,
    className,
    children,
}: {
    href: string;
    className?: string;
    children: React.ReactNode;
}) {
    if (isExternal(href)) {
        return (
            <a
                href={href}
                className={className}
                {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
            >
                {children}
            </a>
        );
    }
    return (
        <Link href={href} className={className}>
            {children}
        </Link>
    );
}

export function ButtonPrimary({
    href,
    children,
    className,
}: {
    href: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <SmartLink
            href={href}
            className={cn(
                "group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark",
                className,
            )}
        >
            {children}
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
        </SmartLink>
    );
}

export function ButtonGhost({
    href,
    children,
    className,
    onDark = false,
}: {
    href: string;
    children: React.ReactNode;
    className?: string;
    onDark?: boolean;
}) {
    return (
        <SmartLink
            href={href}
            className={cn(
                "inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-base font-semibold transition-colors",
                onDark
                    ? "border-white/30 text-white hover:border-white/70"
                    : "border-navy/20 bg-paper text-navy hover:border-navy/50",
                className,
            )}
        >
            {children}
        </SmartLink>
    );
}

export function PageHero({
    eyebrow,
    title,
    sub,
    children,
}: {
    eyebrow: string;
    title: React.ReactNode;
    sub: string;
    children?: React.ReactNode;
}) {
    return (
        <section className="relative overflow-hidden bg-cream pt-32 pb-16 sm:pt-40 sm:pb-24">
            <div
                aria-hidden
                className="pointer-events-none absolute -top-40 right-[-12%] size-[34rem] rounded-full bg-navy/5 blur-3xl"
            />
            <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
                <Eyebrow>{eyebrow}</Eyebrow>
                <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-6xl">
                    {title}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">
                    {sub}
                </p>
                {children && (
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                        {children}
                    </div>
                )}
            </div>
        </section>
    );
}

export function SectionHead({
    eyebrow,
    title,
    sub,
    center = false,
    onDark = false,
}: {
    eyebrow?: string;
    title: React.ReactNode;
    sub?: React.ReactNode;
    center?: boolean;
    onDark?: boolean;
}) {
    return (
        <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h2
                className={cn(
                    "mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl",
                    onDark ? "text-white" : "text-navy",
                )}
            >
                {title}
            </h2>
            {sub && (
                <p
                    className={cn(
                        "mt-5 text-lg leading-relaxed",
                        onDark ? "text-white/70" : "text-slate",
                    )}
                >
                    {sub}
                </p>
            )}
        </div>
    );
}
