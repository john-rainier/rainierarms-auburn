import Image from "next/image";
import {
  GUNSMITHING_PRICE_GROUPS,
  type GunsmithPriceRow,
} from "@/lib/gunsmithing-prices";
import { SHOWCASE } from "@/lib/showcase";
import { PriceJumpNav } from "@/components/PriceJumpNav";

const GROUP_PHOTOS = {
  "rifle-ar": {
    src: SHOWCASE.suppressedPairGray.src,
    alt: "Pair of AR-style rifles with optics on a studio surface for Auburn rifle gunsmithing",
    objectPosition: "center 48%",
  },
  handgun: {
    src: SHOWCASE.staccatoMoody.src,
    alt: "Staccato 2011 pistol with optic and light on a wood bench at Rainier Arms Auburn",
    objectPosition: "center 42%",
  },
  "finishing-engraving": {
    src: SHOWCASE.twoTonePistol.src,
    alt: "Two-tone pistol detail for finishing and engraving questions at Rainier Arms Auburn",
    objectPosition: "center 40%",
  },
  other: {
    src: SHOWCASE.precisionSnow.src,
    alt: "Precision rifle with scope and bipod used for diagnostic bench inspection",
    objectPosition: "center 55%",
  },
} as const;

function PriceRow({ row, muted = false }: { row: GunsmithPriceRow; muted?: boolean }) {
  return (
    <div className={`price-row${muted ? " is-addon" : ""}`}>
      <p>{row.name}</p>
      <p>{row.price.display}</p>
    </div>
  );
}

export function GunsmithingPriceList() {
  return (
    <div className="gunsmith-pricing-page">
      <div className="container-pad pt-4 md:pt-6">
        <PriceJumpNav />
      </div>

      {GUNSMITHING_PRICE_GROUPS.map((group) => {
        const photo = GROUP_PHOTOS[group.id as keyof typeof GROUP_PHOTOS];
        return (
          <section key={group.id} id={group.id} className="price-anchor mt-4 md:mt-8">
            <div className="relative isolate h-40 w-full overflow-hidden md:h-52">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: photo.objectPosition }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/72 to-graphite/25" />
              <span className="absolute inset-x-0 top-0 h-[2px] bg-crimson" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 container-pad pb-5">
                <p className="font-mono text-[13px] leading-[18px] tracking-[0.16em] text-bone uppercase">
                  {group.number} / {group.title}
                </p>
                <h2 className="display mt-2 text-[clamp(1.7rem,4vw,2.8rem)]">{group.title}</h2>
              </div>
            </div>

            <div className="container-pad py-8">
              <div className="price-table">
                {group.rows.map((row) => (
                  <div key={row.name} className="price-item">
                    <PriceRow row={row} />
                    {row.addons?.map((addon) => (
                      <PriceRow key={addon.name} row={addon} muted />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
