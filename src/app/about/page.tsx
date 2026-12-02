import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about/AboutPageContent";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} — merit scholarships, partner schools, and study-abroad pathways.`,
};

export default function AboutPage() {
  return <AboutPageContent />;
}