import type { CollectionEntry } from "astro:content";

export type TagCollection = "tagsTheatreMusical" | "tagsDivers";

export type Tag<T extends TagCollection = TagCollection> = CollectionEntry<T>;

export type ArticleCollection = "articlesTheatreMusical" | "articlesDivers";

export type Article<T extends ArticleCollection = ArticleCollection> =
  CollectionEntry<T>;
