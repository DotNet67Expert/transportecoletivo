"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Markdown } from "@/components/Markdown";
import { formatDate } from "@/lib/articles";
import type { ContentType } from "@/lib/articles";
import { fetchRemotePosts, type RemotePost } from "@/lib/blog-remote";

const pathParts = () => window.location.pathname.split("/").filter(Boolean);

const resolveTypeAndSlug = (): { type: ContentType; slug: string } => {
  const parts = pathParts();
  const type: ContentType = parts[0] === "noticias" ? "noticias" : "blog";
  const slug = parts[1] ?? "";
  return { type, slug: slug === "ver" ? "" : slug };
};

export const RemoteArticle = () => {
  const [post, setPost] = useState<RemotePost | null | undefined>(undefined);
  const [contentType, setContentType] = useState<ContentType>("blog");

  useEffect(() => {
    const { type, slug } = resolveTypeAndSlug();
    setContentType(type);
    if (!slug) {
      setPost(null);
      return;
    }
    let cancelled = false;
    const load = async () => {
      try {
        const posts = await fetchRemotePosts();
        if (cancelled) return;
        const found =
          posts.find((item) => {
            if (item.slug !== slug || item.published === false) return false;
            const itemType = item.type === "noticias" ? "noticias" : "blog";
            return itemType === type;
          }) ?? null;
        setPost(found);
      } catch {
        if (!cancelled) setPost(null);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const listHref = contentType === "noticias" ? "/noticias/" : "/blog/";
  const listLabel = contentType === "noticias" ? "notícias" : "blog";

  if (post === undefined) {
    return (
      <div className="container-site py-16">
        <p className="text-muted">Carregando…</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container-site py-16">
        <h1 className="font-display text-3xl font-bold text-navy">Conteúdo não encontrado</h1>
        <Link href={listHref} className="mt-4 inline-block text-navy underline">
          Voltar para {listLabel}
        </Link>
      </div>
    );
  }

  return (
    <article className="container-site py-10 md:py-14">
      <Link href={listHref} className="text-sm text-navy underline-offset-4 hover:underline">
        ← Voltar para {listLabel}
      </Link>
      <header className="mt-6 max-w-3xl">
        <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">
          {post.category || (contentType === "noticias" ? "Notícias" : "Blog")}
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-navy md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-muted">{post.description}</p>
        <p className="mt-4 text-sm text-muted">{formatDate(post.date)}</p>
      </header>
      {post.cover ? (
        <img src={post.cover} alt="" className="mt-8 max-h-[420px] w-full max-w-3xl object-cover" />
      ) : null}
      <div className="mt-8 max-w-3xl">
        <Markdown content={post.content ?? ""} />
      </div>
    </article>
  );
};

/** @deprecated Use RemoteArticle */
export const BlogRemotePost = RemoteArticle;
