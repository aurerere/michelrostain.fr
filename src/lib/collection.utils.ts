import type { CollectionDetails } from "./types.ts";

export class CollectionUtils<T extends CollectionDetails> {
  constructor(private collectionDetails: T) {}

  get label() {
    return this.collectionDetails.label;
  }

  get slug() {
    return this.collectionDetails.slug;
  }

  get path() {
    return `${this.collectionDetails.basePath}${this.collectionDetails.slug}`;
  }
}
