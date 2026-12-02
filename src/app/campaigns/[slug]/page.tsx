import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CampaignDetailView } from "@/components/campaigns/CampaignDetailView";
import { campaigns, getCampaignBySlug } from "@/data/campaigns";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return campaigns.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCampaignBySlug(slug);
  if (!c) return { title: "Campaign" };
  return { title: c.title, description: c.summary };
}

export default async function CampaignDetailPage({ params }: Props) {
  const { slug } = await params;
  const c = getCampaignBySlug(slug);
  if (!c) notFound();

  return <CampaignDetailView campaign={c} />;
}