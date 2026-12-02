import type { Metadata } from "next";
import { PartnerInquiryForm } from "@/components/PartnerInquiryForm";
import { siteConfig } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Partners",
};

const expectations = [
  "Memorandum of understanding (MOU) or formal campaign agreement",
  "Defined scholarship seats, tuition caps, or pathway discounts",
  "Approved logo and name usage per your brand guidelines",
  "Direct tuition settlement—not cash prizes to students",
];

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Institutions & sponsors"
        title="Partner with Pholoconnect"
        description="Schools, pathway providers, and brands work with us to fund real seats and reach motivated students."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Universities & colleges",
                body: "Receive pre-assessed applicants, transparent merit selection, and direct tuition settlement.",
              },
              {
                title: "Pathway & travel partners",
                body: "Verified handoffs for visa prep, counseling, insurance, and relocation support.",
              },
              {
                title: "Corporate sponsors",
                body: "Brand visibility, CSR reporting, and defined scholarship outcomes per campaign.",
              },
            ].map((card) => (
              <div key={card.title} className="rounded-2xl border border-black/10 p-8">
                <h2 className="text-lg font-bold">{card.title}</h2>
                <p className="mt-3 text-sm text-pholo-black/70">{card.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-pholo-green/20 bg-pholo-green/[0.06] p-8 lg:p-12">
            <h2 className="text-2xl font-bold">What we need from partners</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-pholo-gray">
              {expectations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-pholo-muted">
              Logos on our marketing site appear only with written approval—or marked as &quot;In discussion.&quot;
            </p>
          </div>

          <div className="mt-16 rounded-2xl bg-pholo-green p-8 text-white shadow-xl shadow-pholo-green/20 lg:p-12">
            <h2 className="text-2xl font-bold text-white">Become a partner</h2>
            <p className="mt-2 text-white/90">
              Tell us about your organization, or email{" "}
              <a href={`mailto:${siteConfig.partnerEmail}`} className="font-semibold text-white underline underline-offset-2 hover:text-white/90">
                {siteConfig.partnerEmail}
              </a>
              .
            </p>
            <PartnerInquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}