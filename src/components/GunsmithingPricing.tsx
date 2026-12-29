import Image from "next/image";
import { GUNSMITHING_CATEGORY_PREVIEWS } from "@/lib/gunsmithing-prices";
import { SHOWCASE } from "@/lib/showcase";

type CategoryPhoto = {
  src: string;
  alt: string;
  objectPosition: string;
};

const PREFERRED_PHOTOS: Record<string, CategoryPhoto> = {
  "rifle-ar": {
    src: SHOWCASE.scopedRifleGray.src,
    alt: "AR-15 rifle assembly on gunsmith bench at Rainier Arms Auburn",
    objectPosition: "center 45%",
  },
  handgun: {
    src: SHOWCASE.pistolLight.src,
    alt: "Handgun with optic and weapon light staged for Auburn gunsmithing",
    objectPosition: "center center",
  },
  "finishing-engraving": {
    src: SHOWCASE.twoTonePistol.src,
    alt: "Two-tone pistol detail for finishing and engraving questions at Rainier Arms Auburn",
    objectPosition: "center 40%",
  },
  other: {
    src: SHOWCASE.rifleScope.src,
    alt: "Precision rifle scope and receiver detail for diagnostic bench work in Auburn",
    objectPosition: "center 42%",
  },
};

const FALLBACK_PHOTOS: CategoryPhoto[] = [
  {
    src: SHOWCASE.suppressedPairGray.src,
    alt: "Pair of AR-style rifles with optics for Auburn rifle gunsmithing",
    objectPosition: "center 48%",
  },
  {
    src: SHOWCASE.staccatoMoody.src,
    alt: "Staccato pistol with optic and light on a wood bench",
    objectPosition: "center 42%",
  },
  {
    src: SHOWCASE.laugoStudio.src,
    alt: "Laugo Arms pistol with a red-dot optic against a black studio background",
    objectPosition: "center center",
  },
  {
    src: SHOWCASE.suppressorLeather.src,
    alt: "Custom pistol with a finished slide on dark leather",
    objectPosition: "center center",
  },
  {
    src: SHOWCASE.precisionSnow.src,
    alt: "Precision rifle with scope and bipod for diagnostic bench work",
    objectPosition: "center 55%",
  },
];

function pickPhoto(categoryId: string, used: Set<string>): CategoryPhoto {
  const preferred = PREFERRED_PHOTOS[categoryId];
  if (categoryId === "finishing-engraving" && preferred) {
    used.add(preferred.src);
    return preferred;
  }
  if (preferred && !used.has(preferred.src)) {
    used.add(preferred.src);
    return preferred;
  }

  const fallback = FALLBACK_PHOTOS.find((photo) => !used.has(photo.src));
  if (fallback) {
    used.add(fallback.src);
    return fallback;
  }

  return preferred ?? FALLBACK_PHOTOS[0];
}

export function GunsmithingPricing({ usedSrcs = [] }: { usedSrcs?: string[] }) {
  const used = new Set(usedSrcs);

  return (
    <section id="pricing" className="price-anchor border-y border-hairline bg-charcoal">
      <div className="container-pad pt-16 pb-8">
        <p className="kicker">Fixed Price Bench Work</p>
        <h2 className="display mt-3 text-[clamp(1.8rem,3vw,2.8rem)]">Gunsmithing price groups</h2>
        <p className="mt-4 max-w-2xl text-base leading-[26px] text-bone/80">
          Four Auburn categories cover the published list. Open a group for the exact prices.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {GUNSMITHING_CATEGORY_PREVIEWS.map((category) => {
          const photo = pickPhoto(category.id, used);

          return (
            <a
              key={category.id}
              href={category.href}
              className="group relative isolate block min-h-[280px] overflow-hidden md:min-h-[360px]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
                style={{ objectPosition: photo.objectPosition }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/78 to-graphite/20" />
              <span
                className="absolute inset-x-0 top-0 h-[2px] bg-crimson/80 transition group-hover:bg-crimson"
                aria-hidden="true"
              />
              <div className="relative z-10 flex min-h-[280px] flex-col justify-end p-5 md:min-h-[360px] md:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-[13px] leading-[18px] tracking-[0.16em] text-bone uppercase">
                    {category.number} / {category.eyebrow}
                  </p>
                  <p className="border border-hairline bg-graphite/70 px-2.5 py-1 font-mono text-[13px] leading-[18px] tracking-[0.12em] text-display uppercase">
                    {category.startingAt}
                  </p>
                </div>
                <h3 className="display mt-3 text-[clamp(1.7rem,4vw,2.6rem)]">{category.title}</h3>
                <p className="mt-3 max-w-md text-base leading-[26px] text-bone/90">{category.summary}</p>
                <p className="mt-3 font-mono text-[13px] leading-[18px] tracking-[0.12em] text-bone/80 uppercase">
                  {category.detail}
                </p>
              </div>
            </a>
          );
        })}
      </div>

      <div className="container-pad py-10">
        <a className="btn btn-primary w-full sm:w-auto" href="/gunsmithing/pricing/">
          See full price list
        </a>
      </div>
    </section>
  );
}
