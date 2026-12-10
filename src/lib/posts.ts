import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE_TIMEZONE } from '../consts';

export type Post = CollectionEntry<'blog'>;

/** Artículo publicado: tiene pubDate garantizada. */
export type PublishedPost = Post & { data: Post['data'] & { pubDate: Date } };

export type PostStatus = 'borrador' | 'programado' | 'publicado';

export function postStatus(post: Post, now: Date = new Date()): PostStatus {
  const { draft, pubDate } = post.data;
  if (draft || pubDate === undefined) return 'borrador';
  return pubDate > now ? 'programado' : 'publicado';
}

export function isPublished(
  post: Post,
  now: Date = new Date(),
): post is PublishedPost {
  return postStatus(post, now) === 'publicado';
}

/** Más reciente primero; los artículos sin fecha (borradores) van al inicio. */
function byPubDateDesc(a: Post, b: Post): number {
  const aTime = a.data.pubDate?.valueOf() ?? Number.POSITIVE_INFINITY;
  const bTime = b.data.pubDate?.valueOf() ?? Number.POSITIVE_INFINITY;
  if (aTime === bTime) return 0;
  return aTime < bTime ? 1 : -1;
}

/**
 * Único punto de acceso a los artículos, ordenados por pubDate descendente.
 * En desarrollo incluye borradores y artículos programados; en producción solo
 * los publicados: draft en false y pubDate anterior o igual al momento del build.
 */
export async function getPosts({
  includeUnpublished = !import.meta.env.PROD,
}: { includeUnpublished?: boolean } = {}): Promise<Post[]> {
  const now = new Date();
  const posts = await getCollection(
    'blog',
    (post) => includeUnpublished || isPublished(post, now),
  );
  return posts.sort(byPubDateDesc);
}

/** Solo artículos publicados, en cualquier entorno. Lo usa el RSS. */
export async function getPublishedPosts(): Promise<PublishedPost[]> {
  const now = new Date();
  const posts = await getCollection('blog', (post): post is PublishedPost =>
    isPublished(post, now),
  );
  return posts.sort(byPubDateDesc);
}

/** Hasta `limit` artículos del mismo pilar, los más recientes primero. */
export function relatedPosts(post: Post, posts: Post[], limit = 2): Post[] {
  return posts
    .filter(
      (other) => other.id !== post.id && other.data.pillar === post.data.pillar,
    )
    .slice(0, limit);
}

export function postUrl(post: Post): string {
  return `/blog/${post.id}/`;
}

const dateFormatter = new Intl.DateTimeFormat('es', {
  dateStyle: 'long',
  timeZone: SITE_TIMEZONE,
});

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}
