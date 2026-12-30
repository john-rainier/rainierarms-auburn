import { ServicePage } from "@/components/ServicePage";
import { getFeaturedPhotoMap, getStoreContact, resolvePhoto } from "@/lib/cms";
import { PICKUP_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { SHOWCASE } from "@/lib/showcase";
import { ONLINE_STORE_URL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "In-Store Pickup in Auburn, WA | Rainier Arms HQ",
  description:
    "Pick up eligible RainierArms.com orders at Auburn HQ. See how local pickup works, what to bring, and store hours before you come in.",
  path: "/in-store-pickup/",
  absoluteTitle: true,
});

export default async function InStorePickupPage() {
  const [contact, photos] = await Promise.all([getStoreContact(), getFeaturedPhotoMap()]);
  const hero = resolvePhoto(photos, "pickup-hero", SHOWCASE.showroomWide);

  return (
    <ServicePage
      kicker="In-Store Pickup · Auburn, WA"
      title="In-Store Pickup at Auburn HQ"
      body="Ask the store which RainierArms.com orders can be picked up at Auburn HQ. Checkout stays on the national store."
      image={hero.src}
      imageAlt={hero.alt}
      imageObjectPosition={hero.objectPosition}
      path="/in-store-pickup/"
      breadcrumbName="In-Store Pickup"
      faqHeading="Pickup FAQ"
      compactHero
      showVisitBar={false}
      specs={[
        { label: "Ask first", value: contact.phoneDisplay },
        { label: "Checkout", value: "Place the order on RainierArms.com" },
        { label: "Firearms", value: "Washington waiting rules still apply" },
        { label: "Hours", value: contact.hoursDisplay },
      ]}
      sections={[
        {
          heading: "Pick Up a RainierArms.com Order in Auburn",
          copy: (
            <>
              <p>
                Place the order on RainierArms.com, then call {contact.phoneDisplay} to confirm
                whether that order can be picked up at 2504 Auburn Way N. Eligibility, ID, and hold
                time should be confirmed by phone.
              </p>
              <a
                className="btn btn-primary mt-5 w-full max-[359px]:px-3 max-[359px]:tracking-[0.04em] sm:w-fit"
                href={ONLINE_STORE_URL}
                target="_blank"
                rel="noreferrer"
              >
                Order on RainierArms.com
              </a>
            </>
          ),
        },
        {
          heading: "What to Bring",
          copy: "Bring a government-issued photo ID and the order details the store asks for. Call before you drive over.",
        },
        {
          heading: "Firearms vs. Accessories",
          copy: "Accessory pickup and firearm pickup are not the same. Firearm pickup still follows Washington transfer, background-check, and waiting-period rules. Do not plan on same-day firearm pickup.",
        },
        {
          heading: "Hours & Directions",
          copy: `Auburn HQ is at 2504 Auburn Way N, Auburn, WA 98002. Hours: ${contact.hoursDisplay}.`,
        },
      ]}
      faqs={PICKUP_FAQS}
    />
  );
}
