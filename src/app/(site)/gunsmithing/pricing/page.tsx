import { GunsmithingPriceList } from "@/components/GunsmithingPriceList";
import { JsonLd } from "@/components/JsonLd";
import { getStoreContact } from "@/lib/cms";
import { GUNSMITHING_PRICE_INTRO } from "@/lib/gunsmithing-prices";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, gunsmithingPriceCatalogSchema } from "@/lib/schema";
import {
  AUBURN_GUNSMITH_EMAIL,
  DIRECTIONS_URL,
  STORE_ADDRESS,
} from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Gunsmithing Prices in Auburn, WA | Rainier Arms Auburn",
  description:
    "Full gunsmithing price list at Rainier Arms Auburn, with paid services from $25. Questions? Email james@rainierarms.com. 2504 Auburn Way N, Auburn, WA 98002.",
  path: "/gunsmithing/pricing/",
  absoluteTitle: true,
});

export default async function GunsmithingPricingPage() {
  const contact = await getStoreContact();

  return (
    <>
      <JsonLd
        data={[
          gunsmithingPriceCatalogSchema(),
          breadcrumbListSchema([
            { name: "Home", path: "/" },
            { name: "Gunsmithing", path: "/gunsmithing/" },
            { name: "Pricing", path: "/gunsmithing/pricing/" },
          ]),
        ]}
      />

      <header className="border-b border-hairline bg-charcoal">
        <div className="container-pad py-8 md:py-14">
          <nav aria-label="Breadcrumb" className="font-mono text-[13px] leading-[18px] tracking-[0.14em] text-steel uppercase">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <a className="tap-link hover:text-bone" href="/gunsmithing/">
                  Gunsmithing
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-bone">Pricing</li>
            </ol>
          </nav>
          <h1 className="display mt-5 text-[clamp(2rem,6vw,4.2rem)]">
            Gunsmithing Prices in Auburn, WA
          </h1>
          <p className="mt-4 font-mono text-[13px] leading-[18px] tracking-[0.14em] text-steel uppercase">
            Prices as of December 2026
          </p>
          <p className="mt-5 max-w-3xl text-base leading-[26px] text-bone/80">
            {GUNSMITHING_PRICE_INTRO}{" "}
            <a
              className="tap-link underline underline-offset-4"
              href={`mailto:${AUBURN_GUNSMITH_EMAIL}`}
            >
              {AUBURN_GUNSMITH_EMAIL}
            </a>
            .
          </p>
        </div>
      </header>

      <GunsmithingPriceList />

      <section className="container-pad border-t border-hairline py-12 pb-28 md:pb-16">
        <p className="kicker">Auburn HQ</p>
        <p className="display mt-3 text-[clamp(1.6rem,3vw,2.4rem)]">Visit the bench</p>
        <p className="mt-4 max-w-2xl text-base leading-[26px] text-bone/80">
          Call {contact.phoneDisplay} before drop-off at {STORE_ADDRESS.full}. Review the{" "}
          <a className="tap-link underline underline-offset-4" href="/gunsmithing/">
            Auburn gunsmithing page
          </a>{" "}
          for bench details, or use{" "}
          <a className="tap-link underline underline-offset-4" href="/contact/">
            contact
          </a>{" "}
          and{" "}
          <a
            className="tap-link underline underline-offset-4"
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
          >
            directions
          </a>
          .
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a className="btn btn-primary w-full sm:w-auto" href={`tel:${contact.phoneTel}`}>
            Call the Bench
          </a>
          <a className="btn btn-ghost w-full sm:w-auto" href="/gunsmithing/">
            Back to Gunsmithing
          </a>
          <a
            className="btn btn-ghost w-full sm:w-auto"
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
          >
            Get Directions
          </a>
        </div>
      </section>
    </>
  );
}
