import type { ArticleCollection, TagCollection } from "./article.types.ts";
import { ARTICLE_COLLECTION_TAG_COLLECTION } from "./article.const.ts";
import { CollectionRepository } from "../../collection.repository.ts";

class TagCollectionRepository<
  T extends TagCollection,
> extends CollectionRepository<T> {}

class ArticleCollectionRepository<
  T extends ArticleCollection,
> extends CollectionRepository<T> {
  readonly Tag: TagCollectionRepository<
    (typeof ARTICLE_COLLECTION_TAG_COLLECTION)[T]
  >;

  constructor(collection: T) {
    super(collection);
    this.Tag = new TagCollectionRepository(
      ARTICLE_COLLECTION_TAG_COLLECTION[collection],
    );
  }
}

export class ArticleRepository {
  static readonly TheatreMusical = new ArticleCollectionRepository(
    "articlesTheatreMusical",
  );
  static readonly Divers = new ArticleCollectionRepository("articlesDivers");
}
