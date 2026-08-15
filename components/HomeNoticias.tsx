"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArticleCard } from "@/components/ArticleCard";
import type { ArticleMeta } from "@/lib/articles";
import { fetchRemotePosts, mergeRemoteArticles } from "@/lib/blog-remote";

type HomeNoticiasProps = {
  featured: ArticleMeta | null;
  sideArticles: ArticleMeta[];
};

export const HomeNoticias = ({ featured, sideArticles }: HomeNoticiasProps) => {
  const [seedFeatured] = useState(featured);
  const [seedSide] = useState(sideArticles);
  const [items, setItems] = useState<ArticleMeta[]>(() => {
    const seed = [...(featured ? [featured] : []), ...sideArticles];
    return seed;
  });

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const remote = await fetchRemotePosts();
        const seed = [...(seedFeatured ? [seedFeatured] : []), ...seedSide];
        if (!cancelled) setItems(mergeRemoteArticles(seed, remote, "noticias"));
      } catch {
        /* keep seed */
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [seedFeatured, seedSide]);

  const main = items[0] ?? null;
  const side = items.slice(1, 5);

  if (!main && side.length === 0) {
    return <p className="text-muted">Nenhuma notícia publicada ainda.</p>;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      {main ? <ArticleCard article={main} variant="featured" /> : null}
      <div className="border border-line bg-paper/70 px-5">
        {side.map((article) => (
          <ArticleCard key={article.slug} article={article} variant="compact" />
        ))}
        <div className="py-4 md:hidden">
          <Link href="/noticias/" className="text-sm text-navy underline">
            Ver todas as notícias
          </Link>
        </div>
      </div>
    </div>
  );
};
