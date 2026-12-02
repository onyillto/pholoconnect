import type { Metadata } from "next";
import { CTABanner } from "@/components/CTABanner";
import { HowItWorksFlow } from "@/components/how-it-works/HowItWorksFlow";
import { FaqSection } from "@/components/FaqSection";
import { howItWorksFaqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "How it works",
};

const processSteps = [
  "Create your profile and confirm eligibility for the active campaign.",
  "Pay the published registration fee when payments open (secure checkout).",
  "Complete the timed assessment during the published window.",
  "Results are verified; winners are announced publicly with school payment confirmation.",
  "Partner school enrollment and travel support are coordinated where offered.",
];

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorksFlow className="pt-8 sm:pt-12" />

      <section className="border-t border-black/[0.06] bg-white dark:bg-zinc-800 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-pholo-black">Eligibility</h2>
          <p className="mt-4 text-sm leading-relaxed text-pholo-gray">
            Typical requirements: Nigerian residency, ages 17–30 (or as stated per campaign), SSCE with minimum credits or
            current undergraduate enrollment, and accurate ID details. Documents such as transcripts and passport data
            are collected when needed for partner schools and travel—not always at signup.
          </p>
        </div>
      </section>

      <section className="section-brand py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white">Step-by-step</h2>
          <ol className="mt-6 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-white/90">
            {processSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-pholo-black">How the winner is chosen</h2>
          <p className="mt-4 text-sm leading-relaxed text-pholo-gray">
            Unless a campaign explicitly states otherwise and is run with a licensed partner, winners are selected by{" "}
            <strong className="font-semibold text-pholo-black">highest verified score</strong> on the timed merit
            assessment. Cheating or false documents leads to disqualification without refund.
          </p>
          <h3 className="mt-8 text-lg font-bold text-pholo-black">Tie-breakers</h3>
          <p className="mt-2 text-sm text-pholo-gray">
            Published per campaign—commonly earlier completion time, then an optional panel review among tied top scores.
            See each campaign page and Terms before you pay.
          </p>
          <h3 className="mt-8 text-lg font-bold text-pholo-black">What the prize is</h3>
          <p className="mt-2 text-sm text-pholo-gray">
            Tuition or pathway credits paid <strong className="font-semibold text-pholo-black">to the partner institution</strong>{" "}
            on the winner&apos;s behalf. Visa, flights, accommodation, and pocket money are excluded unless the campaign
            page says otherwise.
          </p>
          <h3 className="mt-8 text-lg font-bold text-pholo-black">If the target is not met</h3>
          <p className="mt-2 text-sm text-pholo-gray">
            Refund or extension policies are published in Terms and on the campaign page before payments open—we do not
            collect fees without stating those rules upfront.
          </p>
        </div>
      </section>

      <FaqSection items={howItWorksFaqs} id="faq" className="scroll-mt-24" />

      <CTABanner />
    </>
  );
}