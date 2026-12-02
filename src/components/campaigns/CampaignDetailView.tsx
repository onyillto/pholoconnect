import Image from "next/image";
import Link from "next/link";
import type { Campaign } from "@/data/campaigns";
import { siteConfig } from "@/lib/site";

/** Local assets so heroes stay reliable (several Unsplash IDs 404 over time). */
const heroImages: Record<string, string> = {
  "national-merit-uk-2026": "/campus-tuition.jpg",
  "stem-canada-2026": "/study-abroad-expertise.jpg",
  "europe-access-2026": "/merit-verify.jpg",
  "nursing-health-abroad-2026": "/steps-student.jpg",
  "corporate-sponsor-class-2025": "/how.jpg",
};

const defaultHero = "/steps-student.jpg";

type DetailRow = {
  tag: string;
  kicker?: string;
  title: string;
  body: string;
};

function MetaRow({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 text-sm text-pholo-gray dark:text-zinc-300">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-black/[0.08] bg-white dark:border-white/10 dark:bg-zinc-800">
        {icon}
      </span>
      <span className="pt-1.5 leading-snug">{children}</span>
    </div>
  );
}

export function CampaignDetailView({ campaign: c }: { campaign: Campaign }) {
  const closed = c.status === "closed";
  const heroSrc = heroImages[c.slug] ?? defaultHero;

  const highlights = [
    {
      num: "01",
      title: "Who can apply",
      body: `${c.eligibility}. ${c.eligibilityDetail}`,
    },
    {
      num: "02",
      title: "How winners are chosen",
      body: `${c.selectionMethod} Tie-breakers: ${c.tieBreakers}`,
    },
    {
      num: "03",
      title: "What you can win",
      body: `${c.prizeDetail} Excludes: ${c.prizeExcludes}`,
    },
  ];

  const detailRows: DetailRow[] = [
    {
      tag: "Eligibility",
      title: c.eligibility,
      body: c.eligibilityDetail,
    },
    {
      tag: "Selection",
      kicker: "Merit-first",
      title: "Assessment & ranking",
      body: `${c.selectionMethod} ${c.tieBreakers}`,
    },
    {
      tag: "Prize",
      title: c.prize,
      body: `${c.prizeDetail} Not included unless stated: ${c.prizeExcludes}`,
    },
    {
      tag: "Assessment",
      title: "Topics & format",
      body: c.syllabus,
    },
  ];

  if (c.pastWinner) {
    detailRows.push({
      tag: "Outcome",
      kicker: "Verified pilot",
      title: c.pastWinner.displayName,
      body: `${c.pastWinner.state} · ${c.pastWinner.school}. ${c.pastWinner.outcome}`,
    });
  }

  const ctaLabel = c.status === "open" ? "Register interest" : closed ? "Campaign closed" : "Notify me when live";

  return (
    <div className="bg-zinc-50/80 dark:bg-zinc-950">
      {/* Hero — profile-style split */}
      <section className="border-b border-black/[0.06] bg-zinc-50 dark:border-white/10 dark:bg-zinc-950">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-16 lg:px-8 lg:py-20">
          <div className="lg:col-span-5">
            <CampaignHeroImage src={heroSrc} title={c.title} destination={c.destination} />
          </div>

          <div className="lg:col-span-7">
            <Link
              href="/campaigns"
              className="text-sm font-medium text-pholo-green hover:text-pholo-green-dark dark:text-pholo-green-light"
            >
              ← All campaigns
            </Link>

            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-pholo-muted-strong dark:text-zinc-400">
              {c.statusLabel} · {c.destination}
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-pholo-black dark:text-zinc-50 sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              {c.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-pholo-gray dark:text-zinc-300">{c.summary}</p>

            <CampaignMeta c={c} />

            <CampaignCtas closed={closed} ctaLabel={ctaLabel} fee={c.fee} />
          </div>
        </div>
      </section>

      {/* Numbered pillars */}
      <section className="border-b border-black/[0.06] bg-white py-16 dark:border-white/10 dark:bg-zinc-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-pholo-green">At a glance</p>
          <h2 className="mt-2 text-2xl font-bold text-pholo-black dark:text-zinc-50 sm:text-3xl">
            What this challenge covers
          </h2>

          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {highlights.map(({ num, title, body }) => (
              <li
                key={num}
                className="relative overflow-hidden rounded-2xl border border-black/[0.06] bg-zinc-50/50 p-7 dark:border-white/10 dark:bg-zinc-800/50 sm:p-8"
              >
                <span
                  className="pointer-events-none absolute -left-1 top-2 select-none text-6xl font-bold leading-none text-pholo-green/[0.12] dark:text-pholo-green-light/20"
                  aria-hidden
                >
                  {num}
                </span>
                <h3 className="relative text-sm font-bold text-pholo-black dark:text-zinc-100">{title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-pholo-gray dark:text-zinc-300">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sidebar + structured list */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <aside className="lg:col-span-4 lg:pt-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-pholo-muted-strong dark:text-zinc-500">
              Campaign overview
            </p>
            <h2 className="mt-2 text-2xl font-bold text-pholo-black dark:text-zinc-50 sm:text-3xl">Key facts</h2>
            <p className="mt-3 text-sm leading-relaxed text-pholo-gray dark:text-zinc-400">
              Published before registration opens. Fees settle with partner institutions; scholarships are paid to
              schools—not as cash to students.
            </p>

            <p className="mt-10 text-4xl font-bold tracking-tight text-pholo-green dark:text-pholo-green-light sm:text-5xl">
              {c.seats}
            </p>
            <p className="mt-1 text-sm font-medium text-pholo-muted-strong dark:text-zinc-400">Sponsored places</p>

            <dl className="mt-10 space-y-5 border-t border-black/[0.06] pt-8 dark:border-white/10">
              {[
                { label: "Prize", value: c.prize },
                { label: "Registration fee", value: c.fee },
                { label: "Registration opens", value: c.registrationOpens },
                { label: "Assessment", value: c.assessmentDate },
                { label: "Partner", value: c.partnerSchool },
              ].map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-[11px] font-semibold uppercase tracking-wide text-pholo-muted dark:text-zinc-500">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-pholo-black dark:text-zinc-100">{value}</dd>
                </div>
              ))}
            </dl>

            <Link
              href="/how-it-works"
              className="mt-8 inline-block text-sm font-semibold text-pholo-green hover:text-pholo-green-dark dark:text-pholo-green-light"
            >
              How Pholoconnect works →
            </Link>
          </aside>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-black/[0.08] dark:divide-white/10">
              {detailRows.map((row) => (
                <li key={row.tag + row.title} className="py-8 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <span className="rounded-md border border-pholo-green/25 bg-pholo-green/[0.06] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-pholo-green-dark dark:border-pholo-green-light/30 dark:bg-pholo-green/10 dark:text-pholo-green-light">
                      {row.tag}
                    </span>
                    {row.kicker ? (
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-pholo-muted dark:text-zinc-500">
                        {row.kicker}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-pholo-black dark:text-zinc-50 sm:text-xl">{row.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-pholo-gray dark:text-zinc-300">{row.body}</p>
                </li>
              ))}
            </ul>

            <p className="mt-10 text-xs leading-relaxed text-pholo-muted dark:text-zinc-500">
              Refunds if minimum participation is not met or a campaign is cancelled are stated in{" "}
              <Link href="/terms" className="font-medium text-pholo-green hover:underline dark:text-pholo-green-light">
                Terms &amp; Conditions
              </Link>{" "}
              before payments open. Questions:{" "}
              <a href={`mailto:${siteConfig.contactEmail}`} className="font-medium text-pholo-green hover:underline">
                {siteConfig.contactEmail}
              </a>
            </p>
          </div>
        </div>
      </section>

      {!closed ? (
        <section className="section-brand border-t border-pholo-green-dark/30 py-14 sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">Ready when registration opens</h2>
              <p className="mt-2 max-w-xl text-sm text-white/90">
                Join the interest list for {c.title}. We will email you when payments and the assessment window go live.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg ring-1 ring-black/10 transition hover:bg-zinc-100 dark:text-zinc-950"
            >
              {ctaLabel}
            </Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}

function CampaignHeroImage({ src, title, destination }: { src: string; title: string; destination: string }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-200 shadow-lg ring-1 ring-black/[0.06] dark:bg-zinc-800 dark:ring-white/10 sm:aspect-square lg:aspect-[4/5]">
      <Image src={src} alt={`${title} — ${destination}`} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" priority />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pholo-black/70 to-transparent p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/80">Destination</p>
        <p className="text-lg font-semibold text-white">{destination}</p>
      </div>
    </div>
  );
}

function CampaignMeta({ c }: { c: Campaign }) {
  return (
    <div className="mt-8 space-y-4">
      <MetaRow
        icon={
          <svg className="h-4 w-4 text-pholo-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        }
      >
        <span className="font-medium text-pholo-black dark:text-zinc-100">{c.destination}</span> pathway via partner
        institutions
      </MetaRow>
      <MetaRow
        icon={
          <svg className="h-4 w-4 text-pholo-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        }
      >
        <span className="font-medium text-pholo-black dark:text-zinc-100">Partner school:</span> {c.partnerSchool}
      </MetaRow>
      <MetaRow
        icon={
          <svg className="h-4 w-4 text-pholo-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        }
      >
        Opens <span className="font-medium text-pholo-black dark:text-zinc-100">{c.registrationOpens}</span> · Assessment{" "}
        <span className="font-medium text-pholo-black dark:text-zinc-100">{c.assessmentDate}</span>
      </MetaRow>
    </div>
  );
}

function CampaignCtas({ closed, ctaLabel, fee }: { closed: boolean; ctaLabel: string; fee: string }) {
  if (closed) {
    return <p className="mt-10 text-sm text-pholo-muted dark:text-zinc-400">This campaign has ended.</p>;
  }

  return (
    <div className="mt-10 flex flex-wrap items-center gap-3">
      <Link href="/contact" className="btn-primary">
        {ctaLabel}
      </Link>
      <Link
        href="/how-it-works"
        className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-7 py-3.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:border-pholo-green/40 hover:bg-pholo-green/[0.04] dark:border-white/15 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:border-pholo-green-light/40"
      >
        How it works
      </Link>
      {fee !== "—" ? (
        <span className="text-sm text-pholo-muted dark:text-zinc-400">
          Registration fee: <span className="font-semibold text-pholo-black dark:text-zinc-200">{fee}</span>
        </span>
      ) : null}
    </div>
  );
}