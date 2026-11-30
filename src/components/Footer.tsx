import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Wrench } from "lucide-react";

// ---------------------------------------------------------------------------
// Footer link data. Only routes that exist in the project are used.
// ---------------------------------------------------------------------------

type NavLink = {
    label: string;
    href: string;
};

type ServiceLink = {
    label: string;
    // Opens the existing /services page pre-filtered by this category.
    category: string;
};

type ContactItem = {
    icon: LucideIcon;
    text: string;
    href?: string;
};

type SocialLink = {
    icon: LucideIcon;
    label: string;
    href: string;
};

const quickLinks: NavLink[] = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact Us", href: "/contact" },
];

const serviceLinks: ServiceLink[] = [
    { label: "Smartphone Repair", category: "Smartphone" },
    { label: "Laptop & PC Repair", category: "Laptop & PC" },
    { label: "AC Repair", category: "AC" },
    { label: "Refrigerator Repair", category: "Refrigerator" },
    { label: "TV Repair", category: "TV" },
    { label: "Washing Machine Repair", category: "Washing Machine" },
];

// Add real contact details here when available (e.g. Mail, Phone, MapPin from
// lucide-react). Keep the array empty instead of adding placeholder data.
const contactItems: ContactItem[] = [];

// Add real social media URLs here when available. Keep the array empty
// instead of inventing profile links.
const socialLinks: SocialLink[] = [];

// Shared heading style for the three link columns.
function ColumnHeading({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                {children}
            </h3>
            <span
                aria-hidden="true"
                className="mt-3 block h-px w-10 bg-gradient-to-r from-blue-500 to-cyan-400"
            />
        </div>
    );
}

const Footer = () => {
    return (
        <footer className="relative overflow-hidden border-t border-white/10 bg-[#0a1730] text-slate-300">
            {/* Subtle blue / cyan decorative glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-blue-500/15 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -right-24 size-96 rounded-full bg-cyan-500/10 blur-3xl"
            />

            {/* Thin blue-to-cyan accent line along the top edge */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-blue-500/60 via-cyan-400/60 to-transparent"
            />

            <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-6">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {/* Column 1 – Branding */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                            <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30">
                                <Wrench className="size-5" strokeWidth={2.2} />
                            </span>
                            <span className="text-xl font-bold tracking-tight text-white">
                                Fix<span className="text-cyan-400">Mate</span>
                            </span>
                        </Link>

                        <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
                            Your trusted partner for reliable home repair and
                            maintenance services. Connect with skilled
                            technicians and get your home fixed with confidence.
                        </p>

                        {/* Social icons appear as soon as real URLs are added above */}
                        {socialLinks.length > 0 && (
                            <div className="mt-6 flex flex-wrap items-center gap-3">
                                {socialLinks.map((social) => {
                                    const Icon = social.icon;

                                    return (
                                        <a
                                            key={social.label}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.label}
                                            className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                                        >
                                            <Icon className="size-4.5" />
                                        </a>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Column 2 – Quick Links */}
                    <nav aria-label="Footer quick links">
                        <ColumnHeading>Quick Links</ColumnHeading>
                        <ul className="mt-5 space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="group inline-flex items-center gap-2.5 text-sm text-slate-400 transition-colors duration-200 hover:text-cyan-300 focus-visible:text-cyan-300 focus-visible:outline-none"
                                    >
                                        <span className="size-1 rounded-full bg-slate-600 transition-colors duration-200 group-hover:bg-cyan-400" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Column 3 – Our Services */}
                    <nav aria-label="Footer service links">
                        <ColumnHeading>Our Services</ColumnHeading>
                        <ul className="mt-5 space-y-3">
                            {serviceLinks.map((service) => (
                                <li key={service.label}>
                                    <Link
                                        href={`/services?category=${encodeURIComponent(
                                            service.category
                                        )}`}
                                        className="group inline-flex items-center gap-2.5 text-sm text-slate-400 transition-colors duration-200 hover:text-cyan-300 focus-visible:text-cyan-300 focus-visible:outline-none"
                                    >
                                        <span className="size-1 rounded-full bg-slate-600 transition-colors duration-200 group-hover:bg-cyan-400" />
                                        {service.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Column 4 – Contact Information */}
                    <div>
                        <ColumnHeading>Contact Information</ColumnHeading>

                        {/* Real contact details appear as soon as they are added above */}
                        {contactItems.length > 0 && (
                            <ul className="mt-5 space-y-4">
                                {contactItems.map((item) => {
                                    const Icon = item.icon;
                                    const body = (
                                        <>
                                            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-cyan-300">
                                                <Icon className="size-4" />
                                            </span>
                                            <span className="text-sm text-slate-400 transition-colors duration-200 group-hover:text-cyan-300">
                                                {item.text}
                                            </span>
                                        </>
                                    );

                                    return (
                                        <li key={item.text}>
                                            {item.href ? (
                                                <a
                                                    href={item.href}
                                                    className="group flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                                                >
                                                    {body}
                                                </a>
                                            ) : (
                                                <div className="group flex items-center gap-3">
                                                    {body}
                                                </div>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        )}

                        <p className="mt-5 text-sm leading-6 text-slate-400">
                            Have a question about a booking or a repair? Reach
                            out and our team will be happy to help.
                        </p>

                        <button
                 
                            className="mt-6 inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:from-blue-500 hover:to-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1730]"
                        >
                            Contact Us
                            <ArrowRight className="size-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom copyright bar */}
            <div className="relative border-t border-white/10 bg-black/20">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 sm:px-6 md:flex-row lg:px-8">
                    <p className="text-sm text-slate-400">
                        © 2026 FixMate. All rights reserved.
                    </p>

                    {/* Plain text until the pages exist, so no broken links are shown */}
                    <div className="flex items-center gap-6 text-sm text-slate-400">
                        <span>Privacy Policy</span>
                        <span>Terms &amp; Conditions</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
