export const siteConfig = {
  name: "Transporte Coletivo BR",
  shortName: "TCBR",
  description:
    "Portal de conteúdo sobre transporte coletivo no Brasil: notícias, guias, história, tarifas, rotas, sustentabilidade e inovações no setor.",
  url: "https://transportecoletivo.com",
  locale: "pt_BR",
  whatsapp: "+5541987101428",
  whatsappDisplay: "+55 41 98710-1428",
  email: "contato@transportecoletivobr.com.br",
  social: {
    facebook: "https://www.facebook.com/TransporteColetivoBR/",
    instagram: "https://www.instagram.com/transportecoletivobr/",
    youtube: "https://www.youtube.com/@transportecoletivobr",
    tiktok: "https://www.tiktok.com/@transportecoletivo",
  },
} as const;

export const navItems = [
  { href: "/", label: "Página Inicial" },
  { href: "/noticias/", label: "Notícias do Transporte" },
  { href: "/quem-somos/", label: "Quem Somos" },
  { href: "/historia/", label: "História" },
  { href: "/blog/", label: "Blog" },
  { href: "/fale-conosco/", label: "Fale Conosco" },
] as const;

export const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`;
