import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "noticias/",
    "blog/",
    "quem-somos/",
    "historia/",
    "fale-conosco/",
    "politicas-de-uso/",
  ];

  const now = new Date();

  const pages = staticRoutes.map((route) => ({
    url: `${siteConfig.url}/${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const noticias = getArticles("noticias").map((article) => ({
    url: `${siteConfig.url}/noticias/${article.slug}/`,
    lastModified: new Date(article.date),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blog = getArticles("blog").map((article) => ({
    url: `${siteConfig.url}/blog/${article.slug}/`,
    lastModified: new Date(article.date),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...pages, ...noticias, ...blog];
}
