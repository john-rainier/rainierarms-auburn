import { SHOWCASE } from "@/lib/showcase";

export const DEFAULT_HERO_SLIDES = [
  {
    slot: "hero-1",
    src: SHOWCASE.showroomWide.src,
    alt: SHOWCASE.showroomWide.alt,
    label: "HEADQUARTERS SHOWROOM",
    frame: "hero-frame-a",
    kenBurns: "hero-kenburns-a",
    objectPosition: "center center",
  },
  {
    slot: "hero-2",
    src: SHOWCASE.storefront.src,
    alt: SHOWCASE.storefront.alt,
    label: "AUBURN HQ // 2504 AUBURN WAY N",
    frame: "hero-frame-b",
    kenBurns: "hero-kenburns-b",
    objectPosition: "center center",
  },
  {
    slot: "hero-3",
    src: SHOWCASE.staccatoMoody.src,
    alt: SHOWCASE.staccatoMoody.alt,
    label: "SUPPRESSED // 2011",
    frame: "hero-frame-c",
    kenBurns: "hero-kenburns-c",
    objectPosition: "center center",
  },
  {
    slot: "hero-4",
    src: SHOWCASE.holosunDark.src,
    alt: SHOWCASE.holosunDark.alt,
    label: "OPTICS // DARK GLASS",
    frame: "hero-frame-d",
    kenBurns: "hero-kenburns-d",
    objectPosition: "center center",
  },
] as const;
