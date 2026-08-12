import fs from "fs";
import path from "path";
import matter from "gray-matter";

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

const contentRoot = path.join(process.cwd(), "content");

const getDirectory = (type: ContentType) => path.join(contentRoot, type);

const parseArticle = (type: ContentType, filename: string): Article => {
  const slug = filename.replace(/\.mdx?$/, "");
  const fullPath = path.join(getDirectory(type), filename);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: String(data.date ?? ""),
    category: String(data.category ?? "Geral"),
    cover: String(data.cover ?? "/images/cover-cidade.jpg"),
    featured: Boolean(data.featured),
    type,
    content,
  };
};

export const getArticles = (type: ContentType): ArticleMeta[] => {
  const dir = getDirectory(type);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => /\.mdx?$/.test(file))
    .map((file) => {
      const { content, ...meta } = parseArticle(type, file);
      void content;
      return meta;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
};

export const getArticle = (type: ContentType, slug: string): Article | null => {
  const dir = getDirectory(type);
  const mdPath = path.join(dir, `${slug}.md`);
  const mdxPath = path.join(dir, `${slug}.mdx`);

  if (fs.existsSync(mdPath)) return parseArticle(type, `${slug}.md`);
  if (fs.existsSync(mdxPath)) return parseArticle(type, `${slug}.mdx`);
  return null;
};

export const getArticleSlugs = (type: ContentType): string[] =>
  getArticles(type).map((article) => article.slug);

export const getFeaturedArticle = (): ArticleMeta | null => {
  const noticias = getArticles("noticias");
  return noticias.find((item) => item.featured) ?? noticias[0] ?? null;
};

export const getLatestArticles = (limit = 6): ArticleMeta[] => {
  const combined = [...getArticles("noticias"), ...getArticles("blog")];
  return combined.sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, limit);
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
