import { BASE_PATH_PREFIX } from "../const.ts";

export function generateStaticPaths<T extends { id: string }>(entries: T[]) {
  return entries.map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }));
}

export function href(path: string): string {
  return `${BASE_PATH_PREFIX}${path}`;
}
