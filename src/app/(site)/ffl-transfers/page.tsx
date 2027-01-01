import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SpecTable } from "@/components/SpecTable";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { getFeaturedPhotoMap, getStoreContact, resolvePhoto } from "@/lib/cms";
import { FFL_TRANSFER_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, faqSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import {
  STORE_ADDRESS,
  TRANSFER_FEE_DEFAULT,
  TRANSFER_FEE_SPEC_ROWS,
} from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "FFL Transfers in Auburn, WA | Rainier Arms HQ",
  description:
    "Transfer a firearm through Rainier Arms in Auburn, WA. Learn the Washington dealer process and how to start your FFL paperwork at Auburn HQ.",
  path: "/ffl-transfers/",
  absoluteTitle: true,
});

export default async function FflTransfersPage() {
  const [contact, photos] = await Promise.all([getStoreContact(), getFeaturedPhotoMap()]);
  const hero = resolvePhoto(photos, "ffl-hero", SHOWCASE.showroomWide);
  const processPhoto = resolvePhoto(photos, "ffl-split", SHOWCASE.twoTonePistol);

  return (
    <>
      <JsonLd
        data={[
          faqSchema(FFL_TRANSFER_FAQS),
          breadcrumbListSchema([
            { name: "Auburn HQ", path: "/" },
            { name: "FFL Transfers", path: "/ffl-transfers/" },
          ]),
        ]}
      />
      <PageHero
        kicker="FFL Transfers · Auburn, WA"
        title="FFL Transfers in Auburn, WA"
        body="Bought a firearm online or from another dealer? Call the store before it ships, then start the Washington dealer process at the counter. Buyers in Seattle and the greater Seattle area can start an Auburn transfer by calling the store before the firearm ships."
        image={hero.src}
        imageAlt={hero.alt}
        imageObjectPosition={hero.objectPosition}
        primaryCta={{ href: `tel:${contact.phoneTel}`, label: "Call Before You Ship" }}
        secondaryCta={{ href: "/ffl-transfers/#fees", label: "Transfer Fees" }}
      />
      <VisitBar />
      <SplitSection
        kicker="The Process"
        title="Purchased a gun online? Start the transfer at Rainier Arms."
        body="Call the store first, then follow the Auburn transfer steps below."
        image={processPhoto.src}
        imageAlt={processPhoto.alt}
        imageObjectPosition={processPhoto.objectPosition ?? "center center"}
      />
      <section className="container-pad py-12">
        <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">How to start an FFL transfer</h2>
        <ol className="mt-6 max-w-2xl list-decimal space-y-3 pl-5 text-base leading-[26px] text-bone/80">
          <li>Call {contact.phoneDisplay} before the firearm ships to Auburn.</li>
          <li>Notify the seller to ship the firearm to Rainier Arms. They will request the store FFL, and the counter can send a copy if the seller does not have it on file.</li>
          <li>Bring a government-issued photo ID and any documents the Auburn counter asks for.</li>
          <li>Complete the Washington background check and waiting period before pickup. Do not plan on same-day pickup.</li>
        </ol>
      </section>
      <section className="container-pad grid gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-10">
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">
              Washington Background Check & Waiting Period
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-[26px] text-bone/80">
              Washington generally requires background-check clearance and ten business days from
              the date the dealer requested the background check before a dealer may deliver a
              firearm. Current safety-training proof may also apply. Requirements can change. Do not
              plan on same-day pickup.
            </p>
          </article>
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">What to Bring</h2>
            <p className="mt-4 max-w-2xl text-base leading-[26px] text-bone/80">
              Bring a government-issued photo ID and any documents the Auburn counter asks for.
              Call {contact.phoneDisplay} before you visit so staff can confirm the current checklist.
            </p>
          </article>
          <article id="fees" className="scroll-mt-24">
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Transfer Fees & Storage</h2>
            <p className="mt-4 max-w-2xl text-base leading-[26px] text-bone/80">
              Call before you ship so staff can confirm the current Auburn fee. Storage terms are confirmed by phone.{" "}
              <Link className="underline underline-offset-4 hover:text-white" href="/silencerco/">
                Buying a SilencerCo suppressor in Auburn
              </Link>
              .
            </p>
            <div className="mt-6 max-w-xl">
              <SpecTable
                rows={
                  contact.transferFeeDisplay === TRANSFER_FEE_DEFAULT
                    ? [...TRANSFER_FEE_SPEC_ROWS]
                    : [{ label: "Fee", value: contact.transferFeeDisplay }]
                }
              />
            </div>
          </article>
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">
              Serving Kent, Federal Way & South King County
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-[26px] text-bone/80">
              Customers from Kent, Federal Way, and nearby South King County cities use Rainier Arms HQ
              in Auburn for inbound transfers. Directions and hours are on the{" "}
              <a className="underline underline-offset-4" href="/contact/">
                contact page
              </a>
              .
            </p>
          </article>
          <a className="btn btn-primary md:hidden" href={`tel:${contact.phoneTel}`}>
            Call the Store
          </a>
          <span className="hidden md:inline">
            <a
              className="tap-link text-base text-bone underline-offset-4 hover:underline"
              href={`tel:${contact.phoneTel}`}
            >
              {contact.phoneDisplay}
            </a>
          </span>
        </div>
        <aside>
          <p className="kicker mb-4">Auburn transfer details</p>
          <SpecTable
            rows={[
              { label: "Call first", value: contact.phoneDisplay },
              { label: "FFL email", value: contact.emailDisplay },
              { label: "Address", value: STORE_ADDRESS.full },
              { label: "Hours", value: contact.hoursDisplay },
            ]}
          />
          <div className="mt-6 flex flex-col gap-3">
            <a className="btn btn-primary w-fit md:hidden" href={`tel:${contact.phoneTel}`}>
              Call the Store
            </a>
            <span className="hidden md:inline-flex">
              <a
                className="tap-link min-h-11 items-center text-base text-bone underline-offset-4 hover:underline"
                href={`tel:${contact.phoneTel}`}
              >
                {contact.phoneDisplay}
              </a>
            </span>
            <a className="btn btn-ghost w-fit" href={`mailto:${contact.emailDisplay}`}>
              Email FFL desk
            </a>
          </div>
        </aside>
      </section>
      <section className="container-pad pb-20">
        <p className="kicker">FAQ</p>
        <h2 className="display mt-3 mb-8 text-[clamp(2rem,4vw,3.2rem)]">FFL Transfer FAQ</h2>
        <FaqList items={FFL_TRANSFER_FAQS} />
      </section>
    </>
  );
}
