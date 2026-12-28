import { ServicePage } from "@/components/ServicePage";
import { getFeaturedPhotoMap, getStoreContact, resolvePhoto } from "@/lib/cms";
import { GUNSMITHING_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { SHOWCASE } from "@/lib/showcase";

export const metadata = pageMetadata({
  title: "Gunsmithing in Auburn, WA | Rainier Arms HQ",
  description:
    "Rainier Arms offers onsite gunsmithing at Auburn HQ in Washington. Call (253) 218-2999 before drop-off to confirm current services.",
  path: "/gunsmithing/",
  absoluteTitle: true,
});

export default async function GunsmithingPage() {
  const [photos, contact] = await Promise.all([getFeaturedPhotoMap(), getStoreContact()]);
  const hero = resolvePhoto(photos, "gunsmithing-hero", SHOWCASE.gunsmithingCustom);
  const bench = resolvePhoto(photos, "gunsmithing-1", SHOWCASE.twoTonePistol);
  const finished = resolvePhoto(photos, "gunsmithing-2", SHOWCASE.blackPistol);

  return (
    <ServicePage
      kicker="Onsite Gunsmithing · Auburn, WA"
      title="Onsite Gunsmithing in Auburn, WA"
      body="Auburn HQ offers onsite gunsmithing for enthusiasts who want the work done at headquarters. Call before drop-off to confirm the service, timing, and current pricing."
      image={hero.src}
      imageAlt={hero.alt}
      imageObjectPosition={hero.objectPosition}
      primaryCta={{ href: `tel:${contact.phoneTel}`, label: "Call the Bench" }}
      secondaryCta={{ href: "/contact/", label: "Hours & Directions" }}
      path="/gunsmithing/"
      breadcrumbName="Gunsmithing"
      faqHeading="Gunsmithing FAQ"
      specs={[
        { label: "Bench", value: "AUBURN HQ BENCH" },
        { label: "Work", value: "OPTICS · TRIGGERS · BUILDS" },
        { label: "First step", value: `CALL ${contact.phoneDisplay} FIRST` },
        { label: "Drop-off", value: "CALL BEFORE DROP-OFF" },
      ]}
      sections={[
        {
          heading: "Gunsmithing at Auburn HQ",
          copy: "Auburn is the headquarters storefront with onsite gunsmithing. Call before drop-off to confirm the work, timing, and current pricing.",
        },
        {
          heading: "Services",
          copy: "Ask the Auburn counter which services are available today. Custom work quotes can also go to the armory team after you call the store.",
        },
        {
          heading: "How to Drop Off a Firearm",
          copy: `Call ${contact.phoneDisplay} before drop-off so staff can confirm the job and what to bring. Visit during posted hours at 2504 Auburn Way N.`,
        },
      ]}
      splits={[
        {
          kicker: "The Bench",
          title: "Onsite work at headquarters",
          body: "Call before drop-off so the bench can confirm the job, timing, and what to bring to 2504 Auburn Way N.",
          image: bench.src,
          imageAlt: bench.alt,
          specs: [
            { label: "Drop-off", value: "Call before drop-off" },
            { label: "Phone", value: contact.phoneDisplay },
          ],
        },
        {
          kicker: "Finished Setup",
          title: "A complete enthusiast build",
          body: "Optics, lights, and a finished host are easier to judge in person. Talk through the setup on the Auburn floor, then let the bench finish the work.",
          image: finished.src,
          imageAlt: finished.alt,
          tone: "charcoal",
          specs: [
            { label: "Setup", value: "Optics, lights, and fit" },
            { label: "Ask", value: contact.phoneDisplay },
          ],
        },
      ]}
      faqs={GUNSMITHING_FAQS}
    />
  );
}
