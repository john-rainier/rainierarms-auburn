import Link from "next/link";
import { ServicePage } from "@/components/ServicePage";
import { getFeaturedPhotoMap, getStoreContact, resolvePhoto } from "@/lib/cms";
import { SUPPRESSOR_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { SHOWCASE } from "@/lib/showcase";
import { SILENCERCO_PAGE_LIVE, SUPPRESSORS_CATALOG_URL, TRANSFER_FEES } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Suppressors in Auburn, WA | Rainier Arms HQ",
  description:
    "Explore suppressors at Rainier Arms in Auburn, WA, serving the greater Seattle area. Compare suppressors and mounts with our team. Call to check stock.",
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
      kicker="Suppressors · Auburn, WA"
      title="Suppressors in Auburn, WA"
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
          heading: "How to start a suppressor purchase or transfer",
          copy: (
            <>
              <ol className="list-decimal space-y-2 pl-5">
                <li>Call {contact.phoneDisplay} before you buy or ship a suppressor.</li>
                <li>Confirm the Auburn store can accept the transfer and what to bring.</li>
                <li>
                  If you bought the suppressor elsewhere, have the seller ship to Rainier Arms at 2504
                  Auburn Way N, Auburn, WA 98002.
                </li>
                <li>
                  Set up a SilencerShop account linked to an ATF eForms account. The Auburn store will
                  assign the suppressor to your account and process your ATF Form 4 through
                  SilencerShop. Wait for us to confirm approval before coming in for pickup.
                </li>
              </ol>
              <p className="mt-4">
                The full process and recent approval times are on the{" "}
                <Link className="underline underline-offset-4" href="/nfa/">
                  Auburn NFA transfers page
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          heading: "Washington Rules on Suppressor Use",
          copy: (
            <>
              Washington law restricts use of a suppressor unless it is legally registered and
              possessed in accordance with federal law. Read about Washington rules on the{" "}
              <Link className="underline underline-offset-4" href="/nfa/">
                Auburn NFA transfers page
              </Link>
              .
            </>
          ),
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
          body: SILENCERCO_PAGE_LIVE
            ? "Compare suppressors, mounts, and host firearms with the floor team. See SilencerCo suppressors at Auburn."
            : "Compare suppressors, mounts, and host firearms with the floor team.",
          image: display.src,
          imageAlt: "Close-up of a suppressor and rifle scope at Rainier Arms Auburn",
          tone: "charcoal",
          ...(SILENCERCO_PAGE_LIVE
            ? { href: "/silencerco/", cta: "See SilencerCo suppressors at Auburn" }
            : {}),
        },
      ]}
      faqs={SUPPRESSOR_FAQS}
    />
  );
}
