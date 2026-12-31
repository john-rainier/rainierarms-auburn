import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PhotoMosaic } from "@/components/PhotoMosaic";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { getFeaturedPhotoMap, getStoreContact, resolveGallery, resolvePhoto } from "@/lib/cms";
import { SHOWROOM_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, faqSchema } from "@/lib/schema";
import { SHOWCASE, SHOWROOM_GALLERY } from "@/lib/showcase";
import { ONLINE_STORE_URL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Auburn Gun Showroom | Firearms & Optics | Rainier Arms",
  description:
    "See the Rainier Arms headquarters showroom in Auburn, WA. Browse in-store firearms, optics, and gear, then shop the online catalog at RainierArms.com.",
  path: "/showroom/",
  absoluteTitle: true,
});

export default async function ShowroomPage() {
  const [photos, contact] = await Promise.all([getFeaturedPhotoMap(), getStoreContact()]);
  const hero = resolvePhoto(photos, "showroom-hero", SHOWCASE.showroomWide);
  const firearms = resolvePhoto(photos, "showroom-1", SHOWCASE.staccatoMoody);
  const optics = resolvePhoto(photos, "showroom-2", SHOWCASE.holosunDark);
  const selection = resolvePhoto(photos, "showroom-3", SHOWCASE.scopedRifleGray);

  return (
    <>
      <JsonLd
        data={[
          faqSchema(SHOWROOM_FAQS),
          breadcrumbListSchema([
            { name: "Auburn HQ", path: "/" },
            { name: "Showroom", path: "/showroom/" },
          ]),
        ]}
      />
      <PageHero
        kicker="Headquarters Showroom · Auburn, WA"
        title="The Auburn Headquarters Showroom"
        body="Walk the Auburn showroom for high-end firearms, optics, and gear. Staff can explain what is lawful to sell in Washington. Shooters from Seattle and the greater Seattle area come to this Auburn headquarters floor to handle firearms and optics in person."
        image={hero.src}
        imageAlt={hero.alt}
        imageObjectPosition={hero.objectPosition ?? "center center"}
        primaryCta={{ href: "/showroom/#floor", label: "Walk the Floor" }}
        secondaryCta={{ href: `tel:${contact.phoneTel}`, label: "Call Auburn HQ" }}
      />
      <VisitBar />
      <div id="floor" className="scroll-mt-24" />
      <SplitSection
        kicker="01  /  In Person"
        title="Firearms You Can See in Person"
        body={
          <>
            The Auburn headquarters store is built for comparison. Handle Washington-compliant
            firearms, check fit, and talk with staff before you buy. You can also{" "}
            <Link className="underline underline-offset-4 hover:text-white" href="/staccato/">
              compare Staccato 2011 pistols in Auburn
            </Link>
            .
          </>
        }
        image={firearms.src}
        imageAlt={firearms.alt}
        imageObjectPosition={firearms.objectPosition}
        specs={[
          { label: "Visit", value: "2504 Auburn Way N" },
          { label: "Ask", value: contact.phoneDisplay },
          { label: "Hours", value: contact.hoursDisplay },
        ]}
      />
      <SplitSection
        reverse
        tone="charcoal"
        kicker="02  /  Optics & Gear"
        title="Optics & Gear"
        body="High-end optics and enthusiast gear ready for your next mission. Whether you are a beginner or an expert, ask the floor team about the latest and greatest optics, accessories, and equipment."
        image={optics.src}
        imageAlt={optics.alt}
        imageObjectPosition={optics.objectPosition}
        specs={[
          { label: "Optics", value: "Ask staff what is on the counter" },
          { label: "Gear", value: "Accessories lawful to sell in Washington" },
          { label: "Phone", value: contact.phoneDisplay },
        ]}
      />
      <SplitSection
        kicker="03  /  Washington Selection"
        title="Washington-Compliant Selection"
        body="Handle firearms and optics that meet Washington compliance, and ask staff what is on the floor today."
        image={selection.src}
        imageAlt={selection.alt}
        imageObjectPosition={selection.objectPosition}
        specs={[
          { label: "Ask", value: "What is lawful to sell in Washington" },
          { label: "Phone", value: contact.phoneDisplay },
        ]}
      />
      <PhotoMosaic
        kicker="Gallery"
        title="High-end pistols, optics, and enthusiast gear"
        images={resolveGallery(photos, SHOWROOM_GALLERY, "showroom-gallery")}
      />
      <section className="container-pad grid gap-12 py-16 lg:grid-cols-2">
        <article>
          <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Shop Online, Visit the Store</h2>
          <p className="mt-4 max-w-2xl text-base leading-[26px] text-bone/80">
            Shop the full catalog at RainierArms.com. Use the Auburn showroom when you want to see product in person.
          </p>
          <a className="btn btn-primary mt-6" href={ONLINE_STORE_URL}>
            Shop Online
          </a>
        </article>
      </section>
      <section className="container-pad pb-20">
        <p className="kicker">FAQ</p>
        <h2 className="display mt-3 mb-8 text-[clamp(2rem,4vw,3.2rem)]">Showroom FAQ</h2>
        <FaqList items={SHOWROOM_FAQS} />
      </section>
    </>
  );
}
