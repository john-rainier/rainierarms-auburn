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
  heroLine: "Looking for a Staccato dealer near Seattle?",
  heroCta: "Compare models",
  breadcrumbHome: "Auburn HQ",
  breadcrumbPage: "Staccato",
  intro:
    "Rainier Arms is an authorized Staccato dealer in Washington. Our headquarters at 2504 Auburn Way N is where Seattle-area and South King County buyers can compare high-end pistols and discuss their options with staff. Rainier Arms started in Washington in 2005.",
  lineupHeading: "Compare Staccato CS, C, C2, P, XC and XL",
  lineupIntro: "Start here to see how the six models differ in size and weight.",
  lineupKicker: "Tap to compare",
  caliberNote: "All models 9mm",
  specsSummary: "Specs and details",
  specsFootnote:
    "Source: Staccato, checked December 30, 2026. Weights are without an optic or magazine, except the P (†), which Staccato lists for its steel frame. Staccato announced that it would discontinue the CS starting November 21, 2025. Call the Auburn store to confirm the exact configuration of any pistol.",
  specsNote:
    "All six models list 9x19 mm. Every figure above was checked directly on each model's staccato2011.com product page on December 30, 2026. Length and height are the first and third numbers in Staccato's listed dimensions. This page does not list magazine capacities or firearm prices.",
  differSummary: "How these Staccato models differ",
  opticsHeading: "Optics-ready and DPO models",
  opticsBody:
    "Staccato offers optics-ready versions of all six models. Staccato sells mounting kits for pistols with the Dawson Precision Optic (DPO) system; the current XC and XL pages describe the Staccato Tactical Optic system. If you already own a red dot, ask our staff to check that it fits. Our Auburn gunsmithing bench also handles handgun sight installs and slide work.",
  ammoHeading: "9mm ammunition",
  ammoBody:
    "Staccato lists these six models in 9x19 mm. You can buy ammunition in person at the Auburn store; see ammunition at Auburn HQ and call ahead if you need a specific caliber. If you are asking about a different chambering, email sales@rainierarms.com before visiting.",
  visitHeading: "Visiting Rainier Arms from Seattle and South King County",
  visitBody1:
    "If you're driving down from Seattle, or coming from Kent, Renton, Federal Way, Des Moines or Covington, we're glad to help you compare models. Customers also visit from Tacoma and Puyallup. The store is right off SR-167. In the Auburn showroom, you can browse firearms, optics and gear and ask staff what is available for sale in Washington.",
  visitBody2:
    "If you bought a Staccato elsewhere, our Auburn FFL transfers desk accepts transfers from other dealers. For orders placed online, see in-store pickup. Before any purchase, read about buying a firearm in Washington.",
  faqSummary: "Staccato questions from Seattle and Auburn shooters",
  ctaTitle: "Talk with us about Staccato",
  ctaVisit: "Plan your visit",
  faqs: [
    {
      question: "Where can Seattle shoppers find an authorized Staccato dealer?",
      answer:
        "Rainier Arms is an authorized Staccato dealer in Washington. The store is at 2504 Auburn Way N, Auburn, WA 98002, south of Seattle. Rainier Arms has been in Washington since 2005, and Auburn is the company's headquarters.",
    },
    {
      question: "Which Staccato models are available at the Auburn store today?",
      answer:
        "Call (253) 263-7287 or email sales@rainierarms.com before you come in. The models on this page are a size comparison, and staff can tell you which pistols are in the Auburn showroom and what they cost.",
    },
    {
      question: "Which of these Staccato models is the smallest?",
      answer:
        "The Staccato CS is the smallest and lightest of the six compared here. It has a 3.5-inch barrel, is 7.1 inches long and 5.4 inches high, and weighs 23 oz without an optic or magazine. Staccato announced that it would discontinue the CS starting November 21, 2025.",
    },
    {
      question: "What is the difference between the Staccato C and C2?",
      answer:
        "The C has a 4.0-inch bull barrel and weighs 26 oz. It is offered with a compact grip (5.4 inches high) or a full-size grip (5.8 inches high). The C2 has a 3.9-inch bull barrel, is 5.5 inches high, and weighs 25 oz. Both weights are without an optic or magazine.",
    },
    {
      question: "What does DPO mean when shopping for a Staccato?",
      answer:
        "DPO stands for Dawson Precision Optic, a system that lets a red-dot sight mount to the slide with a matching plate. Staccato's XC and XL product pages describe the Staccato Tactical Optic system. Check the exact pistol and optic before buying a mounting plate.",
    },
    {
      question: "Can I shoot a Staccato before buying one at Rainier Arms Auburn?",
      answer:
        "There is no shooting range at the Auburn store. It is a retail showroom, where you can compare firearms and talk with staff, with gunsmithing on site. Call (253) 263-7287 ahead of time to ask whether the Staccato model you want is on the floor.",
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
   Set src to an unused, sharp, real Staccato photo when one is approved.
   Leave src empty to keep the dark typographic hero. Do not use a stand-in.
   Current candidates:
   - public/images/editorial/brands-staccato-hd-p4-pair-studio.jpg is not in this repo
   - public/images/editorial/hero-1-staccato-2011-suppressed-moody.jpg is already
     used on the homepage, showroom, brands, and blog
   ============================================================================= */
const HERO_PHOTO = {
  src: "",
  alt: "",
} as const;

const SPECS = [
  {
    model: "Staccato CS",
    short: "CS",
    label: "Smallest and lightest",
    detail:
      "Staccato introduced it as the smallest and lightest addition to its pistol family. Aluminum frame.",
    barrel: '3.5" bull barrel',
    barrelShort: '3.5"',
    overallLength: '7.1"',
    height: '5.4"',
    weight: "23 oz",
    sourceUrl: "https://staccato2011.com/products/staccato-cs",
  },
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
    detail: "The longest barrel of these six. Steel frame; Staccato built it with competition shooters in mind.",
    barrel: '5.4" bull barrel',
    barrelShort: '5.4"',
    overallLength: '9.1"',
    height: '5.9"',
    weight: "38 oz",
    sourceUrl: "https://staccato2011.com/products/staccato-xl",
  },
] as const;

const RELATED = [
  { href: "/brands/", label: "Featured brands", external: false },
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
  absoluteTitle: true,
});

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

      <nav className={s.crumb} aria-label="Breadcrumb">
        <Link href="/">{SEO.breadcrumbHome}</Link>
        <span aria-hidden="true"> / </span>
        <span>{SEO.breadcrumbPage}</span>
      </nav>

      {hasPhoto ? (
        <header className={s.hero}>
          <h1 className={s.h1}>{SEO.h1}</h1>
          <div className={s.heroPhoto}>
            <Image
              src={HERO_PHOTO.src}
              alt={HERO_PHOTO.alt}
              fill
              preload
              fetchPriority="high"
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
                  <strong>Looking for a Staccato dealer near Seattle?</strong> {SEO.intro}
                </p>

                <h3>Factory comparison</h3>
                <div className={s.desktopTable}>
                  <table className={s.specTable}>
                    <caption className={s.srOnly}>
                      Staccato CS, C, C2, P, XC, and XL barrel, length, height, and weight
                    </caption>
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
                      {SPECS.map((row) => (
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
                  {SPECS.map((row) => (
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
                  Staccato offers optics-ready versions of all six models. Staccato sells mounting
                  kits for pistols with the Dawson Precision Optic (DPO) system; the current XC and
                  XL pages describe the Staccato Tactical Optic system. If you already own a red
                  dot, ask our staff to check that it fits. Our{" "}
                  <Link href="/gunsmithing/">Auburn gunsmithing bench</Link> also handles handgun
                  sight installs and slide work.
                </p>

                <h3>{SEO.ammoHeading}</h3>
                <p>
                  Staccato lists these six models in 9x19 mm. You can buy ammunition in person at
                  the Auburn store; see <Link href="/ammunition/">ammunition at Auburn HQ</Link> and
                  call ahead if you need a specific caliber. If you are asking about a different
                  chambering, email <a href={`mailto:${STORE_EMAIL}`}>{STORE_EMAIL}</a> before
                  visiting.
                </p>

                <h3>{SEO.visitHeading}</h3>
                <p>
                  If you&apos;re driving down from Seattle, or coming from Kent, Renton, Federal
                  Way, Des Moines or Covington, we&apos;re glad to help you compare models.
                  Customers also visit from Tacoma and Puyallup. The store is right off SR-167. In
                  the <Link href="/showroom/">Auburn showroom</Link>, you can browse firearms,
                  optics and gear and ask staff what is available for sale in Washington.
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

            <details className={s.accordion}>
              <summary>
                {SEO.faqSummary} <span aria-hidden="true" className={s.plus} />
              </summary>
              <StaccatoFaq items={SEO.faqs} />
            </details>
          </div>
        </div>
      </section>

      <section className={s.cta} aria-labelledby="cta-title">
        <div className={[s.wrap, s.ctaInner].join(" ")}>
          <h2 id="cta-title" className={s.ctaTitle}>
            {SEO.ctaTitle}
          </h2>
          <div className={s.ctaActions}>
            <a className={s.primary} href={`tel:${contact.phoneTel}`}>
              Call {contact.phoneDisplay}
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
