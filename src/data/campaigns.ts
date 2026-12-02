export type CampaignStatus = "open" | "upcoming" | "closed";

export type Campaign = {
  slug: string;
  status: CampaignStatus;
  statusLabel: string;
  title: string;
  summary: string;
  destination: string;
  partnerSchool: string;
  prize: string;
  prizeDetail: string;
  prizeExcludes: string;
  seats: string;
  fee: string;
  registrationOpens: string;
  assessmentDate: string;
  eligibility: string;
  eligibilityDetail: string;
  selectionMethod: string;
  tieBreakers: string;
  syllabus: string;
  featured?: boolean;
  pastWinner?: {
    displayName: string;
    state: string;
    school: string;
    outcome: string;
  };
};

export const campaigns: Campaign[] = [
  {
    slug: "national-merit-uk-2026",
    status: "upcoming",
    statusLabel: "Opening soon",
    title: "National Merit Study-UK Challenge",
    summary:
      "One full tuition sponsorship plus five partial seats with verified UK pathway partners. Merit assessment decides winners.",
    destination: "United Kingdom",
    partnerSchool: "Partner pathway college (name confirmed before registration opens)",
    prize: "1× full tuition · 5× partial grants",
    prizeDetail:
      "Full prize covers published tuition at the named partner up to the campaign cap. Partial grants apply as fee credits at the same partner.",
    prizeExcludes: "Visa fees, flights, insurance, and living expenses unless explicitly added to this campaign.",
    seats: "6 sponsored places",
    fee: "₦5,000",
    registrationOpens: "15 January 2026",
    assessmentDate: "1 February 2026",
    eligibility: "Nigerian residents · 17–30 · SSCE or undergraduate",
    eligibilityDetail:
      "SSCE (or equivalent) with minimum 5 credits including English and Maths, or current undergraduate enrollment. Full criteria published before payments open.",
    selectionMethod: "Highest verified score on the timed merit assessment.",
    tieBreakers: "Earlier submission time, then optional panel review if still tied (stated in campaign rules).",
    syllabus: "Verbal reasoning, quantitative skills, study-abroad readiness, and short essay. Sample topics published before exam day.",
    featured: true,
  },
  {
    slug: "stem-canada-2026",
    status: "upcoming",
    statusLabel: "Coming Q1 2026",
    title: "STEM Pathway Canada Merit Award",
    summary:
      "Partial tuition support for STEM applicants pursuing college or university routes in Canada through partner institutions.",
    destination: "Canada",
    partnerSchool: "Canadian college partner (TBA)",
    prize: "Up to ₦2,500,000 tuition credit",
    prizeDetail: "Partial tuition credit applied at enrollment with the named partner institution.",
    prizeExcludes: "Travel, visa, accommodation, and textbooks unless stated on the live campaign page.",
    seats: "10 partial awards",
    fee: "₦3,500",
    registrationOpens: "February 2026",
    assessmentDate: "March 2026",
    eligibility: "STEM track · min. 5 credits incl. Maths & English",
    eligibilityDetail: "Ages 17–32. STEM-focused SSCE or undergraduate STEM programs.",
    selectionMethod: "Merit assessment; top scores receive awards in rank order until seats are filled.",
    tieBreakers: "Time to complete assessment, then document verification timestamp.",
    syllabus: "STEM aptitude, logic, and application essay. Detailed blueprint published before registration closes.",
  },
  {
    slug: "europe-access-2026",
    status: "upcoming",
    statusLabel: "Waitlist open",
    title: "Europe Access Scholarship Challenge",
    summary:
      "Merit-based challenge for Eastern and Western Europe pathway programs—including language prep where required.",
    destination: "Europe (multi-country)",
    partnerSchool: "Pathway partners (multi-country list TBA)",
    prize: "3× pathway fee waivers + counseling",
    prizeDetail: "Fee waivers apply to partner pathway programs; counseling slots for shortlisted applicants.",
    prizeExcludes: "Main degree tuition at final university unless specified in the award letter.",
    seats: "3 primary + 15 counseling slots",
    fee: "₦3,000",
    registrationOpens: "March 2026",
    assessmentDate: "April 2026",
    eligibility: "Open to all fields · passport not required at signup",
    eligibilityDetail: "Nigerian residents 17–35. Passport required before travel stage, not at signup.",
    selectionMethod: "Merit assessment for waivers; counseling slots by score bands published in rules.",
    tieBreakers: "Standard time-based tie-breaker per Terms.",
    syllabus: "General aptitude and Europe pathway readiness module.",
  },
  {
    slug: "nursing-health-abroad-2026",
    status: "upcoming",
    statusLabel: "Partner review",
    title: "Nursing & Health Sciences Abroad",
    summary:
      "Focused campaign for nursing, public health, and allied health students targeting accredited programs abroad.",
    destination: "UK · Ireland",
    partnerSchool: "Health sciences pathway partner (TBA)",
    prize: "2× partial sponsorships",
    prizeDetail: "Partial sponsorship applied to partner tuition for accredited nursing/allied health routes.",
    prizeExcludes: "Clinical placement costs, licensure exams, and travel unless added when campaign goes live.",
    seats: "2 sponsored + partner matching",
    fee: "₦4,000",
    registrationOpens: "Q2 2026",
    assessmentDate: "TBA with partners",
    eligibility: "Health sciences background or enrolled student",
    eligibilityDetail: "Enrolled or graduated in nursing, public health, or allied health within the last 3 years.",
    selectionMethod: "Merit assessment weighted toward health sciences module.",
    tieBreakers: "Panel review among tied top scores.",
    syllabus: "Health sciences knowledge, ethics scenario, and quantitative reasoning.",
  },
  {
    slug: "corporate-sponsor-class-2025",
    status: "closed",
    statusLabel: "Completed",
    title: "Pilot Merit Class (2025)",
    summary:
      "Our pilot cohort tested registration, assessment flow, and partner handoffs. Results informed 2026 national rollout.",
    destination: "Pilot (UK)",
    partnerSchool: "UK pathway partner (pilot)",
    prize: "1× pilot placement",
    prizeDetail: "Pilot tuition placement with partner confirmation on file.",
    prizeExcludes: "Pilot did not include travel stipend.",
    seats: "Closed",
    fee: "—",
    registrationOpens: "Closed",
    assessmentDate: "September 2025",
    eligibility: "Invite-only pilot",
    eligibilityDetail: "Invite-only cohort.",
    selectionMethod: "Merit assessment.",
    tieBreakers: "N/A — single seat pilot.",
    syllabus: "Internal pilot — not publicly repeated.",
    pastWinner: {
      displayName: "Ada",
      state: "Lagos",
      school: "UK pathway partner (pilot)",
      outcome: "Tuition confirmed with partner",
    },
  },
];

export function getFeaturedCampaign(): Campaign {
  return campaigns.find((c) => c.featured) ?? campaigns[0];
}

export function getCampaignBySlug(slug: string): Campaign | undefined {
  return campaigns.find((c) => c.slug === slug);
}

export const campaignPreviewTiles = campaigns
  .filter((c) => c.status !== "closed")
  .slice(0, 4)
  .map((c) => ({
    name:
      c.slug === "national-merit-uk-2026"
        ? "Study-UK Merit"
        : c.slug === "stem-canada-2026"
          ? "STEM Canada"
          : c.slug === "europe-access-2026"
            ? "Europe Access"
            : "Nursing Abroad",
    tag: c.fee === "—" ? c.statusLabel : c.fee,
    tone: c.featured ? ("green" as const) : ("dark" as const),
  }));