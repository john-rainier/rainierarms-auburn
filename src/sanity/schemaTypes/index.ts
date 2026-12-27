import { auburnBlogPost } from "@/sanity/schemaTypes/auburnBlogPost";
import { auburnEvent } from "@/sanity/schemaTypes/auburnEvent";
import { auburnFeaturedPhoto } from "@/sanity/schemaTypes/auburnFeaturedPhoto";
import { auburnSiteSettings } from "@/sanity/schemaTypes/auburnSiteSettings";
import { seo } from "@/sanity/schemaTypes/seo";

export const schemaTypes = [seo, auburnSiteSettings, auburnFeaturedPhoto, auburnEvent, auburnBlogPost];
