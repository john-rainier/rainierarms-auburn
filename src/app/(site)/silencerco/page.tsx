import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { getStoreContact } from "@/lib/cms";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbListSchema,
  faqSchema,
  itemListSchema,
  webPageSchema,
} from "@/lib/schema";
import { DIRECTIONS_URL, STORE_ADDRESS } from "@/lib/site-config";
import s from "../staccato/staccato.module.css";
import { SilencerCoFaq } from "./SilencerCoFaq";
import { SilencerCoLineup } from "./SilencerCoLineup";
import local from "./silencerco.module.css";

const PATH = "/silencerco/";

const SEO = {
  title: "SilencerCo Dealer in Auburn, WA | Rainier Arms",
  description:
    "Authorized SilencerCo dealer in Auburn, WA, serving the greater Seattle area. See our SilencerCo suppressors, fees and buying steps. Call (253) 263-7287.",
  h1: "SilencerCo suppressors in Auburn, WA",
  heroLine: "Authorized SilencerCo dealer serving Seattle and the greater Seattle area.",
  heroCta: "See SilencerCo models",
  breadcrumbHome: "Auburn HQ",
  breadcrumbPage: "SilencerCo suppressors in Auburn, WA",
  eyebrow: "Auburn HQ",
  intro:
    "Rainier Arms is an authorized SilencerCo dealer in Auburn, WA, serving Seattle and the greater Seattle area. Our Washington headquarters at 2504 Auburn Way N carries a rotating selection of SilencerCo suppressors, also called silencers. Rainier Arms has been in Washington since 2005. Call (253) 263-7287 to confirm current inventory before you visit.",
  lineupHeading: "SilencerCo suppressors at our Auburn counter",
  lineupIntro:
    "Our Auburn counter has recently carried these SilencerCo models: Spectre 9, Spectre 9K, Omega 9K, Velos 5.56, Velos 7.62, Sparrow 22 and Hybrid 46M. Our selection rotates, so please call (253) 263-7287 before visiting to confirm current inventory.",
  lineupKicker: "Tap a model",
  buyHeading: "How to buy a SilencerCo suppressor in Auburn",
  waitHeading: "How long does a Form 4 take?",
  waitBody:
    "For Auburn suppressor Form 4s approved in December 2026, most were approved within two weeks of submission to ATF, with a median of 5 days. Some took up to 29 days. Processing times vary. This time doesn't include the days between purchase and submission. Other transfer requirements may apply. Please wait for us to confirm approval before coming in for pickup.",
  bringBody: "Call (253) 263-7287 before you visit so staff can confirm what to bring.",
  feesHeading: "FFL and NFA transfer fees in Auburn",
  feesNote:
    "The SilencerShop kiosk is part of Auburn's NFA transfer fees. These are transfer fees, not the price of the suppressor. Call (253) 263-7287 to confirm the current fee for your transfer.",
  visitHeading: "Visiting from Seattle and the greater Seattle area",
  visitBody:
    "If you're driving down from Seattle or coming from Kent, Federal Way, Renton, Bellevue or Covington in King County, or from Tacoma or Puyallup in Pierce County, we're glad to help. Rainier Arms is our Washington headquarters at 2504 Auburn Way N, Auburn, WA 98002, right off SR-167. Call ahead to confirm the SilencerCo model you want to see. Auburn is a retail store and doesn't have a shooting range.",
  aboutHeading: "About this SilencerCo dealer",
  lawHeading: "SilencerCo suppressors and Washington law",
  lawBody:
    "Washington law makes it a gross misdemeanor to use a suppressor unless the suppressor is legally registered and possessed in accordance with federal law (RCW 9.41.250). Since October 9, 2026, ATF has not enforced federal prior-approval and registration requirements for suppressors, and it still accepts Form 4 applications. ATF says this change does not affect state or local laws. For Washington buyers, Rainier Arms Auburn continues to process ATF Form 4 applications through SilencerShop. This is general information, not legal advice. Call (253) 263-7287 with questions about our process.",
  faqSummary: "SilencerCo questions from Auburn and greater Seattle customers",
  ctaTitle: "See SilencerCo suppressors in Auburn",
  ctaCall: "Call (253) 263-7287",
  ctaVisit: "Plan your visit",
  faqs: [
    {
      question: "Where can I buy a SilencerCo suppressor near me?",
      answer:
        "Rainier Arms is an authorized SilencerCo dealer at 2504 Auburn Way N, Auburn, WA 98002, serving Seattle and the greater Seattle area. We're open Monday through Saturday, 10:00 AM to 6:00 PM.",
    },
    {
      question: "Which SilencerCo suppressors does the Auburn store carry?",
      answer:
        "Our Auburn counter has recently carried Spectre 9, Spectre 9K, Omega 9K, Velos 5.56, Velos 7.62, Sparrow 22 and Hybrid 46M. The selection rotates, so call (253) 263-7287 to confirm what's available.",
    },
    {
      question: "What is the difference between the SilencerCo Spectre 9 and Spectre 9K?",
      answer:
        "SilencerCo lists the Spectre 9 at 4.76 inches and 3.9 oz, and the Spectre 9K at 3.69 inches and 3.17 oz. Both are titanium pistol suppressors. Ask our staff which one suits your firearm, or call (253) 263-7287 to see which is available now.",
    },
    {
      question: "How do I buy a suppressor in Washington state?",
      answer:
        "Call the Auburn store to confirm the suppressor you want. You'll need a SilencerShop account linked to an ATF eForms account. Auburn assigns the suppressor to your account and processes your ATF Form 4 through SilencerShop. A dealer transfer also requires ATF Form 4473 and a background check.",
    },
    {
      question: "Are suppressors legal in Washington state?",
      answer:
        "Under Washington law RCW 9.41.250, a person may not use a suppressor unless it is legally registered and possessed in accordance with federal law. Auburn continues to process ATF Form 4 applications through SilencerShop for Washington buyers.",
    },
    {
      question: "Do I still need Form 4 for a suppressor in Washington?",
      answer:
        "At Rainier Arms Auburn, yes. Since October 9, 2026, ATF has not enforced federal prior-approval and registration requirements for suppressors, but it still accepts voluntary Form 4 applications. Federal guidance does not change state law, and Washington's rule on using a suppressor still refers to federal registration. Auburn continues to process Form 4 applications through SilencerShop.",
    },
    {
      question: "How long does a suppressor Form 4 take?",
      answer:
        "For Auburn suppressor Form 4s approved in December 2026, most were approved within two weeks of submission to ATF, with a median of 5 days. Some took up to 29 days. Processing times vary and don't include the time between purchase and submission. Same-day pickup isn't available. Wait for us to confirm approval before coming in for pickup.",
    },
    {
      question: "How much does it cost to transfer a suppressor?",
      answer:
        "NFA transfers, including suppressors, are $105 total: $80 NFA transfer fee plus $25 SilencerShop Kiosk fee. Regular FFL transfers are $35 for a long gun and $75 for a pistol or handgun. These are transfer fees, not the price of the suppressor.",
    },
    {
      question: "Is there a SilencerShop kiosk near me, and what do I need to bring?",
      answer:
        "Rainier Arms Auburn uses the SilencerShop kiosk as part of its NFA transfer process. You'll need a SilencerShop account linked to an ATF eForms account. Call (253) 263-7287 before your visit so staff can confirm what to bring.",
    },
    {
      question: "Can I buy a SilencerCo suppressor online and have it transferred to Auburn?",
      answer:
        "Call (253) 263-7287 before anything ships so the Auburn counter can confirm the transfer and what to bring. Our Auburn suppressors page and Auburn FFL transfers page explain how incoming transfers start.",
    },
  ],
} as const;

