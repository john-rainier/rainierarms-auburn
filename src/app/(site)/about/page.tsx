import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SpecTable } from "@/components/SpecTable";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { getFeaturedPhotoMap, getStoreContact, resolvePhoto } from "@/lib/cms";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { ONLINE_STORE_URL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "About Rainier Arms Auburn | Washington HQ Since 2005",
  description:
    "Rainier Arms was founded in Washington in 2005. Auburn is the Washington Headquarters and The Premier Enthusiast Store, connected to RainierArms.com.",
  path: "/about/",
  absoluteTitle: true,
});

export default async function AboutPage() {
  const [contact, photos] = await Promise.all([getStoreContact(), getFeaturedPhotoMap()]);
  const hero = resolvePhoto(photos, "about-hero", SHOWCASE.storefront);

  return (
    <>
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Auburn HQ", path: "/" },
          { name: "About", path: "/about/" },
        ])}
      />
      <PageHero
        kicker="About · Auburn, WA"
        title="Rainier Arms HQ, Auburn Since 2005"
        body="Rainier Arms was founded in Washington in 2005. Auburn is the Washington Headquarters · Est. 2005 and The Premier Enthusiast Store."
        image={hero.src}
        imageAlt={hero.alt}
        imageObjectPosition={hero.objectPosition}
      />
      <VisitBar />
      <SplitSection
        kicker="Heritage"
        title="Founded in Washington"
        body="Rainier Arms opened in Washington in 2005. Auburn is currently the company's 3rd Washington location and remains headquarters, well before the Wichita academy in 2018–2019 and the Oklahoma City store. Oklahoma City is the Flagship store."
        image={SHOWCASE.showroomWide.src}
        imageAlt={SHOWCASE.showroomWide.alt}
        imageObjectPosition="center center"
        href="/contact/"
        cta="Visit the Store"
        specs={[
          { label: "Founded", value: "Washington, 2005" },
          { label: "Home", value: "Auburn, Washington" },
          { label: "Hours", value: contact.hoursDisplay },
        ]}
      />
      <section className="container-pad grid gap-12 py-16 lg:grid-cols-2">
        <div className="space-y-10">
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">The Headquarters Showroom Today</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
              Today the Auburn store is Rainier Arms HQ · Auburn, WA, with onsite gunsmithing and
              FFL transfers. There is no shooting range at the Auburn store.
            </p>
          </article>
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Rainier Arms Stores</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
              Shop the national catalog at RainierArms.com. Sibling locations include the Oklahoma
              City Flagship and the Wichita Firearms Academy.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a className="btn btn-primary w-fit" href={ONLINE_STORE_URL}>
                Shop Online at RainierArms.com
              </a>
              <a className="btn btn-ghost w-fit" href="https://rainierarmsokc.com/">
                Oklahoma City Flagship
              </a>
              <a className="btn btn-ghost w-fit" href="https://www.rainierarmsfa.com/">
                Wichita Firearms Academy
              </a>
            </div>
          </article>
        </div>
        <SpecTable
          rows={[
            { label: "Founded", value: "2005" },
            { label: "Address", value: "2504 Auburn Way N, Auburn, WA 98002" },
            { label: "Phone", value: contact.phoneDisplay },
            { label: "Hours", value: contact.hoursDisplay },
          ]}
        />
      </section>
    </>
  );
}
