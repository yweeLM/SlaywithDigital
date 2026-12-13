"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { config, navLinks } from "@/lib/config";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const AUDIT_HREF = "/#audit";

export function Nav() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    return (
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-50 transition-all duration-300",
                scrolled || open
                    ? "border-b border-line bg-paper/90 backdrop-blur-md"
                    : "border-b border-transparent bg-transparent",
            )}
        >
            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
                <Link href="/" aria-label={`${config.brand.name} home`}>
                    <Logo />
                </Link>

                <div className="hidden items-center gap-6 xl:flex">
                    {navLinks.map((l) => (
                        <Link
                            key={l.href}
                            href={l.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-navy",
                                pathname === l.href ? "text-navy" : "text-slate",
                            )}
                        >
                            {l.label}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <Link
                        href={AUDIT_HREF}
                        className="hidden rounded-full border border-brand/30 bg-brand-soft px-4 py-2 text-sm font-semibold text-brand transition-colors hover:border-brand md:inline-flex"
                    >
                        Free 3-Min Audit
                    </Link>
                    <a
                        href={config.links.clarityCall}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group hidden items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-deep md:inline-flex"
                    >
                        Book a Call
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                        className="grid size-10 place-items-center rounded-md text-navy xl:hidden"
                    >
                        {open ? <X className="size-6" /> : <Menu className="size-6" />}
                    </button>
                </div>
            </nav>

            {open && (
                <div className="border-t border-line bg-paper px-5 pb-6 pt-2 xl:hidden">
                    <div className="mx-auto flex max-w-7xl flex-col">
                        <Link
                            href="/"
                            onClick={() => setOpen(false)}
                            className="border-b border-line py-3.5 text-base font-medium text-navy"
                        >
                            Home
                        </Link>
                        {navLinks.map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                onClick={() => setOpen(false)}
                                className="border-b border-line py-3.5 text-base font-medium text-navy"
                            >
                                {l.label}
                            </Link>
                        ))}
                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                            <Link
                                href={AUDIT_HREF}
                                onClick={() => setOpen(false)}
                                className="inline-flex items-center justify-center rounded-full border border-brand/30 bg-brand-soft px-5 py-3 text-base font-semibold text-brand"
                            >
                                Free 3-Min Audit
                            </Link>
                            <a
                                href={config.links.clarityCall}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-navy px-5 py-3 text-base font-semibold text-white"
                            >
                                Book a Call
                                <ArrowRight className="size-4" />
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}

/** Slim bottom bar on phones with the two quick actions. */
export function MobileCtaBar() {
    return (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 py-3 backdrop-blur-md md:hidden">
            <div className="grid grid-cols-2 gap-2.5">
                <Link
                    href={AUDIT_HREF}
                    className="inline-flex items-center justify-center rounded-full border border-brand/30 bg-brand-soft px-3 py-2.5 text-sm font-semibold text-brand"
                >
                    Free 3-Min Audit
                </Link>
                <a
                    href={config.links.clarityCall}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-navy px-3 py-2.5 text-sm font-semibold text-white"
                >
                    Book Clarity Call
                </a>
            </div>
        </div>
    );
}
