import type { Metadata } from "next";
import { SocialLinks } from "@/components/SocialLinks";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Quem Somos",
  description: `Conheça o ${siteConfig.name}, portal de conteúdo sobre transporte coletivo e mobilidade urbana no Brasil.`,
};

export default function QuemSomosPage() {
  return (
    <div className="container-site py-10 md:py-14">
      <header className="max-w-3xl">
        <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">Quem Somos</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-navy md:text-5xl">
          Um canal de mobilidade que agora também é um portal
        </h1>
      </header>

      <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-ink">
        <p>
          O <strong>{siteConfig.name}</strong> nasceu nas redes sociais para falar, todos os
          dias, sobre transporte coletivo: ônibus, integração, tarifas, acessibilidade,
          sustentabilidade e as transformações que afetam milhões de passageiros no Brasil.
        </p>
        <p>
          Com comunidades ativas no Instagram, Facebook, YouTube e TikTok, o projeto já
          construiu audiência e credibilidade. Este site organiza esse trabalho em formato
          editorial — com notícias, blog, história e canais claros de contato — para oferecer
          uma experiência completa, rápida e preparada para monetização com Google AdSense.
        </p>
        <p>
          Nosso compromisso é produzir conteúdo útil, legível em qualquer dispositivo e alinhado
          às boas práticas de qualidade exigidas por plataformas de publicidade e pelos próprios
          leitores.
        </p>
      </div>

      <section className="mt-10 max-w-3xl border border-line bg-sand/70 p-6">
        <h2 className="font-display text-2xl font-bold text-navy">O que você encontra aqui</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
          <li>Notícias e atualizações sobre o setor</li>
          <li>Guias práticos para o dia a dia do passageiro</li>
          <li>Contexto histórico da mobilidade urbana</li>
          <li>Canais oficiais para falar com a equipe</li>
        </ul>
        <div className="mt-6">
          <SocialLinks />
        </div>
      </section>
    </div>
  );
}
