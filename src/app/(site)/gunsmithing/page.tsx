import { GunsmithingPricing } from "@/components/GunsmithingPricing";
import { ServicePage } from "@/components/ServicePage";
import { getFeaturedPhotoMap, getStoreContact, resolvePhoto } from "@/lib/cms";
import { GUNSMITHING_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { gunsmithingPriceSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { AUBURN_GUNSMITH_EMAIL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Gunsmithing in Auburn, WA | Prices & Services | Rainier Arms",
  description:
    "Fixed-price gunsmithing at Rainier Arms Auburn HQ, including optic cuts, Cerakote, and pinning. Call (253) 218-2999 or email the bench before drop-off.",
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
      body="The Auburn headquarters bench handles onsite gunsmithing for enthusiasts. Call before you arrive so staff can confirm the job."
      image={hero.src}
      imageAlt={hero.alt}
      imageObjectPosition={hero.objectPosition}
      primaryCta={{ href: `tel:${contact.phoneTel}`, label: "Call the Bench" }}
      secondaryCta={{ href: "/gunsmithing/#pricing", label: "View Pricing" }}
      path="/gunsmithing/"
      breadcrumbName="Gunsmithing"
      faqHeading="Gunsmithing FAQ"
      extraJsonLd={gunsmithingPriceSchema()}
      specs={[
        { label: "Bench", value: "AUBURN HQ BENCH" },
        { label: "Work", value: "OPTICS · TRIGGERS · BUILDS" },
        { label: "First step", value: `CALL ${contact.phoneDisplay} FIRST` },
        { label: "Gunsmith email", value: AUBURN_GUNSMITH_EMAIL },
      ]}
      afterSplits={<GunsmithingPricing />}
      sections={[
        {
          heading: "Gunsmithing at Auburn HQ",
          copy: "Headquarters keeps an onsite bench for enthusiast rifles and pistols. Use the published list for regular jobs, then talk with the bench about fit and timing.",
        },
        {
          heading: "How to Drop Off a Firearm",
          copy: `Visit 2504 Auburn Way N during posted hours after you call ${contact.phoneDisplay}. Staff will tell you what to bring for the job.`,
        },
      ]}
      splits={[
        {
          kicker: "The Bench",
          title: "Onsite work at headquarters",
          body: "The Auburn bench confirms timing and the parts or firearm you should bring to 2504 Auburn Way N.",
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
