import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "Google Search & Link Preview (Optional)",
  type: "object",
  description:
    "Leave blank to use the site's automatic default SEO. Fill these in only when you want to replace the Google title, search snippet, or share image for this page.",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "title",
      title: "Google Search Title",
      type: "string",
      description:
        "The blue headline people see in Google results and browser tabs. Leave blank to keep the automatic title. Ideal length is about 50–60 characters.",
      placeholder: "Gun Store in Auburn, WA | Rainier Arms Flagship",
      validation: (rule) =>
        rule.max(60).warning("Google titles usually work best at 50–60 characters."),
    }),
    defineField({
      name: "description",
      title: "Google Search Description",
      type: "text",
      rows: 3,
      description:
        "The short paragraph under the Google title. Leave blank to keep the automatic description. Ideal length is about 140–160 characters.",
      placeholder:
        "Visit Rainier Arms, the Auburn, WA flagship gun store since 2005.",
      validation: (rule) =>
        rule.max(160).warning("Google descriptions usually work best at 140–160 characters."),
    }),
    defineField({
      name: "focusKeyword",
      title: "Main Search Phrase",
      type: "string",
      description: "Optional. The main phrase this page should be known for. Example: gun store Auburn WA.",
      placeholder: "gun store Auburn WA",
    }),
    defineField({
      name: "ogImage",
      title: "Link Preview Image",
      type: "image",
      description:
        "Optional picture shown when someone texts or shares this page on Facebook, iMessage, or Slack. Leave blank to keep the current share image.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Photo Description (for Google & Screen Readers)",
          type: "string",
          description: "Short description of the share image.",
          placeholder: "Front of the Rainier Arms Auburn flagship at 2504 Auburn Way N",
        }),
      ],
    }),
  ],
});

export const seoField = defineField({
  name: "seo",
  title: "Google Search & Link Preview (Optional)",
  type: "seo",
  description: "Leave blank to use the site's automatic default SEO.",
});
