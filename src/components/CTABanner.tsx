import Link from "next/link";

export function CTABanner() {
  return (
    <section className="section-brand-deep py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Ready to connect with your dream school abroad?</h2>
          <p className="mt-2 text-white/90">Register interest for the next merit challenge—we&apos;ll reply via email.</p>
        </div>
        <Link
          href="/contact"
          className="shrink-0 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-pholo-green shadow-lg hover:bg-white/95"
        >
          Get in touch
        </Link>
      </div>
    </section>
  );
}