const HERO_PHOTO = {
  src: "/images/editorial/silencerco-osprey-pistol-counter.jpg",
  alt: "SilencerCo Osprey suppressor mounted on a pistol at the Rainier Arms counter in Auburn, WA",
} as const;

const DISPLAY_PHOTO = {
  src: "/images/editorial/silencerco-suppressor-display.jpg",
  alt: "SilencerCo suppressors on branded wood stands in the Rainier Arms display in Auburn, WA",
} as const;

const RIFLE_PHOTO = {
  src: "/images/editorial/silencerco-omega36m-rifle-display.jpg",
  alt: "SilencerCo Omega 36M suppressor mounted on a rifle at Rainier Arms in Auburn, WA",
} as const;

const MODELS = [
  { model: "Spectre 9", line: "Titanium pistol" },
  { model: "Spectre 9K", line: "Compact titanium" },
  { model: "Omega 9K", line: "Compact 9mm" },
  { model: "Velos 5.56", line: "5.56 rifle" },
  { model: "Velos 7.62", line: ".30 cal rifle" },
  { model: "Sparrow 22", line: "Rimfire" },
  { model: "Hybrid 46M", line: "Modular" },
] as const;

const RELATED = [
  { href: "/brands/", label: "Featured brands", external: false },
  { href: "/staccato/", label: "Staccato 2011 pistols in Auburn", external: false },
  { href: "/suppressors/", label: "Auburn suppressors", external: false },
  {
    href: "https://www.rainierarms.com/manufacturers/silencerco/",
    label: "Browse SilencerCo on RainierArms.com",
    external: true,
  },
] as const;

