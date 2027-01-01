import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { getStoreContact } from "@/lib/cms";
import { NFA_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, faqSchema } from "@/lib/schema";
import {
  DIRECTIONS_URL,
  SILENCERCO_PAGE_LIVE,
  SITE_URL,
  STORE_ADDRESS,
} from "@/lib/site-config";
import { NfaFaq } from "./NfaFaq";
import s from "./nfa.module.css";

const PATH = "/nfa/";

const SEO = {
  title: "NFA & Suppressor Transfers in Auburn, WA | Rainier Arms",
  description:
    "NFA and suppressor transfers in Auburn, WA, serving the greater Seattle area. See our $105 transfer fee, Form 4 steps through SilencerShop and pickup details.",
  h1: "NFA and suppressor transfers in Auburn, WA",
  breadcrumbHome: "Auburn HQ",
  breadcrumbPage: "NFA and suppressor transfers in Auburn, WA",
} as const;

const FEES = [
  { label: "NFA item transfer, including suppressors", value: "$105 total" },
  { label: "NFA transfer portion", value: "$80" },
  { label: "SilencerShop Kiosk portion", value: "$25" },
  { label: "Long gun FFL transfer", value: "$35" },
  { label: "Pistol / handgun FFL transfer", value: "$75" },
] as const;

export const metadata: Metadata = pageMetadata({
  title: SEO.title,
  description: SEO.description,
  path: PATH,
  absoluteTitle: true,
});

