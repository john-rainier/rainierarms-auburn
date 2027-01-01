import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { getStoreContact } from "@/lib/cms";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, faqSchema } from "@/lib/schema";
import { DIRECTIONS_URL, STORE_ADDRESS, STORE_EMAIL } from "@/lib/site-config";
import { StaccatoFaq } from "./StaccatoFaq";
import { StaccatoLineup } from "./StaccatoLineup";
import s from "./staccato.module.css";

/* =============================================================================
   SEO / COPY CONSTANTS
   Source: /cursor/stores/bot/auburn-staccato/seo-spec.md
   Swap this block if the SEO specialist revises title, meta, H1, hero line,
   FAQ, or JSON-LD fields. Visible FAQ text must stay identical to SEO.faqs.
   ============================================================================= */
const PATH = "/staccato/";

const SEO = {
  title: "Staccato 2011 Dealer in Auburn, WA | Rainier Arms",
  description:
    "Authorized Staccato dealer in Auburn, WA, serving the greater Seattle area. Compare 2011 pistols and visit our showroom.",
  h1: "Staccato 2011 pistols in Auburn, WA",
  heroLine: "Authorized Staccato 2011 dealer serving the greater Seattle area.",
  heroCta: "Compare models",
  breadcrumbHome: "Auburn HQ",
  breadcrumbPage: "Staccato 2011 pistols in Auburn, WA",
  eyebrow: "Auburn HQ",
  intro:
    "Rainier Arms is an authorized Staccato 2011 dealer in Auburn, WA, serving the greater Seattle area. Visit our headquarters at 2504 Auburn Way N to handle and compare Staccato pistols in our showroom. Staccato pistols are in stock: call (253) 263-7287 to confirm a model. Special orders are available. Rainier Arms has been in Washington since 2005.",
  lineupHeading: "Compare Staccato 2011 pistols in Auburn",
  lineupIntro: "Compare the C, C2, P, XC and XL, or open the Staccato HD lineup below.",
  lineupKicker: "Tap to compare",
  caliberNote: "All models 9mm",
  hdHeading: "Staccato HD models",
  hdSummary: "See HD C3.6, C4X, P4, P4X and P4.5 specs",
  hdIntro: "The Staccato HD line adds a redesigned optic mounting system called HOST.",
  specsSummary: "Specs and details",
  specsFootnote:
    "Source: Staccato, checked December 30, 2026. Weights are without an optic or magazine, except the P (†), which Staccato lists for its steel frame. Call the Auburn store to confirm the exact configuration of any pistol.",
  hdFootnote: "Source: Staccato, checked December 30, 2026. HD weights are listed without a magazine.",
  specsNote:
    "All ten models list 9x19 mm. Every figure above was checked directly on each model's staccato2011.com product page on December 30, 2026. Length and height are the first and third numbers in Staccato's listed dimensions. These five HD models are the standard HD pistol lineup shown in Staccato's site menu and handgun catalog. Staccato also links separate California/Massachusetts versions and a Jack Carr edition of the HD P4X; those variants are not separate rows here. This page does not list magazine capacities or firearm prices.",
  differSummary: "How these Staccato models differ",
  opticsHeading: "Optics-ready and DPO models",
  opticsBody:
    "Staccato offers optics-ready versions and sells mounting kits for pistols with the Dawson Precision Optic (DPO) system. The current XC and XL pages describe the Staccato Tactical Optic system. Our Auburn gunsmith mounts red dots on Staccato pistols. See gunsmithing at Rainier Arms Auburn, and call (253) 263-7287 before dropping off your pistol.",
  ammoHeading: "9mm ammunition",
  ammoBody:
    "You can buy 9mm ammunition in person at the Auburn store; see ammunition at Auburn HQ and call ahead if you need a specific caliber. If you are asking about a different chambering, email sales@rainierarms.com before visiting.",
  visitHeading: "Visiting Rainier Arms Auburn from the greater Seattle area",
  visitBody1:
    "If you're driving down from Seattle, or coming from Kent, Renton, Federal Way, Des Moines or Covington, we're glad to help. Customers also visit from Tacoma and Puyallup. The store is right off SR-167. Handle Staccato models and compare how they feel in the Auburn showroom, and ask staff what is available for sale in Washington.",
  visitBody2:
    "If you bought a Staccato elsewhere, our Auburn FFL transfers desk accepts transfers from other dealers. For orders placed online, see in-store pickup. Before any purchase, read about buying a firearm in Washington.",
  faqSummary: "Staccato questions from Auburn and greater Seattle customers",
  ctaTitle: "See one in Auburn",
  ctaCall: "Call the store",
  ctaVisit: "Plan your visit",
  faqs: [
    {
      question: "Where can I find an authorized Staccato 2011 dealer in Auburn, WA?",
      answer:
        "Rainier Arms is an authorized Staccato 2011 dealer at 2504 Auburn Way N, Auburn, WA 98002. The store serves the greater Seattle area. Rainier Arms has been in Washington since 2005, and Auburn is the company's headquarters.",
    },
    {
      question: "Does Rainier Arms Auburn have Staccato pistols in stock?",
      answer:
        "Yes, Staccato pistols are in stock at Rainier Arms Auburn. Call (253) 263-7287 to confirm the model you want. Special orders are also available.",
    },
    {
      question: "What is the difference between the Staccato C and C2?",
      answer:
        "The C has a 4.0-inch bull barrel and weighs 26 oz. It is offered with a compact grip (5.4 inches high) or a full-size grip (5.8 inches high). The C2 has a 3.9-inch bull barrel, is 5.5 inches high, and weighs 25 oz. Both weights are without an optic or magazine.",
    },
    {
      question: "Which models are part of the Staccato HD lineup?",
      answer:
        "Staccato lists five standard HD models: the HD C3.6, HD C4X, HD P4, HD P4X and HD P4.5. The HD C4X and HD P4X have compensated barrels. HD pistols use Staccato's HOST optic mounting system, and Dawson Precision Optic (DPO) mounting kits do not fit HD pistols.",
    },
    {
      question: "Can Rainier Arms Auburn mount a red dot on a Staccato?",
      answer:
        "Yes. Our Auburn gunsmith mounts red dots on Staccato pistols. Call (253) 263-7287 before dropping off your pistol, and see the Auburn gunsmithing page for more about our shop.",
    },
    {
      question: "Can I handle Staccato pistols at the Auburn showroom?",
      answer:
        "Yes. You can handle and compare Staccato models in our Auburn showroom. Call (253) 263-7287 before your visit to confirm the model you want to see.",
    },
    {
      question: "Can I take a new Staccato home the same day in Washington?",
      answer:
        "Do not plan on same-day pickup. Washington generally requires background-check clearance and ten business days from the date the dealer requested the background check. Current safety-training proof may also apply, and requirements can change. See our guide to buying a firearm in Washington, or call the store for the current checklist.",
    },
    {
      question: "Can I transfer a Staccato I bought somewhere else to Auburn?",
      answer:
        "Yes. Rainier Arms accepts transfers from other dealers. Call (253) 263-7287 before the pistol ships. The Auburn FFL transfers page lists the pistol transfer fee as $75 and explains the steps.",
    },
    {
      question: "Can I pick up a Staccato ordered on RainierArms.com at the Auburn store?",
      answer:
        "Ask first. Place the order on RainierArms.com, then call (253) 263-7287 to confirm whether that order can be picked up at 2504 Auburn Way N. See the in-store pickup page for what to bring.",
    },
    {
      question: "When is the Rainier Arms store in Auburn open?",
      answer:
        "Monday through Saturday, 10:00 AM to 6:00 PM. Closed Sundays. If you are coming on a holiday or need to ask about parking or an accessible entrance, call (253) 263-7287 or check the contact page.",
    },
  ],
} as const;
/* ======================== END SEO / COPY CONSTANTS ======================== */