export const metadata: Metadata = pageMetadata({
  title: SEO.title,
  description: SEO.description,
  path: PATH,
  image: HERO_PHOTO.src,
  absoluteTitle: true,
});

export default async function SilencerCoPage() {
  const contact = await getStoreContact();
  const hoursLine = contact.hoursOverridden
    ? contact.hoursDisplay
    : "Monday–Saturday, 10:00 AM–6:00 PM; Sunday closed";

  return (
    <div className={s.page}>
      <JsonLd
        data={[
          webPageSchema({
            name: SEO.title,
            description: SEO.description,
            path: PATH,
          }),
          breadcrumbListSchema([
            { name: SEO.breadcrumbHome, path: "/" },
            { name: SEO.breadcrumbPage, path: PATH },
          ]),
          itemListSchema({
            name: SEO.lineupHeading,
            items: MODELS.map((item) => item.model),
          }),
          faqSchema([...SEO.faqs]),
        ]}
      />

      <p className={s.crumb}>
        <Link href="/">{SEO.eyebrow}</Link>
        {" / "}
        {SEO.breadcrumbPage}
      </p>

      <header className={s.hero}>
        <h1 className={s.h1}>{SEO.h1}</h1>
        <div className={[s.heroPhoto, local.heroPhoto].join(" ")}>
          <Image
            src={HERO_PHOTO.src}
            alt={HERO_PHOTO.alt}
            fill
            priority
            sizes="(min-width: 1024px) 70vw, 100vw"
            className={local.heroImage}
          />
        </div>
        <div className={s.heroBottom}>
          <p className={local.heroLine}>{SEO.heroLine}</p>
          <a href="#models" className={s.heroLink}>
            {SEO.heroCta}
          </a>
        </div>
      </header>

      <section id="models" className={[s.lineup, local.lineupPad].join(" ")} aria-labelledby="models-heading">
        <div className={s.wrap}>
          <SilencerCoLineup
            heading={SEO.lineupHeading}
            intro={SEO.lineupIntro}
            kicker={SEO.lineupKicker}
            items={[...MODELS]}
          />
          <div className={local.photo}>
            <Image
              src={DISPLAY_PHOTO.src}
              alt={DISPLAY_PHOTO.alt}
              fill
              sizes="(min-width: 1024px) 70vw, 100vw"
              className={local.photoImage}
            />
          </div>
        </div>
      </section>

      <section className={local.section}>
        <div className={s.wrap}>
          <p className={local.label}>Buying</p>
          <h2 className={local.h2}>{SEO.buyHeading}</h2>
          <ol className={local.steps}>
            <li>
              Call <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a> to confirm which
              SilencerCo suppressor is at the Auburn counter.
            </li>
            <li>Set up a SilencerShop account linked to an ATF eForms account.</li>
            <li>
              The Auburn store assigns the suppressor to your SilencerShop account. For Washington
              buyers, Auburn processes ATF Form 4 applications through SilencerShop. A dealer
              transfer requires ATF Form 4473 and a background check.
            </li>
            <li>Wait for the Auburn store to confirm approval before coming in for pickup.</li>
          </ol>
          <details className={s.accordion}>
            <summary>
              {SEO.waitHeading} <span aria-hidden="true" className={s.plus} />
            </summary>
            <div className={s.detailBody}>
              <p>{SEO.waitBody}</p>
              <p>{SEO.bringBody}</p>
            </div>
          </details>
          <p className={local.copy}>
            For other suppressors and incoming transfers, see{" "}
            <Link href="/suppressors/">Auburn suppressors</Link>. If you bought a suppressor
            elsewhere, call before it ships.
          </p>
        </div>
      </section>

      <section className={local.sectionAlt}>
        <div className={s.wrap}>
          <p className={local.label}>Fees</p>
          <h2 className={local.h2}>{SEO.feesHeading}</h2>
          <table className={local.feeTable}>
            <caption className={s.srOnly}>Auburn FFL and NFA transfer fees</caption>
            <tbody>
              <tr>
                <th scope="row">Long gun FFL transfer</th>
                <td>$35</td>
              </tr>
              <tr>
                <th scope="row">Pistol / handgun FFL transfer</th>
                <td>$75</td>
              </tr>
              <tr>
                <th scope="row">NFA item transfer, including suppressors</th>
                <td>$105</td>
              </tr>
            </tbody>
          </table>
          <p className={local.note}>
            {SEO.feesNote} NFA transfers are $105 total ($80 NFA transfer + $25 SilencerShop Kiosk).
            See <Link href="/ffl-transfers/#fees">Auburn FFL transfers</Link>.
          </p>
        </div>
      </section>

      <section className={local.section}>
        <div className={s.wrap}>
          <p className={local.label}>Visit</p>
          <h2 className={local.h2}>{SEO.visitHeading}</h2>
          <p className={local.copy}>{SEO.visitBody}</p>
          <ul className={local.visit}>
            <li>{STORE_ADDRESS.full}</li>
            <li>{hoursLine}</li>
            <li>
              <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
            </li>
          </ul>
          <div className={local.visitActions}>
            <a className={s.heroLink} href={`tel:${contact.phoneTel}`}>
              Call {contact.phoneDisplay}
            </a>
            <a className={s.secondary} href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
              Get directions
            </a>
          </div>
          <p className={[local.copy, local.visitHelp].join(" ")}>
            Helpful reading:{" "}
            <Link href="/blog/visiting-rainier-arms-auburn-from-kent-federal-way-tacoma-puyallup/">
              visiting Rainier Arms Auburn from nearby cities
            </Link>
            .
          </p>
          <div className={local.photo}>
            <Image
              src={RIFLE_PHOTO.src}
              alt={RIFLE_PHOTO.alt}
              fill
              sizes="(min-width: 1024px) 70vw, 100vw"
              className={local.photoImage}
            />
          </div>
        </div>
      </section>

      <section className={s.specs}>
        <div className={s.wrap}>
          <div className={s.accordions}>
            <details className={s.accordion}>
              <summary>
                {SEO.aboutHeading} <span aria-hidden="true" className={s.plus} />
              </summary>
              <div className={s.detailBody}>
                <p>
                  Rainier Arms is an authorized SilencerCo dealer in Auburn, WA, serving Seattle and
                  the greater Seattle area. Our Washington headquarters at 2504 Auburn Way N carries
                  a rotating selection of SilencerCo suppressors, also called silencers. Rainier Arms
                  has been in Washington since 2005. Call{" "}
                  <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a> to confirm current
                  inventory before you visit.
                </p>
              </div>
            </details>

            <details className={s.accordion}>
              <summary>
                {SEO.lawHeading} <span aria-hidden="true" className={s.plus} />
              </summary>
              <div className={[s.detailBody, local.law].join(" ")}>
                <h2 className={s.srOnly}>{SEO.lawHeading}</h2>
                <p>
                  Washington law makes it a gross misdemeanor to use a suppressor unless the
                  suppressor is legally registered and possessed in accordance with federal law (
                  <a
                    href="https://app.leg.wa.gov/RCW/default.aspx?cite=9.41.250"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    RCW 9.41.250
                  </a>
                  ). Since October 9, 2026, ATF has not enforced federal prior-approval and
                  registration requirements for suppressors, and it still accepts Form 4
                  applications. ATF says this change does not affect state or local laws. For
                  Washington buyers, Rainier Arms Auburn continues to process ATF Form 4
                  applications through SilencerShop. This is general information, not legal advice.
                  Call <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a> with questions
                  about our process.
                </p>
                <p>
                  Read{" "}
                  <Link href="/blog/suppressors-washington-auburn-what-to-know/">
                    Suppressors in Washington: what to know
                  </Link>
                  .
                </p>
              </div>
            </details>

            <div className={s.faqBlock}>
              <h2 id="faq" className={s.faqHeading}>
                {SEO.faqSummary}
              </h2>
              <details className={s.accordion}>
                <summary>
                  See all questions <span aria-hidden="true" className={s.plus} />
                </summary>
                <SilencerCoFaq items={SEO.faqs} />
              </details>
            </div>
          </div>
        </div>
      </section>

      <section className={s.cta} aria-labelledby="cta-title">
        <div className={[s.wrap, s.ctaInner].join(" ")}>
          <h2 id="cta-title" className={s.ctaTitle}>
            {SEO.ctaTitle}
          </h2>
          <div className={s.ctaActions}>
            <a
              className={s.primary}
              href={`tel:${contact.phoneTel}`}
              aria-label={`Call the store at ${contact.phoneDisplay}`}
            >
              {SEO.ctaCall}
            </a>
            <Link className={s.secondary} href="/contact/">
              {SEO.ctaVisit}
            </Link>
          </div>
        </div>
      </section>

      <nav className={s.related} aria-label="Related pages">
        <div className={[s.wrap, s.relatedGrid].join(" ")}>
          {RELATED.map((link) =>
            link.external ? (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ),
          )}
        </div>
      </nav>
    </div>
  );
}
