import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { ArticleCard } from "@/components/ArticleCard";
import { getArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Notícias",
  description:
    "Acompanhe as principais informações sobre transporte público, trânsito, infraestrutura e mobilidade.",
};

export default function NoticiasPage() {
  const articles = getArticles("noticias");

  return (
    <div className="container-site py-10 md:py-14">
      <header className="max-w-3xl">
        <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">Notícias</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-navy md:text-5xl">
          Informação que move você.
          <span className="mt-2 block text-[1.65rem] font-semibold leading-snug text-navy-soft md:text-3xl">
            Do trajeto diário às grandes transformações das cidades.
          </span>
        </h1>
        <p className="mt-4 text-muted">
          Acompanhe as principais informações sobre transporte público, trânsito,
          infraestrutura e mobilidade.
        </p>
      </header>

      <div className="mt-8">
        <AdSlot slot="1000000003" />
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
