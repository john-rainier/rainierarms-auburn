import Link from "next/link";
import { ServicePage } from "@/components/ServicePage";
import { getFeaturedPhotoMap, getStoreContact, resolvePhoto } from "@/lib/cms";
import { SUPPRESSOR_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { SHOWCASE } from "@/lib/showcase";
import { SUPPRESSORS_CATALOG_URL, TRANSFER_FEES } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Suppressors in Auburn, WA | Rainier Arms HQ",
  description:
    "Ask Rainier Arms in Auburn, WA about suppressors and NFA transfers. Washington rules depend on federal registration. Call Auburn HQ before you visit.",
  path: "/suppressors/",
  absoluteTitle: true,
});

export default async function SuppressorsPage() {
  const [photos, contact] = await Promise.all([getFeaturedPhotoMap(), getStoreContact()]);
  const hero = resolvePhoto(photos, "suppressors-hero", SHOWCASE.suppressorLeather);
  const host = resolvePhoto(photos, "suppressors-1", SHOWCASE.staccatoMoody);
  const display = resolvePhoto(photos, "suppressors-2", SHOWCASE.suppressorCloseup);

  return (
    <ServicePage
      kicker="Suppressors & NFA · Auburn, WA"
      title="Suppressors & NFA in Auburn, WA"
      body="Call the store before you visit. Washington rules on suppressor use depend on federal registration. The Auburn counter also helps suppressor customers traveling from Seattle and the greater Seattle area."
      image={hero.src}
      imageAlt={hero.alt}
      imageObjectPosition={hero.objectPosition}
      primaryCta={{ href: `tel:${contact.phoneTel}`, label: "Call the Store" }}
      secondaryCta={{ href: SUPPRESSORS_CATALOG_URL, label: "Shop Suppressors", external: true }}
      path="/suppressors/"
      breadcrumbName="Suppressors"
      faqHeading="Suppressor FAQ"
      specs={[
        { label: "NFA total", value: TRANSFER_FEES.nfa },
        { label: "NFA transfer", value: TRANSFER_FEES.nfaBase },
        { label: "SilencerShop Kiosk", value: TRANSFER_FEES.silencerShopKiosk },
      ]}
      sections={[
        {
          heading: "How to Start an NFA Transfer",
          copy: (
            <ol className="list-decimal space-y-2 pl-5">
              <li>Call {contact.phoneDisplay} before you buy or ship a suppressor.</li>
              <li>Confirm the Auburn store can accept the transfer and what to bring.</li>
              <li>Have the seller ship to Rainier Arms at 2504 Auburn Way N, Auburn, WA 98002.</li>
              <li>Complete the federal paperwork the counter gives you, then wait for approval before pickup.</li>
            </ol>
          ),
        },
        {
          heading: "Washington Rules on Suppressor Use",
          copy: "Washington law restricts use of a suppressor unless it is legally registered and possessed in accordance with federal law. Ask the store how current federal registration works for your transfer.",
        },
      ]}
      splits={[
        {
          kicker: "Hosts",
          title: "See the suppressor on the gun",
          body: "A finished suppressed firearm is easier to understand in person. Call the store before you visit so staff can confirm current inventory and the transfer process.",
          image: host.src,
          imageAlt: host.alt,
          specs: [{ label: "Pickup", value: "Confirm timing with the store" }],
        },
        {
          kicker: "Display",
          title: "Suppressors and mounts",
          body: (
            <>
              Compare suppressors, mounts, and host firearms with the floor team.{" "}
              <Link className="underline underline-offset-4 hover:text-white" href="/silencerco/">
                See SilencerCo suppressors at Auburn
              </Link>
              .
            </>
          ),
          image: display.src,
          imageAlt: "Close-up of a suppressor and rifle scope at Rainier Arms Auburn",
          tone: "charcoal",
        },
      ]}
      faqs={SUPPRESSOR_FAQS}
    />
  );
}
