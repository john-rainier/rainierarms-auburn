import type { StructureResolver } from "sanity/structure";

const SETTINGS_ID = "auburnSiteSettings";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Rainier Arms Auburn")
    .items([
      S.listItem()
        .title("Auburn Site Settings")
        .id(SETTINGS_ID)
        .child(
          S.document()
            .schemaType("auburnSiteSettings")
            .documentId(SETTINGS_ID)
            .title("Auburn Site Settings"),
        ),
      S.divider(),
      S.listItem()
        .title("Auburn Featured Photos")
        .schemaType("auburnFeaturedPhoto")
        .child(
          S.documentTypeList("auburnFeaturedPhoto")
            .title("Auburn Featured Photos")
            .defaultOrdering([{ field: "displayOrder", direction: "asc" }]),
        ),
      S.listItem()
        .title("Auburn Events & Specials")
        .schemaType("auburnEvent")
        .child(S.documentTypeList("auburnEvent").title("Auburn Events & Specials")),
      S.listItem()
        .title("Auburn Blog Posts")
        .schemaType("auburnBlogPost")
        .child(
          S.documentTypeList("auburnBlogPost")
            .title("Auburn Blog Posts")
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
        ),
    ]);
