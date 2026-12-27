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
  eyebrow: "AUBURN, WA · HEADQUARTERS & FLAGSHIP SHOWROOM · EST. 2005",
  headline: "Auburn's Flagship Gun Store",
  subheadline:
    "The Rainier Arms headquarters flagship for serious enthusiasts. High-end firearms, optics, custom builds, and onsite gunsmithing at 2504 Auburn Way N.",
} as const;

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
  { title: "Homepage — Hero Slide 1 (Auburn Flagship Exterior)", value: "hero-1" },
  { title: "Homepage — Hero Slide 2 (Custom Build)", value: "hero-2" },
  { title: "Homepage — Hero Slide 3 (Suppressed Precision Host)", value: "hero-3" },
  { title: "Homepage — Hero Slide 4 (Optics & Pistol)", value: "hero-4" },
  { title: "Homepage — Flagship Showroom Split", value: "home-showroom" },
  { title: "Homepage — Gunsmithing Split", value: "home-gunsmithing" },
  { title: "Homepage — FFL Transfers Split", value: "home-ffl" },
  { title: "Homepage — Gallery Photo 1 (Custom Build)", value: "gallery-1" },
  { title: "Homepage — Gallery Photo 2 (Suppressed Host)", value: "gallery-2" },
  { title: "Homepage — Gallery Photo 3 (Optic-Ready Pistol)", value: "gallery-3" },
  { title: "Homepage — Gallery Photo 4 (FDE Suppressed Build)", value: "gallery-4" },
  { title: "Homepage — Gallery Photo 5 (Engraved Pistol)", value: "gallery-5" },
  { title: "Homepage — Gallery Photo 6 (Suppressor Display)", value: "gallery-6" },
  { title: "Showroom — Page Hero", value: "showroom-hero" },
  { title: "Showroom — Firearms Split", value: "showroom-1" },
  { title: "Showroom — Optics & Gear Split", value: "showroom-2" },
  { title: "Showroom — Washington Selection Split", value: "showroom-3" },
  { title: "Showroom — Pistols Split", value: "showroom-4" },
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
  photo("home-showroom", SHOWCASE.showroomWide, 50),
  photo("home-gunsmithing", SHOWCASE.customBuild, 60),
  photo("home-ffl", SHOWCASE.fflCounter, 70),
  ...BUILD_GALLERY.map((image, index) =>
    photo(`gallery-${index + 1}` as PhotoSlot, image, 80 + index * 10, image.label),
  ),
  photo("showroom-hero", SHOWCASE.showroomWide, 150),
  photo("showroom-1", SHOWCASE.pistolPair, 160),
  photo("showroom-2", SHOWCASE.pistolOptics, 170),
  photo("showroom-3", SHOWCASE.customBuild, 180),
  photo("showroom-4", SHOWCASE.engravedPistol, 190),
  photo("ffl-hero", SHOWCASE.fflCounter, 200),
  photo("ffl-split", SHOWCASE.buildingFront, 210),
  photo("gunsmithing-hero", SHOWCASE.customBuild, 220),
  photo("gunsmithing-1", SHOWCASE.gunsmithBench, 230),
  photo("gunsmithing-2", SHOWCASE.fdeSuppressed, 240),
  photo("suppressors-hero", SHOWCASE.suppressedHost, 250),
  photo("suppressors-1", SHOWCASE.fdeSuppressed, 260),
  photo("suppressors-2", SHOWCASE.suppressorDisplay, 270),
  photo("brands-hero", SHOWCASE.pistolPair, 280),
  photo("brands-1", SHOWCASE.customPistol, 290),
  photo("brands-2", SHOWCASE.pistolOptics, 300),
  photo("contact-hero", SHOWCASE.buildingFront, 310),
  photo("about-hero", SHOWCASE.buildingContact, 320),
  photo("faq-hero", SHOWCASE.showroomInterior, 330),
  photo("pickup-hero", SHOWCASE.buildingFront, 340),
  photo("ammo-hero", SHOWCASE.buildingContact, 350),
  photo("blog-hero", SHOWCASE.customBuild, 360),
  photo("events-hero", SHOWCASE.buildingFront, 370),
];

export function photoDocumentId(slot: string): string {
  return `auburn-photo-${slot}`;
}

export function filenameFromSrc(src: string): string {
  const parts = src.split("/");
  return parts[parts.length - 1] || "auburn-photo.jpg";
}
