import { DEFAULT_HERO_SLIDES } from "@/lib/hero-slides";
import { BUILD_GALLERY, SHOWCASE } from "@/lib/showcase";
import {
  STORE_EMAIL,
  STORE_HOURS,
  STORE_PHONE_DISPLAY,
  TRANSFER_FEE_DEFAULT,
} from "@/lib/site-config";

export const SETTINGS_ID = "auburnSiteSettings";

export const DEFAULT_HERO_COPY = {
  eyebrow: "RAINIER ARMS HQ · AUBURN, WA · EST. 2005",
  headline: "Gun Store in Auburn, WA",
  tagline: "The Premier Enthusiast Store",
  subheadline:
    "Washington Headquarters for serious enthusiasts. High-end firearms, optics, custom builds, and onsite gunsmithing at 2504 Auburn Way N. Our Auburn showroom serves shooters from Seattle and the greater Seattle area, an easy drive down I-5 or SR-167.",
} as const;

/** Previous homepage H1 still treated as the default so a stored copy does not hide the new headline. */
export const HERO_HEADLINE_LEGACY_DEFAULTS = ["The Premier Enthusiast Store"] as const;

/** Previous homepage intro still treated as the default so a stored copy picks up the Seattle serving sentence. */
export const HERO_SUBHEADLINE_LEGACY_DEFAULTS = [
  "Washington Headquarters for serious enthusiasts. High-end firearms, optics, custom builds, and onsite gunsmithing at 2504 Auburn Way N.",
] as const;

export const LIVE_STORE_SETTINGS = {
  announcementEnabled: false,
  hoursOverride: STORE_HOURS.display,
  phoneOverride: STORE_PHONE_DISPLAY,
  emailOverride: STORE_EMAIL,
  transferFeeOverride: TRANSFER_FEE_DEFAULT,
  heroEyebrowOverride: DEFAULT_HERO_COPY.eyebrow,
  heroHeadlineOverride: DEFAULT_HERO_COPY.headline,
  heroSubheadlineOverride: DEFAULT_HERO_COPY.subheadline,
} as const;

export const PHOTO_SLOTS = [
  { title: "Homepage — Hero Slide 1 (Showroom Wide)", value: "hero-1" },
  { title: "Homepage — Hero Slide 2 (Auburn Storefront)", value: "hero-2" },
  { title: "Homepage — Hero Slide 3 (Staccato 2011)", value: "hero-3" },
  { title: "Homepage — Hero Slide 4 (Holosun Optics)", value: "hero-4" },
  { title: "Homepage — Headquarters Showroom Split", value: "home-showroom" },
  { title: "Homepage — Gunsmithing Split", value: "home-gunsmithing" },
  { title: "Homepage — FFL Transfers Split", value: "home-ffl" },
  { title: "Homepage — Suppressors Split", value: "home-suppressors" },
  { title: "Homepage — Gallery Photo 1 (Custom Pistol)", value: "gallery-1" },
  { title: "Homepage — Gallery Photo 2 (Pistol with Red Dot)", value: "gallery-2" },
  { title: "Homepage — Gallery Photo 3 (Two-Tone Pistol)", value: "gallery-3" },
  { title: "Homepage — Gallery Photo 4 (Pistol with Light)", value: "gallery-4" },
  { title: "Homepage — Gallery Photo 5 (Rifle Scope)", value: "gallery-5" },
  { title: "Homepage — Gallery Photo 6 (Suppressor and Optic)", value: "gallery-6" },
  { title: "Showroom — Page Hero", value: "showroom-hero" },
  { title: "Showroom — Firearms Split", value: "showroom-1" },
  { title: "Showroom — Optics & Gear Split", value: "showroom-2" },
  { title: "Showroom — Washington Selection Split", value: "showroom-3" },
  { title: "Showroom — Gallery Photo 1", value: "showroom-gallery-1" },
  { title: "Showroom — Gallery Photo 2", value: "showroom-gallery-2" },
  { title: "Showroom — Gallery Photo 3", value: "showroom-gallery-3" },
  { title: "Showroom — Gallery Photo 4", value: "showroom-gallery-4" },
  { title: "Showroom — Gallery Photo 5", value: "showroom-gallery-5" },
  { title: "Showroom — Gallery Photo 6", value: "showroom-gallery-6" },
  { title: "FFL Transfers — Page Hero", value: "ffl-hero" },
  { title: "FFL Transfers — Process Split", value: "ffl-split" },
  { title: "Gunsmithing — Page Hero", value: "gunsmithing-hero" },
  { title: "Gunsmithing — Bench Split", value: "gunsmithing-1" },
  { title: "Gunsmithing — Finished Build Split", value: "gunsmithing-2" },
  { title: "Suppressors — Page Hero", value: "suppressors-hero" },
  { title: "Suppressors — Host Split", value: "suppressors-1" },
  { title: "Suppressors — Display Split", value: "suppressors-2" },
  { title: "Brands — Page Hero", value: "brands-hero" },
  { title: "Brands — Pistols Split", value: "brands-1" },
  { title: "Brands — Optics Split", value: "brands-2" },
  { title: "Contact — Page Hero", value: "contact-hero" },
  { title: "About — Page Hero", value: "about-hero" },
  { title: "FAQ — Page Hero", value: "faq-hero" },
  { title: "In-Store Pickup — Page Hero", value: "pickup-hero" },
  { title: "Ammunition — Page Hero", value: "ammo-hero" },
  { title: "Blog — Page Hero", value: "blog-hero" },
  { title: "Events — Page Hero", value: "events-hero" },
] as const;

