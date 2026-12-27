import { ServicePage } from "@/components/ServicePage";
import { getFeaturedPhotoMap, getStoreContact, resolvePhoto } from "@/lib/cms";
import { SUPPRESSOR_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { SHOWCASE } from "@/lib/showcase";
import { NFA_CATALOG_URL } from "@/lib/site-config";


export const metadata = pageMetadata({
  title: "Suppressors in Auburn, WA | Rainier Arms Flagship",
  description:
    "Ask Rainier Arms in Auburn, WA about suppressors and NFA transfers. Washington rules depend on federal registration. Call the flagship before you visit.",
  path: "/suppressors/",
  absoluteTitle: true,
});

export default async function SuppressorsPage() {
  const [photos, contact] = await Promise.all([getFeaturedPhotoMap(), getStoreContact()]);
  const hero = resolvePhoto(photos, "suppressors-hero", SHOWCASE.suppressorPistol);
  const host = resolvePhoto(photos, "suppressors-1", SHOWCASE.suppressorPistol);
  const display = resolvePhoto(photos, "suppressors-2", SHOWCASE.staccatoSuppressed);

  return (
    <ServicePage
      kicker="Suppressors & NFA · Auburn, WA"
      title="Suppressors & NFA in Auburn, WA"
      body="Call the Auburn flagship before you visit. Washington rules on suppressor use depend on federal registration, and the current transfer process should be confirmed with the counter."
      image={hero.src}
      imageAlt={hero.alt}
      imageObjectPosition={hero.objectPosition}
      path="/suppressors/"
      breadcrumbName="Suppressors"
      faqHeading="Suppressor FAQ"
      specs={[
        { label: "Ask first", value: contact.phoneDisplay },
        { label: "Washington", value: "Lawful use depends on federal registration" },
        { label: "Pickup", value: "Do not plan on same-day pickup" },
        { label: "Hours", value: contact.hoursDisplay },
      ]}
      sections={[
        {
          heading: "Suppressors at the Auburn Flagship",
          copy: "Call the Auburn flagship to confirm current suppressor and NFA transfer steps before you visit.",
        },
        {
          heading: "Washington Rules on Suppressor Use",
          copy: "Washington law restricts use of a suppressor unless it is legally registered and possessed in accordance with federal law. Ask the store how current federal registration works for your transfer.",
        },
        {
          heading: "How to Start an NFA Transfer",
          copy: `Call ${contact.phoneDisplay} before you buy or ship a suppressor. Staff can explain the current Auburn process and what to bring.`,
        },
        {
          heading: "Talk With the Auburn Counter",
          copy: (
            <>
              <a className="underline underline-offset-4" href={NFA_CATALOG_URL}>
                Browse NFA products online
              </a>
              . Not every listed NFA item can be transferred to a Washington resident. Confirm with
              the Auburn counter first.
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
