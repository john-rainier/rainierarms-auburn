import { ServicePage } from "@/components/ServicePage";
import { getFeaturedPhotoMap, getStoreContact, resolvePhoto } from "@/lib/cms";
import { SUPPRESSOR_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { SHOWCASE } from "@/lib/showcase";
import {
  NFA_CATALOG_URL,
  NFA_FEE_BREAKDOWN,
  NFA_FEE_PROSE,
  SUPPRESSORS_CATALOG_URL,
  TRANSFER_FEES,
} from "@/lib/site-config";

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
  const display = resolvePhoto(photos, "suppressors-2", SHOWCASE.laugoStudio);

  return (
    <ServicePage
      kicker="Suppressors & NFA · Auburn, WA"
      title="Suppressors & NFA in Auburn, WA"
      body={`Call Auburn HQ before you visit. Washington rules on suppressor use depend on federal registration, and the current transfer process should be confirmed with the counter. Auburn NFA transfers are ${NFA_FEE_BREAKDOWN}.`}
      image={hero.src}
      imageAlt={hero.alt}
      imageObjectPosition={hero.objectPosition}
      primaryCta={{ href: `tel:${contact.phoneTel}`, label: "Ask About NFA" }}
      secondaryCta={{ href: NFA_CATALOG_URL, label: "Browse NFA Catalog", external: true }}
      path="/suppressors/"
      breadcrumbName="Suppressors"
      faqHeading="Suppressor FAQ"
      specs={[
        { label: "Ask first", value: contact.phoneDisplay },
        { label: "NFA total", value: TRANSFER_FEES.nfa },
        { label: "NFA transfer", value: TRANSFER_FEES.nfaBase },
        { label: "SilencerShop Kiosk", value: TRANSFER_FEES.silencerShopKiosk },
        { label: "Washington", value: "Lawful use depends on federal registration" },
        { label: "Pickup", value: "Do not plan on same-day pickup" },
        { label: "Hours", value: contact.hoursDisplay },
      ]}
      sections={[
        {
          heading: "Suppressors at Auburn HQ",
          copy: `Call Auburn HQ to confirm current suppressor and NFA transfer steps before you visit. ${NFA_FEE_PROSE}`,
        },
        {
          heading: "Washington Rules on Suppressor Use",
          copy: "Washington law restricts use of a suppressor unless it is legally registered and possessed in accordance with federal law. Ask the store how current federal registration works for your transfer.",
        },
        {
          heading: "How to Start an NFA Transfer",
          copy: `Call ${contact.phoneDisplay} before you buy or ship a suppressor. Staff can explain the current Auburn process and what to bring. ${NFA_FEE_PROSE}`,
        },
        {
          heading: "Talk With the Auburn Counter",
          copy: (
            <>
              <p>
                <a className="underline underline-offset-4" href={NFA_CATALOG_URL}>
                  Browse NFA products online
                </a>
                . Not every listed NFA item can be transferred to a Washington resident. Confirm with
                the Auburn counter first.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  className="btn btn-primary w-full sm:w-fit"
                  href={SUPPRESSORS_CATALOG_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Shop Suppressors
                </a>
                <a
                  className="btn btn-ghost w-full sm:w-fit"
                  href={NFA_CATALOG_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Browse NFA Catalog
                </a>
              </div>
            </>
          ),
        },
      ]}
      splits={[
        {
          kicker: "Hosts",
          title: "See the can on the gun",
          body: "A finished suppressed host is easier to understand in person. Call the Auburn counter before you visit so staff can confirm current inventory and the transfer process.",
          image: host.src,
          imageAlt: host.alt,
          specs: [
            { label: "Ask", value: contact.phoneDisplay },
            { label: "Pickup", value: "Confirm timing with the store" },
          ],
        },
        {
          kicker: "Display",
          title: "Suppressors and mounts",
          body: "Compare cans, mounts, and hosts with the floor team. Washington use still depends on federal registration.",
          image: display.src,
          imageAlt: display.alt,
          tone: "charcoal",
          specs: [
            { label: "Washington", value: "Lawful use depends on federal registration" },
            { label: "Phone", value: contact.phoneDisplay },
          ],
        },
      ]}
      faqs={SUPPRESSOR_FAQS}
    />
  );
}
