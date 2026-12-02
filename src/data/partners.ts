export type Partner = {
  id: string;
  name: string;
  /** Path under /public */
  logo: string;
  ring: 1 | 2 | 3 | 4;
  /** Degrees on the upper semicircle (0 = right, 180 = left) */
  angle: number;
};

/** Example partners — logos stored locally (Wikimedia SVG + official site favicons). */
export const partners: Partner[] = [
  { id: "ielts", name: "IELTS", logo: "/partners/ielts.svg", ring: 1, angle: 100 },
  { id: "ucas", name: "UCAS", logo: "/partners/ucas.svg", ring: 1, angle: 55 },
  { id: "idp", name: "IDP Education", logo: "/partners/idp.png", ring: 1, angle: 125 },
  { id: "ets", name: "ETS / TOEFL", logo: "/partners/ets-org.png", ring: 2, angle: 45 },
  { id: "bc", name: "British Council", logo: "/partners/british-council.svg", ring: 2, angle: 78 },
  { id: "cambridge", name: "University of Cambridge", logo: "/partners/cambridge-uni.png", ring: 2, angle: 102 },
  { id: "into", name: "INTO", logo: "/partners/into.png", ring: 2, angle: 135 },
  { id: "kaplan", name: "Kaplan", logo: "/partners/kaplan.png", ring: 3, angle: 38 },
  { id: "studygroup", name: "Study Group", logo: "/partners/studygroup.png", ring: 3, angle: 62 },
  { id: "navitas", name: "Navitas", logo: "/partners/navitas.svg", ring: 3, angle: 88 },
  { id: "centennial", name: "Centennial College", logo: "/partners/centennial.png", ring: 3, angle: 112 },
  { id: "paystack", name: "Paystack", logo: "/partners/paystack.png", ring: 3, angle: 142 },
  { id: "uel", name: "University of East London", logo: "/partners/uel.png", ring: 4, angle: 32 },
  { id: "shorelight", name: "Shorelight", logo: "/partners/shorelight.png", ring: 4, angle: 52 },
  { id: "flutterwave", name: "Flutterwave", logo: "/partners/flutterwave.png", ring: 4, angle: 75 },
  { id: "ciee", name: "CIEE", logo: "/partners/ciee.png", ring: 4, angle: 98 },
  { id: "apply", name: "ApplyBoard", logo: "/partners/applyboard.png", ring: 4, angle: 122 },
  { id: "google", name: "Google for Education", logo: "/partners/google.svg", ring: 4, angle: 148 },
];

export const ringRadii: Record<Partner["ring"], number> = {
  1: 130,
  2: 210,
  3: 295,
  4: 380,
};

export const ringDurations: Record<Partner["ring"], number> = {
  1: 55,
  2: 75,
  3: 95,
  4: 115,
};