export const SHOWCASE = {
  buildingFront: {
    src: "/images/showroom/auburn-storefront-exterior.jpg",
    alt: "Rainier Arms Auburn headquarters storefront at 2504 Auburn Way N, with the Rainier Arms sign, American flag, and entrance",
    objectPosition: "center center",
  },
  storefront: {
    src: "/images/showroom/auburn-storefront-exterior.jpg",
    alt: "Rainier Arms Auburn headquarters storefront at 2504 Auburn Way N, with the Rainier Arms sign, American flag, and entrance",
    objectPosition: "center center",
  },
  showroomWide: {
    src: "/images/showroom/auburn-showroom-wide.jpg",
    alt: "Rainier Arms Auburn showroom interior with glass cases, a counter kiosk, and a brushed-steel display wall",
    objectPosition: "center center",
  },
  staccatoSuppressed: {
    src: "/images/editorial/hero-1-staccato-2011-suppressed-moody.jpg",
    alt: "Staccato 2011 pistol with red-dot optic, weapon light, and suppressor on a wood bench",
  },
  holosunOptics: {
    src: "/images/editorial/hero-2-holosun-optics-dark-closeup.jpg",
    alt: "Holosun red-dot optics mounted on a black rifle rail in a dark close-up",
  },
  laugoAlien: {
    src: "/images/editorial/hero-3-laugo-alien-optic-black-studio.png",
    alt: "Laugo Alien pistol with red-dot optic and gold trigger on a black studio background",
  },
  custom2011: {
    src: "/images/editorial/gunsmithing-custom-2011-optic-and-light.jpg",
    alt: "Custom 2011 pistol with red-dot optic, weapon light, and purple grips on a workbench",
  },
  suppressorPistol: {
    src: "/images/editorial/suppressors-custom-pistol-and-suppressor-leather.jpg",
    alt: "Custom pistol with threaded barrel beside a black suppressor on dark leather",
  },
  staccatoPair: {
    src: "/images/editorial/brands-staccato-hd-p4-pair-studio.jpg",
    alt: "Staccato HD P4 and P4.5 pistols with red-dot optics on a dark studio background",
  },
} as const;

export type ShowcaseImage = {
  src: string;
  alt: string;
  label: string;
};

export const BUILD_GALLERY: ShowcaseImage[] = [
  { ...SHOWCASE.staccatoSuppressed, label: "Staccato 2011" },
  { ...SHOWCASE.holosunOptics, label: "Holosun optics" },
  { ...SHOWCASE.laugoAlien, label: "Laugo Alien" },
  { ...SHOWCASE.suppressorPistol, label: "Pistol and suppressor" },
  { ...SHOWCASE.staccatoPair, label: "Staccato HD pair" },
  { ...SHOWCASE.custom2011, label: "Custom 2011" },
];