/* =============================================================================
   PHOTO CONSTANT
   Hero photo approved for this preview. Unused elsewhere on the Auburn site.
   ============================================================================= */
const HERO_PHOTO = {
  src: "/images/editorial/staccato-2011-pair-dark.jpg",
  alt: "Staccato 2011 pistols at Rainier Arms in Auburn, WA",
} as const;

const SPECS = [
  {
    model: "Staccato C",
    short: "C",
    label: "All-purpose handgun",
    detail: "Aluminum frame, with a choice of compact or full-size grip. Staccato calls it an all-purpose handgun.",
    barrel: '4.0" bull barrel',
    barrelShort: '4.0"',
    overallLength: '7.6"',
    height: '5.4" compact grip; 5.8" full-size grip',
    weight: "26 oz",
    sourceUrl: "https://staccato2011.com/products/staccato-c",
  },
  {
    model: "Staccato C2",
    short: "C2",
    label: "Compact concealed carry",
    detail: "A compact aluminum-frame model that Staccato lists for concealed carry.",
    barrel: '3.9" bull barrel',
    barrelShort: '3.9"',
    overallLength: '7.5"',
    height: '5.5"',
    weight: "25 oz",
    sourceUrl: "https://staccato2011.com/products/staccato-c2",
  },
  {
    model: "Staccato P",
    short: "P",
    label: "Steel-frame duty size",
    detail: "Steel frame in the specifications shown. Staccato positions this model for professionals and home defense.",
    barrel: '4.4" bull barrel',
    barrelShort: '4.4"',
    overallLength: '8.1"',
    height: '5.9"',
    weight: "33 oz †",
    sourceUrl: "https://staccato2011.com/products/staccato-p",
  },
  {
    model: "Staccato XC",
    short: "XC",
    label: "Compensated barrel",
    detail: "Steel frame and an integrated compensated barrel.",
    barrel: '5.0" island compensator',
    barrelShort: '5.0"',
    overallLength: '8.7"',
    height: '5.9"',
    weight: "37.56 oz",
    sourceUrl: "https://staccato2011.com/products/staccato-xc",
  },
  {
    model: "Staccato XL",
    short: "XL",
    label: "Longest barrel",
    detail:
      "The longest barrel of the ten models compared here. Steel frame; Staccato built it with competition in mind.",
    barrel: '5.4" bull barrel',
    barrelShort: '5.4"',
    overallLength: '9.1"',
    height: '5.9"',
    weight: "38 oz",
    sourceUrl: "https://staccato2011.com/products/staccato-xl",
  },
] as const;

