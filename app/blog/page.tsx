import type { Metadata } from "next";
import { BlogFeed } from "@/components/BlogFeed";
import { getArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Conteúdo e análises sobre transporte coletivo — compartilhando histórias e se conectando às pessoas.",
};

export default function BlogPage() {
  const articles = getArticles("blog");

  return (
    <div className="container-site py-10 md:py-14">
      <header className="max-w-3xl">
        <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">Blog</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-navy md:text-5xl">
          Conteúdo e análises
        </h1>
        <p className="mt-4 text-muted">
          Compartilhando histórias e se conectando às pessoas
        </p>
      </header>

      <div className="mt-8">
        <BlogFeed initialArticles={articles} />
      </div>
    </div>
  );
}
