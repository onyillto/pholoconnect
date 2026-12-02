"use client";

import { usePathname } from "next/navigation";

export function Main({ children }: { children: React.ReactNode }) {
  const isHome = usePathname() === "/";
  return <main className={isHome ? "" : "pt-[6.25rem]"}>{children}</main>;
}