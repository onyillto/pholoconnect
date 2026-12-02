import Image from "next/image";
import Link from "next/link";
import { AboutStory } from "@/components/AboutStory";
import { siteConfig } from "@/lib/site";

const whyChoose = [
  {
    title: "Trusted partner network",
    body: "We work with pathway colleges, universities, and payment partners so every campaign has a real seat abroad—not just a promise.",
    tone: "green" as const,
    image: "/steps-student.jpg",
    alt: "Student with backpack",
    objectPosition: "object-center",
  },
  {
    title: "Merit you can verify",
    body: "Transparent assessments, published rules, and auditable outcomes. Winners are chosen on skill—not lucky draws without oversight.",
    tone: "dark" as const,
    image: "/merit-verify.jpg",
    alt: "Student focused on study and assessment",
    objectPosition: "object-center",
  },
  {
    title: "School-paid scholarships",
    body: "Prize money goes straight to partner institutions. Students, sponsors, and schools all see the same result on tuition.",
    tone: "green" as const,
    image: "/campus-tuition.jpg",
    alt: "University campus building",
    objectPosition: "object-center",
  },
];

const stats = [
  { value: "50+", label: "Partner pathways", detail: "Schools and agencies across UK, Canada, Europe, and beyond." },
  { value: "1,200+", label: "Students interested", detail: "Growing waitlist for national merit challenges." },
  { value: "100%", label: "Tuition to schools", detail: "No cash handouts—funds settle with institutions directly." },
];

const partnerLed = {
  partners: {
    title: "Partner schools & pathways",
    intro: "Universities, pathway colleges, and agencies abroad own placement end to end.",
    items: [
      "Admissions and enrolment at the destination institution",
      "Scholarship applied to tuition on campus",
      "Academic and on-the-ground student support",
    ],
  },
  platform: {
    title: siteConfig.name,
    intro: "We run the merit challenge and the handoff—so families see clear rules and verified outcomes.",
    items: [
      "Campaign design, registration, and published selection rules",
      "Merit verification and winner confirmation",
      "Coordination with partners on fees, travel, and timelines",
    ],
  },
};

