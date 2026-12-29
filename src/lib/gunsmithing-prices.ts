export type GunsmithPrice =
  | { kind: "fixed"; amount: number; display: string }
  | { kind: "range"; min: number; max: number; display: string }
  | { kind: "free"; display: "Free" }
  | { kind: "hourly"; amount: number; display: string };

export type GunsmithPriceRow = {
  name: string;
  price: GunsmithPrice;
  addons?: { name: string; price: GunsmithPrice }[];
};

export type GunsmithPriceGroup = {
  id: string;
  number: string;
  title: string;
  rows: GunsmithPriceRow[];
};

export const GUNSMITHING_PRICE_INTRO =
  "Services listed below are our regular fixed price services. If you don't see a service that meets your specific needs, email us at";

export const GUNSMITHING_PRICE_CATALOG_ID =
  "https://auburn.rainierarms.com/gunsmithing/pricing/#catalog";

export type GunsmithCategoryPreview = {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  startingAt: string;
  detail: string;
  summary: string;
  href: string;
};

export const GUNSMITHING_CATEGORY_PREVIEWS: GunsmithCategoryPreview[] = [
  {
    id: "rifle-ar",
    number: "01",
    eyebrow: "RIFLE/AR",
    title: "Rifle / AR",
    startingAt: "Starting at $25",
    detail: "Bolt Headspacing Free · 9 items",
    summary: "Muzzle devices, pinning, and upper or lower service on the Auburn bench.",
    href: "/gunsmithing/pricing/#rifle-ar",
  },
  {
    id: "handgun",
    number: "02",
    eyebrow: "HANDGUN",
    title: "Handgun",
    startingAt: "Starting at $40",
    detail: "3 services",
    summary: "Slide optic cuts, sight installs, and trigger work for pistols.",
    href: "/gunsmithing/pricing/#handgun",
  },
  {
    id: "finishing-engraving",
    number: "03",
    eyebrow: "FINISHING & ENGRAVING",
    title: "Finishing & Engraving",
    startingAt: "Starting at $40",
    detail: "Cerakote & Engraving · 2 services",
    summary: "Cerakote finishes and engraving from the published Auburn list.",
    href: "/gunsmithing/pricing/#finishing-engraving",
  },
  {
    id: "other",
    number: "04",
    eyebrow: "OTHER",
    title: "Other Services",
    startingAt: "Starting at $65",
    detail: "Diagnostics & Hourly Bench · 2 services",
    summary: "Diagnostics and hourly bench time when the job is not a fixed-price service.",
    href: "/gunsmithing/pricing/#other",
  },
];

export const GUNSMITHING_PRICE_GROUPS: GunsmithPriceGroup[] = [
  {
    id: "rifle-ar",
    number: "01",
    title: "Rifle/AR",
    rows: [
      {
        name: "Muzzle Device (timed, shims not provided)",
        price: { kind: "range", min: 40, max: 65, display: "$40–$65" },
      },
      {
        name: "Upper Service (includes gas block pinning)",
        price: { kind: "fixed", amount: 150, display: "$150" },
        addons: [
          {
            name: "Add upper lapping",
            price: { kind: "fixed", amount: 25, display: "$25" },
          },
        ],
      },
      {
        name: "Barrel Pinning Service",
        price: { kind: "fixed", amount: 135, display: "$135" },
        addons: [
          {
            name: "Unpinning",
            price: { kind: "fixed", amount: 35, display: "$35" },
          },
        ],
      },
      {
        name: "Lower Service",
        price: { kind: "fixed", amount: 35, display: "$35" },
      },
      {
        name: "A2 Front Sight Base (FSB) Service Pinning",
        price: { kind: "fixed", amount: 75, display: "$75" },
      },
      {
        name: "Bolt Headspacing",
        price: { kind: "free", display: "Free" },
      },
      {
        name: "Gas Block Pinning",
        price: { kind: "fixed", amount: 65, display: "$65" },
      },
    ],
  },
  {
    id: "handgun",
    number: "02",
    title: "Handgun",
    rows: [
      {
        name: "Handgun Slide Optic Cut Service",
        price: { kind: "range", min: 175, max: 250, display: "$175–$250" },
      },
      {
        name: "Handgun Sight Install Service",
        price: { kind: "range", min: 60, max: 75, display: "$60–$75" },
      },
      {
        name: "Handgun Trigger Service",
        price: { kind: "range", min: 40, max: 60, display: "$40–$60" },
      },
    ],
  },
  {
    id: "finishing-engraving",
    number: "03",
    title: "Finishing & Engraving",
    rows: [
      {
        name: "Cerakote Service",
        price: { kind: "range", min: 40, max: 250, display: "$40–$250" },
      },
      {
        name: "Engraving",
        price: { kind: "fixed", amount: 65, display: "$65" },
      },
    ],
  },
  {
    id: "other",
    number: "04",
    title: "Other",
    rows: [
      {
        name: "Diagnostic Service",
        price: { kind: "fixed", amount: 65, display: "$65" },
      },
      {
        name: "Additional Service",
        price: { kind: "hourly", amount: 100, display: "$100/hr" },
      },
    ],
  },
];
