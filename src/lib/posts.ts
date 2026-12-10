import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/**
 * Único punto de acceso a los artículos.
 * Por defecto los borradores se incluyen en desarrollo y se excluyen en producción;
 * el RSS pasa `includeDrafts: false` para no publicarlos nunca.
 */
export async function getPosts({
  includeDrafts = !import.meta.env.PROD,
}: { includeDrafts?: boolean } = {}): Promise<Post[]> {
  const posts = await getCollection(
    'blog',
    ({ data }) => includeDrafts || !data.draft,
  );
  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

export function postUrl(post: Post): string {
  return `/blog/${post.id}/`;
}

const dateFormatter = new Intl.DateTimeFormat('es', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}
