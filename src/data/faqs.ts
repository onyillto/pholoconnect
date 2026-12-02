export const homeFaqs = [
  {
    id: "countries",
    question: "Do you only work with certain countries or schools?",
    answer:
      "No. We work across multiple study corridors—UK, Canada, Europe, and more as partners come on board. Each campaign lists eligible destinations and partner institutions before you register.",
  },
  {
    id: "budget",
    question: "What's the minimum cost to join a campaign?",
    answer:
      "Entry fees vary by campaign (often ₦2,000–₦5,000). Full pricing, refund rules, and what the scholarship covers are published on the campaign page before any payment is collected.",
  },
  {
    id: "winner",
    question: "How is the scholarship winner chosen?",
    answer:
      "Our default model is merit-based: a verified timed assessment, with the highest score winning. Published tie-breakers (e.g. time completed, panel review) apply when stated on the campaign page and in Terms before launch.",
  },
  {
    id: "gambling",
    question: "Is this gambling or a raffle?",
    answer:
      "No. Standard campaigns are skill-based merit challenges—not lucky draws. If we ever run a licensed promotional draw, it will be labelled clearly on that campaign only and operated with a licensed partner.",
  },
  {
    id: "payment",
    question: "Where does the scholarship money go?",
    answer:
      "Directly to the partner school on the winner's behalf—not as cash to the student. That keeps sponsors, families, and institutions aligned on real tuition outcomes.",
  },
  {
    id: "refund",
    question: "What if a campaign doesn't reach its participant goal?",
    answer:
      "Refund or extension policies are published in our Terms & Conditions and on the campaign page before registration opens. We don't collect fees without stating those rules upfront.",
  },
  {
    id: "cheating",
    question: "What happens if someone cheats?",
    answer:
      "Impersonation, falsified documents, or attempting to game the assessment leads to disqualification without refund. We use verification steps aligned to each campaign.",
  },
  {
    id: "resit",
    question: "Can I resit or join multiple campaigns?",
    answer:
      "You may register for multiple campaigns if eligibility allows. Resit rules (one attempt per window vs. paid resit) are stated on each campaign page before you pay.",
  },
] as const;

/** First N items for home teaser */
export const homeFaqTeaserCount = 3;

export const howItWorksFaqs = [
  ...homeFaqs,
  {
    id: "documents",
    question: "What documents will I need later?",
    answer:
      "Typically SSCE or university transcripts, ID, passport data when required for travel, and any forms the partner school requests. Each campaign lists documents before assessment day.",
  },
] as const;