import {
  ARTICLE_COLLECTION_DETAILS,
  ARTICLE_ROOT_DETAILS,
} from "./article.const.ts";
import type { ArticleCollection } from "./article.types.ts";
import { CollectionUtils } from "../../collection.utils.ts";

export class ArticleCollectionUtils<
  T extends ArticleCollection,
> extends CollectionUtils<(typeof ARTICLE_COLLECTION_DETAILS)[T]> {
  constructor(collection: T) {
    super(ARTICLE_COLLECTION_DETAILS[collection]);
  }

  pathForTagId(tagId: string) {
    return `${this.path}/tags/${tagId}`;
  }
}

export class ArticleUtils {
  static TheatreMusical = new ArticleCollectionUtils("articlesTheatreMusical");
  static Divers = new ArticleCollectionUtils("articlesDivers");
  static Root = new CollectionUtils(ARTICLE_ROOT_DETAILS);

  static forCollection(collection: ArticleCollection) {
    switch (collection) {
      case "articlesTheatreMusical":
        return this.TheatreMusical;
      case "articlesDivers":
        return this.Divers;
    }
  }
}
