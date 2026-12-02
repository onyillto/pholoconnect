"use client";

import Image from "next/image";
import Link from "next/link";
import { partners, ringDurations, ringRadii } from "@/data/partners";

function PartnerBadge({ logo, name, compact }: { logo: string; name: string; compact?: boolean }) {
  const size = compact ? 56 : 72;
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-full border border-black/[0.06] bg-white dark:bg-zinc-800 shadow-lg shadow-black/10 ${
        compact ? "h-14 w-14" : "h-[4.5rem] w-[4.5rem]"
      }`}
      title={name}
    >
      <Image
        src={logo}
        alt={name}
        width={size}
        height={size}
        className={`object-contain ${compact ? "h-9 w-9" : "h-11 w-11"} p-0.5`}
        unoptimized={logo.endsWith(".svg")}
      />
    </div>
  );
}

function polarToPosition(radius: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  const x = radius + radius * Math.cos(Math.PI - rad);
  const y = radius - radius * Math.sin(Math.PI - rad);
  return { x, y };
}

function OrbitRings() {
  const rings = [1, 2, 3, 4] as const;

  return (
    <div className="relative mx-auto h-[480px] w-full max-w-4xl">
      <div className="pointer-events-none absolute inset-x-0 bottom-8 top-0 overflow-hidden">
        <svg
          className="absolute bottom-0 left-1/2 h-[95%] w-[min(920px,130%)] -translate-x-1/2 text-pholo-green/30"
          viewBox="0 0 900 480"
          fill="none"
          aria-hidden
        >
          {[130, 210, 295, 380].map((r) => (
            <circle key={r} cx="450" cy="480" r={r} stroke="currentColor" strokeWidth="1.25" />
          ))}
          <ellipse cx="450" cy="480" rx="400" ry="100" fill="url(#pholoPartnerGlow)" />
          <defs>
            <radialGradient id="pholoPartnerGlow" cx="0.5" cy="1" r="0.7">
              <stop offset="0%" stopColor="#16A34A" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#16A34A" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>

        {rings.map((ring) => {
          const ringPartners = partners.filter((p) => p.ring === ring);
          const radius = ringRadii[ring];
          const duration = ringDurations[ring];
          const reverse = ring % 2 === 0;

          return (
            <div
              key={ring}
              className={`orbit-spin absolute bottom-0 left-1/2 ${reverse ? "orbit-reverse" : ""}`}
              style={{
                width: radius * 2,
                height: radius,
                marginLeft: -radius,
                animationDuration: `${duration}s`,
              }}
            >
              {ringPartners.map((partner) => {
                const { x, y } = polarToPosition(radius, partner.angle);
                return (
                  <div
                    key={partner.id}
                    className="absolute"
                    style={{
                      left: x,
                      top: y,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <div
                      className={`orbit-counter ${reverse ? "orbit-counter-reverse" : ""}`}
                      style={{ animationDuration: `${duration}s` }}
                    >
                      <div className="orbit-float" style={{ animationDelay: `${(partner.angle % 12) * 0.15}s` }}>
                        <PartnerBadge logo={partner.logo} name={partner.name} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-0 left-1/2 z-10 -translate-x-1/2">
        <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl border border-pholo-green/30 bg-white dark:bg-zinc-800 shadow-xl shadow-pholo-green/20">
          <Image src="/logo.png" alt="Pholoconnect" width={48} height={48} className="h-11 w-11 object-contain" />
        </div>
      </div>
    </div>
  );
}

function MobileMarquee() {
  const track = [...partners, ...partners];

  return (
    <div className="relative mt-8 overflow-hidden lg:hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-white to-transparent" />
      <div className="marquee-track flex w-max items-start gap-5 px-3 py-3">
        {track.map((partner, i) => (
          <div key={`${partner.id}-${i}`} className="shrink-0">
            <PartnerBadge logo={partner.logo} name={partner.name} compact />
            <p className="mt-2 max-w-[4.5rem] truncate text-center text-[10px] text-pholo-muted">{partner.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PartnersOrbit() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-zinc-800 py-16 sm:py-24">
      <div className="pointer-events-none absolute -left-24 top-1/3 h-64 w-64 rounded-full bg-pholo-green/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-pholo-green/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-pholo-green">Pholoconnect partner network</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-pholo-black sm:text-4xl lg:text-[2.5rem]">
            Institutions & partners with Pholoconnect
          </h2>
          <p className="mt-4 text-base leading-relaxed text-pholo-muted sm:text-lg">
            Our goals are ambitious and only work in partnership. We collaborate with schools, pathway providers,
            assessments, and payment rails so students can move from merit challenge to studying abroad with
            confidence.
          </p>
        </header>

        <div className="mt-10 hidden lg:block">
          <OrbitRings />
        </div>
        <MobileMarquee />

        <p className="mx-auto mt-6 max-w-2xl text-center text-[11px] text-pholo-muted-strong">
          Logos are for illustration of partner types. Official marks appear only with each organization&apos;s approval.
        </p>

        <div className="mt-4 text-center">
          <Link
            href="/partners"
            className="inline-flex items-center gap-2 text-sm font-semibold text-pholo-green hover:text-pholo-green-dark"
          >
            Become a partner
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}