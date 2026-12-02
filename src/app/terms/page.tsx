import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms & Conditions" description="Draft for portfolio launch—update before accepting payments." />

      <article className="prose prose-neutral mx-auto max-w-3xl px-4 py-12 prose-headings:font-bold prose-a:text-pholo-green dark:prose-invert">
        <p className="text-sm text-pholo-gray">Last updated: December 2026</p>

        <h2>1. Operator</h2>
        <p>
          Campaigns are operated by {siteConfig.legalEntityName}, trading as {siteConfig.name}. Update RC number in this
          document before accepting payments.
        </p>

        <h2>2. Eligibility</h2>
        <p>
          Each campaign lists specific eligibility requirements. By registering, you confirm that you meet those
          requirements and provide accurate information.
        </p>

        <h2>3. Fees & refunds</h2>
        <p>
          Registration fees are disclosed before payment. Refund terms if minimum participation is not met or a
          campaign is cancelled will be stated on the campaign page and finalized before checkout is enabled.
        </p>

        <h2>4. Selection</h2>
        <p>
          Unless a campaign explicitly states otherwise and is run under a licensed partner, winners are selected
          by merit assessment scores with published tie-breaker rules.
        </p>

        <h2>5. Prizes</h2>
        <p>
          Scholarships are paid directly to partner institutions on behalf of the winner. Winners must enroll within
          the period stated in campaign rules or forfeit may apply.
        </p>

        <h2>6. Conduct</h2>
        <p>Cheating, impersonation, or falsified documents result in disqualification without refund.</p>

        <h2>7. Limitation of liability</h2>
        <p>
          To the fullest extent permitted by law, {siteConfig.legalEntityName} is not liable for indirect, incidental, or
          consequential losses arising from campaign participation, third-party travel or visa outcomes, or partner
          school decisions. Our liability for any claim relating to a paid registration is limited to the registration fee
          you paid for that campaign, except where Nigerian law requires otherwise.
        </p>

        <h2>8. Governing law</h2>
        <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>
      </article>
    </>
  );
}