export const siteConfig = {
  name: "Pholoconnect",
  /** Registered legal name — update when CAC is finalized */
  legalEntityName: "Pholoconnect Ltd (RC pending)",
  cacStatus: "CAC registration in progress",
  tagline: "Connecting you to your dreams",
  description:
    "Merit-based scholarships and study-abroad pathways through trusted partner institutions.",
  contactEmail: "hello@pholoconnect.com",
  partnerEmail: "partners@pholoconnect.com",
  phone: "+234 800 000 0000",
  officeHours: "Monday – Friday, 9:00 AM – 6:00 PM (WAT)",
  address: "Lagos, Nigeria",
  footerDisclaimer:
    "Scholarship challenges — not a lottery unless stated and run with a licensed partner.",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/campaigns", label: "Campaigns" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
] as const;