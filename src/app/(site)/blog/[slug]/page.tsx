import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PortableBody } from "@/components/PortableBody";
import { getMergedPostBySlug, getMergedRelatedPosts, getSanityPostSlugs, metadataWithSeo } from "@/lib/cms";
import { formatPostDate, getAllPosts } from "@/lib/posts";
import { blogPostingSchema, breadcrumbListSchema } from "@/lib/schema";
import { STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/site-config";

type Props = {
  params: Promise<{ slug: string }>;
};

const STORE_SERVICE_LINKS = [
  { href: "/gunsmithing/", label: "Onsite gunsmithing" },
  { href: "/ffl-transfers/", label: "FFL transfers in Auburn" },
  { href: "/suppressors/", label: "Suppressors and NFA questions" },
  { href: "/showroom/", label: "Auburn headquarters showroom" },
] as const;

export async function generateStaticParams() {
  const sanitySlugs = await getSanityPostSlugs();
  const slugs = new Set([...getAllPosts().map((post) => post.slug), ...sanitySlugs]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getMergedPostBySlug(slug);
  if (!post) return {};
  return metadataWithSeo(
    {
      title: post.title,
      description: post.excerpt,
      path: `/blog/${post.slug}/`,
      image: post.featuredImage,
      absoluteTitle: true,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.modified,
    },
    post.seo,
  );
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getMergedPostBySlug(slug);
  if (!post) notFound();
  const related = await getMergedRelatedPosts(post.slug);

  return (
    <>
      <JsonLd
        data={[
          blogPostingSchema(post),
          breadcrumbListSchema([
            { name: "Auburn HQ", path: "/" },
            { name: "Blog", path: "/blog/" },
            { name: post.title, path: `/blog/${post.slug}/` },
          ]),
        ]}
      />
      <article>
        <header className="relative isolate min-h-[58svh] overflow-hidden">
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="blog-hero-image object-cover"
            style={{
              ["--blog-hero-pos-mobile" as string]:
                post.featuredImagePosition?.mobile ?? "center center",
              ["--blog-hero-pos-desktop" as string]:
                post.featuredImagePosition?.desktop ?? "center center",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/80 to-graphite/45" />
          <div className="relative z-10 flex min-h-[58svh] flex-col justify-end container-pad pb-12 pt-28">
            <p className="kicker kicker-hero">
              {formatPostDate(post.date)}
              {post.author ? ` · ${post.author}` : post.categories[0] ? ` · ${post.categories[0].name}` : ""}
            </p>
            <h1 className="display mt-4 max-w-5xl text-[clamp(2.2rem,6vw,4.8rem)]">{post.title}</h1>
          </div>
        </header>
        <div className="container-pad grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_280px]">
          {post.source === "sanity" && post.body ? (
            <PortableBody value={post.body} />
          ) : (
            <div className="prose-auburn" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
          )}
          <aside className="h-fit border-t border-hairline pt-5">
            <p className="kicker">More from the Blog</p>
            <div className="mt-4 flex flex-col gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}/`}
                  className="flex min-h-11 items-center text-base leading-[26px] hover:text-white"
                >
                  {item.title}
                </Link>
              ))}
            </div>
            <Link href="/blog/" className="btn btn-ghost mt-6 w-full">
              Back to Blog
            </Link>
          </aside>
        </div>
        <section className="border-t border-hairline">
          <div className="container-pad grid gap-10 py-14 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="kicker">Auburn Store Services</p>
              <h2 className="display mt-3 text-[clamp(1.8rem,3vw,2.8rem)]">
                Visit Rainier Arms HQ
              </h2>
              <p className="mt-4 max-w-xl text-base leading-[26px] text-bone/80">
                Rainier Arms Auburn at 2504 Auburn Way N handles the showroom, gunsmithing, FFL
                transfers, and local pickup questions. Call{" "}
                <a className="tap-link underline underline-offset-4" href={`tel:${STORE_PHONE_TEL}`}>
                  {STORE_PHONE_DISPLAY}
                </a>
                .
              </p>
            </div>
            <div className="flex flex-col justify-center gap-4">
              {STORE_SERVICE_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="btn btn-ghost w-fit">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
