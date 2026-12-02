"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { homeFaqs, homeFaqTeaserCount } from "@/data/faqs";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

type FaqSectionProps = {
  items?: readonly FaqItem[];
  limit?: number;
  className?: string;
  id?: string;
};

export function FaqSection({ items = homeFaqs, limit, className = "", id }: FaqSectionProps) {
  const autoId = useId();
  const sectionId = id ?? autoId.replace(/:/g, "");
  const list = limit ? items.slice(0, limit) : [...items];
  const [openId, setOpenId] = useState<string | null>(list[0]?.id ?? null);
  const isTeaser = limit === homeFaqTeaserCount;

  return (
    <section
      id={sectionId}
      className={`section-brand relative overflow-hidden border-t border-pholo-green-dark/30 py-20 sm:py-28 ${className}`}
    >
      <div
        className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-white/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-black/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-14 xl:gap-20">
          <header className="shrink-0 lg:w-[min(100%,360px)] lg:pt-2">
            <span className="inline-flex rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
              FAQs
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Questions, answered clearly
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
              Merit challenges, partner schools, fees, and study abroad—plain language for students and parents.
            </p>
            <div className="mt-8 hidden rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm lg:block">
              <p className="text-xs font-medium uppercase tracking-wide text-white/80">Still unsure?</p>
              <p className="mt-2 text-sm text-white/90">
                Read each campaign&apos;s rules or reach out—we reply during office hours.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white underline underline-offset-4 hover:text-white/90"
              >
                Contact us
                <span aria-hidden>→</span>
              </Link>
            </div>
          </header>

          <ul className="min-w-0 flex-1 space-y-3">
            {list.map((item, index) => {
              const isOpen = openId === item.id;
              const panelId = `${sectionId}-panel-${item.id}`;
              const buttonId = `${sectionId}-btn-${item.id}`;

              return (
                <li key={item.id}>
                  <div
                    className={`rounded-2xl border transition-colors duration-200 ${
                      isOpen
                        ? "border-pholo-green/25 bg-white dark:bg-zinc-800 shadow-md shadow-pholo-green/[0.07]"
                        : "border-black/[0.06] bg-white hover:border-pholo-green/15 dark:border-white/15 dark:bg-zinc-800 dark:hover:border-pholo-green-light/40"
                    }`}
                  >
                    <button
                      type="button"
                      id={buttonId}
                      className="flex w-full items-start gap-3 px-4 py-4 text-left sm:gap-4 sm:px-5 sm:py-5"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                          isOpen ? "bg-pholo-green text-white" : "bg-pholo-green/10 text-pholo-green-dark"
                        }`}
                        aria-hidden
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1 break-words pt-0.5 text-sm font-semibold leading-snug text-pholo-black sm:text-[15px]">
                        {item.question}
                      </span>
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                          isOpen
                            ? "border-pholo-green/30 bg-pholo-green/10 text-pholo-green"
                            : "border-black/[0.08] text-pholo-muted-strong"
                        }`}
                        aria-hidden
                      >
                        <svg
                          className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="border-t border-pholo-green/10 px-4 pb-5 pt-3 sm:px-5 sm:pb-6 sm:pt-4"
                      >
                        <p className="text-[15px] leading-relaxed text-pholo-gray sm:pl-12">{item.answer}</p>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-12 text-center text-sm text-white/85 lg:mt-14">
          {isTeaser ? (
            <>
              More answers on{" "}
              <Link href="/how-it-works#faq" className="font-semibold text-white underline underline-offset-2 hover:text-white/90">
                How it works
              </Link>
              .
            </>
          ) : (
            <>
              See also{" "}
              <Link href="/how-it-works" className="font-semibold text-white underline underline-offset-2 hover:text-white/90">
                How it works
              </Link>{" "}
              and{" "}
              <Link href="/terms" className="font-semibold text-white underline underline-offset-2 hover:text-white/90">
                Terms &amp; Conditions
              </Link>
              .
            </>
          )}
        </p>
      </div>
    </section>
  );
}