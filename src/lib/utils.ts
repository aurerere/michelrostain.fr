export function generateStaticPaths<T extends { id: string }>(entries: T[]) {
  return entries.map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }));
}
