import { SHOWCASE } from "@/lib/showcase";

export const DEFAULT_HERO_SLIDES = [
  {
    slot: "hero-1",
    src: SHOWCASE.buildingFront.src,
    alt: SHOWCASE.buildingFront.alt,
    label: "FLAGSHIP // 2504 AUBURN WAY N",
    frame: "hero-frame-a",
    kenBurns: "hero-kenburns-a",
  },
  {
    slot: "hero-2",
    src: SHOWCASE.customBuild.src,
    alt: SHOWCASE.customBuild.alt,
    label: "CUSTOM BUILDS // ENTHUSIAST FLOOR",
    frame: "hero-frame-b",
    kenBurns: "hero-kenburns-b",
  },
  {
    slot: "hero-3",
    src: SHOWCASE.suppressedHost.src,
    alt: SHOWCASE.suppressedHost.alt,
    label: "PRECISION // SUPPRESSED HOSTS",
    frame: "hero-frame-c",
    kenBurns: "hero-kenburns-c",
  },
  {
    slot: "hero-4",
    src: SHOWCASE.pistolOptics.src,
    alt: SHOWCASE.pistolOptics.alt,
    label: "OPTICS // HIGH-END PISTOLS",
    frame: "hero-frame-d",
    kenBurns: "hero-kenburns-d",
  },
] as const;
