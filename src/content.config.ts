import { type DataEntryMap, defineCollection, reference } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

function contentLoader(path: string) {
  return glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: `./src/content/${path}`,
  });
}

function contentReference<T extends keyof DataEntryMap>(
  path: string,
  collection: T,
) {
  const prefix = `src/content/${path}/`;

  return z
    .string()
    .startsWith(prefix)
    .transform((value) => value.slice(prefix.length).replace(/\.mdx?$/, ""))
    .pipe(reference(collection));
}

export const ResourceSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("link"),
    label: z.string(),
    url: z.string(),
  }),
  z.object({
    type: z.literal("document"),
    label: z.string(),
    file: z.string(),
  }),
]);

const TagSchema = z.object({
  label: z.string(),
});

const EditorialDetailsSchema = z.object({
  title: z.string(),
  authors: z.array(z.string()),
  publish_date: z.coerce.date(),
  resources: z.array(ResourceSchema).default([]),
});

const CreditSchema = z.object({
  role: z.string(),
  name: z.string(),
});

const BookSchema = z.object({
  editorial_details: EditorialDetailsSchema,
  cover: z.string(),
  publisher: z.string(),
  isbn: z.string(),
  publisher_url: z.string(),
  featured: z.boolean(),
});

const pages = defineCollection({
  loader: contentLoader("pages"),
  schema: z.object({
    title: z.string(),
  }),
});

const romans = defineCollection({
  loader: contentLoader("romans"),
  schema: z.object({
    book: BookSchema,
  }),
});

const essais = defineCollection({
  loader: contentLoader("essais"),
  schema: z.object({
    book: BookSchema,
  }),
});

const tagsTheatreMusical = defineCollection({
  loader: contentLoader("articles/theatre-musical/tags"),
  schema: TagSchema,
});

const articlesTheatreMusical = defineCollection({
  loader: contentLoader("articles/theatre-musical/articles"),
  schema: z.object({
    editorial_details: EditorialDetailsSchema,
    tags: z.array(
      contentReference("articles/theatre-musical/tags", "tagsTheatreMusical"),
    ),
  }),
});

const tagsDivers = defineCollection({
  loader: contentLoader("articles/divers/tags"),
  schema: TagSchema,
});

const articlesDivers = defineCollection({
  loader: contentLoader("articles/divers/articles"),
  schema: z.object({
    editorial_details: EditorialDetailsSchema,
    tags: z.array(contentReference("articles/divers/articles", "tagsDivers")),
  }),
});

const compositeurs = defineCollection({
  loader: contentLoader("compositeurs"),
  schema: z.object({
    name: z.string(),
  }),
});

const misesEnScene = defineCollection({
  loader: contentLoader("mises-en-scene"),
  schema: z.object({
    title: z.string(),
    dates: z.array(z.coerce.date()),
    resources: z.array(ResourceSchema),
    composer: contentReference("compositeurs", "compositeurs"),
    credits: z.array(CreditSchema),
  }),
});

export const collections = {
  pages,
  romans,
  essais,
  tagsTheatreMusical,
  articlesTheatreMusical,
  tagsDivers,
  articlesDivers,
  compositeurs,
  misesEnScene,
};
