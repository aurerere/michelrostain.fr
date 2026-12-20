import type { CollectionEntry } from "astro:content";

export type BookCollection = "romans" | "essais";

export type Book<T extends BookCollection = BookCollection> =
  CollectionEntry<T>;
