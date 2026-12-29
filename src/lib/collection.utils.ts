import type { CollectionDetails } from "./types.ts";
import { BASE_PATH_PREFIX } from "../const.ts";

export class CollectionUtils<T extends CollectionDetails> {
  constructor(private collectionDetails: T) {}

  get label() {
    return this.collectionDetails.label;
  }

  get slug() {
    return this.collectionDetails.slug;
  }

  get path() {
    return `${BASE_PATH_PREFIX}${this.collectionDetails.basePath}${this.collectionDetails.slug}`;
  }

  pathForId(id: string) {
    return `${this.path}/${id}`;
  }
}
