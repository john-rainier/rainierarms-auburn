export const SHOWCASE = {
  buildingFront: {
    src: "/images/auburn-flagship-exterior.jpg",
    alt: "Front of the Rainier Arms Auburn flagship at 2504 Auburn Way N, with the Rainier Arms sign, American flag, and storefront entrance",
  },
  buildingContact: {
    src: "/images/auburn-storefront-contact.jpg",
    alt: "Rainier Arms Auburn storefront at 2504 Auburn Way N under an overcast sky",
  },
  showroomWide: {
    src: "/images/showroom/auburn-showroom-wide.jpg",
    alt: "Rainier Arms Auburn flagship exterior at 2504 Auburn Way N, reserved for the incoming wide showroom photograph",
  },
  showroomInterior: {
    src: "/images/showroom/auburn-showroom-interior.jpg",
    alt: "Rainier Arms Auburn storefront, reserved for the incoming showroom interior photograph",
  },
  gunsmithBench: {
    src: "/images/showroom/auburn-gunsmith-bench.jpg",
    alt: "Rainier Arms Auburn flagship, reserved for the incoming onsite gunsmithing bench photograph",
  },
  fflCounter: {
    src: "/images/showroom/auburn-ffl-counter.jpg",
    alt: "Rainier Arms Auburn storefront, reserved for the incoming FFL counter photograph",
  },
  customBuild: {
    src: "/images/editorial/custom-build.jpg",
    alt: "Custom textured rifle with optic and light resting on a weathered equipment crate",
  },
  suppressedHost: {
    src: "/images/editorial/suppressed-host.jpg",
    alt: "Tan suppressed rifle with holographic sight beside a suppressed pistol on a wood bench",
  },
  fdeSuppressed: {
    src: "/images/editorial/fde-suppressed-build.jpg",
    alt: "FDE suppressed rifle with optic and light in a studio shot on black",
  },
  pistolOptics: {
    src: "/images/editorial/pistol-optics.jpg",
    alt: "Silver-slide pistol with a red-dot optic and weapon light",
  },
  customPistol: {
    src: "/images/editorial/custom-pistol.jpg",
    alt: "Black custom pistol with red dot on a star-cut metal plate",
  },
  engravedPistol: {
    src: "/images/editorial/engraved-pistol.jpg",
    alt: "Engraved pistol with a Trijicon SRO red-dot optic",
  },
  pistolPair: {
    src: "/images/editorial/pistol-pair.jpg",
    alt: "Two high-end pistols, one with a weapon light, on a dark mat",
  },
  suppressorDisplay: {
    src: "/images/editorial/suppressor-display.jpg",
    alt: "Suppressors and a suppressed rifle displayed on a counter",
  },
} as const;

export type ShowcaseImage = {
  src: string;
  alt: string;
  label: string;
};

export const BUILD_GALLERY: ShowcaseImage[] = [
  { ...SHOWCASE.customBuild, label: "Custom build" },
  { ...SHOWCASE.suppressedHost, label: "Suppressed host" },
  { ...SHOWCASE.pistolOptics, label: "Optic-ready pistol" },
  { ...SHOWCASE.fdeSuppressed, label: "FDE suppressed build" },
  { ...SHOWCASE.engravedPistol, label: "Engraved pistol" },
  { ...SHOWCASE.suppressorDisplay, label: "Suppressor display" },
];
