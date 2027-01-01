import Link from "next/link";
import { BlogCard } from "@/components/BlogCard";
import { EventsBoard } from "@/components/EventsBoard";
import { GoogleReviews } from "@/components/GoogleReviews";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { PhotoMosaic } from "@/components/PhotoMosaic";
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
import { DEFAULT_HERO_COPY } from "@/sanity/liveContent";
import { SHOWCASE } from "@/lib/showcase";
import {
  DIRECTIONS_URL,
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
      <section className="home-hero relative isolate min-h-[calc(100svh-4.25rem)] w-full overflow-hidden">
        <HeroSlideshow slides={heroSlides} />
        <div className="home-hero-inner pointer-events-none relative z-10 flex min-h-[calc(100svh-4.25rem)] flex-col justify-end container-pad pb-16 pt-20 lg:pb-16 lg:pt-24">
          <span className="hero-accent" aria-hidden="true" />
          <div className="mt-3 flex flex-wrap items-center gap-3 sm:mt-4">
            <StoreStatusBadge />
          </div>
          <p className="kicker kicker-hero mt-3 hidden sm:mt-4 sm:block">{hero.eyebrow}</p>
          <h1 className="display mt-2 max-w-3xl text-[clamp(2.05rem,9.4vw,2.55rem)] leading-[0.9] sm:mt-5 sm:text-[clamp(2.8rem,6.4vw,5.6rem)]">
            {hero.headline}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-bone/90 sm:mt-3 sm:text-base sm:leading-7">
            {DEFAULT_HERO_COPY.tagline}
          </p>
          <p className="mt-3 max-w-xl text-base leading-[26px] text-bone/90 sm:mt-4 sm:text-lg sm:leading-8">
            {hero.subheadline}
          </p>
          <p className="mt-3 font-mono text-[13px] leading-[18px] uppercase tracking-[0.14em] text-bone/90">
            {reviews.rating.toFixed(1)} · {reviews.reviewCount.toLocaleString("en-US")}
            {reviews.live ? "" : "+"} Google Reviews
          </p>
          <div className="btn-pair pointer-events-auto mt-4 sm:mt-8">
            <a className="btn btn-primary md:hidden" href={`tel:${contact.phoneTel}`}>
              Call the Store
            </a>
            <span className="hidden md:inline-flex">
              <a
                className="tap-link min-h-11 items-center text-base text-bone underline-offset-4 hover:underline"
                href={`tel:${contact.phoneTel}`}
              >
                {contact.phoneDisplay}
              </a>
            </span>
            <a className="btn btn-primary" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
              Get Directions
            </a>
          </div>
        </div>
      </section>

      <VisitBar compact />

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
      />

      <GoogleReviews />

      <SplitSection
        reverse
        tone="charcoal"
        kicker="02  /  Onsite Gunsmithing"
        title="Onsite Gunsmithing"
        body="Onsite gunsmithing is part of Rainier Arms HQ in Auburn. Review the published price list, then call before drop-off so the bench can confirm the work and timing."
        image={gunsmithingPhoto.src}
        imageAlt={gunsmithingPhoto.alt}
        imageObjectPosition={gunsmithingPhoto.objectPosition}
        href="/gunsmithing/pricing/"
        cta="View gunsmithing prices"
      />

      <SplitSection
        tone="peak"
        kicker="03  /  FFL Transfers"
        title="FFL Transfers"
        body="Call Auburn HQ, then have the seller ship the firearm to Rainier Arms. The store can send its FFL if the seller does not have it on file."
        image={fflPhoto.src}
        imageAlt={fflPhoto.alt}
        imageObjectPosition={fflPhoto.objectPosition}
        href="/ffl-transfers/"
        cta="Start an FFL transfer"
        specs={[
          { label: "Transfers", value: "Accepted from other dealers" },
          ...(contact.transferFeeDisplay === TRANSFER_FEE_DEFAULT
            ? [...TRANSFER_FEE_SPEC_ROWS]
            : [{ label: "Fee", value: contact.transferFeeDisplay }]),
        ]}
      />

      <section className="border-y border-hairline bg-charcoal">
        <div className="container-pad py-10 md:py-14">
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
          <p className="mt-3 max-w-2xl text-base leading-[26px] text-bone/80">
            Shopping for a 2011? Visit our{" "}
            <Link className="underline underline-offset-4 hover:text-white" href="/staccato/">
              Staccato 2011 dealer in Auburn, WA
            </Link>
            .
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
        body={
          <>
            Call Auburn HQ before you visit. Washington rules on suppressor use depend on federal
            registration, and the current transfer process should be confirmed with the counter.
            Auburn NFA transfers are ${NFA_FEE_BREAKDOWN}.{" "}
            <Link className="underline underline-offset-4 hover:text-white" href="/silencerco/">
              SilencerCo dealer in Auburn, WA
            </Link>
            .
          </>
        }
        image={suppressorsPhoto.src}
        imageAlt={suppressorsPhoto.alt}
        imageObjectPosition={suppressorsPhoto.objectPosition}
        href="/suppressors/"
        cta="Ask about suppressors"
        specs={[{ label: "NFA total", value: NFA_FEE_BREAKDOWN }]}
      />

      <section className="border-y border-hairline bg-peak">
        <div className="container-pad py-10 md:py-14">
          <p className="kicker">Auburn, WA</p>
          <h2 className="display mt-3 max-w-4xl text-[clamp(2rem,5vw,3.6rem)] lg:text-[clamp(2.6rem,4.6vw,4.25rem)]">
            Serving South King County & the South Sound
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-[26px] text-bone/80">
            {DRIVE_TIMES.join(" · ")}
          </p>
          <p className="mt-3 max-w-3xl text-base leading-[26px] text-bone/80">
            {STORE_METRO_CITIES.join(" · ")}
          </p>
        </div>
      </section>

      <PhotoMosaic
        kicker="The Enthusiast Floor"
        title="Custom builds, optics, and precision gear"
        images={resolveGallery(photos)}
      />

      <section className="border-t border-hairline bg-charcoal">
        <div className="container-pad py-8 md:py-16">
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
        <div className="home-blog-row grid gap-px bg-hairline md:grid-cols-3">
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
        <div className="container-pad grid gap-10 py-10 lg:grid-cols-2">
          <div>
            <p className="kicker">Visit</p>
            <h2 className="display mt-3 text-[clamp(2rem,4vw,3.4rem)] lg:text-[clamp(2.6rem,4.6vw,4.25rem)]">
              Visit Rainier Arms HQ
            </h2>
            <div className="btn-pair mt-6">
              <a className="btn btn-primary md:hidden" href={`tel:${contact.phoneTel}`}>
                Call the Store
              </a>
              <span className="hidden md:inline-flex">
                <a
                  className="tap-link min-h-11 items-center text-base text-bone underline-offset-4 hover:underline"
                  href={`tel:${contact.phoneTel}`}
                >
                  {contact.phoneDisplay}
                </a>
              </span>
              <a className="btn btn-ghost" href="/contact/">
                Hours & Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
