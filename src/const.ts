export interface SubResource {
  Label: string;
  Id: string;
  Path: string;
}

export const ArticleType = {
  MusicalTheater: {
    Label: "Théatre musical",
    Id: "lyrical_and_musical_theater",
    Path: "/articles/theatre-musical",
  },
  Misc: {
    Label: "Divers",
    Id: "misc",
    Path: "/articles/divers",
  },
} as const satisfies Record<string, SubResource>;

export type ArticleTypeMeta = (typeof ArticleType)[keyof typeof ArticleType];

export const BookType = {
  Novel: {
    Label: "Roman",
    Id: "novel",
    Path: "/romans",
  },
  Essay: {
    Label: "Essai",
    Id: "essay",
    Path: "/essais",
  },
} as const satisfies Record<string, SubResource>;

export type BookTypeMeta = (typeof BookType)[keyof typeof BookType];
