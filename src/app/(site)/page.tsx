import Link from "next/link";
import { BlogCard } from "@/components/BlogCard";
import { EventsBoard } from "@/components/EventsBoard";
import { GoogleReviews } from "@/components/GoogleReviews";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { PhotoMosaic } from "@/components/PhotoMosaic";
import { SpecTable } from "@/components/SpecTable";
import { SplitSection } from "@/components/SplitSection";
import { StoreStatusBadge } from "@/components/StoreStatusBadge";
import { VisitBar } from "@/components/VisitBar";
import {
  getActiveEvents,
  getFeaturedPhotoMap,
  getHeroCopy,
  getMergedPosts,
  getStoreContact,
  getStoreSettings,
  metadataWithSeo,
  resolveGallery,
  resolvePhoto,
} from "@/lib/cms";
import { getGoogleReviews } from "@/lib/google-reviews";
import { DEFAULT_HERO_SLIDES } from "@/lib/hero-slides";
import { SHOWCASE } from "@/lib/showcase";
import {
  DIRECTIONS_URL,
  STORE_ADDRESS,
  STORE_METRO_CITIES,
  NFA_FEE_BREAKDOWN,
  TRANSFER_FEE_DEFAULT,
  TRANSFER_FEE_SPEC_ROWS,
} from "@/lib/site-config";

const HOME_METADATA = {
  title: "Gun Store in Auburn, WA | Rainier Arms HQ",
  description:
    "Visit Rainier Arms HQ in Auburn, WA — Washington Headquarters, Est. 2005. Shop the showroom, ask about FFL transfers, and get directions at 2504 Auburn Way N.",
  path: "/",
  absoluteTitle: true,
} as const;

const DRIVE_TIMES = [
  "10 MIN FROM KENT",
  "15 MIN FROM FEDERAL WAY",
  "20 MIN FROM TACOMA",
  "RIGHT OFF SR-167",
] as const;

export async function generateMetadata() {
  const settings = await getStoreSettings();
  return metadataWithSeo(HOME_METADATA, settings?.seo);
}

