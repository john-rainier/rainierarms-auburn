import { defineQuery } from "next-sanity";

export const STORE_SETTINGS_QUERY = defineQuery(`
  *[_type == "auburnSiteSettings" && _id == "auburnSiteSettings"][0]{
    announcementEnabled,
    announcementMessage,
    announcementLinkLabel,
    announcementLinkUrl,
    hoursOverride,
    phoneOverride,
    emailOverride,
    transferFeeOverride,
    heroEyebrowOverride,
    heroHeadlineOverride,
    heroSubheadlineOverride,
    seo
  }
`);

export const FEATURED_PHOTOS_QUERY = defineQuery(`
  *[_type == "auburnFeaturedPhoto" && active == true && defined(slot) && defined(image.asset)]
    | order(displayOrder asc, _updatedAt desc){
      _id,
      slot,
      alt,
      caption,
      displayOrder,
      image
    }
`);

export const EVENTS_QUERY = defineQuery(`
  *[_type == "auburnEvent" && active == true]
    | order(featured desc, _updatedAt desc){
      _id,
      title,
      "slug": slug.current,
      dateTimeText,
      summary,
      ctaLabel,
      ctaUrl,
      featured,
      coverImage,
      seo
    }
`);

export const POSTS_QUERY = defineQuery(`
  *[_type == "auburnBlogPost" && defined(slug.current)]
    | order(publishedAt desc){
      _id,
      title,
      "slug": slug.current,
      author,
      publishedAt,
      excerpt,
      coverImage,
      body,
      seo
    }
`);

export const POST_SLUGS_QUERY = defineQuery(`
  *[_type == "auburnBlogPost" && defined(slug.current)]{"slug": slug.current}
`);
