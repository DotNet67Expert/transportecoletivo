import { describe, expect, it } from "vitest";
import { mergeRemoteArticles, remotePostToMeta, type RemotePost } from "@/lib/blog-remote";
import { sampleBlogArticles } from "./fixtures";

const remote: RemotePost[] = [
  {
    slug: "tarifa-onibus",
    title: "Tarifa atualizada no painel",
    description: "Versão publicada depois do build",
    date: "2026-08-15",
    category: "Tarifas",
    cover: "/uploads/blog/tarifa.jpg",
    type: "blog",
    published: true,
  },
  {
    slug: "rascunho",
    title: "Ainda não publicar",
    description: "Rascunho",
    date: "2026-08-16",
    category: "Blog",
    cover: "/uploads/blog/rascunho.jpg",
    type: "blog",
    published: false,
  },
  {
    slug: "nota-urgente",
    title: "Nota urgente",
    description: "Fato do dia",
    date: "2026-08-17",
    category: "Notícias",
    cover: "/uploads/noticias/nota.jpg",
    type: "noticias",
    published: true,
  },
];

describe("mergeRemoteArticles", () => {
  it("replaces a seed post with the remote version of the same slug", () => {
    const merged = mergeRemoteArticles(sampleBlogArticles, remote, "blog");
    const updated = merged.find((article) => article.slug === "tarifa-onibus");

    expect(updated?.title).toBe("Tarifa atualizada no painel");
    expect(merged.some((article) => article.slug === "corredor-brt")).toBe(true);
  });

  it("ignores unpublished remote posts and posts of another type", () => {
    const merged = mergeRemoteArticles(sampleBlogArticles, remote, "blog");

    expect(merged.some((article) => article.slug === "rascunho")).toBe(false);
    expect(merged.some((article) => article.slug === "nota-urgente")).toBe(false);
  });

  it("sorts newer dates first", () => {
    const merged = mergeRemoteArticles(sampleBlogArticles, remote, "blog");
    const dates = merged.map((article) => article.date);

    expect(dates).toEqual([...dates].sort((a, b) => (a < b ? 1 : -1)));
  });
});

describe("remotePostToMeta", () => {
  it("defaults a missing type to blog", () => {
    const meta = remotePostToMeta({
      slug: "sem-tipo",
      title: "Sem tipo",
      description: "Fallback",
      date: "2026-08-01",
      category: "",
      cover: "/images/cover-cidade.jpg",
    });

    expect(meta.type).toBe("blog");
    expect(meta.category).toBe("Blog");
  });
});
