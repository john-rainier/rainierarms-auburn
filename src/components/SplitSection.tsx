import type { ReactNode } from "react";
import Image from "next/image";
import { SpecTable } from "@/components/SpecTable";

type SplitSectionProps = {
  kicker: string;
  title: string;
  body: ReactNode;
  image: string;
  imageAlt: string;
  imageObjectPosition?: string;
  specs?: { label: string; value: string }[];
  reverse?: boolean;
  href?: string;
  cta?: string;
  tone?: "graphite" | "charcoal" | "peak";
};

export function SplitSection({
  kicker,
  title,
  body,
  image,
  imageAlt,
  imageObjectPosition,
  specs,
  reverse = false,
  href,
  cta,
  tone = "graphite",
}: SplitSectionProps) {
  const panel =
    tone === "charcoal"
      ? "bg-charcoal text-bone"
      : tone === "peak"
        ? "bg-peak text-bone"
        : "bg-graphite text-bone";

  return (
    <section className="grid lg:min-h-[70vh] lg:grid-cols-2">
      <div
        className={`flex min-w-0 flex-col justify-center px-[clamp(1.1rem,4vw,4.5rem)] py-8 lg:py-16 ${panel} ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <p className="kicker">{kicker}</p>
        <h2 className="display mt-3 text-[clamp(1.85rem,8vw,3.6rem)] lg:mt-4 lg:text-[clamp(2.4rem,4.6vw,4.25rem)]">
          {title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-[26px] text-bone/80 lg:mt-5">{body}</p>
        {specs && specs.length > 0 ? (
          <div className="mt-6 lg:mt-8">
            <SpecTable rows={specs} />
          </div>
        ) : null}
        {href && cta ? (
          <a className="btn btn-primary mt-6 w-fit lg:mt-8" href={href}>
            {cta}
          </a>
        ) : null}
      </div>
      <div
        className={`relative h-[196px] w-full overflow-hidden lg:h-auto lg:min-h-full ${
          reverse ? "lg:order-1" : ""
        }`}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
          style={imageObjectPosition ? { objectPosition: imageObjectPosition } : undefined}
        />
      </div>
    </section>
  );
}
