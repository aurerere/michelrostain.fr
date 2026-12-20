import type { Book, BookCollection } from "./book.types.ts";
import { BOOK_COLLECTION_DETAILS } from "./book.const.ts";
import { CollectionUtils } from "../../collection.utils.ts";

class BookCollectionUtils<T extends BookCollection> extends CollectionUtils<
  (typeof BOOK_COLLECTION_DETAILS)[T]
> {
  constructor(collection: T) {
    super(BOOK_COLLECTION_DETAILS[collection]);
  }
}

export class BookUtils {
  static readonly Roman = new BookCollectionUtils("romans");
  static readonly Essai = new BookCollectionUtils("essais");

  static forCollection(collection: BookCollection) {
    switch (collection) {
      case "essais":
        return this.Essai;
      case "romans":
        return this.Roman;
    }
  }

  static getUrl(book: Book) {
    const path = this.forCollection(book.collection).path;

    return `${path}/${book.id}`;
  }
}
