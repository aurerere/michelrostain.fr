import type { ArticleCollection, TagCollection } from "./article.types.ts";
import type { CollectionDetails } from "../../types.ts";

export const ARTICLE_COLLECTION_TAG_COLLECTION = {
  articlesDivers: "tagsDivers",
  articlesTheatreMusical: "tagsTheatreMusical",
} as const satisfies Record<ArticleCollection, TagCollection>;

export const ARTICLE_ROOT_DETAILS = {
  label: "Articles",
  singular: "Article",
  basePath: "/",
  slug: "articles",
} as const satisfies CollectionDetails;

export const ARTICLE_COLLECTION_DETAILS = {
  articlesTheatreMusical: {
    label: "Théatre musical",
    singular: "Théatre musical",
    basePath: "/articles/",
    slug: "theatre-musical",
  },
  articlesDivers: {
    label: "Divers",
    singular: "Divers",
    basePath: "/articles/",
    slug: "divers",
  },
} as const satisfies Record<ArticleCollection, CollectionDetails>;
