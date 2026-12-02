import Link from "next/link";
import type { ReactNode } from "react";

const steps = [
  {
    duration: "1–2 days",
    number: 1,
    title: "Register",
    body:
      "Create your profile, confirm campaign eligibility, and secure your spot when registration opens. Published rules and fees are available before you pay.",
    align: "left" as const,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a8.25 8.25 0 0115 0"
        />
      </svg>
    ),
  },
  {
    duration: "1 session",
    number: 2,
    title: "Assessment",
    body:
      "Complete the timed merit test during the published window. Scoring is transparent, with verification and anti-cheat checks so outcomes are fair and auditable.",
    align: "right" as const,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.12.433-.164.677-.116.88.043 1.765.42 2.527l2.16 4.32a2.25 2.25 0 002.44 1.116h.054M12 6.75V4.5"
        />
      </svg>
    ),
  },
  {
    duration: "1 week",
    number: 3,
    title: "Results & verify",
    body:
      "Winners are announced with verified scores. Scholarship funds are paid directly to partner institutions—students and sponsors see the same tuition outcome.",
    align: "left" as const,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    duration: "2–4 weeks",
    number: 4,
    title: "Placement",
    body:
      "Partner schools handle admissions and on-campus support. We coordinate timelines, travel, and handoffs so you move from win to enrollment with clear next steps.",
    align: "right" as const,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
      </svg>
    ),
  },
];

type HowItWorksFlowProps = {
  showDetailsLink?: boolean;
  className?: string;
};

function StepCard({
  duration,
  number,
  title,
  body,
  align,
  icon,
}: (typeof steps)[number]) {
  return (
    <article
      className={`relative z-10 flex w-full max-w-xl overflow-hidden rounded-2xl border border-pholo-green/10 bg-pholo-green/[0.07] shadow-sm dark:border-white/15 dark:bg-zinc-800 ${
        align === "right" ? "lg:ml-auto" : ""
      }`}
    >
      <div
        className="flex w-11 shrink-0 items-center justify-center bg-pholo-green-dark px-1 py-8 text-[11px] font-semibold uppercase tracking-wide text-white sm:w-12"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        {duration}
      </div>
      <div className="flex-1 px-5 py-6 sm:px-7 sm:py-7">
        <StepHeading number={number} title={title} icon={icon} />
        <p className="mt-3 text-sm leading-relaxed text-pholo-gray sm:text-[15px]">{body}</p>
      </div>
    </article>
  );
}

function StepHeading({ number, title, icon }: { number: number; title: string; icon: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 text-pholo-black">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-pholo-green/20 bg-white dark:bg-zinc-800 text-pholo-green">
        {icon}
      </span>
      <h3 className="text-lg font-bold tracking-tight sm:text-xl">
        <span className="text-pholo-green">{number}</span>{" "}
        <span className="text-pholo-black">{title}</span>
      </h3>
    </div>
  );
}

/** Dashed staircase connectors between steps (desktop) */
function FlowConnectors() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      viewBox="0 0 800 720"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      {/* 1 → 2 */}
      <path
        d="M 420 100 L 520 100 L 520 200 L 620 200"
        stroke="#a3a3a3"
        strokeWidth="1.5"
        strokeDasharray="6 8"
        strokeLinecap="round"
      />
      {/* 2 → 3 */}
      <path
        d="M 380 320 L 280 320 L 280 420 L 180 420"
        stroke="#a3a3a3"
        strokeWidth="1.5"
        strokeDasharray="6 8"
        strokeLinecap="round"
      />
      {/* 3 → 4 */}
      <path
        d="M 420 540 L 520 540 L 520 640 L 620 640"
        stroke="#a3a3a3"
        strokeWidth="1.5"
        strokeDasharray="6 8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HowItWorksFlow({ showDetailsLink = false, className = "" }: HowItWorksFlowProps) {
  return (
    <section className={`bg-white dark:bg-zinc-800 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="lg:flex lg:items-start lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-pholo-green/15 px-4 py-1.5 text-xs font-semibold text-pholo-green-dark">
              How it works
            </span>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-pholo-black sm:text-4xl lg:text-[2.5rem]">
              A clear path from registration to study abroad
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-pholo-muted sm:text-base">
              Every phase is published upfront—eligibility, fees, assessment windows, and how scholarships reach partner
              schools. Families follow the same staircase whether you join from Lagos or anywhere in Nigeria.
            </p>
          </div>
          <div className="mt-8 flex shrink-0 flex-wrap gap-3 lg:mt-14">
            <span className="rounded-xl bg-black/[0.06] px-5 py-2.5 text-sm font-medium text-pholo-black/70">
              Register
            </span>
            <span className="rounded-xl bg-pholo-green-light px-5 py-2.5 text-sm font-semibold text-pholo-black">
              Placement
            </span>
          </div>
        </header>

        <div className="relative mt-14 sm:mt-20">
          <FlowConnectors />
          <ol className="relative space-y-10 sm:space-y-14 lg:space-y-16">
            {steps.map((step) => (
              <li key={step.number}>
                <StepCard {...step} />
              </li>
            ))}
          </ol>
        </div>

        {showDetailsLink && (
          <p className="mt-14 text-center sm:mt-16">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 text-sm font-semibold text-pholo-green hover:text-pholo-green-dark"
            >
              Full details &amp; FAQ
              <span aria-hidden>→</span>
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}