import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { ArticleCard } from "@/components/ArticleCard";
import { siteConfig } from "@/lib/site";
import { getArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Notícias do Transporte",
  description:
    "Cobertura e análises sobre transporte coletivo, tarifas, infraestrutura, eletromobilidade e inovação no Brasil.",
};

export default function NoticiasPage() {
  const articles = getArticles("noticias");

  return (
    <div className="container-site py-10 md:py-14">
      <header className="max-w-3xl">
        <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">
          Notícias do Transporte
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-navy md:text-5xl">
          Cobertura do transporte coletivo
        </h1>
        <p className="mt-4 text-muted">
          Conteúdo editorial curado para o portal, alinhado às publicações da página{" "}
          <a
            href={siteConfig.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy underline underline-offset-3"
          >
            TransporteColetivoBR no Facebook
          </a>
          .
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