const HD_SPECS = [
  {
    model: "Staccato HD C3.6",
    short: "HD C3.6",
    barrel: '3.6" bull barrel',
    barrelShort: '3.6"',
    overallLength: '7.1"',
    height: '4.8"',
    weight: "24 oz",
    sourceUrl: "https://staccato2011.com/products/staccato-hd-c3-6",
  },
  {
    model: "Staccato HD C4X",
    short: "HD C4X",
    barrel: '4.0" compensated barrel',
    barrelShort: '4.0"',
    overallLength: '7.6"',
    height: '4.84"',
    weight: "24.5 oz",
    sourceUrl: "https://staccato2011.com/products/staccato-hd-c4x",
  },
  {
    model: "Staccato HD P4",
    short: "HD P4",
    barrel: '4.0" bull barrel',
    barrelShort: '4.0"',
    overallLength: '7.6"',
    height: '5.6"',
    weight: "32 oz",
    sourceUrl: "https://staccato2011.com/products/staccato-hd-p4",
  },
  {
    model: "Staccato HD P4X",
    short: "HD P4X",
    barrel: '4.0" compensated barrel',
    barrelShort: '4.0"',
    overallLength: '7.6"',
    height: '5.5"',
    weight: "32.5 oz",
    sourceUrl: "https://staccato2011.com/products/staccato-hd-p4x",
  },
  {
    model: "Staccato HD P4.5",
    short: "HD P4.5",
    barrel: '4.5" sight block barrel',
    barrelShort: '4.5"',
    overallLength: '8.1"',
    height: '5.6"',
    weight: "34 oz",
    sourceUrl: "https://staccato2011.com/products/staccato-hd-p4-5",
  },
] as const;

