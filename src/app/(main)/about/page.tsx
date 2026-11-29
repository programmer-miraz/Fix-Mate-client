import Link from "next/link";
import {
    ArrowRight,
    BadgeCheck,
    CalendarCheck2,
    CheckCircle2,
    Eye,
    Handshake,
    Home,
    Laptop,
    MessageSquareText,
    ReceiptText,
    Search,
    ShieldCheck,
    Smartphone,
    Sparkles,
    Target,
    Wrench,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// Why Choose FixMate feature cards.
const features = [
    {
        title: "Trusted Technicians",
        description:
            "Every technician on FixMate is reviewed before joining, so you book with confidence.",
        icon: BadgeCheck,
        accent: "bg-blue-50 text-blue-600",
    },
    {
        title: "Easy Booking",
        description:
            "Pick a service, choose a time that works for you, and book in just a few taps.",
        icon: CalendarCheck2,
        accent: "bg-cyan-50 text-cyan-600",
    },
    {
        title: "Reliable Service",
        description:
            "Track your repair from request to completion and get support whenever you need it.",
        icon: Handshake,
        accent: "bg-blue-50 text-blue-600",
    },
    {
        title: "Transparent Pricing",
        description:
            "See clear service prices upfront and pay only after the repair is completed.",
        icon: ReceiptText,
        accent: "bg-cyan-50 text-cyan-600",
    },
];

// How FixMate works - three simple steps.
const steps = [
    {
        title: "Find a Service",
        description:
            "Browse repair services for phones, laptops, ACs, refrigerators and more.",
        icon: Search,
    },
    {
        title: "Book a Technician",
        description:
            "Choose a convenient date and send your booking request in seconds.",
        icon: CalendarCheck2,
    },
    {
        title: "Get Your Service Done",
        description:
            "A skilled technician fixes your device and you pay after the work is done.",
        icon: CheckCircle2,
    },
];

export default function AboutPage() {
    return (
        <main className="flex flex-1 flex-col">
            {/* Hero */}
            <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-24 top-8 size-72 rounded-full bg-blue-200/50 blur-3xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 bottom-0 size-80 rounded-full bg-cyan-200/50 blur-3xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(#bfdbfe_1px,transparent_1px)] [background-size:32px_32px]"
                />

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pb-24">
                    {/* Left: heading and description */}
                    <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 fill-mode-both">
                        <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-blue-700 shadow-sm">
                            <Sparkles className="size-3.5" />
                            About FixMate
                        </span>

                        <h1 className="mt-6 text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl">
                            Making Home Services{" "}
                            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                                Simple & Reliable
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                            FixMate connects customers with skilled technicians
                            for everyday home repairs. Describe what needs
                            fixing, book a trusted professional, and get your
                            devices back in shape without the usual hassle.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href="/services"
                                className={buttonVariants({
                                    className:
                                        "h-11 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:from-blue-700 hover:to-cyan-600",
                                })}
                            >
                                Explore Services
                                <ArrowRight className="size-4" />
                            </Link>
                            <Link
                                href="/sign-up"
                                className={buttonVariants({
                                    variant: "outline",
                                    className:
                                        "h-11 rounded-xl border-blue-200 bg-white px-5 text-sm font-semibold text-blue-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50",
                                })}
                            >
                                Get Started
                            </Link>
                        </div>
                    </div>

                    {/* Right: icon illustration (same style as the homepage hero) */}
                    <div className="animate-in fade-in slide-in-from-bottom-6 delay-150 duration-700 fill-mode-both">
                        <div className="relative mx-auto w-full max-w-lg">
                            <div
                                aria-hidden="true"
                                className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-tr from-blue-200/70 to-cyan-200/60 blur-2xl"
                            />

                            <div className="relative rounded-3xl border border-white bg-white p-5 shadow-2xl shadow-blue-900/10 sm:p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                        <span className="size-2.5 rounded-full bg-red-400" />
                                        <span className="size-2.5 rounded-full bg-amber-400" />
                                        <span className="size-2.5 rounded-full bg-emerald-400" />
                                    </div>
                                    <span className="text-xs font-medium tracking-wide text-slate-400">
                                        fixmate / about us
                                    </span>
                                </div>

                                <div className="relative mt-5 flex h-56 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 sm:h-64">
                                    <div
                                        aria-hidden="true"
                                        className="absolute -left-12 -top-12 size-44 rounded-full bg-white/10"
                                    />
                                    <div
                                        aria-hidden="true"
                                        className="absolute -bottom-16 -right-10 size-56 rounded-full bg-white/10"
                                    />

                                    <div className="relative flex items-center gap-4 sm:gap-5">
                                        <div className="rounded-2xl bg-white/15 p-4 shadow-inner backdrop-blur-sm">
                                            <Home
                                                className="size-16 text-white sm:size-20"
                                                strokeWidth={1.2}
                                            />
                                        </div>
                                        <div className="flex flex-col gap-3">
                                            <div className="rounded-xl bg-white/15 p-2.5 backdrop-blur-sm">
                                                <Wrench className="size-7 text-white" />
                                            </div>
                                            <div className="rounded-xl bg-white/15 p-2.5 backdrop-blur-sm">
                                                <Smartphone className="size-7 text-white" />
                                            </div>
                                            <div className="rounded-xl bg-white/15 p-2.5 backdrop-blur-sm">
                                                <Laptop className="size-7 text-white" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-5 grid grid-cols-2 gap-3">
                                    <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3">
                                        <p className="flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                                            <ShieldCheck className="size-4" />{" "}
                                            Trusted
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            Skilled, reviewed technicians
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-cyan-100 bg-cyan-50/70 p-3">
                                        <p className="flex items-center gap-1.5 text-xs font-semibold text-cyan-700">
                                            <CheckCircle2 className="size-4" />{" "}
                                            Simple
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            Book in a few taps
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who We Are */}
            <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
                    {/* Text side */}
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                            Who We Are
                        </span>
                        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Your neighborhood repair marketplace
                        </h2>
                        <p className="mt-5 text-base leading-7 text-slate-600">
                            FixMate is an online marketplace that helps customers
                            find trusted technicians for home service needs.
                            Instead of searching through contacts and hoping for
                            the best, you browse verified repair services, compare
                            options, and book the right professional for the job.
                        </p>
                        <p className="mt-4 text-base leading-7 text-slate-600">
                            For technicians, FixMate provides a straightforward way
                            to reach new customers, manage requests, and grow a
                            reputation through quality work.
                        </p>

                        <ul className="mt-6 space-y-3">
                            {[
                                "Browse services by category and location",
                                "Book a technician at a time that suits you",
                                "Pay only after your repair is completed",
                            ].map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                                >
                                    <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-cyan-600" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Illustration side */}
                    <div className="relative">
                        <div
                            aria-hidden="true"
                            className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-blue-100 to-cyan-100 blur-2xl"
                        />
                        <div className="relative rounded-3xl border border-blue-100 bg-white p-6 shadow-xl shadow-blue-900/5 sm:p-8">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex flex-col items-center gap-2 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 text-center">
                                    <span className="flex size-12 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                                        <Search className="size-6" />
                                    </span>
                                    <p className="text-sm font-semibold text-slate-800">
                                        Discover
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        Find the service you need
                                    </p>
                                </div>
                                <div className="flex flex-col items-center gap-2 rounded-2xl border border-cyan-100 bg-cyan-50/70 p-5 text-center">
                                    <span className="flex size-12 items-center justify-center rounded-xl bg-white text-cyan-600 shadow-sm">
                                        <CalendarCheck2 className="size-6" />
                                    </span>
                                    <p className="text-sm font-semibold text-slate-800">
                                        Book
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        Schedule in seconds
                                    </p>
                                </div>
                                <div className="flex flex-col items-center gap-2 rounded-2xl border border-cyan-100 bg-cyan-50/70 p-5 text-center">
                                    <span className="flex size-12 items-center justify-center rounded-xl bg-white text-cyan-600 shadow-sm">
                                        <Wrench className="size-6" />
                                    </span>
                                    <p className="text-sm font-semibold text-slate-800">
                                        Repair
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        Technician fixes it
                                    </p>
                                </div>
                                <div className="flex flex-col items-center gap-2 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 text-center">
                                    <span className="flex size-12 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                                        <Handshake className="size-6" />
                                    </span>
                                    <p className="text-sm font-semibold text-slate-800">
                                        Relax
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        Pay after completion
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="border-y border-blue-100 bg-blue-50/50">
                <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 shadow-sm">
                            What Drives Us
                        </span>
                        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Our Mission & Vision
                        </h2>
                    </div>

                    <div className="mt-10 grid gap-6 sm:grid-cols-2">
                        <Card className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-900/5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/10 sm:p-7">
                            <span className="flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                <Target className="size-6" />
                            </span>
                            <h3 className="mt-5 text-xl font-bold text-slate-900">
                                Our Mission
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
                                Make reliable home maintenance services accessible
                                and convenient for everyone.
                            </p>
                        </Card>

                        <Card className="rounded-2xl border border-cyan-100 bg-white p-6 shadow-sm shadow-blue-900/5 transition duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-lg hover:shadow-cyan-500/10 sm:p-7">
                            <span className="flex size-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                                <Eye className="size-6" />
                            </span>
                            <h3 className="mt-5 text-xl font-bold text-slate-900">
                                Our Vision
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
                                Build a trusted platform where customers and skilled
                                technicians can connect easily.
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Why Choose FixMate */}
            <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                        Why Choose FixMate?
                    </span>
                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Repair booking done right
                    </h2>
                    <p className="mt-4 text-base leading-7 text-slate-600">
                        Everything about FixMate is designed to make hiring a
                        technician safe, simple and predictable.
                    </p>
                </div>

                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="group rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-900/5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/10"
                            >
                                <span
                                    className={cn(
                                        "flex size-12 items-center justify-center rounded-xl transition group-hover:scale-105",
                                        feature.accent
                                    )}
                                >
                                    <Icon className="size-6" />
                                </span>
                                <h3 className="mt-5 text-lg font-bold text-slate-900">
                                    {feature.title}
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* How FixMate Works */}
            <section className="border-y border-blue-100 bg-gradient-to-b from-blue-50/70 to-white">
                <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 shadow-sm">
                            How FixMate Works
                        </span>
                        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Three steps to a fixed home
                        </h2>
                    </div>

                    <ol className="mt-12 grid gap-8 sm:grid-cols-3">
                        {steps.map((step, index) => {
                            const Icon = step.icon;

                            return (
                                <li
                                    key={step.title}
                                    className="relative text-center"
                                >
                                    {/* Connecting line between steps on desktop */}
                                    {index < steps.length - 1 && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute left-[calc(50%+3.5rem)] top-8 hidden h-px w-[calc(100%-7rem)] bg-gradient-to-r from-blue-300 to-cyan-300 sm:block"
                                        />
                                    )}

                                    <span className="relative mx-auto flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25">
                                        <Icon className="size-7" />
                                        <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full border-2 border-white bg-white text-xs font-bold text-blue-700 shadow-sm">
                                            {index + 1}
                                        </span>
                                    </span>

                                    <h3 className="mt-5 text-lg font-bold text-slate-900">
                                        {step.title}
                                    </h3>
                                    <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-600">
                                        {step.description}
                                    </p>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </section>

            {/* Call To Action */}
            <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-blue-600 to-cyan-500 px-6 py-14 text-center shadow-2xl shadow-blue-500/25 sm:px-10">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-16 -top-16 size-56 rounded-full bg-white/10"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-20 -right-10 size-64 rounded-full bg-white/10"
                    />

                    <div className="relative">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                            <MessageSquareText className="size-3.5" />
                            Here to help with your repairs
                        </span>

                        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Ready to Get Your Home Fixed?
                        </h2>
                        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                            Browse available repair services and book a trusted
                            technician for your next fix.
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                            <Link
                                href="/services"
                                className={buttonVariants({
                                    className:
                                        "h-11 rounded-xl px-6 text-sm font-semibold text-blue-700 shadow-md transition hover:bg-blue-50",
                                })}
                            >
                                Explore Services
                                <ArrowRight className="size-4" />
                            </Link>
                            <Link
                                href="/contact"
                                className={buttonVariants({
                                    variant: "outline",
                                    className:
                                        "h-11 rounded-xl border-white/40 bg-transparent px-6 text-sm font-semibold text-white transition hover:bg-white/10 hover:text-white",
                                })}
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
