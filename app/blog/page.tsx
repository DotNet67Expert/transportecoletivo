import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { ArticleCard } from "@/components/ArticleCard";
import { getArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guias, análises e artigos educativos sobre transporte coletivo, mobilidade urbana e políticas públicas.",
};

export default function BlogPage() {
  const articles = getArticles("blog");

  return (
    <div className="container-site py-10 md:py-14">
      <header className="max-w-3xl">
        <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">Blog</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-navy md:text-5xl">
          Guias e análises
        </h1>
        <p className="mt-4 text-muted">
          Textos mais longos para aprofundar temas de mobilidade, financiamento, história e uso
          cotidiano do transporte coletivo.
        </p>
      </header>

      <div className="mt-8">
        <AdSlot slot="1000000005" />
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
