import Image from "next/image";
import Link from "next/link";
import {
  aboutIntroContinuation,
  aboutIntroPrimary,
  aboutIntroSecondary,
} from "@/lib/aboutCopy";

const avatars = [
  { bg: "bg-pholo-green", initial: "A" },
  { bg: "bg-pholo-black", initial: "B" },
  { bg: "bg-emerald-600", initial: "C" },
  { bg: "bg-teal-600", initial: "D" },
  { bg: "bg-lime-600", initial: "E" },
];

type AboutStoryProps = {
  /** Use h1 on full About page, h2 on home */
  asPageTitle?: boolean;
  showExploreCta?: boolean;
  /** Extra paragraph on About page only */
  showContinuation?: boolean;
  className?: string;
};

export function AboutStory({
  asPageTitle = false,
  showExploreCta = false,
  showContinuation = false,
  className = "",
}: AboutStoryProps) {
  const TitleTag = asPageTitle ? "h1" : "h2";

  return (
    <section className={`overflow-hidden bg-white dark:bg-zinc-800 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-8 lg:px-8">
        {/* Images — left on large screens */}
        <div className="relative order-2 mx-auto h-[min(520px,92vw)] w-full max-w-lg lg:order-1 lg:mx-0 lg:h-[min(540px,42vw)] lg:max-w-none lg:justify-self-stretch">
          <div className="absolute left-0 top-4 z-10 w-[58%] overflow-hidden rounded-3xl border border-black/[0.06] shadow-2xl shadow-black/10 sm:left-2 sm:top-0 sm:w-[55%]">
            <div className="absolute inset-0 bg-pholo-green/20 mix-blend-multiply" aria-hidden />
            <Image
              src="/steps-student.jpg"
              alt="Student with backpack on campus"
              width={600}
              height={800}
              className="h-[min(280px,50vw)] w-full object-cover object-center sm:h-[320px]"
              sizes="(max-width: 1024px) 55vw, 320px"
            />
          </div>

          <div className="absolute bottom-8 right-0 z-20 w-[52%] overflow-hidden rounded-3xl border-4 border-white shadow-2xl shadow-black/15 sm:bottom-4 sm:w-[48%]">
            <Image
              src="/steps-student.jpg"
              alt="Student preparing for study abroad"
              width={500}
              height={620}
              className="h-[min(260px,45vw)] w-full object-cover object-[70%_20%] sm:h-[300px]"
              sizes="(max-width: 1024px) 48vw, 280px"
            />
          </div>

          <div className="absolute left-2 top-[42%] z-30 w-[min(240px,58vw)] rounded-2xl border border-black/[0.06] bg-white dark:bg-zinc-800 p-4 shadow-xl shadow-black/10 sm:left-8 sm:p-5">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-tight text-pholo-black sm:text-3xl">1,200+</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pholo-green/15 text-pholo-green">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-pholo-muted sm:text-sm">
              Students on our interest list and growing partner pathways across study-abroad corridors.
            </p>
            <div className="mt-3 flex items-center gap-1">
              <div className="flex -space-x-2">
                {avatars.map(({ bg, initial }, i) => (
                  <span
                    key={i}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-semibold text-white ${bg}`}
                  >
                    {initial}
                  </span>
                ))}
              </div>
              <span className="ml-1 text-[10px] font-medium text-pholo-muted-strong">+ community</span>
            </div>
          </div>

          <div className="absolute bottom-2 left-4 z-30 rounded-xl border border-black/[0.06] bg-white dark:bg-zinc-800 px-4 py-3 shadow-lg shadow-black/10 sm:bottom-0 sm:left-12">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-pholo-muted">Trusted network</p>
            <div className="mt-2 flex gap-1">
              {["😊", "⭐", "🎓", "✈️", "💚"].map((emoji) => (
                <span key={emoji} className="text-lg" aria-hidden>
                  {emoji}
                </span>
              ))}
            </div>
            <p className="mt-1 text-[10px] text-pholo-green">Merit-first · School-paid scholarships</p>
          </div>

          <div
            className="pointer-events-none absolute -right-4 top-1/3 -z-0 h-40 w-40 rounded-full bg-pholo-green/15 blur-3xl"
            aria-hidden
          />
        </div>

        {/* Text — right on large screens; same copy as home (+ continuation on /about) */}
        <div className="order-1 flex flex-col justify-center text-center lg:order-2 lg:text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-pholo-green">A bit</p>
          <TitleTag className="mt-3 text-3xl font-bold uppercase tracking-tight text-pholo-black sm:text-4xl">
            About us
          </TitleTag>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-pholo-gray lg:mx-0 sm:text-lg">
            {aboutIntroPrimary}
          </p>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-pholo-muted lg:mx-0 sm:text-base">
            {aboutIntroSecondary}
          </p>
          {showContinuation && (
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-pholo-muted lg:mx-0 sm:text-base">
              {aboutIntroContinuation}
            </p>
          )}
          {showExploreCta && (
            <Link
              href="/about"
              className="mx-auto mt-8 inline-flex rounded-2xl bg-pholo-green px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-pholo-green/25 transition hover:bg-pholo-green-dark lg:mx-0"
            >
              Explore more
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}