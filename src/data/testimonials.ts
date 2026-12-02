export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  featured?: boolean;
};

/** Placeholder voices — replace with consented quotes when available */
export const testimonials: Testimonial[] = [
  {
    id: "parent-lagos",
    name: "Ngozi A.",
    role: "Parent · Lagos",
    quote:
      "We finally understood where the money goes—straight to the school on the campaign page. No guesswork about fees or selection rules.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "student-abuja",
    name: "Tunde M.",
    role: "SSCE candidate · Abuja",
    quote:
      "The merit test felt fair. Everything was timed and explained upfront, and I knew it was skill-based—not a raffle.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80",
    featured: true,
  },
  {
    id: "undergrad-ph",
    name: "Chioma E.",
    role: "Undergraduate · Port Harcourt",
    quote:
      "I joined the waitlist early and got clear dates for registration. Waiting on the UK challenge to open, but the process so far is transparent.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80",
  },
];