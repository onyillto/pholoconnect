import Image from "next/image";
import Link from "next/link";
import { testimonials } from "@/data/testimonials";

function QuoteMark({ className = "" }: { className?: string }) {
  return (
    <svg className={`h-8 w-8 ${className}`} viewBox="0 0 32 32" fill="currentColor" aria-hidden>
      <path d="M10 8c-4 0-7 3-7 7v9h9V12h-5c0-2 2-4 4-4H10zm14 0c-4 0-7 3-7 7v9h9V12h-5c0-2 2-4 4-4h-2z" />
    </svg>
  );
}

function TestimonialCard({
  name,
  role,
  quote,
  image,
  featured,
  className = "",
}: (typeof testimonials)[number] & { className?: string }) {
  return (
    <article
      className={`relative flex gap-4 rounded-2xl border bg-white dark:bg-zinc-800 p-5 shadow-lg shadow-black/[0.06] sm:gap-5 sm:p-6 ${
        featured
          ? "border-pholo-green/40 ring-2 ring-pholo-green/15 sm:pl-7"
          : "border-black/[0.06]"
      } ${className}`}
    >
      {featured && (
        <span
          className="absolute bottom-4 left-0 top-4 hidden w-1 rounded-full bg-pholo-green sm:block"
          aria-hidden
        />
      )}
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-pholo-green/25 sm:h-16 sm:w-16">
        <Image src={image} alt="" fill className="object-cover" sizes="64px" />
      </div>
      <div className="min-w-0 flex-1">
        <QuoteMark
          className={featured ? "absolute right-4 top-4 text-pholo-green" : "absolute right-4 top-4 text-pholo-muted"}
        />
        <h3 className="pr-10 text-base font-bold text-pholo-black">{name}</h3>
        <p className="text-xs font-medium text-pholo-green-dark">{role}</p>
        <p className="mt-3 text-sm leading-relaxed text-pholo-gray">{quote}</p>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-zinc-800 py-20 sm:py-28">
      <div
        className="pointer-events-none absolute right-[12%] top-8 hidden text-pholo-green lg:block"
        aria-hidden
      >
        <svg width="120" height="48" viewBox="0 0 120 48" fill="none">
          <path
            d="M4 36C28 8 52 40 76 20S100 4 116 12"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />
          <path d="M110 8l8 6-10 2z" fill="currentColor" />
        </svg>
        <span className="ml-16 inline-block text-2xl">★</span>
      </div>

      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="lg:sticky lg:top-28">
          <p className="text-xs font-semibold uppercase tracking-wider text-pholo-green">Testimonials</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-pholo-black sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
            What families &amp; students say
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-pholo-gray sm:text-base">
            Early feedback from parents and applicants on clarity, fairness, and how we explain merit campaigns before
            anyone pays a fee.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex rounded-xl bg-gradient-to-r from-pholo-green to-pholo-green-dark px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pholo-green/30 transition hover:brightness-105"
          >
            View more
          </Link>
          <p className="mt-4 text-xs text-pholo-muted">
            Illustrative quotes until we publish verified stories with consent.
          </p>
        </div>

        <ul className="relative flex flex-col gap-6 sm:gap-8">
          {testimonials.map((t, i) => (
            <li
              key={t.id}
              className={
                i === 1 ? "sm:ml-8 lg:ml-12" : i === 2 ? "sm:ml-4 lg:ml-6" : "sm:mr-4 lg:mr-8"
              }
            >
              <TestimonialCard {...t} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}