export default async function HomePage() {
  const [posts, contact, hero, photos, events, reviews] = await Promise.all([
    getMergedPosts(),
    getStoreContact(),
    getHeroCopy(),
    getFeaturedPhotoMap(),
    getActiveEvents(),
    getGoogleReviews(),
  ]);
  const latestPosts = posts.slice(0, 3);
  const featuredEvents = events.filter((event) => event.featured);
  const heroSlides = DEFAULT_HERO_SLIDES.map((slide) => {
    const photo = photos[slide.slot];
    if (!photo) return slide;
    return {
      ...slide,
      src: photo.src,
      alt: photo.alt && photo.alt !== "Rainier Arms Auburn" ? photo.alt : slide.alt,
      label: photo.caption || slide.label,
      objectPosition: photo.objectPosition ?? slide.objectPosition,
    };
  });
  const showroomPhoto = resolvePhoto(photos, "home-showroom", SHOWCASE.blackPistol);
  const gunsmithingPhoto = resolvePhoto(photos, "home-gunsmithing", SHOWCASE.gunsmithingCustom);
  const fflPhoto = resolvePhoto(photos, "home-ffl", SHOWCASE.pistolLight);
  const suppressorsPhoto = resolvePhoto(photos, "home-suppressors", SHOWCASE.suppressorLeather);

  return (
    <>
      <section className="relative isolate min-h-[calc(100svh-4.25rem)] w-full overflow-hidden">
        <HeroSlideshow slides={heroSlides} />
        <div className="pointer-events-none relative z-10 flex min-h-[calc(100svh-4.25rem)] flex-col justify-end container-pad pb-16 pt-20 lg:pb-16 lg:pt-24">
          <span className="hero-accent" aria-hidden="true" />
          <div className="mt-3 flex flex-wrap items-center gap-3 sm:mt-4">
            <StoreStatusBadge />
            <p className="font-mono text-[13px] leading-[18px] uppercase tracking-[0.14em] text-bone/90">
              {reviews.rating.toFixed(1)} · {reviews.reviewCount.toLocaleString("en-US")}
              {reviews.live ? "" : "+"} Google Reviews
            </p>
          </div>
          <p className="kicker kicker-hero mt-3 sm:mt-4">{hero.eyebrow}</p>
          <h1 className="display mt-2 max-w-3xl text-[clamp(2.05rem,9.4vw,2.55rem)] leading-[0.9] sm:mt-5 sm:text-[clamp(2.8rem,6.4vw,5.6rem)]">
            {hero.headline}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-[26px] text-bone/90 sm:mt-6 sm:text-lg sm:leading-8">
            {hero.subheadline}
          </p>
          <div className="pointer-events-auto mt-4 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
            <a className="btn btn-primary w-full sm:w-auto md:hidden" href={`tel:${contact.phoneTel}`}>
              Call Storefront
            </a>
            <span className="hidden md:inline-flex">
              <a
                className="tap-link min-h-11 items-center text-base text-bone underline-offset-4 hover:underline"
                href={`tel:${contact.phoneTel}`}
              >
                {contact.phoneDisplay}
              </a>
            </span>
            <a className="btn btn-ghost w-full sm:w-auto" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
              Get Directions
            </a>
          </div>
        </div>
      </section>

      <VisitBar />

      {featuredEvents.length > 0 ? (
        <EventsBoard events={featuredEvents} kicker="Happening in Auburn" title="Events & specials" />
      ) : null}

      <SplitSection
        kicker="01  /  Headquarters Showroom"
        title="Washington Headquarters"
        body="Rainier Arms was founded in Washington in 2005. Auburn is the Washington Headquarters and The Premier Enthusiast Store: a floor built for handling Washington-compliant firearms, high-end optics, and gear, then talking through the setup with staff who know the product."
        image={showroomPhoto.src}
        imageAlt={showroomPhoto.alt}
        imageObjectPosition={showroomPhoto.objectPosition ?? "center center"}
        href="/showroom/"
        cta="Tour the Showroom"
        specs={[
          { label: "Founded", value: "Washington, 2005" },
          { label: "Focus", value: "High-end firearms, optics, and gear" },
          { label: "Role", value: "Washington Headquarters · Est. 2005" },
        ]}
      />

      <SplitSection
        reverse
        tone="charcoal"
        kicker="02  /  Onsite Gunsmithing"
        title="Onsite Gunsmithing"
        body="Onsite gunsmithing is part of the Auburn headquarters store. Review the published price list, then call before drop-off so the bench can confirm the work and timing."
        image={gunsmithingPhoto.src}
        imageAlt={gunsmithingPhoto.alt}
        imageObjectPosition={gunsmithingPhoto.objectPosition}
        href="/gunsmithing/pricing/"
        cta="View gunsmithing prices"
        specs={[
          { label: "Onsite", value: "Gunsmithing available at Auburn HQ" },
          { label: "Pricing", value: "Published list on the pricing page" },
          { label: "Drop-off", value: "Call before drop-off" },
        ]}
      />

      <SplitSection
        tone="peak"
        kicker="03  /  Transfers & Pickup"
        title="Purchased a gun online? Start the transfer at Rainier Arms."
        body="Notify the seller you would like the firearm shipped to Rainier Arms. They will request Rainier Arms' Federal Firearms License (FFL). If they do not have it on file, we will provide a copy for you."
        image={fflPhoto.src}
        imageAlt={fflPhoto.alt}
        imageObjectPosition={fflPhoto.objectPosition}
        href="/ffl-transfers/"
        cta="FFL Transfers"
        specs={[
          { label: "Transfers", value: "Accepted from other dealers" },
          ...(contact.transferFeeDisplay === TRANSFER_FEE_DEFAULT
            ? [...TRANSFER_FEE_SPEC_ROWS]
            : [{ label: "Fee", value: contact.transferFeeDisplay }]),
        ]}
      />

      <section className="border-y border-hairline bg-charcoal">
        <div className="container-pad py-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="kicker">04  /  Featured Brands</p>
              <h2 className="display mt-3 max-w-4xl text-[clamp(2rem,5vw,3.6rem)] lg:text-[clamp(2.6rem,4.6vw,4.25rem)]">
                Names enthusiasts ask to handle
              </h2>
            </div>
            <Link href="/brands/" className="btn btn-ghost w-fit">
              Featured Brands
            </Link>
          </div>
          <p className="mt-5 max-w-2xl text-base leading-[26px] text-bone/80">
            Call Auburn HQ to confirm which high-end firearm and optics brands are on the Washington
            Headquarters floor today. Brand collections and checkout stay on RainierArms.com.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-8 border-t border-hairline md:grid-cols-4">
            {["Staccato", "Nighthawk", "Nightforce", "Aimpoint", "HUXWRX", "SilencerCo", "Trijicon", "Daniel Defense"].map(
              (brand) => (
                <li
                  key={brand}
                  className="flex min-h-11 items-center border-b border-hairline font-mono text-[13px] leading-[18px] uppercase tracking-[0.14em] text-bone"
                >
                  {brand}
                </li>
              ),
            )}
          </ul>
        </div>
      </section>

      <SplitSection
        reverse
        kicker="05  /  Suppressors & NFA"
        title="Suppressors & NFA"
        body={`Call Auburn HQ before you visit. Washington rules on suppressor use depend on federal registration, and the current transfer process should be confirmed with the counter. Auburn NFA transfers are ${NFA_FEE_BREAKDOWN}.`}
        image={suppressorsPhoto.src}
        imageAlt={suppressorsPhoto.alt}
        imageObjectPosition={suppressorsPhoto.objectPosition}
        href="/suppressors/"
        cta="Suppressors & NFA"
        specs={[
          { label: "Ask first", value: contact.phoneDisplay },
          { label: "NFA total", value: NFA_FEE_BREAKDOWN },
          { label: "Washington", value: "Lawful use depends on federal registration" },
        ]}
      />

      <section className="border-y border-hairline bg-peak">
        <div className="container-pad py-14">
          <p className="kicker">Est. 2005 · Auburn Headquarters</p>
          <h2 className="display mt-3 max-w-4xl text-[clamp(2rem,5vw,3.6rem)] lg:text-[clamp(2.6rem,4.6vw,4.25rem)]">
            Serving South King County & the South Sound
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-[26px] text-bone/80">
            Enthusiasts drive in from Kent, Federal Way, Tacoma, Puyallup, and across South King
            County for the headquarters showroom, transfers, and onsite gunsmithing.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {DRIVE_TIMES.map((item) => (
              <li
                key={item}
                className="border border-hairline bg-graphite px-4 py-4 font-mono text-[13px] leading-[18px] uppercase tracking-[0.14em] text-bone"
              >
                {item}
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid grid-cols-2 gap-x-8 border-t border-hairline">
            {STORE_METRO_CITIES.map((city) => (
              <li
                key={city}
                className="flex min-h-11 items-center border-b border-hairline font-mono text-[13px] leading-[18px] uppercase tracking-[0.14em] text-bone"
              >
                {city}
              </li>
            ))}
          </ul>
          <Link href="/contact/" className="btn btn-ghost mt-8 w-fit">
            Hours & Directions
          </Link>
        </div>
      </section>

      <PhotoMosaic
        kicker="The Enthusiast Floor"
        title="Custom builds, optics, and precision gear"
        images={resolveGallery(photos)}
      />

      <GoogleReviews />

      <section className="border-t border-hairline bg-charcoal">
        <div className="container-pad py-12 md:py-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="kicker">Blog</p>
              <h2 className="display mt-3 text-[clamp(2rem,4vw,3.4rem)] lg:text-[clamp(2.6rem,4.6vw,4.25rem)]">
                Auburn & Washington notes
              </h2>
            </div>
            <Link href="/blog/" className="btn btn-ghost w-fit">
              All Blog posts
            </Link>
          </div>
        </div>
        <div className="grid gap-px bg-hairline md:grid-cols-3">
          {latestPosts.map((post) => (
            <BlogCard
              key={post.slug}
              href={`/blog/${post.slug}/`}
              title={post.title}
              excerpt={post.excerpt}
              date={post.date}
              image={post.featuredImage}
              heading="h3"
              post={post}
            />
          ))}
        </div>
      </section>

      <section className="border-t border-hairline bg-graphite">
        <div className="container-pad grid gap-10 py-16 lg:grid-cols-2">
          <div>
            <p className="kicker">Visit</p>
            <h2 className="display mt-3 text-[clamp(2rem,4vw,3.4rem)] lg:text-[clamp(2.6rem,4.6vw,4.25rem)]">
              Visit Rainier Arms HQ
            </h2>
            <p className="mt-4 max-w-xl text-base leading-[26px] text-bone/80">
              2504 Auburn Way N, Auburn, WA 98002. Call {contact.phoneDisplay} or get directions
              before you drive in from Kent, Federal Way, Tacoma, or Puyallup.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn btn-primary md:hidden" href={`tel:${contact.phoneTel}`}>
                Call Storefront
              </a>
              <span className="hidden md:inline-flex">
                <a
                  className="tap-link min-h-11 items-center text-base text-bone underline-offset-4 hover:underline"
                  href={`tel:${contact.phoneTel}`}
                >
                  {contact.phoneDisplay}
                </a>
              </span>
              <a className="btn btn-ghost" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
                Get Directions
              </a>
            </div>
          </div>
          <SpecTable
            rows={[
              { label: "Address", value: STORE_ADDRESS.full },
              { label: "Phone", value: contact.phoneDisplay },
              { label: "Hours", value: contact.hoursDisplay },
              { label: "Email", value: contact.emailDisplay },
            ]}
          />
        </div>
      </section>
    </>
  );
}
