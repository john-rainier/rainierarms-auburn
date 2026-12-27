import { defineField, defineType } from "sanity";
import { LIVE_STORE_SETTINGS } from "@/sanity/liveContent";

export const auburnSiteSettings = defineType({
  name: "auburnSiteSettings",
  title: "Auburn Site Settings",
  type: "document",
  description:
    "One shared settings page for the Auburn flagship. Use the tabs across the top. Save a draft while you edit, then Publish when the website should update.",
  groups: [
    { name: "store", title: "Store Info & Hours", default: true },
    { name: "promo", title: "Top Promo / Holiday Bar" },
    { name: "hero", title: "Homepage Hero" },
    { name: "seo", title: "Google SEO (Optional)" },
  ],
  fields: [
    defineField({
      name: "hoursOverride",
      title: "Store Hours",
      type: "string",
      group: "store",
      description:
        "Shown in the footer, Contact page, Visit bar, and other store-info spots. Default matches Google's live hours until John confirms weekday close.",
      placeholder: "Mon–Fri 10:00 AM – 7:00 PM PT | Sat 10:00 AM – 6:00 PM PT | Sun Closed",
      initialValue: LIVE_STORE_SETTINGS.hoursOverride,
    }),
    defineField({
      name: "phoneOverride",
      title: "Store Phone Number",
      type: "string",
      group: "store",
      description:
        "Shown in the header, homepage Call button, footer, Contact page, and Visit bar.",
      placeholder: "(253) 218-2999",
      initialValue: LIVE_STORE_SETTINGS.phoneOverride,
    }),
    defineField({
      name: "emailOverride",
      title: "Store Email",
      type: "string",
      group: "store",
      description: "Shown in the footer and on the Contact page.",
      placeholder: "sales@rainierarms.com",
      initialValue: LIVE_STORE_SETTINGS.emailOverride,
    }),
    defineField({
      name: "transferFeeOverride",
      title: "FFL Transfer Fee Text",
      type: "string",
      group: "store",
      description:
        "Shown on the FFL Transfers page. Leave the call-for-fee wording until John confirms Auburn's exact Washington transfer fee.",
      placeholder: "Call (253) 218-2999 for current WA transfer fee",
      initialValue: LIVE_STORE_SETTINGS.transferFeeOverride,
    }),
    defineField({
      name: "announcementEnabled",
      title: "Turn On Top Promo / Holiday Bar",
      type: "boolean",
      group: "promo",
      description:
        "Shows a slim announcement strip at the very top of every page. Leave OFF when you don't need a banner.",
      initialValue: false,
    }),
    defineField({
      name: "announcementMessage",
      title: "Promo / Holiday Bar Message",
      type: "text",
      rows: 3,
      group: "promo",
      description: "The sentence customers read in the slim bar at the very top of every page.",
      placeholder: "Holiday hours: call the Auburn flagship before you visit.",
      hidden: ({ document }) => !document?.announcementEnabled,
    }),
    defineField({
      name: "announcementLinkLabel",
      title: "Promo Bar Button Text",
      type: "string",
      group: "promo",
      hidden: ({ document }) => !document?.announcementEnabled,
    }),
    defineField({
      name: "announcementLinkUrl",
      title: "Promo Bar Button Link",
      type: "url",
      group: "promo",
      hidden: ({ document }) => !document?.announcementEnabled,
      validation: (rule) =>
        rule.uri({
          allowRelative: true,
          scheme: ["http", "https"],
        }),
    }),
    defineField({
      name: "heroEyebrowOverride",
      title: "Small Label Above Main Headline",
      type: "string",
      group: "hero",
      initialValue: LIVE_STORE_SETTINGS.heroEyebrowOverride,
    }),
    defineField({
      name: "heroHeadlineOverride",
      title: "Main Homepage Headline",
      type: "string",
      group: "hero",
      initialValue: LIVE_STORE_SETTINGS.heroHeadlineOverride,
    }),
    defineField({
      name: "heroSubheadlineOverride",
      title: "Homepage Subtitle",
      type: "text",
      rows: 4,
      group: "hero",
      initialValue: LIVE_STORE_SETTINGS.heroSubheadlineOverride,
    }),
    defineField({
      name: "seo",
      title: "Google Search & Link Preview (Optional)",
      type: "seo",
      group: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Auburn Site Settings" };
    },
  },
});
