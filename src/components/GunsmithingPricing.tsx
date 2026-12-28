import {
  GUNSMITHING_PRICE_GROUPS,
  GUNSMITHING_PRICE_INTRO,
  type GunsmithPriceRow,
} from "@/lib/gunsmithing-prices";
import { AUBURN_GUNSMITH_EMAIL } from "@/lib/site-config";

function PriceRow({ row, muted = false }: { row: GunsmithPriceRow; muted?: boolean }) {
  return (
    <div
      className={`grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 border-b border-hairline py-3 ${
        muted ? "pl-4" : ""
      }`}
    >
      <p className={`min-w-0 text-left text-sm leading-6 ${muted ? "text-steel" : "text-bone"}`}>
        {row.name}
      </p>
      <p
        className={`whitespace-nowrap text-right font-mono text-sm tabular-nums ${
          muted ? "text-steel" : "text-display"
        }`}
      >
        {row.price.display}
      </p>
    </div>
  );
}

export function GunsmithingPricing() {
  return (
    <section id="pricing" className="scroll-mt-24 scroll-mb-16 border-y border-hairline bg-charcoal md:scroll-mb-0">
      <div className="container-pad py-16">
        <p className="kicker">Fixed Price Bench Work</p>
        <h2 className="display mt-3 text-[clamp(1.8rem,3vw,2.8rem)]">
          Gunsmithing Prices in Auburn, WA
        </h2>
        <p className="mt-3 font-mono text-xs tracking-[0.14em] text-steel uppercase">
          Prices as of December 2026
        </p>
        <p className="mt-5 max-w-3xl text-base leading-8 text-bone/80">
          {GUNSMITHING_PRICE_INTRO}{" "}
          <a
            className="tap-link underline underline-offset-4"
            href={`mailto:${AUBURN_GUNSMITH_EMAIL}`}
          >
            {AUBURN_GUNSMITH_EMAIL}
          </a>
        </p>

        <nav
          className="mt-8 -mx-[clamp(1.1rem,4vw,3.5rem)] overflow-x-auto px-[clamp(1.1rem,4vw,3.5rem)]"
          aria-label="Price categories"
        >
          <ul className="flex w-max min-w-full flex-nowrap gap-2 pb-1">
            {GUNSMITHING_PRICE_GROUPS.map((group) => (
              <li key={group.id}>
                <a
                  className="inline-flex min-h-11 items-center rounded-full border border-hairline px-4 font-mono text-[0.68rem] tracking-[0.12em] text-bone uppercase hover:border-bone focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                  href={`#${group.id}`}
                >
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
          {GUNSMITHING_PRICE_GROUPS.map((group) => (
            <section key={group.id} id={group.id} className="scroll-mt-24 scroll-mb-16 min-w-0 md:scroll-mb-0">
              <div className="border-t-2 border-crimson pt-4">
                <p className="kicker">
                  {group.number} / {group.title}
                </p>
                <h3 className="display mt-3 text-[clamp(1.35rem,2.4vw,1.9rem)]">{group.title}</h3>
              </div>
              <div className="mt-4 border-t border-hairline">
                {group.rows.map((row) => (
                  <div key={row.name}>
                    <PriceRow row={row} />
                    {row.addons?.map((addon) => (
                      <PriceRow key={addon.name} row={addon} muted />
                    ))}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
