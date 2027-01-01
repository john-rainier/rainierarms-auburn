import Image from "next/image";
import Link from "next/link";
import {
  estimateReadMinutes,
  formatPostDate,
  postCategoryEyebrow,
  type BlogPost,
} from "@/lib/posts";

export function BlogCard({
  href,
  title,
  excerpt,
  date,
  image,
  heading = "h2",
  category,
  readMinutes,
  post,
}: {
  href: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  heading?: "h2" | "h3";
  category?: string;
  readMinutes?: number;
  post?: Pick<BlogPost, "categories" | "tags" | "slug" | "contentHtml" | "excerpt">;
}) {
  const Heading = heading;
  const eyebrow = category ?? (post ? postCategoryEyebrow(post) : "AUBURN NOTES");
  const minutes =
    readMinutes ??
    (post ? estimateReadMinutes(post.contentHtml || post.excerpt) : 3);

  return (
    <Link href={href} className="group block bg-graphite">
      <div className="relative min-h-[280px] overflow-hidden md:min-h-[320px]">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-graphite to-transparent" />
      </div>
      <div className="px-[clamp(1.1rem,4vw,1.25rem)] py-5 md:px-5">
        <p className="kicker">
          {eyebrow} · {minutes} MIN READ
        </p>
        <p className="mt-2 font-mono text-[13px] leading-[18px] uppercase tracking-[0.14em] text-steel">
          {formatPostDate(date)}
        </p>
        <Heading className="display mt-3 text-[clamp(1.45rem,6.4vw,1.85rem)] leading-[0.95]">
          {title}
        </Heading>
        <p className="blog-card-excerpt mt-3 text-base leading-[26px] text-bone/70">{excerpt}</p>
        <p className="mt-4 font-mono text-[13px] leading-[18px] uppercase tracking-[0.16em] text-bone">
          Read Article →
        </p>
      </div>
    </Link>
  );
}
