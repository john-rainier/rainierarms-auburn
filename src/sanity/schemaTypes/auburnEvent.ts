import { defineField, defineType } from "sanity";
import { seoField } from "@/sanity/schemaTypes/seo";

export const auburnEvent = defineType({
  name: "auburnEvent",
  title: "Auburn Event or Special",
  type: "document",
  description:
    "Auburn store events and specials. Save a draft first, then Publish when customers should see it.",
  fields: [
    defineField({
      name: "title",
      title: "Event Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Short Web Name",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "dateTimeText",
      title: "Date and Time",
      type: "string",
    }),
    defineField({
      name: "summary",
      title: "Short Event Summary",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "coverImage",
      title: "Event Photo or Flyer",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Photo Description (for Google & Screen Readers)",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "ctaLabel",
      title: "Button Text",
      type: "string",
    }),
    defineField({
      name: "ctaUrl",
      title: "Button Link",
      type: "url",
      validation: (rule) =>
        rule.uri({
          allowRelative: true,
          scheme: ["http", "https"],
        }),
    }),
    defineField({
      name: "active",
      title: "Show This Event on the Website",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "featured",
      title: "Also Show This Event on the Homepage",
      type: "boolean",
      initialValue: false,
    }),
    seoField,
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "dateTimeText",
      media: "coverImage",
      active: "active",
    },
    prepare({ title, subtitle, media, active }) {
      return {
        title: title || "Untitled event",
        subtitle: `${active === false ? "Hidden" : "Active"}${subtitle ? ` · ${subtitle}` : ""}`,
        media,
      };
    },
  },
});
