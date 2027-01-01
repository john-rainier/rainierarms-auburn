import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { getFeaturedPhotoMap, getStoreContact, resolvePhoto } from "@/lib/cms";
import { FEATURED_BRANDS } from "@/lib/brands";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";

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
        primaryCta={{ href: `tel:${contact.phoneTel}`, label: "Call the Store" }}
        secondaryCta={{
          href: "https://www.rainierarms.com/manufacturers/",
          label: "Shop Brand Collections",
          external: true,
        }}
      />
      <section className="container-pad py-12">
        <ul className="grid grid-cols-2 gap-3">
          {FEATURED_BRANDS.map((brand) => (
            <li key={brand.name}>
              <a
                className="flex min-h-14 items-center border border-hairline px-4 font-mono text-[13px] leading-[18px] uppercase tracking-[0.14em] text-bone hover:text-white"
                href={brand.href}
                target="_blank"
                rel="noreferrer"
              >
                {brand.name}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-base leading-[26px] text-bone/80">
          Stock changes daily. Call to check.
        </p>
        <p className="mt-3 max-w-2xl text-base leading-[26px] text-bone/80">
          <Link className="underline underline-offset-4 hover:text-white" href="/staccato/">
            Staccato 2011 pistols in Auburn
          </Link>
        </p>
        <p className="mt-3 max-w-2xl text-base leading-[26px] text-bone/80">
          <Link className="underline underline-offset-4 hover:text-white" href="/silencerco/">
            SilencerCo suppressors in Auburn
          </Link>
        </p>
      </section>
    </>
  );
}
