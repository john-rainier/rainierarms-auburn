import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SpecTable } from "@/components/SpecTable";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { FEATURED_BRAND_NOTES } from "@/lib/brands";
import { getFeaturedPhotoMap, getStoreContact, resolvePhoto } from "@/lib/cms";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { ONLINE_STORE_URL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Featured Firearm Brands in Auburn | Rainier Arms",
  description:
    "See featured firearm and optics brands associated with Rainier Arms in Auburn, WA. Call Auburn HQ to confirm what is in the showroom today.",
  path: "/brands/",
  absoluteTitle: true,
});

export default async function BrandsPage() {
  const [photos, contact] = await Promise.all([getFeaturedPhotoMap(), getStoreContact()]);
  const hero = resolvePhoto(photos, "brands-hero", SHOWCASE.holosunDark);
  const pistols = resolvePhoto(photos, "brands-1", SHOWCASE.staccatoMoody);
  const optics = resolvePhoto(photos, "brands-2", SHOWCASE.rifleScope);

  return (
    <>
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Auburn HQ", path: "/" },
          { name: "Featured Brands", path: "/brands/" },
        ])}
      />
      <PageHero
        kicker="Featured Brands · Auburn, WA"
        title="Featured Brands at Auburn HQ"
        body="Call Auburn HQ to confirm which high-end firearm and optics brands are in the showroom today."
        image={hero.src}
        imageAlt={hero.alt}
        imageObjectPosition={hero.objectPosition}
        primaryCta={{ href: `tel:${contact.phoneTel}`, label: "Confirm Floor Stock" }}
        secondaryCta={{ href: ONLINE_STORE_URL, label: "Shop Brand Collections", external: true }}
      />
      <VisitBar />
      <SplitSection
        kicker="01  /  Pistols"
        title="Brands Customers Ask For"
        body="Customers ask about high-end pistol and optics brands associated with Rainier Arms. The Auburn floor inventory changes. Call to confirm what is in the showroom today."
        image={pistols.src}
        imageAlt={pistols.alt}
        imageObjectPosition={pistols.objectPosition}
        specs={[
          { label: "Pistols", value: "Call to confirm current floor stock" },
          { label: "Phone", value: contact.phoneDisplay },
        ]}
      />
      <SplitSection
        reverse
        tone="charcoal"
        kicker="02  /  Optics"
        title="See Current Stock in the Showroom"
        body="Visit 2504 Auburn Way N to see current optics and gear in person. Staff can explain what is lawful to sell in Washington."
        image={optics.src}
        imageAlt={optics.alt}
        imageObjectPosition={optics.objectPosition}
        specs={[
          { label: "Optics", value: "Ask staff what is on the counter" },
          { label: "Hours", value: contact.hoursDisplay },
        ]}
      />
      <section className="container-pad grid gap-12 py-16 lg:grid-cols-2">
        <div>
          <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Shop Brand Collections Online</h2>
          <p className="mt-4 max-w-2xl text-base leading-[26px] text-bone/80">
            Brand collections and checkout stay on the national store.
          </p>
          <a className="btn btn-primary mt-6" href={ONLINE_STORE_URL}>
            Shop Online at RainierArms.com
          </a>
        </div>
        <SpecTable
          rows={[
            ...FEATURED_BRAND_NOTES.map((brand) => ({ label: brand.name, value: brand.note })),
            { label: "Phone", value: contact.phoneDisplay },
          ]}
        />
      </section>
    </>
  );
}
