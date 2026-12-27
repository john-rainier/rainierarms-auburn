import { SHOWCASE } from "@/lib/showcase";

export const DEFAULT_HERO_SLIDES = [
  {
    slot: "hero-1",
    src: SHOWCASE.staccatoSuppressed.src,
    alt: SHOWCASE.staccatoSuppressed.alt,
    label: "STACCATO 2011 // SUPPRESSED",
    frame: "hero-frame-a",
    kenBurns: "hero-kenburns-a",
    objectPosition: "70% center",
  },
  {
    slot: "hero-2",
    src: SHOWCASE.holosunOptics.src,
    alt: SHOWCASE.holosunOptics.alt,
    label: "OPTICS // HOLOSUN",
    frame: "hero-frame-b",
    kenBurns: "hero-kenburns-b",
    objectPosition: "center center",
  },
  {
    slot: "hero-3",
    src: SHOWCASE.laugoAlien.src,
    alt: SHOWCASE.laugoAlien.alt,
    label: "LAUGO ALIEN // OPTIC READY",
    frame: "hero-frame-c",
    kenBurns: "hero-kenburns-c",
    objectPosition: "center center",
  },
  {
    slot: "hero-4",
    src: SHOWCASE.storefront.src,
    alt: SHOWCASE.storefront.alt,
    label: "AUBURN HQ // 2504 AUBURN WAY N",
    frame: "hero-frame-d",
    kenBurns: "hero-kenburns-d",
    objectPosition: "left center",
  },
] as const;
