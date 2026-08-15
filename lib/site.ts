export const siteConfig = {
  name: "Transporte Coletivo",
  shortName: "TC",
  description:
    "Conteúdo sobre transporte coletivo, mobilidade urbana, tarifas, rotas, sustentabilidade e inovações no Brasil e no mundo.",
  url: "https://transportecoletivo.com",
  locale: "pt_BR",
  whatsapp: "+5541987101428",
  whatsappDisplay: "+55 41 98710-1428",
  email: "contato@transportecoletivo.com",
  verse:
    "Disse-lhe Jesus: Não te tenho dito que, se creres, verás a glória de Deus? João 11:40",
  social: {
    facebook: "https://www.facebook.com/TransporteColetivoBR/",
    instagram: "https://www.instagram.com/transportecoletivobr/",
    youtube: "https://www.youtube.com/@transportecoletivobr",
    tiktok: "https://www.tiktok.com/@transportecoletivo",
  },
} as const;

export const navItems = [
  { href: "/", label: "Página Inicial" },
  { href: "/noticias/", label: "Notícias" },
  { href: "/quem-somos/", label: "Quem Somos" },
  { href: "/historia/", label: "História" },
  { href: "/blog/", label: "Blog" },
  { href: "/fale-conosco/", label: "Fale Conosco" },
] as const;

export const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`;
