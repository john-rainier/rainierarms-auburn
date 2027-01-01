import type { ReactNode } from "react";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PhotoMosaic } from "@/components/PhotoMosaic";
import { SpecTable } from "@/components/SpecTable";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import type { FaqItem } from "@/lib/faqs";
import { breadcrumbListSchema, faqSchema } from "@/lib/schema";
import type { ShowcaseImage } from "@/lib/showcase";
import { getStoreContact } from "@/lib/cms";
import type { PageHeroCta } from "@/components/PageHero";

type ServiceSplit = {
  kicker: string;
  title: string;
  body: ReactNode;
  image: string;
  imageAlt: string;
  specs?: { label: string; value: string }[];
  href?: string;
  cta?: string;
  tone?: "graphite" | "charcoal";
};

export async function ServicePage({
  kicker,
  title,
  body,
  image,
  imageAlt,
  imageObjectPosition,
  primaryCta,
  secondaryCta,
  specs,
  sections,
  faqs,
  splits = [],
  gallery,
  afterSplits,
  extraJsonLd,
  path,
  breadcrumbName,
  faqHeading = "FAQ",
  showVisitBar = true,
  compactHero = false,
}: {
  kicker: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  imageObjectPosition?: string;
  primaryCta?: PageHeroCta;
  secondaryCta?: PageHeroCta;
  specs: { label: string; value: string }[];
  sections: { heading: string; copy: ReactNode }[];
  faqs: FaqItem[];
  splits?: ServiceSplit[];
  gallery?: { kicker: string; title: string; images: ShowcaseImage[] };
  afterSplits?: ReactNode;
  extraJsonLd?: Record<string, unknown> | Record<string, unknown>[];
  path: string;
  breadcrumbName: string;
  faqHeading?: string;
  showVisitBar?: boolean;
  compactHero?: boolean;
}) {
  const contact = await getStoreContact();

  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbListSchema([
            { name: "Auburn HQ", path: "/" },
            { name: breadcrumbName, path },
          ]),
          ...(extraJsonLd ? (Array.isArray(extraJsonLd) ? extraJsonLd : [extraJsonLd]) : []),
        ]}
      />
      <PageHero
        kicker={kicker}
        title={title}
        body={body}
        image={image}
        imageAlt={imageAlt}
        imageObjectPosition={imageObjectPosition}
        primaryCta={primaryCta}
        secondaryCta={secondaryCta}
        compact={compactHero}
      />
      {showVisitBar ? <VisitBar /> : null}
      {splits.map((split, index) => (
        <SplitSection key={split.title} {...split} reverse={index % 2 === 1} />
      ))}
      {gallery ? <PhotoMosaic {...gallery} /> : null}
      {afterSplits}
      <section className="container-pad grid gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-10">
          {sections.map((section) => (
            <article key={section.heading}>
              <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">{section.heading}</h2>
              <div className="mt-4 max-w-2xl text-base leading-[26px] text-bone/80">{section.copy}</div>
            </article>
          ))}
          <a className="btn btn-primary md:hidden" href={`tel:${contact.phoneTel}`}>
            Call the Store
          </a>
          <span className="hidden md:inline">
            <a className="tap-link text-base text-bone underline-offset-4 hover:underline" href={`tel:${contact.phoneTel}`}>
              {contact.phoneDisplay}
            </a>
          </span>
        </div>
        <aside>
          <p className="kicker mb-4">Auburn details</p>
          <SpecTable rows={specs} />
        </aside>
      </section>
      <section className="container-pad pb-20">
        <p className="kicker">FAQ</p>
        <h2 className="display mt-3 mb-8 text-[clamp(2rem,4vw,3.2rem)]">{faqHeading}</h2>
        <FaqList items={faqs} />
      </section>
    </>
  );
}
