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
import { SHOWCASE } from "@/lib/showcase";
import { ONLINE_STORE_URL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Auburn Gun Showroom | Firearms & Optics | Rainier Arms",
  description:
    "See the Rainier Arms flagship showroom in Auburn, WA. Browse in-store firearms, optics, and gear, then shop the online catalog at RainierArms.com.",
  path: "/showroom/",
  absoluteTitle: true,
});

export default async function ShowroomPage() {
  const [photos, contact] = await Promise.all([getFeaturedPhotoMap(), getStoreContact()]);
  const hero = resolvePhoto(photos, "showroom-hero", SHOWCASE.showroomWide);
  const firearms = resolvePhoto(photos, "showroom-1", SHOWCASE.pistolPair);
  const optics = resolvePhoto(photos, "showroom-2", SHOWCASE.pistolOptics);
  const selection = resolvePhoto(photos, "showroom-3", SHOWCASE.customBuild);
  const pistols = resolvePhoto(photos, "showroom-4", SHOWCASE.engravedPistol);

  return (
    <>
      <JsonLd
        data={[
          faqSchema(SHOWROOM_FAQS),
          breadcrumbListSchema([
            { name: "Auburn Flagship", path: "/" },
            { name: "Showroom", path: "/showroom/" },
          ]),
        ]}
      />
      <PageHero
        kicker="Flagship Showroom · Auburn, WA"
        title="The Auburn Flagship Showroom"
        body="Walk the headquarters floor for high-end firearms, optics, and enthusiast gear. Staff can explain what is lawful to sell in Washington."
        image={hero.src}
        imageAlt={hero.alt}
        imageObjectPosition={hero.objectPosition}
      />
      <VisitBar />
      <SplitSection
        kicker="01  /  In Person"
        title="Firearms You Can See in Person"
        body="The Auburn flagship is built for comparison. Handle Washington-compliant firearms, check fit, and talk with staff before you buy. This page does not list restricted rifles for sale."
        image={firearms.src}
        imageAlt={firearms.alt}
        imageObjectPosition={firearms.objectPosition}
        specs={[
          { label: "Visit", value: "2504 Auburn Way N" },
          { label: "Ask", value: contact.phoneDisplay },
          { label: "Hours", value: contact.hoursShort },
        ]}
      />
      <SplitSection
        reverse
        tone="charcoal"
        kicker="02  /  Optics & Gear"
        title="Optics & Gear"
        body="High-end optics and enthusiast gear belong on a counter you can actually use. Ask the floor team what is on the Auburn counter today, and call ahead if you need a specific piece."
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
        body="Washington restricts the sale of firearms defined as assault weapons and magazines over 10 rounds, with limited exceptions. Staff can explain what is lawful to sell in Washington."
        image={selection.src}
        imageAlt={selection.alt}
        imageObjectPosition={selection.objectPosition}
        specs={[
          { label: "Ask", value: "What is lawful to sell in Washington" },
          { label: "Phone", value: contact.phoneDisplay },
        ]}
      />
      <SplitSection
        reverse
        tone="charcoal"
        kicker="04  /  Pistols"
        title="High-End Pistols on the Flagship Floor"
        body="Compare optic-ready pistols, lights, and setup in person. Call the store to confirm what is in the Auburn showroom today."
        image={pistols.src}
        imageAlt={pistols.alt}
        imageObjectPosition={pistols.objectPosition}
        href="/brands/"
        cta="Featured Brands"
        specs={[
          { label: "Pistols", value: "Call to confirm current floor stock" },
          { label: "Setup", value: "Optics, lights, and fit" },
        ]}
      />
      <PhotoMosaic
        kicker="Gallery"
        title="Enthusiast builds and gear"
        images={resolveGallery(photos)}
      />
      <section className="container-pad grid gap-12 py-16 lg:grid-cols-2">
        <article>
          <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Shop Online, Visit the Store</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
            National catalog shopping and checkout stay on RainierArms.com. Use the Auburn showroom
            when you want to see product in person.
          </p>
          <a className="btn btn-primary mt-6" href={ONLINE_STORE_URL}>
            Shop Online at RainierArms.com
          </a>
        </article>
      </section>
      <section className="container-pad pb-20">
        <p className="kicker">FAQ</p>
        <h2 className="display mt-3 mb-8 text-[clamp(2rem,4vw,3.2rem)]">Showroom questions</h2>
        <FaqList items={SHOWROOM_FAQS} />
      </section>
    </>
  );
}