export default async function NfaPage() {
  const contact = await getStoreContact();
  const hoursLine = contact.hoursOverridden
    ? contact.hoursDisplay
    : "Monday–Saturday, 10:00 AM–6:00 PM; Sunday closed";

  const related = [
    { href: "/suppressors/", label: "Suppressors in Auburn" },
    { href: "/ffl-transfers/", label: "Auburn FFL transfers" },
    {
      href: "/blog/suppressors-washington-auburn-what-to-know/",
      label: "Suppressors in Washington",
    },
    ...(SILENCERCO_PAGE_LIVE
      ? [{ href: "/silencerco/", label: "SilencerCo suppressors in Auburn" }]
      : []),
  ];

  return (
    <div className={s.page}>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: SEO.h1,
            description: SEO.description,
            url: `${SITE_URL}${PATH}`,
            isPartOf: { "@id": `${SITE_URL}/#store` },
            about: { "@id": `${SITE_URL}/#store` },
          },
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "NFA and suppressor transfers in Auburn",
            url: `${SITE_URL}${PATH}`,
            provider: { "@id": `${SITE_URL}/#store` },
            areaServed: "Auburn, WA",
          },
          breadcrumbListSchema([
            { name: SEO.breadcrumbHome, path: "/" },
            { name: SEO.breadcrumbPage, path: PATH },
          ]),
          faqSchema([...NFA_FAQS]),
        ]}
      />

      <p className={s.crumb}>
        <Link href="/">{SEO.breadcrumbHome}</Link>
        {" / "}
        {SEO.breadcrumbPage}
      </p>

      <header className={s.heroType}>
        <h1 className={s.h1}>{SEO.h1}</h1>
        <div className={s.heroBottom}>
          <p>
            Rainier Arms handles NFA and suppressor transfers at our Washington headquarters, 2504
            Auburn Way N, Auburn, WA. We serve Seattle and the greater Seattle area. Auburn NFA
            transfers are $105 total: $80 NFA transfer fee + $25 SilencerShop Kiosk fee. For
            Washington buyers, we process suppressor Form 4 applications through SilencerShop. Call{" "}
            <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a> before you buy or ship a
            suppressor.
          </p>
          <div className={s.heroActions}>
            <a className={s.heroLink} href={`tel:${contact.phoneTel}`}>
              Call {contact.phoneDisplay}
            </a>
            <a className={s.heroGhost} href="#steps">
              See transfer steps
            </a>
          </div>
        </div>
      </header>

      <section id="fees" className={[s.section, s.sectionAlt].join(" ")}>
        <div className={s.wrap}>
          <h2 className={s.h2}>NFA and FFL transfer fees in Auburn</h2>
          <table className={s.feeTable}>
            <caption className="sr-only">Auburn NFA and FFL transfer fees</caption>
            <tbody>
              {FEES.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={s.note}>
            The SilencerShop kiosk is part of Auburn&apos;s NFA transfer fees. You&apos;ll need a
            SilencerShop account linked to an ATF eForms account. Confirm the current fee with the
            store. For regular firearm transfers, see{" "}
            <Link href="/ffl-transfers/">Auburn FFL transfers</Link>.
          </p>
          <p className={s.note}>
            Federal tax on suppressors: As of January 1, 2026, the federal tax on transferring a
            suppressor is $0. This is separate from Auburn&apos;s $105 transfer fee. Optional
            muzzle-device work, if offered, is listed on the{" "}
            <Link href="/gunsmithing/pricing/">gunsmithing price list</Link>.
          </p>
        </div>
      </section>

      <section id="steps" className={s.section}>
        <div className={s.wrap}>
          <h2 className={s.h2}>How a suppressor transfer works in Auburn</h2>
          <ol className={s.steps}>
            <li>Call {contact.phoneDisplay} before you buy or ship a suppressor.</li>
            <li>For a suppressor, set up a SilencerShop account linked to an ATF eForms account.</li>
            <li>
              The Auburn store assigns the suppressor to your SilencerShop account and processes your
              ATF Form 4 through SilencerShop.
            </li>
            <li>Complete ATF Form 4473 and the background check with the Auburn store.</li>
            <li>Wait for the Auburn store to confirm approval before coming in for pickup.</li>
          </ol>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <div className={s.accordions}>
            <details className={s.accordion}>
              <summary>
                More about NFA transfers <span aria-hidden="true" className={s.plus} />
              </summary>
              <div className={s.detailBody}>
                <h3>Transferring a suppressor bought online or from another dealer</h3>
                <p>
                  If you bought a suppressor online or from another dealer, call{" "}
                  <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a> before it ships.
                  Confirm with the Auburn store that it can accept the transfer and what to bring.
                  The seller can then ship to Rainier Arms at {STORE_ADDRESS.full}.
                </p>

                <h3>How long does a suppressor transfer take?</h3>
                <p>
                  For Auburn suppressor Form 4s approved in December 2026, most were approved within
                  two weeks of submission to ATF, with a median of 5 days. Some took up to 29 days.
                  Processing times vary. This time doesn&apos;t include the days between purchase and
                  submission. Other transfer requirements may apply, including the background check.
                  Please wait for us to confirm approval before coming in for pickup.
                </p>

                <h3>What to bring and pickup</h3>
                <p>
                  You&apos;ll need a SilencerShop account linked to an ATF eForms account. Call{" "}
                  <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a> before you visit so
                  staff can confirm the current checklist and any storage policy. Wait for the Auburn
                  store to confirm approval before coming in for pickup.
                </p>

                <h3>Which NFA items does Auburn transfer?</h3>
                <p>
                  Auburn processes ATF Form 4 applications through SilencerShop for Washington
                  suppressor buyers. Not every NFA item listed online can be transferred to a
                  Washington resident. Call{" "}
                  <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a> to confirm your item
                  before you buy or ship.
                </p>
                <p>
                  Looking for a suppressor instead? See{" "}
                  <Link href="/suppressors/">suppressors in Auburn</Link>
                  {SILENCERCO_PAGE_LIVE ? (
                    <>
                      {" "}
                      or <Link href="/silencerco/">SilencerCo suppressors in Auburn</Link>
                    </>
                  ) : null}
                  .
                </p>

                <h3>Suppressor transfers and Washington law</h3>
                <p>
                  Washington law makes it a gross misdemeanor to use a suppressor unless the
                  suppressor is legally registered and possessed in accordance with federal law (
                  <a href="https://app.leg.wa.gov/RCW/default.aspx?cite=9.41.250">RCW 9.41.250</a>
                  ). Since October 9, 2026, ATF has not enforced federal prior-approval and
                  registration requirements for suppressors, and it still accepts Form 4
                  applications. ATF says this change does not affect state or local laws. For
                  Washington buyers, Rainier Arms Auburn continues to process ATF Form 4 applications
                  through SilencerShop. This is general information, not legal advice. Call{" "}
                  <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a> with questions about
                  our process.
                </p>
                <p>
                  Read more:{" "}
                  <Link href="/blog/suppressors-washington-auburn-what-to-know/">
                    Suppressors in Washington: what to know
                  </Link>
                  .
                </p>

                <h3>NFA transfers for Seattle and the greater Seattle area</h3>
                <p>
                  If you&apos;re coming from Seattle or another part of the greater Seattle area,
                  including Kent, Federal Way, Renton or Covington, call us before you make the trip.
                  Customers from Tacoma and other parts of Pierce County are also welcome. Rainier
                  Arms&apos; Washington headquarters is at {STORE_ADDRESS.full}. Rainier Arms has
                  been in Washington since 2005. Auburn is a retail store and doesn&apos;t have a
                  shooting range.
                </p>
                <ul>
                  <li>Hours: {hoursLine}</li>
                  <li>
                    Phone: <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
                  </li>
                  <li>
                    <a href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
                      Get directions
                    </a>
                  </li>
                  <li>
                    Coming from nearby cities? Read{" "}
                    <Link href="/blog/visiting-rainier-arms-auburn-from-kent-federal-way-tacoma-puyallup/">
                      visiting Rainier Arms Auburn from nearby cities
                    </Link>
                    .
                  </li>
                </ul>
              </div>
            </details>

            <div className={s.faqBlock}>
              <h2 id="faq" className={s.faqHeading}>
                NFA transfer questions
              </h2>
              <details className={s.accordion}>
                <summary>
                  See all questions <span aria-hidden="true" className={s.plus} />
                </summary>
                <NfaFaq items={NFA_FAQS} />
              </details>
            </div>
          </div>
        </div>
      </section>

      <section className={s.cta} aria-labelledby="cta-title">
        <div className={[s.wrap, s.ctaInner].join(" ")}>
          <h2 id="cta-title" className={s.ctaTitle}>
            Start your NFA transfer in Auburn
          </h2>
          <div className={s.ctaActions}>
            <a
              className={s.primary}
              href={`tel:${contact.phoneTel}`}
              aria-label={`Call the store at ${contact.phoneDisplay}`}
            >
              Call {contact.phoneDisplay}
            </a>
            <Link className={s.secondary} href="/contact/">
              Plan your visit
            </Link>
          </div>
        </div>
      </section>

      <nav className={s.related} aria-label="Related pages">
        <div className={[s.wrap, s.relatedGrid].join(" ")}>
          {related.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
