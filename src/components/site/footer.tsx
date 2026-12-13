import Link from "next/link";
import { config, navLinks } from "@/lib/config";
import { Logo } from "./logo";

export function Footer() {
    return (
        <footer className="border-t border-line bg-paper">
            <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
                <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-sm">
                        <Logo />
                        <p className="mt-4 text-sm leading-relaxed text-slate">
                            Inside-out digital leadership. Executive coaching, team
                            workshops and digital growth strategy with{" "}
                            {config.founder.name}.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-10 sm:gap-16">
                        <div>
                            <p className="font-display text-sm font-bold text-navy">
                                Explore
                            </p>
                            <ul className="mt-3 space-y-2.5 text-sm text-slate">
                                {navLinks.map((l) => (
                                    <li key={l.href}>
                                        <Link className="hover:text-brand" href={l.href}>
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <p className="font-display text-sm font-bold text-navy">
                                Connect
                            </p>
                            <ul className="mt-3 space-y-2.5 text-sm text-slate">
                                <li>
                                    <a
                                        className="hover:text-brand"
                                        href={config.links.clarityCall}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Book a clarity call
                                    </a>
                                </li>
                                <li>
                                    <a
                                        className="hover:text-brand"
                                        href={`mailto:${config.contact.email}`}
                                    >
                                        {config.contact.email}
                                    </a>
                                </li>
                                <li>
                                    <a
                                        className="hover:text-brand"
                                        href={config.social.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        LinkedIn
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-sm text-slate sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {new Date().getFullYear()} {config.brand.name}. All rights
                        reserved.
                    </p>
                    <p>Lead inside. Grow outside.</p>
                </div>
            </div>
        </footer>
    );
}
