import type { BookCollection } from "./book.types.ts";
import { CollectionRepository } from "../../collection.repository.ts";

class BookCollectionRepository<
  T extends BookCollection,
> extends CollectionRepository<T> {
  async getFeatured() {
    return (await this.getAll()).filter(({ data }) => data.book.featured);
  }
}

export class BookRepository {
  static readonly Roman = new BookCollectionRepository("romans");
  static readonly Essai = new BookCollectionRepository("essais");
}