export type PhotoSlot = (typeof PHOTO_SLOTS)[number]["value"];

export type LiveFeaturedPhoto = {
  slot: PhotoSlot;
  title: string;
  src: string;
  alt: string;
  caption?: string;
  displayOrder: number;
};

function slotTitle(slot: PhotoSlot): string {
  return PHOTO_SLOTS.find((item) => item.value === slot)?.title ?? slot;
}

function photo(
  slot: PhotoSlot,
  image: { src: string; alt: string },
  displayOrder: number,
  caption?: string,
): LiveFeaturedPhoto {
  return {
    slot,
    title: slotTitle(slot),
    src: image.src,
    alt: image.alt,
    caption,
    displayOrder,
  };
}

export const LIVE_FEATURED_PHOTOS: LiveFeaturedPhoto[] = [
  ...DEFAULT_HERO_SLIDES.map((slide, index) =>
    photo(slide.slot, slide, (index + 1) * 10, slide.label),
  ),
  photo("home-showroom", SHOWCASE.blackPistol, 50),
  photo("home-gunsmithing", SHOWCASE.gunsmithingCustom, 60),
  photo("home-ffl", SHOWCASE.pistolLight, 70),
  photo("home-suppressors", SHOWCASE.suppressorLeather, 75),
  ...BUILD_GALLERY.map((image, index) =>
    photo(`gallery-${index + 1}` as PhotoSlot, image, 80 + index * 10, image.label),
  ),
  photo("showroom-hero", SHOWCASE.showroomWide, 150),
  photo("showroom-1", SHOWCASE.staccatoMoody, 160),
  photo("showroom-2", SHOWCASE.holosunDark, 170),
  photo("showroom-3", SHOWCASE.storefront, 180),
  photo("showroom-gallery-1", SHOWCASE.laugoStudio, 181),
  photo("showroom-gallery-2", SHOWCASE.blackPistol, 182),
  photo("showroom-gallery-3", SHOWCASE.twoTonePistol, 183),
  photo("showroom-gallery-4", SHOWCASE.pistolLight, 184),
  photo("showroom-gallery-5", SHOWCASE.gunsmithingCustom, 185),
  photo("showroom-gallery-6", SHOWCASE.rifleScope, 186),
  photo("ffl-hero", SHOWCASE.storefront, 200),
  photo("ffl-split", SHOWCASE.holosunDark, 210),
  photo("gunsmithing-hero", SHOWCASE.gunsmithingCustom, 220),
  photo("gunsmithing-1", SHOWCASE.twoTonePistol, 230),
  photo("gunsmithing-2", SHOWCASE.blackPistol, 240),
  photo("suppressors-hero", SHOWCASE.suppressorLeather, 250),
  photo("suppressors-1", SHOWCASE.staccatoMoody, 260),
  photo("suppressors-2", SHOWCASE.laugoStudio, 270),
  photo("brands-hero", SHOWCASE.holosunDark, 280),
  photo("brands-1", SHOWCASE.staccatoMoody, 290),
  photo("brands-2", SHOWCASE.rifleScope, 300),
  photo("contact-hero", SHOWCASE.storefront, 310),
  photo("about-hero", SHOWCASE.storefront, 320),
  photo("faq-hero", SHOWCASE.storefront, 330),
  photo("pickup-hero", SHOWCASE.storefront, 340),
  photo("ammo-hero", SHOWCASE.storefront, 350),
  photo("blog-hero", SHOWCASE.staccatoMoody, 360),
  photo("events-hero", SHOWCASE.storefront, 370),
];

export function photoDocumentId(slot: string): string {
  return `auburn-photo-${slot}`;
}

export function filenameFromSrc(src: string): string {
  const parts = src.split("/");
  return parts[parts.length - 1] || "auburn-photo.jpg";
}
