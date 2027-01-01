export const SITE_URL = "https://auburn.rainierarms.com";

export const SITE_NAME = "Rainier Arms Auburn";
export const SITE_SHORT_NAME = "Rainier Arms Auburn";

/** Flip this single constant if the confirmed inbox changes. */
export const STORE_EMAIL = "sales@rainierarms.com";

/** Auburn gunsmithing contact. Change this one line to switch the bench inbox. */
export const AUBURN_GUNSMITH_EMAIL = "james@rainierarms.com";

export const STORE_PHONE_DISPLAY = "(253) 263-7287";
export const STORE_PHONE_TEL = "+12532637287";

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
  display: "Mon–Sat 10:00 AM – 6:00 PM · Sunday closed",
  short: "Mon–Sat 10:00 AM – 6:00 PM · Sunday closed",
  bar: "Mon–Sat 10:00 AM – 6:00 PM",
  sunday: "Sunday closed",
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

/** Previous default strings still treated as the confirmed Auburn hours. */
export const STORE_HOURS_LEGACY_DEFAULTS = [
  "Mon–Sat 10:00 AM – 6:00 PM PT | Sun Closed",
  "Mon–Sat 10 AM–6 PM PT · Sun Closed",
  "Monday–Saturday 10:00 AM–6:00 PM PT · Saturday closes at 6:00 PM · Sunday Closed",
  "Mon–Sat 10 AM–6 PM PT · Sat closes 6 PM · Sun Closed",
] as const;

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
  const formatted = reviewCount.toLocaleString("en-US");
  const countLabel = live ? formatted : `${formatted}+`;
  return `${rating.toFixed(1)} / 5 Stars (${countLabel} Google Reviews)`;
}

/** Placeholder until John assigns an Auburn GA4 property. Do not reuse the OKC ID. */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";

/** Careers applications are delivered here. */
export const APPLY_TO_EMAIL = "daniel.y@rainierarms.com";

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
  nfa: "$105",
  nfaBase: "$80",
  silencerShopKiosk: "$25",
} as const;

export const NFA_FEE_BREAKDOWN =
  "$105 total ($80 NFA transfer fee + $25 SilencerShop Kiosk fee)";

export const NFA_FEE_PROSE =
  "NFA item transfers, including suppressors, are $105 total: $80 NFA transfer fee + $25 SilencerShop Kiosk fee. SilencerShop charges dealers $25 per suppressor application, and the customer pays that kiosk fee.";

export const TRANSFER_FEE_PROSE =
  `Long gun transfers are ${TRANSFER_FEES.longGun}. Pistol / handgun transfers are ${TRANSFER_FEES.pistol}. ${NFA_FEE_PROSE}`;

export const TRANSFER_FEE_DEFAULT =
  "Long gun $35 · Pistol / handgun $75 · NFA item $105 ($80 NFA transfer fee + $25 SilencerShop Kiosk fee)";

export const TRANSFER_FEE_LEGACY_DEFAULT =
  "Long gun $35 · Pistol / handgun $75 · NFA item $75";

export const TRANSFER_FEE_SPEC_ROWS = [
  { label: "Long gun", value: TRANSFER_FEES.longGun },
  { label: "Pistol / handgun", value: TRANSFER_FEES.pistol },
  { label: "NFA total", value: TRANSFER_FEES.nfa },
  { label: "NFA transfer", value: TRANSFER_FEES.nfaBase },
  { label: "SilencerShop Kiosk", value: TRANSFER_FEES.silencerShopKiosk },
] as const;

export const ONLINE_STORE_URL = "https://www.rainierarms.com/";
export const NFA_CATALOG_URL = "https://www.rainierarms.com/complete-firearms-class-iii/nfa/";
export const SUPPRESSORS_CATALOG_URL = "https://www.rainierarms.com/suppressors/";
export const AMMO_CATALOG_URL = "https://www.rainierarms.com/ammunition/";

/** Flip to true after the SilencerCo draft PR is merged and /silencerco/ is live. */
export const SILENCERCO_PAGE_LIVE = false;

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
  { href: "/nfa/", label: "NFA Transfers" },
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
