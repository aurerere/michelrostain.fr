import type { BookCollection } from "./book.types.ts";
import type { CollectionDetails } from "../../types.ts";

export const BOOK_COLLECTION_DETAILS = {
  essais: {
    label: "Essais",
    singular: "Essai",
    basePath: "/",
    slug: "essais",
  },
  romans: {
    label: "Romans",
    singular: "Roman",
    basePath: "/",
    slug: "romans",
  },
} as const satisfies Record<BookCollection, CollectionDetails>;
