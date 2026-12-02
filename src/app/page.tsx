import Image from "next/image";
import Link from "next/link";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { Hero } from "@/components/Hero";
import { PartnersOrbit } from "@/components/PartnersOrbit";
import { StepsSection } from "@/components/StepsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { campaigns, getFeaturedCampaign } from "@/data/campaigns";
import { homeFaqTeaserCount } from "@/data/faqs";
import { siteConfig } from "@/lib/site";

const stakes = [
  {
    title: "Full tuition (when offered)",
    body: "One headline seat per campaign where published—paid to the named partner school, not as cash.",
  },
  {
    title: "Partial grants & pathway credits",
    body: "Multiple partial awards per campaign; exact amounts and caps are listed before registration opens.",
  },
  {
    title: "One campaign, clear rules",
    body: "Each challenge lists seats, fees, assessment dates, and partner institution before you register.",
  },
];

export default function HomePage() {
  const featured = getFeaturedCampaign();
  const upcoming = campaigns.filter((c) => c.status !== "closed").slice(0, 3);

  return (
    <>
      <Hero />
      <AboutSection />
      <StepsSection />

      <section className="border-y border-black/5 bg-white dark:bg-zinc-800 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-pholo-green">What&apos;s at stake</p>
          <h2 className="mt-2 text-2xl font-bold text-pholo-black sm:text-3xl">Prizes you can verify</h2>
          <p className="mt-3 max-w-2xl text-sm text-pholo-gray">
            We state prizes per campaign—full or partial tuition, pathway credits, and counseling slots. Details are fixed
            before any payment goes live.
          </p>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {stakes.map((item) => (
              <li key={item.title} className="rounded-2xl bg-pholo-green p-6 shadow-lg shadow-pholo-green/25 ring-1 ring-white/10">
                <h3 className="font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/90">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PartnersOrbit />

      <section className="section-brand border-y border-pholo-green-dark/30 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/85">Trust first</p>
            <h2 className="mt-2 text-3xl font-bold text-white">Scholarships paid to schools, not cash handouts</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/90">
              <li>
                <span className="font-semibold text-white">{siteConfig.cacStatus}</span> — confirm on request before
                payments open.
              </li>
              <li>Fees settle with partner institutions; families see the same tuition outcome.</li>
              <li>Partner logos on this site are illustrative until formal agreements are signed.</li>
            </ul>
            <Link
              href="/partners"
              className="mt-6 inline-block text-sm font-semibold text-white underline underline-offset-4 hover:text-white/90"
            >
              Partner with us →
            </Link>
          </div>
          <div className="flex justify-center">
            <div className="rounded-3xl bg-white/95 p-6 shadow-xl ring-1 ring-white/40">
              <Image
                src="/logo.png"
                alt="Pholoconnect"
                width={280}
                height={280}
                className="max-h-64 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-pholo-green">Campaigns</p>
              <h2 className="mt-1 text-2xl font-bold">Upcoming challenges</h2>
            </div>
            <Link href="/campaigns" className="text-sm font-semibold text-pholo-green hover:text-pholo-green-dark">
              See all campaigns →
            </Link>
          </div>

          <div className="mt-8 rounded-2xl border border-pholo-green/20 bg-pholo-green/[0.04] p-8 lg:flex lg:items-center lg:justify-between">
            <div>
              <span className="rounded-full bg-pholo-green px-3 py-1 text-[11px] font-semibold uppercase text-white">
                Featured
              </span>
              <h3 className="mt-3 text-xl font-semibold">{featured.title}</h3>
              <p className="mt-2 max-w-xl text-sm text-pholo-black/70">{featured.summary}</p>
              <p className="mt-3 text-xs text-pholo-muted">
                {featured.prize} · Opens {featured.registrationOpens} · {featured.fee} registration
              </p>
              <p className="mt-1 text-xs text-pholo-muted">Partner: {featured.partnerSchool}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 lg:mt-0">
              <Link
                href={`/campaigns/${featured.slug}`}
                className="inline-block shrink-0 rounded-full border border-pholo-green px-6 py-3 text-sm font-semibold text-pholo-green"
              >
                Learn more
              </Link>
              <Link
                href="/contact"
                className="inline-block shrink-0 rounded-full bg-pholo-green px-6 py-3 text-sm font-semibold text-white"
              >
                Register interest
              </Link>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {upcoming
              .filter((c) => c.slug !== featured.slug)
              .map((c) => (
                <article key={c.slug} className="rounded-2xl border border-black/[0.08] bg-white dark:bg-zinc-800 p-6 shadow-sm">
                  <span className="text-[11px] font-semibold uppercase text-pholo-green">{c.destination}</span>
                  <h3 className="mt-2 text-base font-bold leading-snug">{c.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-pholo-gray">{c.summary}</p>
                  <p className="mt-3 text-xs font-medium text-pholo-muted">
                    {c.fee} · {c.registrationOpens}
                  </p>
                  <Link
                    href={`/campaigns/${c.slug}`}
                    className="mt-4 inline-block text-sm font-semibold text-pholo-green hover:text-pholo-green-dark"
                  >
                    Learn more →
                  </Link>
                </article>
              ))}
          </div>
        </div>
      </section>

      <FaqSection limit={homeFaqTeaserCount} />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}