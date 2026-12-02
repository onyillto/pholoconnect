"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getFeaturedCampaign } from "@/data/campaigns";
import { navLinks, siteConfig } from "@/lib/site";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const overlayNav = isHome && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${
        overlayNav
          ? "border-transparent bg-gradient-to-b from-pholo-black/60 to-transparent"
          : "border-b border-black/[0.06] bg-white/80 shadow-[0_1px_0_0_rgba(0,0,0,0.04)] backdrop-blur-xl backdrop-saturate-150 dark:border-white/10 dark:bg-zinc-950/90"
      }`}
    >
      <div className="mx-auto flex h-[6.25rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className={`group flex shrink-0 items-center justify-center transition ${
            overlayNav
              ? "rounded-lg bg-white p-0.5 shadow-md shadow-black/20 ring-1 ring-black/10 hover:bg-white"
              : "rounded-lg p-0.5 hover:opacity-90"
          }`}
        >
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={72}
            height={72}
            className="h-14 w-14 object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:h-[4.25rem] sm:w-[4.25rem]"
            priority
          />
        </Link>

        <nav
          className={`hidden items-center gap-0.5 rounded-full p-1 lg:flex ${
            overlayNav
              ? "border border-white/[0.12] bg-white/[0.06] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-md"
              : "border border-black/[0.06] bg-pholo-black/[0.02] dark:border-white/10 dark:bg-white/5"
          }`}
          aria-label="Main"
        >
          {navLinks.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`relative rounded-full px-4 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 ${
                  overlayNav
                    ? active
                      ? "bg-white/15 text-white shadow-sm"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                    : active
                      ? "bg-pholo-green text-white shadow-md shadow-pholo-green/20"
                      : "text-pholo-black/70 hover:bg-pholo-black/[0.04] hover:text-pholo-black dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle overlay={overlayNav} />
          <Link
            href={`/campaigns/${getFeaturedCampaign().slug}`}
            className={`rounded-full px-4 py-2.5 text-[13px] font-medium transition ${
              overlayNav
                ? "text-white/85 hover:bg-white/10"
                : "text-pholo-black/70 hover:bg-pholo-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
            }`}
          >
            View current challenge
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-pholo-green px-5 py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-pholo-green/30 ring-1 ring-white/15 transition hover:bg-pholo-green-dark hover:shadow-pholo-green/40"
          >
            Register interest
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle overlay={overlayNav} />
        <button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition ${
            overlayNav
              ? "border-white/20 bg-white/10 text-white backdrop-blur-sm"
              : "border-black/10 bg-white text-pholo-black dark:border-white/15 dark:bg-zinc-800 dark:text-zinc-100"
          }`}
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 top-[6.25rem] z-40 bg-pholo-black/40 backdrop-blur-sm lg:hidden"
          aria-hidden
          onClick={() => setOpen(false)}
        />
      )}

      <nav
        className={`fixed inset-x-4 top-[calc(6.25rem+0.75rem)] z-50 origin-top rounded-2xl border border-black/[0.06] bg-white p-3 shadow-2xl shadow-black/10 transition dark:border-white/10 dark:bg-zinc-800 lg:hidden ${
          open ? "pointer-events-auto scale-100 opacity-100" : "pointer-events-none scale-[0.98] opacity-0"
        }`}
        aria-label="Mobile"
        aria-hidden={!open}
      >
        <ul className="flex flex-col gap-0.5">
          {navLinks.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active ? "bg-pholo-green/10 text-pholo-green-dark" : "text-pholo-black/80 hover:bg-pholo-black/[0.03] dark:text-zinc-200 dark:hover:bg-white/5"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-2 border-t border-black/[0.06] pt-3">
          <Link
            href={`/campaigns/${getFeaturedCampaign().slug}`}
            className="block rounded-xl px-4 py-3 text-center text-sm font-medium text-pholo-black/80 dark:text-zinc-200"
            onClick={() => setOpen(false)}
          >
            View current challenge
          </Link>
          <Link
            href="/contact"
            className="mt-2 block rounded-full bg-pholo-green px-4 py-3 text-center text-sm font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            Register interest
          </Link>
        </div>
      </nav>
    </header>
  );
}