import Link from "next/link";
import { BlogCard } from "@/components/BlogCard";
import { EventsBoard } from "@/components/EventsBoard";
import { GoogleReviews } from "@/components/GoogleReviews";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { PhotoMosaic } from "@/components/PhotoMosaic";
import { SpecTable } from "@/components/SpecTable";
import { SplitSection } from "@/components/SplitSection";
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
import { DEFAULT_HERO_SLIDES } from "@/lib/hero-slides";
import { SHOWCASE } from "@/lib/showcase";
import {
  DIRECTIONS_URL,
  ONLINE_STORE_URL,
  STORE_ADDRESS,
  STORE_METRO_CITIES,
  TRANSFER_FEE_DEFAULT,
  TRANSFER_FEES,
} from "@/lib/site-config";

const HOME_METADATA = {
  title: "Gun Store in Auburn, WA | Rainier Arms HQ",
  description:
    "Visit Rainier Arms HQ in Auburn, WA — Washington Headquarters, Est. 2005. Shop the showroom, ask about FFL transfers, and get directions at 2504 Auburn Way N.",
  path: "/",
  absoluteTitle: true,
} as const;

export async function generateMetadata() {
  const settings = await getStoreSettings();
  return metadataWithSeo(HOME_METADATA, settings?.seo);
}

