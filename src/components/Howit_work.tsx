import type { LucideIcon } from "lucide-react";
import { BadgeCheck, CalendarCheck, Send, Workflow, Wrench } from "lucide-react";

// One entry per step in the "How It Works" process.
type Step = {
    title: string;
    description: string;
    icon: LucideIcon;
    iconClassName: string;
};

const steps: Step[] = [
    {
        title: "Book a Service",
        description:
            "Choose your required service and schedule a convenient time.",
        icon: CalendarCheck,
        iconClassName: "text-blue-600",
    },
    {
        title: "We Get to Work",
        description:
            "Our skilled technicians arrive and get your problem fixed professionally.",
        icon: Wrench,
        iconClassName: "text-cyan-600",
    },
    {
        title: "Enjoy the Results",
        description:
            "Sit back, relax, and enjoy reliable service from FixMate.",
        icon: BadgeCheck,
        iconClassName: "text-blue-600",
    },
];

// Staggered vertical levels for the three steps on tablet and desktop,
// so the steps sit at slightly different heights like the reference design.
const stepOffsets = ["", "md:mt-16", "md:mt-32"];

export default function Howit_work() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-blue-50/60 py-16 sm:py-20 lg:py-24">
            {/* Soft decorative background shapes */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-cyan-100/60 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 top-1/3 size-72 rounded-full bg-blue-100/50 blur-3xl"
            />

            {/* Thin decorative arcs in the top-right corner (like the reference) */}
            <svg
                aria-hidden="true"
                viewBox="0 0 300 200"
                fill="none"
                className="pointer-events-none absolute -right-8 -top-6 hidden h-48 w-72 text-blue-200/80 lg:block"
            >
                <path
                    d="M10 190 C 90 60 210 20 300 60"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />
                <path
                    d="M60 195 C 130 90 230 55 300 95"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />
                <path
                    d="M120 198 C 175 120 250 90 300 130"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />
            </svg>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section header */}
                <div className="mx-auto max-w-2xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-sm">
                        <Workflow className="size-3.5" />
                        How It Works
                    </span>

                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Our Simple{" "}
                        <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                            3-Step Process
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
                        Getting reliable home services is simple. Just follow
                        these three easy steps.
                    </p>
                </div>

                {/* Steps with the curved dotted line behind them */}
                <div className="relative mt-14 md:mt-20">
                    {/* Curved dotted connecting line (tablet and desktop) */}
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 1000 336"
                        preserveAspectRatio="none"
                        fill="none"
                        className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
                    >
                        <defs>
                            <linearGradient
                                id="how-it-works-line"
                                x1="0"
                                y1="0"
                                x2="1"
                                y2="0"
                            >
                                <stop offset="0%" stopColor="#93c5fd" />
                                <stop offset="50%" stopColor="#67e8f9" />
                                <stop offset="100%" stopColor="#93c5fd" />
                            </linearGradient>
                        </defs>
                        <path
                            d="M 10 150 C 70 150 80 40 140 40 C 270 40 300 104 420 104 C 550 104 570 168 690 168 C 800 168 900 90 990 40"
                            stroke="url(#how-it-works-line)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeDasharray="0.1 13"
                            vectorEffect="non-scaling-stroke"
                        />
                    </svg>

                    {/* Small circular starting point on the line */}
                    <span
                        aria-hidden="true"
                        className="absolute left-[1%] top-[44.6%] hidden size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-blue-500 bg-white shadow-[0_0_0_5px_rgba(59,130,246,0.10)] md:block"
                    />

                    {/* Small decorative arrow at the end of the line */}
                    <span
                        aria-hidden="true"
                        className="animate-float absolute left-[99%] top-[11.9%] hidden -translate-x-1/2 -translate-y-1/2 md:block"
                    >
                        <Send
                            className="size-8 text-blue-500"
                            strokeWidth={1.8}
                        />
                    </span>

                    {/* The three steps */}
                    <div className="grid gap-12 px-4 sm:px-6 md:grid-cols-3 md:gap-x-8 md:px-[10%]">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            const isLast = index === steps.length - 1;

                            return (
                                <div
                                    key={step.title}
                                    className={`relative ${stepOffsets[index]}`}
                                >
                                    {/* Vertical dotted connector between steps on mobile */}
                                    {!isLast && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute bottom-[-3rem] left-8 top-[4.5rem] hidden w-0 border-l-2 border-dashed border-blue-200 md:hidden"
                                        />
                                    )}

                                    <div className="flex items-start gap-4 md:block">
                                        {/* Floating icon container */}
                                        <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-md shadow-blue-500/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-500/20 md:size-20">
                                            <Icon
                                                className={`size-7 md:size-8 ${step.iconClassName}`}
                                                strokeWidth={1.8}
                                            />
                                        </span>

                                        <div className="min-w-0 md:mt-5">
                                            <h3 className="text-lg font-bold text-slate-900">
                                                {step.title}
                                            </h3>
                                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
