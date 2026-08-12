import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { ArticleCard } from "@/components/ArticleCard";
import { SocialLinks } from "@/components/SocialLinks";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getArticles, getFeaturedArticle } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const featured = getFeaturedArticle();
  const noticias = getArticles("noticias").filter((item) => item.slug !== featured?.slug).slice(0, 4);
  const blog = getArticles("blog").slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(105deg, rgba(6,31,50,0.92) 0%, rgba(10,47,74,0.78) 48%, rgba(6,31,50,0.45) 100%), url('/images/hero-bus.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="container-site relative grid min-h-[78vh] items-end gap-8 py-14 md:min-h-[86vh] md:py-20">
          <div className="max-w-3xl animate-rise">
            <p className="font-display text-sm tracking-[0.22em] text-amber-bright uppercase">
              Portal de mobilidade urbana
            </p>
            <h1 className="mt-4 font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-paper md:text-7xl">
              {siteConfig.name}
            </h1>
            <div className="animate-accent-line mt-5 h-1 w-28 bg-amber" />
            <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/85 md:text-lg">
              Notícias, guias e história do transporte coletivo no Brasil — com foco em
              informação clara, navegação rápida e conteúdo preparado para monetização
              responsável.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 animate-rise-delay">
              <Link
                href="/noticias/"
                className="bg-amber px-5 py-3 font-display text-sm font-semibold tracking-wide text-navy-deep transition hover:bg-amber-bright"
              >
                Ver notícias
              </Link>
              <Link
                href="/blog/"
                className="border border-paper/40 px-5 py-3 font-display text-sm tracking-wide text-paper transition hover:border-amber hover:text-amber-bright"
              >
                Explorar o blog
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container-site py-6">
        <AdSlot slot="1000000001" format="horizontal" />
      </div>

      <section className="container-site py-8 md:py-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">Destaque</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy md:text-4xl">
              Notícias do Transporte
            </h2>
          </div>
          <Link href="/noticias/" className="hidden text-sm text-navy underline-offset-4 hover:underline md:inline">
            Ver todas
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {featured ? <ArticleCard article={featured} variant="featured" /> : null}
          <div className="border border-line bg-paper/70 px-5">
            {noticias.map((article) => (
              <ArticleCard key={article.slug} article={article} variant="compact" />
            ))}
            <div className="py-4 md:hidden">
              <Link href="/noticias/" className="text-sm text-navy underline">
                Ver todas as notícias
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-sand/70">
        <div className="container-site grid gap-8 py-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold text-navy">Acompanhe nas redes</h2>
            <p className="mt-3 max-w-xl text-muted">
              O {siteConfig.name} já é referência nas redes sociais. O site organiza esse
              conteúdo em formato editorial, com páginas essenciais para SEO e AdSense.
            </p>
            <div className="mt-5">
              <SocialLinks />
            </div>
          </div>
          <div className="border border-line bg-paper p-6">
            <p className="font-display text-sm tracking-[0.16em] text-amber uppercase">
              Atualizações no Facebook
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              As notícias do site são curadas a partir da cobertura e das publicações da página
              oficial, com textos próprios para o portal.
            </p>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex bg-navy px-4 py-2 font-display text-sm text-paper transition hover:bg-navy-soft"
            >
              Abrir Facebook
            </a>
          </div>
        </div>
      </section>

      <section className="container-site py-10 md:py-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">Leitura longa</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy">Blog</h2>
          </div>
          <Link href="/blog/" className="text-sm text-navy underline-offset-4 hover:underline">
            Ver blog
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {blog.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <section className="container-site pb-14">
        <div className="grid gap-6 border border-line bg-navy px-6 py-8 text-paper md:grid-cols-[1.4fr_auto] md:items-center md:px-10">
          <div>
            <h2 className="font-display text-2xl font-bold md:text-3xl">Fale com a equipe</h2>
            <p className="mt-2 text-paper/80">
              Dúvidas, sugestões de pauta ou parcerias: chame no WhatsApp {siteConfig.whatsappDisplay}.
            </p>
          </div>
          <WhatsAppButton />
        </div>
        <div className="mt-6">
          <AdSlot slot="1000000002" format="horizontal" />
        </div>
      </section>
    </>
  );
}
