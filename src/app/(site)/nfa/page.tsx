import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SpecTable } from "@/components/SpecTable";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { getStoreContact } from "@/lib/cms";
import { NFA_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, faqSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import {
  DIRECTIONS_URL,
  NFA_CATALOG_URL,
  NFA_FEE_PROSE,
  STORE_ADDRESS,
  TRANSFER_FEES,
} from "@/lib/site-config";

const ATF_GUIDANCE_URL = "https://www.atf.gov/firearms/update-to-nfa-transfer-guidance";
const ATF_RULE_URL =
  "https://www.federalregister.gov/documents/full_text/html/2026/05/08/2026-09155.html";

export const metadata = pageMetadata({
  title: "NFA Transfers and Fees in Auburn, WA | Rainier Arms HQ",
  description:
    "Auburn NFA transfers are $105 total. See suppressor, SBR, and SBS fees, Form 4 and Form 4473 steps, and what to bring to Rainier Arms at 2504 Auburn Way N.",
  path: "/nfa/",
  absoluteTitle: true,
});

export default async function NfaPage() {
  const contact = await getStoreContact();

  return (
    <>
      <JsonLd
        data={[
          faqSchema(NFA_FAQS),
          breadcrumbListSchema([
            { name: "Auburn HQ", path: "/" },
            { name: "NFA", path: "/nfa/" },
          ]),
        ]}
      />
      <PageHero
        kicker="NFA · Auburn, WA"
        title="NFA Transfers in Auburn, WA"
        body={`Auburn NFA transfers are ${TRANSFER_FEES.nfa} total: ${TRANSFER_FEES.nfaBase} NFA transfer fee + ${TRANSFER_FEES.silencerShopKiosk} SilencerShop Kiosk fee. Call before you buy or ship.`}
        image={SHOWCASE.tanSuppressedPair.src}
        imageAlt={SHOWCASE.tanSuppressedPair.alt}
        imageObjectPosition="center center"
        primaryCta={{ href: `tel:${contact.phoneTel}`, label: "Call About NFA" }}
        secondaryCta={{ href: "/suppressors/", label: "Suppressors" }}
      />
      <VisitBar />

      <section id="fees" className="container-pad scroll-mt-24 py-16">
        <p className="kicker">Published Auburn fees</p>
        <h2 className="display mt-3 text-[clamp(1.8rem,3vw,2.8rem)]">NFA transfer fees</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-bone/80">{NFA_FEE_PROSE}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SpecTable
            rows={[
              { label: "NFA total", value: TRANSFER_FEES.nfa },
              { label: "NFA transfer", value: TRANSFER_FEES.nfaBase },
              { label: "SilencerShop Kiosk", value: TRANSFER_FEES.silencerShopKiosk },
              { label: "Suppressor tax", value: "$0" },
              { label: "SBR / SBS tax", value: "$0" },
              { label: "AOW tax", value: "$0" },
              { label: "Machine gun / destructive device tax", value: "$200" },
            ]}
          />
          <div className="border border-hairline bg-charcoal p-5">
            <p className="kicker">Related published fees</p>
            <p className="mt-3 text-sm leading-7 text-bone/80">
              A standard firearm transfer, when it is not an NFA item, is {TRANSFER_FEES.longGun} for
              a long gun and {TRANSFER_FEES.pistol} for a pistol or handgun. Optional Auburn bench
              work, if you need a muzzle device installed, is listed at $40–$65 on the{" "}
              <a className="underline underline-offset-4" href="/gunsmithing/pricing/">
                gunsmithing price list
              </a>
              . Call {contact.phoneDisplay} before you ship so staff can confirm the current Auburn
              fee and any storage policy.
            </p>
          </div>
        </div>
      </section>

      <SplitSection
        kicker="What NFA covers"
        title="Suppressors, SBRs, SBSs, and other NFA items"
        body="The National Firearms Act covers suppressors, short-barreled rifles, short-barreled shotguns, machine guns, destructive devices, and any other weapons. Not every NFA item listed online can be transferred to a Washington resident. Confirm with the Auburn counter first."
        image={SHOWCASE.suppressorLeather.src}
        imageAlt={SHOWCASE.suppressorLeather.alt}
        imageObjectPosition="center center"
        specs={[
          { label: "Ask first", value: contact.phoneDisplay },
          { label: "Catalog", value: "Confirm Washington eligibility" },
        ]}
      />

      <section className="container-pad grid gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-10">
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Federal tax stamp</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
              As of January 1, 2026, the One Big Beautiful Bill Act set the federal making and
              transfer tax at $0 for suppressors, short-barreled rifles, short-barreled shotguns, and
              any other weapons. The tax stays $200 for machine guns and destructive devices. ATF
              conformed its rules to that statute in a final rule effective June 10, 2026. The older
              $5 transfer tax for any other weapons is no longer the current federal rate.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-steel">
              Sources:{" "}
              <a className="underline underline-offset-4" href={ATF_RULE_URL}>
                ATF final rule, Federal Register, May 8, 2026
              </a>
              {" · "}
              <a className="underline underline-offset-4" href={ATF_GUIDANCE_URL}>
                ATF NFA transfer guidance, updated November 16, 2026
              </a>
            </p>
          </article>

          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Form 4 and Form 4473</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
              ATF Form 5320.4, the Form 4, is the application to transfer and register an NFA
              firearm. ATF Form 4473 is the firearms transaction record a dealer completes before
              transferring a firearm. ATF’s November 16, 2026 guidance says that, as of October 9,
              2026, ATF will not enforce prior approval or registration for suppressors,
              short-barreled rifles, short-barreled shotguns, and any other weapons. ATF still
              accepts voluntary Form 4 registrations. A dealer transfer still requires Form 4473 and
              a background check, and state law still applies.
            </p>
            <ol className="mt-5 max-w-2xl list-decimal space-y-3 pl-5 text-base leading-8 text-bone/80">
              <li>Call Auburn HQ and confirm the item can be transferred to a Washington resident.</li>
              <li>Ask the counter which federal and Washington forms apply to that item right now.</li>
              <li>Complete ATF Form 4473 at the Auburn counter when staff start the transfer.</li>
              <li>
                If you want the item registered, ask staff about a voluntary Form 4. ATF still
                accepts those applications.
              </li>
              <li>Wait for the store to clear the transfer. Do not plan on same-day pickup.</li>
            </ol>
          </article>

          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Silencer Shop kiosk</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
              The Auburn site publishes a $25 SilencerShop Kiosk fee. SilencerShop charges dealers
              $25 per suppressor application, and the customer pays that kiosk fee. Call{" "}
              {contact.phoneDisplay} so staff can confirm whether that kiosk step applies to your
              suppressor.
            </p>
          </article>

          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Wait time</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
              Timing depends on the current federal and Washington process. Washington generally
              requires background-check clearance and ten business days from the date the dealer
              requested the background check before a dealer may deliver a firearm. Current
              safety-training proof may also apply. Do not plan on same-day pickup. Call the store
              before you plan a visit.
            </p>
          </article>

          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Steps to buy</h2>
            <ol className="mt-5 max-w-2xl list-decimal space-y-3 pl-5 text-base leading-8 text-bone/80">
              <li>Call {contact.phoneDisplay} before you buy or ship an NFA item.</li>
              <li>Confirm the Auburn counter can transfer that item to a Washington resident.</li>
              <li>
                Confirm the current fee: {TRANSFER_FEES.nfa} total, including the{" "}
                {TRANSFER_FEES.silencerShopKiosk} SilencerShop Kiosk fee when it applies.
              </li>
              <li>
                If the item is coming from another dealer, start the inbound transfer with Auburn
                before it ships. See{" "}
                <a className="underline underline-offset-4" href="/ffl-transfers/">
                  FFL transfers
                </a>
                .
              </li>
              <li>Visit {STORE_ADDRESS.full} during posted hours to complete the counter paperwork.</li>
            </ol>
          </article>

          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">What to bring</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
              Bring a government-issued photo ID and any documents the Auburn counter asks for. Call{" "}
              {contact.phoneDisplay} before you visit so staff can confirm the current checklist.
            </p>
          </article>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a className="btn btn-primary w-fit" href={`tel:${contact.phoneTel}`}>
              Call Storefront
            </a>
            <a className="btn btn-ghost w-fit" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
              Visit Auburn HQ
            </a>
            <a className="btn btn-ghost w-fit" href="/suppressors/">
              Suppressors
            </a>
          </div>
        </div>

        <aside>
          <p className="kicker mb-4">Auburn NFA desk</p>
          <SpecTable
            rows={[
              { label: "NFA total", value: TRANSFER_FEES.nfa },
              { label: "Call first", value: contact.phoneDisplay },
              { label: "Address", value: STORE_ADDRESS.full },
              { label: "Hours", value: contact.hoursDisplay },
              { label: "Pickup", value: "Do not plan on same-day pickup" },
            ]}
          />
          <div className="mt-6 flex flex-col gap-3">
            <a className="btn btn-primary w-fit" href={`tel:${contact.phoneTel}`}>
              Call Storefront
            </a>
            <a className="btn btn-ghost w-fit" href="/ffl-transfers/">
              FFL transfers
            </a>
            <a className="btn btn-ghost w-fit" href={NFA_CATALOG_URL} target="_blank" rel="noreferrer">
              Browse NFA catalog
            </a>
          </div>
        </aside>
      </section>

      <SplitSection
        kicker="On the floor"
        title="See the suppressor on the rifle"
        body="A finished suppressed rifle is easier to compare in person. Call the Auburn counter before you visit so staff can confirm current inventory and the transfer process."
        image={SHOWCASE.suppressedPairGray.src}
        imageAlt={SHOWCASE.suppressedPairGray.alt}
        imageObjectPosition="center center"
        reverse
        tone="charcoal"
        specs={[
          { label: "Washington", value: "Lawful use depends on federal registration" },
          { label: "Phone", value: contact.phoneDisplay },
        ]}
        href="/suppressors/"
        cta="Suppressors in Auburn"
      />

      <section className="container-pad pb-20 pt-4">
        <p className="kicker">FAQ</p>
        <h2 className="display mt-3 mb-8 text-[clamp(2rem,4vw,3.2rem)]">Auburn NFA FAQ</h2>
        <FaqList items={NFA_FAQS} />
      </section>
    </>
  );
}
