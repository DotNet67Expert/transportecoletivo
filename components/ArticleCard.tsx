import Link from "next/link";
import type { ArticleMeta } from "@/lib/articles";
import { formatDate } from "@/lib/articles";

type ArticleCardProps = {
  article: ArticleMeta;
  variant?: "default" | "compact" | "featured";
};

export const ArticleCard = ({ article, variant = "default" }: ArticleCardProps) => {
  const href = `/${article.type}/${article.slug}/`;

  if (variant === "featured") {
    return (
      <article className="group relative overflow-hidden border border-line bg-navy text-paper">
        <img
          src={article.cover}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-45 transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy/75 to-navy/30" />
        <div className="relative flex min-h-[320px] flex-col justify-end p-6 md:min-h-[420px] md:p-10">
          <p className="font-display text-xs tracking-[0.2em] text-amber-bright uppercase">
            {article.category}
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight md:text-5xl">
            <Link href={href} className="transition-colors hover:text-amber-bright">
              {article.title}
            </Link>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper/80 md:text-base">
            {article.description}
          </p>
          <p className="mt-5 text-xs tracking-wide text-paper/65">{formatDate(article.date)}</p>
        </div>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className="flex gap-3 border-b border-line py-4 last:border-0">
        <img src={article.cover} alt="" className="h-16 w-20 shrink-0 object-cover" />
        <div className="min-w-0">
          <p className="font-display text-[11px] tracking-[0.16em] text-amber uppercase">
            {article.category}
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-navy">
            <Link href={href} className="transition-colors hover:text-amber">
              {article.title}
            </Link>
          </h3>
          <p className="mt-1 text-xs text-muted">{formatDate(article.date)}</p>
        </div>
      </article>
    );
  }

  return (
    <article className="flex h-full flex-col overflow-hidden border border-line bg-paper/80 transition hover:border-amber/60">
      <img src={article.cover} alt="" className="h-44 w-full object-cover" />
      <div className="flex flex-1 flex-col p-5">
        <p className="font-display text-[11px] tracking-[0.16em] text-amber uppercase">
          {article.category}
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-navy">
          <Link href={href} className="transition-colors hover:text-amber">
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{article.description}</p>
        <p className="mt-4 text-xs text-muted">{formatDate(article.date)}</p>
      </div>
    </article>
  );
};
