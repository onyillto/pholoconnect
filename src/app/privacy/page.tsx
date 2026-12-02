import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" description="How we handle your information." />

      <article className="prose prose-neutral mx-auto max-w-3xl px-4 py-12 prose-headings:font-bold dark:prose-invert">
        <p className="text-sm text-pholo-gray">Last updated: December 2026</p>

        <h2>Data we collect</h2>
        <p>
          When you register interest or contact us, we may collect your name, email, phone number, and message
          content. When campaigns open, we may collect assessment data and payment references via our payment
          processor.
        </p>

        <h2>How we use data</h2>
        <p>
          We use your data to run campaigns, communicate with you, verify eligibility, and coordinate with partner
          institutions when you win or opt into partner services.
        </p>

        <h2>Sharing</h2>
        <p>
          We share limited winner information with partner schools for enrollment. Payment data is processed by
          licensed payment providers; we do not store full card details.
        </p>

        <h2>Your rights</h2>
        <p>
          You may request access or deletion of your data by emailing{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
        </p>

        <h2>Cookies</h2>
        <p>We may use basic analytics cookies when enabled. You can control cookies through your browser settings.</p>
      </article>
    </>
  );
}