import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { VisitBar } from "@/components/VisitBar";
import { getFeaturedPhotoMap, resolvePhoto } from "@/lib/cms";
import { STORE_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, faqSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";

export const metadata = pageMetadata({
  title: "Auburn Gun Store FAQ | FFL, Buying & Pickup | Rainier",
  description:
    "Answers about Rainier Arms Auburn HQ: store hours, directions, FFL transfers, Washington buying steps, and in-store pickup of online orders.",
  path: "/faq/",
  absoluteTitle: true,
});

export default async function FaqPage() {
  const photos = await getFeaturedPhotoMap();
  const hero = resolvePhoto(photos, "faq-hero", SHOWCASE.storefront);

  return (
    <>
      <JsonLd
        data={[
          faqSchema(STORE_FAQS),
          breadcrumbListSchema([
            { name: "Auburn HQ", path: "/" },
            { name: "FAQ", path: "/faq/" },
          ]),
        ]}
      />
      <PageHero
        kicker="FAQ · Auburn, WA"
        title="Auburn Store FAQ"
        body="Short answers about visiting Auburn HQ, Washington buying steps, FFL transfers, suppressors, and in-store pickup."
        image={hero.src}
        imageAlt={hero.alt}
        imageObjectPosition={hero.objectPosition}
      />
      <VisitBar />
      <section className="container-pad space-y-12 py-16">
        <div>
          <h2 className="display mb-6 text-[clamp(1.8rem,3vw,2.8rem)]">Visiting the Store</h2>
          <FaqList items={STORE_FAQS.slice(0, 4)} />
        </div>
        <div>
          <h2 className="display mb-6 text-[clamp(1.8rem,3vw,2.8rem)]">Buying a Firearm in Washington</h2>
          <p className="mb-6 max-w-2xl text-base leading-[26px] text-bone/80">
            Washington currently requires safety-training proof, a background check, and a
            ten-business-day wait before a dealer may deliver a firearm, unless an exception
            applies.{" "}
            <Link className="tap-link underline underline-offset-4" href="/blog/buying-a-firearm-in-washington-auburn/">
              Read the Auburn buying guide
            </Link>{" "}
            for the longer explanation.
          </p>
        </div>
        <div>
          <h2 className="display mb-6 text-[clamp(1.8rem,3vw,2.8rem)]">FFL Transfers</h2>
          <FaqList items={STORE_FAQS.slice(5)} />
        </div>
        <div>
          <h2 className="display mb-6 text-[clamp(1.8rem,3vw,2.8rem)]">Suppressors</h2>
          <p className="max-w-2xl text-base leading-[26px] text-bone/80">
            Call Auburn HQ to confirm current suppressor and NFA transfer steps.
            Auburn NFA transfers are $105 total: $80 NFA transfer fee + $25 SilencerShop Kiosk fee.
            SilencerShop charges dealers $25 per suppressor application, and the customer pays that kiosk fee.
            Washington use depends on federal registration.
          </p>
        </div>
        <div>
          <h2 className="display mb-6 text-[clamp(1.8rem,3vw,2.8rem)]">In-Store Pickup</h2>
          <FaqList items={STORE_FAQS.slice(4, 5)} />
        </div>
      </section>
    </>
  );
}
