import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { getFeaturedPhotoMap, resolvePhoto } from "@/lib/cms";
import { FFL_TRANSFER_FAQS, GUNSMITHING_FAQS, PICKUP_FAQS, STORE_FAQS, SUPPRESSOR_FAQS } from "@/lib/faqs";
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

const FAQ_PAGE_ITEMS = [
  ...STORE_FAQS,
  ...FFL_TRANSFER_FAQS.filter((item) => item.question !== "How much is an FFL transfer in Auburn?"),
  ...SUPPRESSOR_FAQS,
  ...GUNSMITHING_FAQS.filter((item) => item.question !== "Should I call before bringing a firearm in?"),
  ...PICKUP_FAQS.filter((item) => item.question !== "Can I pick up a RainierArms.com order in Auburn?"),
];

export default async function FaqPage() {
  const photos = await getFeaturedPhotoMap();
  const hero = resolvePhoto(photos, "faq-hero", SHOWCASE.showroomWide);

  return (
    <>
      <JsonLd
        data={[
          faqSchema(FAQ_PAGE_ITEMS),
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
        compact
      />
      <section className="container-pad space-y-12 py-16">
        <div>
          <h2 className="display mb-6 text-[clamp(1.8rem,3vw,2.8rem)]">Visiting the Store</h2>
          <FaqList items={STORE_FAQS} />
        </div>
        <div>
          <h2 className="display mb-6 text-[clamp(1.8rem,3vw,2.8rem)]">Buying a Firearm in Washington</h2>
          <p className="mb-6 max-w-2xl text-base leading-[26px] text-bone/80">
            Washington currently requires safety-training proof, a background check, and a
            ten-business-day wait before a dealer may deliver a firearm, unless an exemption
            applies.{" "}
            <Link className="underline underline-offset-4" href="/blog/buying-a-firearm-in-washington-auburn/">
              Read the Auburn buying guide
            </Link>{" "}
            for the longer explanation.
          </p>
        </div>
        <div>
          <h2 className="display mb-6 text-[clamp(1.8rem,3vw,2.8rem)]">FFL Transfers</h2>
          <FaqList items={FFL_TRANSFER_FAQS} />
        </div>
        <div>
          <h2 className="display mb-6 text-[clamp(1.8rem,3vw,2.8rem)]">Suppressors</h2>
          <FaqList items={SUPPRESSOR_FAQS} />
        </div>
        <div>
          <h2 className="display mb-6 text-[clamp(1.8rem,3vw,2.8rem)]">Gunsmithing</h2>
          <FaqList items={GUNSMITHING_FAQS} />
        </div>
        <div>
          <h2 className="display mb-6 text-[clamp(1.8rem,3vw,2.8rem)]">In-Store Pickup</h2>
          <FaqList items={PICKUP_FAQS} />
        </div>
      </section>
    </>
  );
}
