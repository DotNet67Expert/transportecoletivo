import type { ArticleMeta, ContentType } from "@/lib/articles";

export type RemotePost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  cover: string;
  content?: string;
  type?: ContentType;
  published?: boolean;
};

export const remotePostToMeta = (post: RemotePost): ArticleMeta => {
  const type: ContentType = post.type === "noticias" ? "noticias" : "blog";
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    category: post.category || (type === "noticias" ? "Notícias" : "Blog"),
    cover: post.cover,
    type,
  };
};

export const mergeRemoteArticles = (
  initial: ArticleMeta[],
  remote: RemotePost[],
  type: ContentType,
): ArticleMeta[] => {
  const bySlug = new Map<string, ArticleMeta>();
  for (const article of initial) {
    if (article.type === type) bySlug.set(article.slug, article);
  }
  for (const post of remote) {
    if (post.published === false || !post.slug) continue;
    const postType: ContentType = post.type === "noticias" ? "noticias" : "blog";
    if (postType !== type) continue;
    bySlug.set(post.slug, remotePostToMeta(post));
  }
  return [...bySlug.values()].sort((a, b) => (a.date < b.date ? 1 : -1));
};

export const fetchRemotePosts = async (): Promise<RemotePost[]> => {
  const response = await fetch("/data/blog-posts.json", { cache: "no-store" });
  if (!response.ok) return [];
  const data: unknown = await response.json();
  return Array.isArray(data) ? (data as RemotePost[]) : [];
};

/** @deprecated Use fetchRemotePosts */
export const fetchRemoteBlogPosts = fetchRemotePosts;
/** @deprecated Use RemotePost */
export type RemoteBlogPost = RemotePost;
/** @deprecated Use mergeRemoteArticles(..., "blog") */
export const mergeBlogArticles = (initial: ArticleMeta[], remote: RemotePost[]) =>
  mergeRemoteArticles(initial, remote, "blog");
