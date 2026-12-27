import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SpecTable } from "@/components/SpecTable";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { getFeaturedPhotoMap, getStoreContact, resolvePhoto } from "@/lib/cms";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { DIRECTIONS_URL, STORE_ADDRESS } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Auburn Gun Store Hours & Directions | Rainier Arms",
  description:
    "Get directions to Rainier Arms at 2504 Auburn Way N, Auburn, WA 98002. Call (253) 218-2999. Serving Kent, Federal Way, Tacoma, and South King County.",
  path: "/contact/",
  absoluteTitle: true,
});

export default async function ContactPage() {
  const [contact, photos] = await Promise.all([getStoreContact(), getFeaturedPhotoMap()]);
  const hero = resolvePhoto(photos, "contact-hero", SHOWCASE.buildingFront);

  return (
    <>
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Auburn Flagship", path: "/" },
          { name: "Contact", path: "/contact/" },
        ])}
      />
      <PageHero
        kicker="Contact · Auburn, WA"
        title="Visit Rainier Arms in Auburn, WA"
        body="Call, get directions, or visit the flagship at 2504 Auburn Way N. Customers come from Kent, Federal Way, Tacoma, Puyallup, and nearby South King County cities."
        image={hero.src}
        imageAlt={hero.alt}
        imageObjectPosition={hero.objectPosition}
      />
      <VisitBar />
      <SplitSection
        kicker="Find the Store"
        title="Address & Phone"
        body="Look for the Rainier Arms sign at 2504 Auburn Way N. Call the storefront if you need help finding the entrance or confirming holiday hours."
        image={SHOWCASE.storefront.src}
        imageAlt={SHOWCASE.storefront.alt}
        imageObjectPosition="center center"
        href={DIRECTIONS_URL}
        cta="Get Directions"
        specs={[
          { label: "Address", value: STORE_ADDRESS.full },
          { label: "Phone", value: contact.phoneDisplay },
          { label: "Email", value: contact.emailDisplay },
          { label: "Hours", value: contact.hoursDisplay },
        ]}
      />
      <section className="container-pad grid gap-12 py-16 lg:grid-cols-2">
        <div className="space-y-10">
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Store Hours</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-bone/80">{contact.hoursDisplay}</p>
          </article>
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Directions & Parking</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-bone/80">
              Use Google Maps directions to 2504 Auburn Way N, Auburn, WA 98002. Call the store if
              you need to confirm parking or an accessible entrance before you visit.
            </p>
          </article>
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">
              Serving Kent, Federal Way, Tacoma & Puyallup
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-bone/80">
              The Auburn flagship is the local store for nearby-city visits from Kent, Federal Way,
              Tacoma, Puyallup, Renton, and South King County. There are no separate city pages.
            </p>
          </article>
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Plan Your Visit</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-bone/80">
              Call {contact.phoneDisplay} before a transfer, gunsmithing drop-off, or pickup so
              staff can confirm what to bring.
            </p>
          </article>
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-primary" href={`tel:${contact.phoneTel}`}>
              Call Storefront
            </a>
            <a className="btn btn-ghost" href={`mailto:${contact.emailDisplay}`}>
              Email the store
            </a>
            <a className="btn btn-ghost" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
              Get Directions
            </a>
          </div>
        </div>
        <SpecTable
          rows={[
            { label: "Address", value: STORE_ADDRESS.full },
            { label: "Phone", value: contact.phoneDisplay },
            { label: "Email", value: contact.emailDisplay },
            { label: "Hours", value: contact.hoursDisplay },
          ]}
        />
      </section>
    </>
  );
}