function ArrowLink({ href, dark }: { href: string; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${
        dark
          ? "border-white/20 text-white hover:bg-white/10"
          : "border-pholo-green/30 text-pholo-green hover:bg-pholo-green/10"
      }`}
      aria-label="Learn more"
    >
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
      </svg>
    </Link>
  );
}

export function AboutPageContent() {
  return (
    <>
      <AboutStory asPageTitle showContinuation className="pb-8 pt-24 sm:pt-28" />

      <section className="border-t border-pholo-green/10 bg-white dark:bg-zinc-800 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-pholo-black sm:text-4xl">
              Study-abroad expertise you can count on
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/how-it-works"
                className="rounded-full bg-pholo-black px-6 py-3 text-sm font-semibold text-white hover:bg-pholo-black/90"
              >
                Learn more
              </Link>
              <Link
                href="/campaigns"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-pholo-green/30 text-pholo-green hover:bg-pholo-green/10"
                aria-label="View campaigns"
              >
                <svg className="ml-0.5 h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative min-h-[280px] overflow-hidden rounded-3xl sm:col-span-2 lg:col-span-1 lg:row-span-2">
              <Image
                src="/study-abroad-expertise.jpg"
                alt="Students celebrating study-abroad milestones together"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 50vw, 300px"
              />
            </div>
            {stats.map((s) => (
              <div key={s.label} className="rounded-3xl bg-pholo-green p-6 text-white shadow-lg shadow-pholo-green/20 sm:p-8">
                <p className="text-3xl font-bold sm:text-4xl">{s.value}</p>
                <p className="mt-2 font-semibold">{s.label}</p>
                <p className="mt-2 text-sm text-white/85">{s.detail}</p>
              </div>
            ))}
            <div className="flex flex-col justify-between rounded-3xl border border-black/[0.08] bg-white dark:bg-zinc-800 p-6 sm:p-8">
              <div>
                <p className="text-3xl font-bold text-pholo-black">24/7</p>
                <p className="mt-2 font-semibold">Support window</p>
                <p className="mt-2 text-sm text-pholo-muted">Email support during campaign season.</p>
              </div>
              <div className="mt-4">
                <ArrowLink href="/contact" />
              </div>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-pholo-green to-pholo-green-dark p-6 text-white sm:col-span-2 lg:col-span-1 sm:p-8">
              <div className="flex -space-x-2">
                {["A", "B", "C"].map((initial) => (
                  <span
                    key={initial}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/30 bg-white/20 text-xs font-bold"
                  >
                    {initial}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-lg font-bold">Get started with us</p>
              <p className="mt-2 text-sm text-white/80">Join the waitlist or partner on the next merit challenge.</p>
              <Link href="/contact" className="mt-4 inline-block text-sm font-semibold underline underline-offset-2">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden pb-20 pt-12">
        <div className="absolute inset-0 bg-pholo-green/[0.08]" aria-hidden />
        <div
          className="absolute inset-x-0 top-0 h-20 bg-white dark:bg-zinc-800"
          style={{ clipPath: "ellipse(120% 100% at 50% 0%)" }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12">
            <div>
              <span className="inline-block rounded-full bg-pholo-green/15 px-4 py-1.5 text-xs font-semibold text-pholo-green">
                Why choose us
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-pholo-black sm:text-4xl">
                Your goals, our commitment
              </h2>
            </div>
            <p className="mt-4 text-base leading-relaxed text-pholo-gray lg:mt-12">
              Whether you need a full sponsorship, a partial grant, or a verified pathway to a school abroad, we build
              every campaign so students and families know exactly how selection, payment, and travel work.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {whyChoose.map((card) => {
              const isDark = card.tone === "dark";
              return (
                <article
                  key={card.title}
                  className={`overflow-hidden rounded-3xl ${
                    isDark ? "bg-pholo-black text-white" : "bg-pholo-green/20 text-pholo-black"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 p-6 sm:p-8">
                    <div>
                      <h3 className="text-lg font-bold sm:text-xl">{card.title}</h3>
                      <p className={`mt-3 text-sm leading-relaxed ${isDark ? "text-white/70" : "text-pholo-gray"}`}>
                        {card.body}
                      </p>
                    </div>
                    <ArrowLink href="/how-it-works" dark={isDark} />
                  </div>
                  <div className="relative h-48 sm:h-56">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      className={`object-cover ${card.objectPosition}`}
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    {!isDark && <div className="absolute inset-0 bg-pholo-green/10 mix-blend-multiply" aria-hidden />}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-pholo-green/10 bg-white dark:bg-zinc-800 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-2xl font-bold text-pholo-black">Legal entity</h2>
              <p className="mt-4 text-sm leading-relaxed text-pholo-gray">
                {siteConfig.legalEntityName}. {siteConfig.cacStatus}. We publish registered details here and in our Terms
                before collecting registration payments.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-pholo-black">Values</h2>
              <ul className="mt-4 space-y-2 text-sm text-pholo-gray">
                <li>
                  <span className="font-semibold text-pholo-black">Transparency</span> — published rules, fees, and
                  selection method per campaign.
                </li>
                <li>
                  <span className="font-semibold text-pholo-black">Fairness</span> — merit-first challenges, verified
                  outcomes.
                </li>
                <li>
                  <span className="font-semibold text-pholo-black">Institution-paid scholarships</span> — funds to
                  schools, not cash handouts.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-pholo-green/10 bg-pholo-green/[0.04] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-pholo-green/15 px-4 py-1.5 text-xs font-semibold text-pholo-green">
              Partner-led model
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-pholo-black sm:text-4xl">
              Schools run placement. We run the platform.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-pholo-gray">
              {siteConfig.name} never replaces your destination school. Partner institutions and pathway providers handle
              where you study; we design merit campaigns, verify results, and coordinate the steps between your win and
              your arrival.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-pholo-green/15 bg-white dark:bg-zinc-800 p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pholo-black text-white">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6M4.5 10.5v10.25h15V10.5"
                  />
                </svg>
              </div>
              <h3 className="mt-6 text-xl font-bold text-pholo-black">{partnerLed.partners.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-pholo-muted">{partnerLed.partners.intro}</p>
              <ul className="mt-6 space-y-3 text-sm text-pholo-black/70">
                {partnerLed.partners.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pholo-green" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/partners"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-pholo-green hover:text-pholo-green-dark"
              >
                Meet our partners
                <span aria-hidden>→</span>
              </Link>
            </article>

            <article className="rounded-3xl bg-gradient-to-br from-pholo-green to-pholo-green-dark p-8 text-white sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                  />
                </svg>
              </div>
              <h3 className="mt-6 text-xl font-bold">{partnerLed.platform.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{partnerLed.platform.intro}</p>
              <ul className="mt-6 space-y-3 text-sm text-white/90">
                {partnerLed.platform.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white dark:bg-zinc-800" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/how-it-works"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white underline underline-offset-4 hover:text-white/90"
              >
                See how it works
              </Link>
            </article>
          </div>

          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-pholo-muted">
            We keep leadership and operations private by design. Questions about a campaign or a partner school go through
            our official contact channels—not individual staff profiles on this site.
          </p>
        </div>
      </section>
    </>
  );
}