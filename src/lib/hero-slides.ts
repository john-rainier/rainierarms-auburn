import { SHOWCASE } from "@/lib/showcase";

export const DEFAULT_HERO_SLIDES = [
  {
    slot: "hero-1",
    src: SHOWCASE.storefront.src,
    alt: SHOWCASE.storefront.alt,
    label: "AUBURN HQ // 2504 AUBURN WAY N",
    frame: "hero-frame-a",
    kenBurns: "hero-kenburns-a",
  },
  {
    slot: "hero-2",
    src: SHOWCASE.showroomWide.src,
    alt: SHOWCASE.showroomWide.alt,
    label: "HEADQUARTERS SHOWROOM",
    frame: "hero-frame-b",
    kenBurns: "hero-kenburns-b",
    objectPosition: "center center",
  },
  {
    slot: "hero-3",
    src: SHOWCASE.shooterAiming.src,
    alt: SHOWCASE.shooterAiming.alt,
    label: "PRECISION // FIELD GLASS",
    frame: "hero-frame-c",
    kenBurns: "hero-kenburns-c",
    objectPosition: "center center",
  },
  {
    slot: "hero-4",
    src: SHOWCASE.suppressedPairGray.src,
    alt: SHOWCASE.suppressedPairGray.alt,
    label: "SUPPRESSED // PRECISION PAIR",
    frame: "hero-frame-d",
    kenBurns: "hero-kenburns-d",
    objectPosition: "center center",
  },
] as const;
