export const SITE_URL = "https://auburn.rainierarms.com";

export const SITE_NAME = "Rainier Arms Auburn";
export const SITE_SHORT_NAME = "Rainier Arms Auburn";

/** Flip this single constant if the confirmed inbox changes. */
export const STORE_EMAIL = "sales@rainierarms.com";

export const STORE_PHONE_DISPLAY = "(253) 218-2999";
export const STORE_PHONE_TEL = "+12532182999";

export const STORE_ADDRESS = {
  street: "2504 Auburn Way N",
  city: "Auburn",
  state: "WA",
  zip: "98002",
  full: "2504 Auburn Way N, Auburn, WA 98002",
} as const;

export const STORE_GEO = {
  latitude: 47.3293074,
  longitude: -122.2210398,
} as const;

export const STORE_HOURS = {
  display: "Mon–Sat 10:00 AM – 6:00 PM PT | Sun Closed",
  short: "Mon–Sat 10 AM – 6 PM PT · Sun Closed",
  days: "Monday–Saturday",
  open: "10:00 AM",
  close: "6:00 PM",
  timezone: "America/Los_Angeles",
  openingHours: "Mo-Sa 10:00-18:00",
  schema: [
    {
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "18:00",
    },
  ],
} as const;

export const STORE_RATING = {
  value: 4.8,
  count: 3932,
  label: "4.8 / 5 Stars (3,932 Google Reviews)",
} as const;

export function formatStoreRatingLabel(
  rating: number,
  reviewCount: number,
  live: boolean,
): string {
  const countLabel = live ? `${reviewCount}` : `${reviewCount}+`;
  return `${rating.toFixed(1)} / 5 Stars (${countLabel} Google Reviews)`;
}

/** Placeholder until John assigns an Auburn GA4 property. Do not reuse the OKC ID. */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";

/** Careers applications are delivered here. */
export const APPLY_TO_EMAIL = "jordan@rainierarms.com";

export const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=2504+Auburn+Way+N,+Auburn,+WA+98002";

export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Rainier+Arms+2504+Auburn+Way+N+Auburn+WA+98002";

export const REVIEWS_URL =
  "https://search.google.com/local/reviews?placeid=ChIJq97t9eFYkFQR6cmVPo1gQmY";

export const SOCIAL_LINKS = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/rainierarms/" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/rainierarms" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/rainierarms" },
  { id: "x", label: "X", href: "https://twitter.com/rainierarms" },
] as const;

export type SocialNetwork = (typeof SOCIAL_LINKS)[number]["id"];

export const TRANSFER_FEES = {
  longGun: "$35",
  pistol: "$75",
  nfa: "$75",
} as const;

export const TRANSFER_FEE_DEFAULT =
  "Long gun $35 · Pistol / handgun $75 · NFA item $75";

export const ONLINE_STORE_URL = "https://www.rainierarms.com/";
export const NFA_CATALOG_URL = "https://www.rainierarms.com/complete-firearms-class-iii/nfa/";
export const AMMO_CATALOG_URL = "https://www.rainierarms.com/";

export const NAV_LINKS = [
  { href: "/showroom/", label: "Showroom" },
  { href: "/ffl-transfers/", label: "FFL Transfers" },
  { href: "/gunsmithing/", label: "Gunsmithing" },
  { href: "/suppressors/", label: "Suppressors" },
  { href: "/in-store-pickup/", label: "Pickup" },
  { href: "/blog/", label: "Blog" },
  { href: "/contact/", label: "Contact" },
] as const;

export const FOOTER_STORE_LINKS = [
  { href: "/showroom/", label: "Showroom" },
  { href: "/brands/", label: "Featured Brands" },
  { href: "/ammunition/", label: "Ammunition" },
  { href: "/suppressors/", label: "Suppressors" },
  { href: "/gunsmithing/", label: "Gunsmithing" },
  { href: "/ffl-transfers/", label: "FFL Transfers" },
  { href: "/in-store-pickup/", label: "In-Store Pickup" },
] as const;

export const FOOTER_INFO_LINKS = [
  { href: "/blog/", label: "Blog" },
  { href: "/about/", label: "About" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
  { href: "/apply/", label: "Apply" },
] as const;

export const SIBLING_STORES = [
  {
    name: "Rainier Arms Online Store",
    href: "https://www.rainierarms.com/",
  },
  {
    name: "Oklahoma City",
    href: "https://rainierarmsokc.com/",
  },
  {
    name: "Wichita Firearms Academy",
    href: "https://www.rainierarmsfa.com/",
  },
] as const;

export const STORE_METRO_CITIES = [
  "Auburn",
  "Kent",
  "Federal Way",
  "Tacoma",
  "Puyallup",
  "Renton",
  "Sumner",
  "Fife",
  "Covington",
  "Des Moines",
] as const;