const RELATED = [
  { href: "/brands/", label: "Featured brands", external: false },
  { href: "/silencerco/", label: "SilencerCo suppressors at Auburn HQ", external: false },
  { href: "/faq/", label: "Auburn store FAQ", external: false },
  {
    href: "https://www.rainierarms.com/manufacturers/staccato/",
    label: "Browse Staccato on RainierArms.com",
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

function SpecBlock({
  rows,
  caption,
}: {
  rows: readonly {
    model: string;
    short: string;
    barrel: string;
    barrelShort: string;
    overallLength: string;
    height: string;
    weight: string;
  }[];
  caption: string;
}) {
  return (
    <>
      <div className={s.desktopTable}>
        <table className={s.specTable}>
          <caption className={s.srOnly}>{caption}</caption>
          <thead>
            <tr>
              <th scope="col">Model</th>
              <th scope="col">Barrel</th>
              <th scope="col">Length</th>
              <th scope="col">Height</th>
              <th scope="col">Weight</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.model}>
                <th scope="row">{row.short}</th>
                <td>{row.barrel}</td>
                <td>{row.overallLength}</td>
                <td>{row.height}</td>
                <td>{row.weight}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={s.phoneSpecs}>
        {rows.map((row) => (
          <details key={row.model} className={s.phoneSpec}>
            <summary>
              {row.short} · {row.barrelShort} barrel · {row.weight}
              <span aria-hidden="true" className={s.plus} />
            </summary>
            <dl>
              <div>
                <dt>Barrel</dt>
                <dd>{row.barrel}</dd>
              </div>
              <div>
                <dt>Length</dt>
                <dd>{row.overallLength}</dd>
              </div>
              <div>
                <dt>Height</dt>
                <dd>{row.height}</dd>
              </div>
            </dl>
          </details>
        ))}
      </div>
    </>
  );
}

export default async function StaccatoPage() {
  const contact = await getStoreContact();
  const hasPhoto = Boolean(HERO_PHOTO.src);
  const hoursLine = contact.hoursOverridden
    ? contact.hoursDisplay
    : "Monday–Saturday, 10:00 AM–6:00 PM; Sunday closed";

  return (
    <div className={s.page}>
      <JsonLd
        data={[
          breadcrumbListSchema([
            { name: SEO.breadcrumbHome, path: "/" },
            { name: SEO.breadcrumbPage, path: PATH },
          ]),
          faqSchema([...SEO.faqs]),
        ]}
      />

      <p className={s.crumb}>{SEO.eyebrow}</p>

      {hasPhoto ? (
        <header className={s.hero}>
          <h1 className={s.h1}>{SEO.h1}</h1>
          <div className={s.heroPhoto}>
            <Image
              src={HERO_PHOTO.src}
              alt={HERO_PHOTO.alt}
              fill
              priority
              sizes="(min-width: 1024px) 70vw, 100vw"
              className={s.heroImage}
            />
          </div>
          <div className={s.heroBottom}>
            <p>{SEO.heroLine}</p>
            <a href="#models" className={s.heroLink}>
              {SEO.heroCta}
            </a>
          </div>
        </header>
      ) : (
        <header className={s.heroType}>
          <h1 className={s.h1}>{SEO.h1}</h1>
          <div className={s.heroBottom}>
            <p>{SEO.heroLine}</p>
            <a href="#models" className={s.heroLink}>
              {SEO.heroCta}
            </a>
          </div>
        </header>
      )}

      <section id="models" className={s.lineup}>
        <div className={s.wrap}>
          <StaccatoLineup
            heading={SEO.lineupHeading}
            intro={SEO.lineupIntro}
            kicker={SEO.lineupKicker}
            caliberNote={SEO.caliberNote}
            items={SPECS.map((row) => ({
              model: row.model,
              label: row.label,
              barrel: row.barrel,
              length: row.overallLength,
              height: row.height,
              weight: row.weight,
            }))}
          />

          <div className={s.hdBlock}>
            <h3 className={s.hdHeading}>{SEO.hdHeading}</h3>
            <details className={s.accordion}>
              <summary>
                {SEO.hdSummary} <span aria-hidden="true" className={s.plus} />
              </summary>
              <div className={s.detailBody}>
                <p>{SEO.hdIntro}</p>
                <SpecBlock
                  rows={HD_SPECS}
                  caption="Staccato HD C3.6, C4X, P4, P4X, and P4.5 barrel, length, height, and weight"
                />
                <p className={s.note}>{SEO.hdFootnote}</p>
                <p className={s.sourceRow}>
                  {HD_SPECS.map((row, index) => (
                    <span key={row.sourceUrl}>
                      {index > 0 ? " · " : null}
                      <a
                        href={row.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${row.model} specifications on staccato2011.com`}
                      >
                        {row.short}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className={s.specs}>
        <div className={s.wrap}>
          <div className={s.accordions}>
            <details className={s.accordion}>
              <summary>
                {SEO.specsSummary} <span aria-hidden="true" className={s.plus} />
              </summary>
              <div className={s.detailBody}>
                <p>
                  Rainier Arms is an authorized Staccato 2011 dealer in Auburn, WA, serving the
                  greater Seattle area. Visit our headquarters at 2504 Auburn Way N to handle and
                  compare Staccato pistols in our showroom. Staccato pistols are in stock: call{" "}
                  <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a> to confirm a model.
                  Special orders are available. Rainier Arms has been in Washington since 2005.
                </p>

                <h3>Factory comparison</h3>
                <SpecBlock
                  rows={SPECS}
                  caption="Staccato C, C2, P, XC, and XL barrel, length, height, and weight"
                />
                <p className={s.note}>{SEO.specsFootnote}</p>
                <p className={s.note}>{SEO.specsNote}</p>
                <p className={s.sourceRow}>
                  {SPECS.map((row, index) => (
                    <span key={row.sourceUrl}>
                      {index > 0 ? " · " : null}
                      <a
                        href={row.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${row.model} specifications on staccato2011.com`}
                      >
                        {row.short}
                      </a>
                    </span>
                  ))}
                </p>
                <p className={s.note}>
                  HD manufacturer specs:{" "}
                  <a href="https://staccato2011.com/shop/handguns" target="_blank" rel="noopener noreferrer">
                    handgun catalog
                  </a>
                </p>

                <h3>{SEO.differSummary}</h3>
                <dl className={s.modelDetails}>
                  {SPECS.map((row) => (
                    <div key={row.model}>
                      <dt>{row.short}</dt>
                      <dd>{row.detail}</dd>
                    </div>
                  ))}
                </dl>

                <h3>{SEO.opticsHeading}</h3>
                <p>
                  Staccato offers optics-ready versions and sells mounting kits for pistols with the
                  Dawson Precision Optic (DPO) system. The current XC and XL pages describe the
                  Staccato Tactical Optic system. Our Auburn gunsmith mounts red dots on Staccato
                  pistols. See <Link href="/gunsmithing/">gunsmithing at Rainier Arms Auburn</Link>,
                  and call <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a> before
                  dropping off your pistol.
                </p>

                <h3>{SEO.ammoHeading}</h3>
                <p>
                  You can buy 9mm ammunition in person at the Auburn store; see{" "}
                  <Link href="/ammunition/">ammunition at Auburn HQ</Link> and call ahead if you
                  need a specific caliber. If you are asking about a different chambering, email{" "}
                  <a href={`mailto:${STORE_EMAIL}`}>{STORE_EMAIL}</a> before visiting.
                </p>

                <h3>{SEO.visitHeading}</h3>
                <p>
                  If you&apos;re driving down from Seattle, or coming from Kent, Renton, Federal
                  Way, Des Moines or Covington, we&apos;re glad to help. Customers also visit from
                  Tacoma and Puyallup. The store is right off SR-167. Handle Staccato models and
                  compare how they feel in the <Link href="/showroom/">Auburn showroom</Link>, and
                  ask staff what is available for sale in Washington.
                </p>
                <p>
                  If you bought a Staccato elsewhere, our{" "}
                  <Link href="/ffl-transfers/">Auburn FFL transfers</Link> desk accepts transfers
                  from other dealers. For orders placed online, see{" "}
                  <Link href="/in-store-pickup/">in-store pickup</Link>. Before any purchase, read
                  about{" "}
                  <Link href="/blog/buying-a-firearm-in-washington-auburn/">
                    buying a firearm in Washington
                  </Link>
                  .
                </p>
                <ul className={s.visitBlock}>
                  <li>{STORE_ADDRESS.full}</li>
                  <li>{hoursLine}</li>
                  <li>
                    <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
                    {" · "}
                    <a href={`mailto:${contact.emailDisplay}`}>{contact.emailDisplay}</a>
                  </li>
                  <li>
                    <a href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
                      Get directions
                    </a>
                  </li>
                </ul>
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
                <StaccatoFaq items={SEO.faqs} />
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
