import { defineField, defineType } from "sanity";
import { seoField } from "@/sanity/schemaTypes/seo";

export const auburnBlogPost = defineType({
  name: "auburnBlogPost",
  title: "Auburn Blog Post",
  type: "document",
  description:
    "Write a new Auburn guide or store update. Save a draft while you work, then Publish to add this story to /blog/.",
  fields: [
    defineField({
      name: "title",
      title: "Story Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Page Web Address",
      type: "slug",
      description: "This becomes the page URL, such as auburn.rainierarms.com/blog/your-story-name/.",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Author Name",
      type: "string",
      initialValue: "Rainier Arms Auburn",
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Cover Photo",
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
      name: "excerpt",
      title: "Short Summary",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(280),
    }),
    defineField({
      name: "body",
      title: "Full Story",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Photo Description (for Google & Screen Readers)",
              type: "string",
            }),
          ],
        },
      ],
    }),
    seoField,
  ],
  preview: {
    select: {
      title: "title",
      author: "author",
      media: "coverImage",
      date: "publishedAt",
    },
    prepare({ title, author, media, date }) {
      const formatted = date ? new Date(date).toLocaleDateString("en-US") : "No date";
      return {
        title: title || "Untitled story",
        subtitle: `${formatted}${author ? ` · ${author}` : ""}`,
        media,
      };
    },
  },
});
