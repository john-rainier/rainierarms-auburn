import type { MetadataRoute } from "next";
import { getMergedPosts } from "@/lib/cms";
import { SITE_URL } from "@/lib/site-config";

const pages = [
  "",
  "/showroom/",
  "/ffl-transfers/",
  "/suppressors/",
  "/gunsmithing/",
  "/brands/",
  "/staccato/",
  "/silencerco/",
  "/in-store-pickup/",
  "/ammunition/",
  "/contact/",
  "/about/",
  "/faq/",
  "/blog/",
  "/apply/",
];

const GUNSMITHING_PRICING_LASTMOD = new Date("2026-12-28T00:00:00.000Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const posts = await getMergedPosts();
  return [
    ...pages.map((path) => ({
      url: `${SITE_URL}${path || "/"}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    {
      url: `${SITE_URL}/gunsmithing/pricing/`,
      lastModified: GUNSMITHING_PRICING_LASTMOD,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}/`,
      lastModified: new Date(post.modified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
