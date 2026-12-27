import { BlogCard } from "@/components/BlogCard";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { getFeaturedPhotoMap, getMergedPosts, resolvePhoto } from "@/lib/cms";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";

export const metadata = pageMetadata({
  title: "Auburn & Washington Firearms Guides | Rainier Arms",
  description:
    "Local guides from Rainier Arms Auburn on Washington firearm buying, FFL transfers, suppressors, and visiting the flagship from nearby South King cities.",
  path: "/blog/",
  absoluteTitle: true,
});

export default async function BlogPage() {
  const [posts, photos] = await Promise.all([getMergedPosts(), getFeaturedPhotoMap()]);
  const hero = resolvePhoto(photos, "blog-hero", SHOWCASE.customBuild);
  const guides = posts.filter((post) => post.categories.some((category) => category.slug === "buying-guides" || category.slug === "auburn-guides"));
  const updates = posts.filter((post) => post.categories.some((category) => category.slug === "store-updates"));

  return (
    <>
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Auburn Flagship", path: "/" },
          { name: "Guides", path: "/blog/" },
        ])}
      />
      <PageHero
        kicker="Guides · Auburn, WA"
        title="Auburn & Washington Firearms Guides"
        body="Local guides on Washington buying, FFL transfers, suppressors, ammunition, and visiting the Auburn flagship."
        image={hero.src}
        imageAlt={hero.alt}
        imageObjectPosition={hero.objectPosition}
      />
      <section className="container-pad py-12">
        <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Buying Guides</h2>
      </section>
      <section className="pb-10 md:pb-16">
        <div className="md-container-pad grid md:grid-cols-2 md:gap-6 xl:grid-cols-3">
          {(guides.length ? guides : posts).map((post) => (
            <BlogCard
              key={post.slug}
              href={`/blog/${post.slug}/`}
              title={post.title}
              excerpt={post.excerpt}
              date={post.date}
              image={post.featuredImage}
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
            <div className="md-container-pad grid md:grid-cols-2 md:gap-6 xl:grid-cols-3">
              {updates.map((post) => (
                <BlogCard
                  key={post.slug}
                  href={`/blog/${post.slug}/`}
                  title={post.title}
                  excerpt={post.excerpt}
                  date={post.date}
                  image={post.featuredImage}
                />
              ))}
            </div>
          </section>
        </>
      ) : null}
    </>
  );
}
