import { ApplyForm } from "@/components/ApplyForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { VisitBar } from "@/components/VisitBar";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { APPLY_TO_EMAIL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Careers at Rainier Arms Auburn HQ",
  description:
    "Apply to join Rainier Arms Auburn. Submit your availability and resume for the headquarters showroom team.",
  path: "/apply/",
  absoluteTitle: true,
});

export default function ApplyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Auburn HQ", path: "/" },
          { name: "Apply", path: "/apply/" },
        ])}
      />
      <PageHero
        kicker="Careers"
        title="Work the Auburn floor"
        body="Rainier Arms Auburn hires people who know the product and treat customers like fellow shooters. Send a short application and a resume."
        image={SHOWCASE.buildingFront.src}
        imageAlt={SHOWCASE.buildingFront.alt}
        primaryCta={{ href: "/apply/#application", label: "Start Application" }}
        secondaryCta={{ href: "/contact/", label: "Visit Auburn HQ" }}
      />
      <VisitBar />
      <section id="application" className="container-pad grid scroll-mt-24 gap-12 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="display text-4xl">Application</h2>
          <p className="mt-4 max-w-md text-base leading-[26px] text-bone/80">
            Tell us who you are, when you can work, and attach a resume. Applications go to {APPLY_TO_EMAIL}.
          </p>
        </div>
        <ApplyForm />
      </section>
    </>
  );
}
