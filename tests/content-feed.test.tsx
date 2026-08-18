import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BlogFeed, NoticiasFeed } from "@/components/BlogFeed";
import { sampleBlogArticles, sampleNoticias } from "./fixtures";

const remoteBlogPost = {
  slug: "post-remoto",
  title: "Post publicado pelo painel",
  description: "Chegou depois da exportação estática",
  date: "2026-08-12",
  category: "Blog",
  cover: "/uploads/blog/remoto.jpg",
  type: "blog" as const,
  published: true,
};

describe("content feeds", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [remoteBlogPost],
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders the seed blog cards before remote posts finish loading", () => {
    render(<BlogFeed initialArticles={sampleBlogArticles} />);

    expect(screen.getByRole("link", { name: sampleBlogArticles[0].title })).toHaveAttribute(
      "href",
      "/blog/tarifa-onibus/",
    );
    expect(screen.getByRole("link", { name: sampleBlogArticles[1].title })).toBeInTheDocument();
  });

  it("merges matching remote posts into the blog grid", async () => {
    render(<BlogFeed initialArticles={sampleBlogArticles} />);

    await waitFor(() => {
      expect(screen.getByRole("link", { name: remoteBlogPost.title })).toBeInTheDocument();
    });

    expect(screen.getByRole("link", { name: sampleBlogArticles[0].title })).toBeInTheDocument();
  });

  it("honors the card limit on teaser layouts", () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockReturnValue(new Promise(() => {})),
    );

    render(<BlogFeed initialArticles={sampleBlogArticles} limit={1} />);

    expect(screen.getByRole("link", { name: sampleBlogArticles[0].title })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: sampleBlogArticles[1].title })).not.toBeInTheDocument();
  });

  it("shows an empty notice when a listing has no articles", () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      }),
    );

    render(<NoticiasFeed initialArticles={[]} />);

    expect(screen.getByText("Nenhuma notícia publicada ainda.")).toBeInTheDocument();
  });

  it("keeps notícia cards on the news feed", () => {
    render(<NoticiasFeed initialArticles={sampleNoticias} />);

    expect(screen.getByRole("link", { name: sampleNoticias[0].title })).toHaveAttribute(
      "href",
      "/noticias/greve-motoristas/",
    );
  });
});
