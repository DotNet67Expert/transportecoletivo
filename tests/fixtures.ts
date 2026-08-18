import type { ArticleMeta } from "@/lib/articles";

export const sampleBlogArticles: ArticleMeta[] = [
  {
    slug: "tarifa-onibus",
    title: "Tarifa de ônibus sobe em agosto",
    description: "Reajuste nas linhas municipais",
    date: "2026-08-01",
    category: "Tarifas",
    cover: "/images/cover-cidade.jpg",
    type: "blog",
  },
  {
    slug: "corredor-brt",
    title: "Novo corredor BRT",
    description: "Obra altera o trânsito no centro",
    date: "2026-07-20",
    category: "Infraestrutura",
    cover: "/images/cover-cidade.jpg",
    type: "blog",
  },
];

export const sampleNoticias: ArticleMeta[] = [
  {
    slug: "greve-motoristas",
    title: "Motoristas anunciam greve",
    description: "Paralisação prevista para segunda",
    date: "2026-08-10",
    category: "Notícias",
    cover: "/images/cover-cidade.jpg",
    type: "noticias",
  },
];
