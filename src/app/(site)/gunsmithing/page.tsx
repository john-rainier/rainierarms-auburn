import { GunsmithingPricing } from "@/components/GunsmithingPricing";
import { ServicePage } from "@/components/ServicePage";
import { getFeaturedPhotoMap, getStoreContact, resolvePhoto } from "@/lib/cms";
import { GUNSMITHING_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { gunsmithingServiceSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { AUBURN_GUNSMITH_EMAIL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Gunsmith in Auburn, WA | Rainier Arms Auburn",
  description:
    "On-site gunsmithing at Rainier Arms Auburn: rifle and AR work, handgun optic cuts, Cerakote, and engraving. Paid services start at $25. Visit 2504 Auburn Way N, Auburn, WA.",
  path: "/gunsmithing/",
  absoluteTitle: true,
});

export default async function GunsmithingPage() {
  const [photos, contact] = await Promise.all([getFeaturedPhotoMap(), getStoreContact()]);
  const hero = resolvePhoto(photos, "gunsmithing-hero", {
    ...SHOWCASE.gunsmithingCustom,
    alt: "Custom 2011 pistol with optic, weapon light, and trigger on a gunsmith bench at Rainier Arms Auburn",
  });
  const bench = resolvePhoto(photos, "gunsmithing-1", {
    ...SHOWCASE.pistolLight,
    alt: "Pistol with a weapon light staged for handgun service at Rainier Arms Auburn",
  });
  const finished = resolvePhoto(photos, "gunsmithing-2", {
    ...SHOWCASE.blackPistol,
    alt: "Finished black pistol with red-dot optic and weapon light after Auburn bench work",
  });

  return (
    <ServicePage
      kicker="Onsite Gunsmithing · Auburn, WA"
      title="Onsite Gunsmithing in Auburn, WA"
      body="The Auburn headquarters bench handles onsite gunsmithing for enthusiast rifles and pistols. Regular jobs follow the published list for rifle and AR work, handgun optic cuts, Cerakote, and engraving. Call before you arrive so staff can confirm the job, timing, and what to bring to 2504 Auburn Way N."
      image={hero.src}
      imageAlt={hero.alt}
      imageObjectPosition={hero.objectPosition}
      primaryCta={{ href: `tel:${contact.phoneTel}`, label: "Call the Bench" }}
      secondaryCta={{ href: "/gunsmithing/pricing/", label: "View Pricing" }}
      path="/gunsmithing/"
      breadcrumbName="Gunsmithing"
      faqHeading="Gunsmithing FAQ"
      extraJsonLd={gunsmithingServiceSchema()}
      specs={[
        { label: "Bench", value: "AUBURN HQ BENCH" },
        { label: "Work", value: "RIFLE · HANDGUN · FINISHING" },
        { label: "First step", value: `CALL ${contact.phoneDisplay} FIRST` },
        { label: "Gunsmith email", value: AUBURN_GUNSMITH_EMAIL },
      ]}
      afterSplits={
        <GunsmithingPricing usedSrcs={[hero.src, bench.src, finished.src]} />
      }
      sections={[
        {
          heading: "Gunsmithing at Auburn HQ",
          copy: "The Auburn bench handles onsite gunsmithing for enthusiast rifles and pistols. Use the published list for regular jobs, then talk with the bench about fit and timing. Paid services start at $25, and bolt headspacing is free. If a service is not listed, call the store before drop-off. Customers from Seattle and the greater Seattle area drop off rifles and pistols at this Auburn headquarters bench.",
        },
        {
          heading: "How to Drop Off a Firearm",
          copy: `Visit 2504 Auburn Way N during posted hours after you call ${contact.phoneDisplay}. Staff will tell you what to bring for the job and whether the work is a listed fixed-price service or hourly bench time.`,
        },
      ]}
      splits={[
        {
          kicker: "The Bench",
          title: "Onsite work at headquarters",
          body: "The Auburn bench confirms timing and the parts or firearm you should bring to 2504 Auburn Way N. Staff can also say whether the job matches a listed price.",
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
