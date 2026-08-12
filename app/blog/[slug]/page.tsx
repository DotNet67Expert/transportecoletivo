import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { Markdown } from "@/components/Markdown";
import { formatDate, getArticle, getArticleSlugs } from "@/lib/content";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = async () =>
  getArticleSlugs("blog").map((slug) => ({ slug }));

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  const { slug } = await params;
  const article = getArticle("blog", slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.date,
    },
  };
};

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle("blog", slug);
  if (!article) notFound();

  return (
    <article className="container-site py-10 md:py-14">
      <Link href="/blog/" className="text-sm text-navy underline-offset-4 hover:underline">
        ← Voltar para o blog
      </Link>

      <header className="mt-6 max-w-3xl">
        <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">
          {article.category}
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-navy md:text-5xl">
          {article.title}
        </h1>
        <p className="mt-4 text-muted">{article.description}</p>
        <p className="mt-4 text-sm text-muted">{formatDate(article.date)}</p>
      </header>

      <div className="mt-8 max-w-3xl">
        <AdSlot slot="1000000006" />
      </div>

      <div className="mt-8 max-w-3xl">
        <Markdown content={article.content} />
      </div>
    </article>
  );
}
