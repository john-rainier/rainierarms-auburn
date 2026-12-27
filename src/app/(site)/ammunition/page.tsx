import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SpecTable } from "@/components/SpecTable";
import { VisitBar } from "@/components/VisitBar";
import { getFeaturedPhotoMap, getStoreContact, resolvePhoto } from "@/lib/cms";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { AMMO_CATALOG_URL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Ammunition in Auburn, WA | Rainier Arms Flagship Store",
  description:
    "Shop ammunition in person at Rainier Arms in Auburn, WA. Ask the flagship about current in-store ammo, or browse ammunition online at RainierArms.com.",
  path: "/ammunition/",
  absoluteTitle: true,
});

export default async function AmmunitionPage() {
  const [contact, photos] = await Promise.all([getStoreContact(), getFeaturedPhotoMap()]);
  const hero = resolvePhoto(photos, "ammo-hero", SHOWCASE.buildingContact);

  return (
    <>
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Auburn Flagship", path: "/" },
          { name: "Ammunition", path: "/ammunition/" },
        ])}
      />
      <PageHero
        kicker="Ammunition · Auburn, WA"
        title="Ammunition at the Auburn Flagship"
        body="Buy ammunition in person at the Auburn store. Call ahead for current shelf stock. This page does not list calibers or prices."
        image={hero.src}
        imageAlt={hero.alt}
        imageObjectPosition={hero.objectPosition}
      />
      <VisitBar />
      <section className="container-pad grid gap-12 py-16 lg:grid-cols-2">
        <div className="space-y-10">
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Buy Ammunition in Store</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
              Visit the Auburn flagship at 2504 Auburn Way N to buy ammunition in person. Ask staff
              about current availability.
            </p>
          </article>
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Ask Staff What Is on the Shelf</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
              Stock changes. Call {contact.phoneDisplay} if you need a specific caliber before you
              visit.
            </p>
          </article>
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Shop Ammunition Online</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
              Browse ammunition on the national catalog. Checkout stays on RainierArms.com.
            </p>
            <a className="btn btn-primary mt-6" href={AMMO_CATALOG_URL}>
              Shop Online at RainierArms.com
            </a>
          </article>
        </div>
        <SpecTable
          rows={[
            { label: "Store", value: "2504 Auburn Way N, Auburn, WA 98002" },
            { label: "Phone", value: contact.phoneDisplay },
            { label: "Hours", value: contact.hoursDisplay },
            { label: "Stock", value: "Call ahead for current shelf availability" },
          ]}
        />
      </section>
    </>
  );
}
