import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { campaigns, type CampaignStatus } from "@/data/campaigns";

export const metadata: Metadata = {
  title: "Campaigns",
};

const statusStyles: Record<CampaignStatus, string> = {
  open: "bg-pholo-green text-white",
  upcoming: "bg-pholo-green/15 text-pholo-green-dark",
  closed: "bg-pholo-black/10 text-pholo-muted",
};

function CampaignCard({ c }: { c: (typeof campaigns)[number] }) {
  const closed = c.status === "closed";

  return (
    <article className="rounded-2xl border border-black/[0.08] bg-white dark:bg-zinc-800 p-6 shadow-sm transition hover:border-pholo-green/40 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${statusStyles[c.status]}`}
            >
              {c.statusLabel}
            </span>
            <span className="rounded-full border border-black/[0.08] px-3 py-1 text-[11px] font-medium text-pholo-gray">
              {c.destination}
            </span>
          </div>
          <h2 className="mt-3 text-xl font-bold tracking-tight text-pholo-black sm:text-2xl">{c.title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-pholo-gray">{c.summary}</p>
          <p className="mt-2 text-xs text-pholo-muted">
            <span className="font-medium text-pholo-gray">Partner school:</span> {c.partnerSchool}
          </p>
        </div>
      </div>

      <dl className="mt-6 grid gap-4 border-t border-pholo-green/10 pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Prize", value: c.prize },
          { label: "Registration fee", value: c.fee },
          { label: "Opens", value: c.registrationOpens },
          { label: "Assessment", value: c.assessmentDate },
        ].map(({ label, value }) => (
          <div key={label}>
            <dt className="text-[11px] font-medium uppercase tracking-wide text-pholo-muted-strong">{label}</dt>
            <dd className="mt-1 text-sm font-semibold text-pholo-black">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-xs text-pholo-muted">
        <span className="font-medium text-pholo-black/70">Eligibility:</span> {c.eligibility}
      </p>

      {c.pastWinner && (
        <p className="mt-4 rounded-xl bg-pholo-green/[0.06] px-4 py-3 text-xs text-pholo-gray">
          <span className="font-semibold text-pholo-black">Past outcome:</span> {c.pastWinner.displayName} ·{" "}
          {c.pastWinner.state} — {c.pastWinner.outcome}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={`/campaigns/${c.slug}`}
          className="inline-flex rounded-full border border-pholo-green/40 px-6 py-2.5 text-sm font-semibold text-pholo-green transition hover:bg-pholo-green/10"
        >
          Learn more
        </Link>
        {!closed ? (
          <Link
            href="/contact"
            className="inline-flex rounded-full bg-pholo-green px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-pholo-green-dark"
          >
            {c.status === "open" ? "Register interest" : "Notify me when live"}
          </Link>
        ) : (
          <p className="self-center text-sm text-pholo-muted-strong">This campaign has ended.</p>
        )}
      </div>
    </article>
  );
}

export default function CampaignsPage() {
  const active = campaigns.filter((c) => c.status !== "closed");
  const past = campaigns.filter((c) => c.status === "closed");

  return (
    <>
      <PageHeader
        eyebrow="Opportunities"
        title="Campaigns"
        description="Browse active and upcoming scholarship challenges. Each campaign has its own rules, dates, prizes, and eligibility."
      />

      <section className="pb-12 pt-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {active.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-pholo-green/30 bg-pholo-green/[0.04] p-12 text-center">
              <h2 className="text-xl font-bold text-pholo-black">Launching soon</h2>
              <p className="mt-2 text-sm text-pholo-gray">
                Our next national merit challenge is in final review. Register interest and we&apos;ll email you when
                rules and dates go live.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex rounded-full bg-pholo-green px-8 py-3 text-sm font-semibold text-white"
              >
                Register interest
              </Link>
            </div>
          ) : (
            <>
              <p className="text-sm font-semibold text-pholo-black">Upcoming & open</p>
              <div className="mt-4 grid gap-6">
                {active.map((c) => (
                  <CampaignCard key={c.slug} c={c} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {past.length > 0 && (
        <section className="border-t border-black/[0.06] bg-pholo-green/[0.03] pb-20 pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold text-pholo-gray">Past campaigns</p>
            <div className="mt-4 grid gap-6">
              {past.map((c) => (
                <CampaignCard key={c.slug} c={c} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}