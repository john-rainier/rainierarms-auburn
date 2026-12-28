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
} as const;

export type ShowcaseImage = {
  src: string;
  alt: string;
  label: string;
};

export const BUILD_GALLERY: ShowcaseImage[] = [
  { ...SHOWCASE.precisionSnow, label: "Precision rifle" },
  { ...SHOWCASE.suppressedField, label: "Suppressed field rifle" },
  { ...SHOWCASE.blackPistol, label: "Pistol with red dot" },
  { ...SHOWCASE.twoTonePistol, label: "Two-tone pistol" },
  { ...SHOWCASE.suppressorCloseup, label: "Suppressor and optic" },
  { ...SHOWCASE.rifleScope, label: "Rifle scope" },
];

export const SHOWROOM_GALLERY: ShowcaseImage[] = [
  { ...SHOWCASE.precisionSnow, label: "Precision setup" },
  { ...SHOWCASE.suppressedField, label: "Field rifle" },
  { ...SHOWCASE.blackPistol, label: "Pistol with red dot" },
  { ...SHOWCASE.pistolLight, label: "Pistol with light" },
  { ...SHOWCASE.twoTonePistol, label: "Two-tone pistol" },
  { ...SHOWCASE.suppressorCloseup, label: "Suppressor and optic" },
];
