"use client";

import { useEffect, useState } from "react";
import { ArticleCard } from "@/components/ArticleCard";
import type { ArticleMeta, ContentType } from "@/lib/articles";
import { fetchRemotePosts, mergeRemoteArticles } from "@/lib/blog-remote";

type ContentFeedProps = {
  initialArticles: ArticleMeta[];
  type: ContentType;
  limit?: number;
};

export const ContentFeed = ({ initialArticles, type, limit }: ContentFeedProps) => {
  const [seed] = useState(initialArticles);
  const [articles, setArticles] = useState(seed);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const remote = await fetchRemotePosts();
        if (!cancelled) setArticles(mergeRemoteArticles(seed, remote, type));
      } catch {
        if (!cancelled) setArticles(seed);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [seed, type]);

  const visible = limit ? articles.slice(0, limit) : articles;

  if (visible.length === 0) {
    return (
      <p className="text-muted">
        {type === "noticias" ? "Nenhuma notícia publicada ainda." : "Nenhum post publicado ainda."}
      </p>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {visible.map((article) => (
        <ArticleCard key={`${article.type}-${article.slug}`} article={article} />
      ))}
    </div>
  );
};

export const BlogFeed = ({
  initialArticles,
  limit,
}: {
  initialArticles: ArticleMeta[];
  limit?: number;
}) => <ContentFeed initialArticles={initialArticles} type="blog" limit={limit} />;

export const NoticiasFeed = ({
  initialArticles,
  limit,
}: {
  initialArticles: ArticleMeta[];
  limit?: number;
}) => <ContentFeed initialArticles={initialArticles} type="noticias" limit={limit} />;
