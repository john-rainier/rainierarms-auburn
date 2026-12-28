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
  tanSuppressedPair: {
    src: "/images/dmg-2026/dmg-2026-tan-suppressed-rifles-pair-white-wide.jpg",
    alt: "Pair of tan camouflage suppressed rifles with mounted optics on a white studio background",
  },
  shooterAiming: {
    src: "/images/dmg-2026/dmg-2026-shooter-aiming-scoped-rifle-field.jpg",
    alt: "Shooter aiming a scoped camouflage rifle in an open field",
  },
  suppressedPairGray: {
    src: "/images/dmg-2026/dmg-2026-suppressed-rifles-pair-gray-studio.jpg",
    alt: "Two suppressed precision rifles with scopes on a gray studio surface",
  },
  precisionSnow: {
    src: "/images/dmg-2026/dmg-2026-precision-rifle-bipod-snow-grass.jpg",
    alt: "Black precision rifle with a large scope and bipod resting on snow and grass",
  },
  suppressedField: {
    src: "/images/dmg-2026/dmg-2026-suppressed-precision-rifle-bipod-field.jpg",
    alt: "Suppressed black precision rifle with a scope and bipod in a grassy mountain field",
  },
  blackPistol: {
    src: "/images/dmg-2026/dmg-2026-black-pistol-red-dot-studio.jpg",
    alt: "Black pistol with a red-dot optic and weapon light on a dark studio surface",
  },
  pistolLight: {
    src: "/images/dmg-2026/dmg-2026-pistol-with-weapon-light-studio.jpg",
    alt: "Two-tone pistol with a red-dot optic and weapon light on a dark studio surface",
  },
  twoTonePistol: {
    src: "/images/dmg-2026/dmg-2026-two-tone-pistol-detail.jpg",
    alt: "Close-up of a two-tone pistol with a textured grip on a dark surface",
  },
  suppressorCloseup: {
    src: "/images/dmg-2026/dmg-2026-suppressor-and-scope-closeup.jpg",
    alt: "Suppressed precision rifle with a scope and bipod in dry grass",
  },
  rifleScope: {
    src: "/images/dmg-2026/dmg-2026-rifle-scope-closeup.jpg",
    alt: "Close-up of a black rifle scope mounted on a precision rifle",
  },
  scopedRifleGray: {
    src: "/images/dmg-2026/dmg-2026-scoped-rifle-studio-gray.jpg",
    alt: "Black scoped rifle with a suppressor on a gray studio surface",
  },
  shooterProfile: {
    src: "/images/dmg-2026/dmg-2026-shooter-profile-aiming-rifle.jpg",
    alt: "Shooter in profile aiming a scoped camouflage rifle outdoors",
  },
  staccatoMoody: {
    src: "/images/editorial/hero-1-staccato-2011-suppressed-moody.jpg",
    alt: "Suppressed Staccato 2011 pistol with an optic and weapon light on a dark wood bench",
  },
  holosunDark: {
    src: "/images/editorial/hero-2-holosun-optics-dark-closeup.jpg",
    alt: "Holosun red-dot optics mounted on a dark rifle rail in close-up",
  },
  laugoStudio: {
    src: "/images/editorial/hero-3-laugo-alien-optic-black-studio.png",
    alt: "Laugo Arms Alien pistol with a red-dot optic against a black studio background",
  },
  gunsmithingCustom: {
    src: "/images/editorial/gunsmithing-custom-2011-optic-and-light.jpg",
    alt: "Custom 2011 pistol with an optic, weapon light, and aftermarket trigger on a workbench",
  },
  suppressorLeather: {
    src: "/images/editorial/suppressors-custom-pistol-and-suppressor-leather.jpg",
    alt: "Custom pistol with a threaded barrel beside a black suppressor on dark leather",
  },
} as const;

export type ShowcaseImage = {
  src: string;
  alt: string;
  label: string;
};

export const BUILD_GALLERY: ShowcaseImage[] = [
  { ...SHOWCASE.laugoStudio, label: "Custom pistol" },
  { ...SHOWCASE.suppressedPairGray, label: "Suppressed rifles" },
  { ...SHOWCASE.twoTonePistol, label: "Two-tone pistol" },
  { ...SHOWCASE.scopedRifleGray, label: "Scoped rifle" },
  { ...SHOWCASE.rifleScope, label: "Rifle scope" },
  { ...SHOWCASE.suppressorCloseup, label: "Suppressor and optic" },
];

export const SHOWROOM_GALLERY: ShowcaseImage[] = [
  { ...SHOWCASE.laugoStudio, label: "Enthusiast pistol" },
  { ...SHOWCASE.blackPistol, label: "Pistol with red dot" },
  { ...SHOWCASE.twoTonePistol, label: "Two-tone pistol" },
  { ...SHOWCASE.pistolLight, label: "Pistol with light" },
  { ...SHOWCASE.gunsmithingCustom, label: "Optic and light" },
  { ...SHOWCASE.rifleScope, label: "Rifle scope" },
];
