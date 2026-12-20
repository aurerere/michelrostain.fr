import { type DataEntryMap, getCollection } from "astro:content";

export abstract class CollectionRepository<T extends keyof DataEntryMap> {
  constructor(private readonly collection: T) {}

  getAll() {
    return getCollection(this.collection);
  }
}
