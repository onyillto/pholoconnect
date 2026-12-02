import Image from "next/image";
import Link from "next/link";
import { getFeaturedCampaign } from "@/data/campaigns";

const stats = [
  { value: "50+", label: "Partner pathways" },
  { value: "100%", label: "Tuition to schools" },
  { value: "Merit", label: "Transparent selection" },
];

export function Hero() {
  const featured = getFeaturedCampaign();

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-pholo-black">
      <Image
        src="https://images.unsplash.com/photo-1765648637395-d992d214a5d1?auto=format&fit=crop&w=2400&q=85"
        alt="Smiling student walking outdoors with a backpack and book"
        fill
        priority
        className="object-cover object-[62%_35%] scale-105"
        sizes="100vw"
      />

      {/* Layered overlays */}
      <div className="absolute inset-0 bg-pholo-black/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-pholo-black via-pholo-black/85 to-pholo-black/20" />
      <div className="absolute inset-0 bg-gradient-to-b from-pholo-black/45 to-transparent" />
      <div className="hero-mesh pointer-events-none absolute inset-0 opacity-80" />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-pholo-green/25 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-pholo-green/15 blur-[100px]" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-end gap-12 px-4 pb-16 pt-32 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8 lg:pb-20 lg:pt-28">
        <div className="text-center lg:col-span-7 lg:text-left">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] backdrop-blur-md lg:mx-0">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pholo-green-light opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-pholo-green-light" />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90">
              Your journey abroad
            </span>
          </div>

          <h1 className="mx-auto mt-8 max-w-3xl text-balance font-semibold tracking-tight text-white lg:mx-0">
            <span className="block text-4xl leading-[1.08] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
              National merit scholarships
            </span>
            <span className="mt-1 block bg-gradient-to-r from-white via-white to-pholo-green-light bg-clip-text text-4xl leading-[1.08] text-transparent sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
              toward study abroad
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg sm:leading-relaxed lg:mx-0">
            For Nigerian students ages 17–30 (SSCE or undergraduate) competing on verified merit—not lucky draws.
            Scholarships are paid to partner schools, with travel support where offered.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
            <Link href={`/campaigns/${featured.slug}`} className="btn-primary">
              See current challenge
            </Link>
            <Link href="/partners" className="btn-ghost">
              Partner with us
            </Link>
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-4 border-t border-white/10 pt-8 sm:gap-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center lg:text-left">
                <dt className="text-[10px] font-medium uppercase tracking-wider text-white/85 sm:text-xs">
                  {label}
                </dt>
                <dd className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="text-center lg:col-span-5 lg:justify-self-end lg:text-left">
          <div className="hero-glass relative mx-auto max-w-md overflow-hidden rounded-3xl border border-white/12 p-6 shadow-2xl sm:p-8 lg:mx-0 lg:max-w-none">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-pholo-green/20 blur-2xl" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-pholo-green-light">
              Next campaign
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{featured.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/90">{featured.summary}</p>
            <p className="mt-2 text-xs text-white/80">
              {featured.registrationOpens} · Fee {featured.fee} · {featured.destination}
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/80">
              {[
                "Verified aptitude assessment",
                "Scholarship paid directly to school",
                "Travel pathway coordination",
              ].map((item) => (
                <li key={item} className="flex items-start justify-center gap-3 lg:justify-start">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pholo-green/20 text-pholo-green-light">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href={`/campaigns/${featured.slug}`}
              className="mt-8 flex w-full items-center justify-center rounded-2xl bg-white py-3.5 text-sm font-semibold text-zinc-950 shadow-md ring-1 ring-black/10 transition hover:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-100"
            >
              Learn more
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}