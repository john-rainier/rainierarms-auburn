import Image from "next/image";
import { getStoreContact } from "@/lib/cms";
import { DIRECTIONS_URL } from "@/lib/site-config";

export type PageHeroCta = {
  href: string;
  label: string;
  external?: boolean;
};

export async function PageHero({
  kicker,
  title,
  body,
  image,
  imageAlt,
  imageObjectPosition,
  primaryCta,
  secondaryCta,
  compact = false,
}: {
  kicker: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  imageObjectPosition?: string;
  primaryCta?: PageHeroCta;
  secondaryCta?: PageHeroCta;
  compact?: boolean;
}) {
  const contact = await getStoreContact();
  const primary = primaryCta ?? { href: `tel:${contact.phoneTel}`, label: "Call the Store" };
  const phoneOnly = primary.label === "Call the Store" || primary.label === "Call Storefront";
  const secondary = secondaryCta ?? {
    href: DIRECTIONS_URL,
    label: "Get Directions",
    external: true,
  };

  return (
    <section className={`relative isolate w-full overflow-hidden ${compact ? "min-h-[280px]" : "min-h-[420px] lg:min-h-[520px]"}`}>
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
        style={imageObjectPosition ? { objectPosition: imageObjectPosition } : undefined}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/82 to-graphite/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-graphite/55 via-transparent to-graphite/20" />
      <div className={`relative z-10 flex flex-col justify-end container-pad pb-8 pt-16 ${compact ? "min-h-[280px]" : "min-h-[420px] lg:min-h-[520px] lg:pb-14 lg:pt-24"}`}>
        <span className="hero-accent" aria-hidden="true" />
        <p className="kicker kicker-hero mt-4">{kicker}</p>
        <h1 className="display mt-3 max-w-5xl text-[clamp(2.05rem,9vw,5.4rem)] lg:mt-4">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-[26px] text-bone/85 lg:mt-5">{body}</p>
        <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-row sm:flex-wrap sm:gap-3">
          <a
            className={`btn btn-primary w-full whitespace-nowrap px-2 sm:w-auto sm:px-5${phoneOnly ? " md:hidden" : ""}`}
            href={primary.href}
            {...(primary.external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {primary.label}
          </a>
          {phoneOnly ? (
            <span className="hidden md:inline-flex">
              <a
                className="tap-link min-h-11 items-center text-base text-bone underline-offset-4 hover:underline"
                href={`tel:${contact.phoneTel}`}
              >
                {contact.phoneDisplay}
              </a>
            </span>
          ) : null}
          <a
            className="btn btn-ghost w-full whitespace-nowrap px-2 sm:w-auto sm:px-5"
            href={secondary.href}
            {...(secondary.external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {secondary.label}
          </a>
        </div>
      </div>
    </section>
  );
}
