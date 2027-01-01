import { BlogCard } from "@/components/BlogCard";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { getFeaturedPhotoMap, getMergedPosts, resolvePhoto } from "@/lib/cms";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";

export const metadata = pageMetadata({
  title: "Auburn Blog | Washington Firearms Notes | Rainier Arms",
  description:
    "Local Blog posts from Rainier Arms Auburn on Washington firearm buying, FFL transfers, suppressors, and visiting HQ from nearby South King cities.",
  path: "/blog/",
  absoluteTitle: true,
});

export default async function BlogPage() {
  const [posts, photos] = await Promise.all([getMergedPosts(), getFeaturedPhotoMap()]);
  const hero = resolvePhoto(photos, "blog-hero", SHOWCASE.staccatoMoody);
  const guides = posts.filter((post) => post.categories.some((category) => category.slug === "buying-guides" || category.slug === "auburn-guides"));
  const updates = posts.filter((post) => post.categories.some((category) => category.slug === "store-updates"));

  return (
    <>
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Auburn HQ", path: "/" },
          { name: "Blog", path: "/blog/" },
        ])}
      />
      <PageHero
        kicker="Blog · Auburn, WA"
        title="Auburn & Washington Firearms Blog"
        body="Local posts on Washington buying, FFL transfers, suppressors, ammunition, and visiting Auburn HQ."
        image={hero.src}
        imageAlt={hero.alt}
        imageObjectPosition={hero.objectPosition}
        primaryCta={{ href: "/blog/#guides", label: "Read the Guides" }}
        secondaryCta={{ href: "/contact/", label: "Visit Auburn HQ" }}
        compact
      />
      <section id="guides" className="container-pad scroll-mt-24 py-12">
        <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Buying Guides</h2>
      </section>
      <section className="pb-10 md:pb-16">
        <div className="grid gap-px bg-hairline md:grid-cols-2">
          {(guides.length ? guides : posts).map((post) => (
            <BlogCard
              key={post.slug}
              href={`/blog/${post.slug}/`}
              title={post.title}
              excerpt={post.excerpt}
              date={post.date}
              image={post.featuredImage}
              post={post}
            />
          ))}
        </div>
      </section>
      {updates.length ? (
        <>
          <section className="container-pad py-8">
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Store Updates</h2>
          </section>
          <section className="pb-16">
            <div className={`grid gap-px bg-hairline ${updates.length > 1 ? "md:grid-cols-2" : "grid-cols-1"}`}>
              {updates.map((post) => (
                <BlogCard
                  key={post.slug}
                  href={`/blog/${post.slug}/`}
                  title={post.title}
                  excerpt={post.excerpt}
                  date={post.date}
                  image={post.featuredImage}
                  post={post}
                />
              ))}
            </div>
          </section>
        </>
      ) : null}
    </>
  );
}
