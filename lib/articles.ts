export type ContentType = "noticias" | "blog";

export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  cover: string;
  featured?: boolean;
  type: ContentType;
};

export type Article = ArticleMeta & {
  content: string;
};

export const formatDate = (date: string) => {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(parsed);
};
