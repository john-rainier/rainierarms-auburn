import { defineField, defineType } from "sanity";
import { PHOTO_SLOTS } from "@/sanity/liveContent";

export { PHOTO_SLOTS };

export const auburnFeaturedPhoto = defineType({
  name: "auburnFeaturedPhoto",
  title: "Auburn Featured Photo",
  type: "document",
  description:
    "Replace one specific photo on the Auburn website. Pick where it appears, upload the photo, add a short description, then Publish.",
  fields: [
    defineField({
      name: "slot",
      title: "Where This Photo Appears on the Site",
      type: "string",
      options: { list: [...PHOTO_SLOTS], layout: "dropdown" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "alt",
      title: "Photo Description (for Google & Screen Readers)",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "caption",
      title: "Short Label on the Photo (Optional)",
      type: "string",
    }),
    defineField({
      name: "displayOrder",
      title: "Sort Order",
      type: "number",
      initialValue: 10,
    }),
    defineField({
      name: "active",
      title: "Show This Photo on the Website",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      slot: "slot",
      media: "image",
      active: "active",
    },
    prepare({ slot, media, active }) {
      const match = PHOTO_SLOTS.find((item) => item.value === slot);
      return {
        title: match?.title || "Featured photo",
        subtitle: `${slot || "No spot selected"}${active === false ? " · Hidden" : ""}`,
        media,
      };
    },
  },
});