export default async function HomePage() {
  const [posts, contact, hero, photos, events] = await Promise.all([
    getMergedPosts(),
    getStoreContact(),
    getHeroCopy(),
    getFeaturedPhotoMap(),
    getActiveEvents(),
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
      objectPosition: slide.slot === "hero-1" ? undefined : photo.objectPosition,
    };
  });
  const showroomPhoto = resolvePhoto(photos, "home-showroom", SHOWCASE.tanSuppressedPair);
  const gunsmithingPhoto = resolvePhoto(photos, "home-gunsmithing", SHOWCASE.pistolLight);
  const fflPhoto = resolvePhoto(photos, "home-ffl", SHOWCASE.scopedRifleGray);

  return (
    <>
      <section className="relative isolate min-h-[calc(100svh-4.25rem)] w-full overflow-hidden lg:min-h-[85vh]">
        <HeroSlideshow slides={heroSlides} />
        <div className="pointer-events-none relative z-10 flex min-h-[calc(100svh-4.25rem)] flex-col justify-end container-pad pb-28 pt-[19.25rem] lg:min-h-[85vh] lg:pb-16 lg:pt-16">
          <span className="hero-accent" aria-hidden="true" />
          <p className="kicker kicker-hero mt-3 max-w-[18rem] sm:mt-4 sm:max-w-none">{hero.eyebrow}</p>
          <h1 className="display mt-2 max-w-3xl text-[clamp(2.05rem,9.4vw,2.55rem)] leading-[0.9] sm:mt-5 sm:text-[clamp(2.8rem,6.4vw,5.6rem)]">
            {hero.headline}
          </h1>
          <p className="mt-3 max-w-xl text-[0.95rem] leading-6 text-bone/90 sm:mt-6 sm:text-lg sm:leading-8">
            {hero.subheadline}
          </p>
          <div className="pointer-events-auto mt-4 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
            <a className="btn btn-primary w-full sm:w-auto" href={`tel:${contact.phoneTel}`}>
              Call Storefront
            </a>
            <a className="btn btn-ghost w-full sm:w-auto" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
              Get Directions
            </a>
            <a className="btn btn-ghost hidden w-full sm:inline-flex sm:w-auto" href={ONLINE_STORE_URL}>
              Shop Online · In-Store Pickup
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-hairline bg-charcoal">
        <div className="container-pad py-6">
          <SpecTable
            rows={[
              { label: "Address", value: STORE_ADDRESS.full },
              { label: "Hours", value: contact.hoursDisplay },
              { label: "Phone", value: contact.phoneDisplay },
              { label: "Services", value: "Showroom · Gunsmithing · FFL Transfers · Online Pickup" },
            ]}
          />
        </div>
      </section>

      <section className="border-b border-hairline bg-graphite">
        <div className="container-pad flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="kicker">Blog</p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-bone/85">
              Washington buying notes, FFL transfer steps, and Auburn visit details from the headquarters store.
            </p>
          </div>
          <Link href="/blog/" className="btn btn-ghost w-fit">
            Read the Blog
          </Link>
        </div>
      </section>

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
          { label: "Hours", value: contact.hoursDisplay },
          { label: "Ask", value: contact.phoneDisplay },
        ]}
      />

      <SplitSection
        reverse
        tone="charcoal"
        kicker="02  /  Onsite Gunsmithing"
        title="Onsite Gunsmithing"
        body="Onsite gunsmithing is part of the Auburn headquarters store. Bring a rifle or pistol only after you call, so the bench can confirm the work, timing, and current pricing before the job starts."
        image={gunsmithingPhoto.src}
        imageAlt={gunsmithingPhoto.alt}
        imageObjectPosition={gunsmithingPhoto.objectPosition}
        href="/gunsmithing/"
        cta="Gunsmithing in Auburn"
        specs={[
          { label: "Onsite", value: "Gunsmithing available at Auburn HQ" },
          { label: "Pricing", value: "Call for current services and pricing" },
          { label: "Drop-off", value: "Call before you bring a firearm in" },
          { label: "Phone", value: contact.phoneDisplay },
        ]}
      />

      <SplitSection
        kicker="03  /  Transfers & Pickup"
        title="FFL Transfers & Online Order Pickup"
        body="Rainier Arms accepts transfers from other dealers. Long gun transfers are $35, pistol / handgun transfers are $75, and NFA item transfers are $75. Ask which RainierArms.com orders can be picked up at Auburn HQ."
        image={fflPhoto.src}
        imageAlt={fflPhoto.alt}
        imageObjectPosition={fflPhoto.objectPosition}
        href="/ffl-transfers/"
        cta="FFL Transfers"
        specs={[
          { label: "Transfers", value: "Accepted from other dealers" },
          ...(contact.transferFeeDisplay === TRANSFER_FEE_DEFAULT
            ? [
                { label: "Long gun", value: TRANSFER_FEES.longGun },
                { label: "Pistol / handgun", value: TRANSFER_FEES.pistol },
                { label: "NFA item", value: TRANSFER_FEES.nfa },
              ]
            : [{ label: "Fee", value: contact.transferFeeDisplay }]),
        ]}
      />

      <section className="border-y border-hairline bg-[#2e3236]">
        <div className="container-pad py-14">
          <p className="kicker">Est. 2005 · Auburn Headquarters</p>
          <h2 className="display mt-3 max-w-4xl text-[clamp(2rem,5vw,3.6rem)]">
            Serving South King County & the South Sound
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-bone/80">
            Enthusiasts drive in from Kent, Federal Way, Tacoma, Puyallup, and across South King
            County for the headquarters showroom, transfers, and onsite gunsmithing.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-8 border-t border-hairline">
            {STORE_METRO_CITIES.map((city) => (
              <li
                key={city}
                className="flex min-h-11 items-center border-b border-hairline font-mono text-[0.72rem] uppercase tracking-[0.14em] text-bone"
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
              <h2 className="display mt-3 text-[clamp(2rem,4vw,3.4rem)]">Auburn & Washington notes</h2>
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
            />
          ))}
        </div>
      </section>

      <section className="border-t border-hairline bg-graphite">
        <div className="container-pad grid gap-10 py-16 lg:grid-cols-2">
          <div>
            <p className="kicker">Visit</p>
            <h2 className="display mt-3 text-[clamp(2rem,4vw,3.4rem)]">Visit Rainier Arms HQ</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-bone/80">
              2504 Auburn Way N, Auburn, WA 98002. Call {contact.phoneDisplay} or get directions
              before you drive in from Kent, Federal Way, Tacoma, or Puyallup.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={`tel:${contact.phoneTel}`}>
                Call Storefront
              </a>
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
